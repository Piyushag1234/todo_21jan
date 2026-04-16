/* eslint-disable @typescript-eslint/no-var-requires */
const { merge } = require('webpack-merge');
const { defineConfig } = require('@rspack/cli');
const Dotenv = require('dotenv-webpack');
require('dotenv').config();
const { rspack } = require('@rspack/core');
const { mfSharedConfig, getDynamicVersionedRemoteMap, createCSPs } = require('@cleartax/enterprise-shell-configs');
const path = require('path');
const { sentryWebpackPlugin } = require('@sentry/webpack-plugin');
const { sentryConfig } = require('./src/shared/sentry/config');
const { baseConfig } = require('./rspack.base.config');
const { mfVersion } = require('./config/microfrontend-version');
const pkg = require('./package.json');
const ForkTsCheckerWebpackPlugin = require('fork-ts-checker-webpack-plugin');

const isDev = process.env.NODE_ENV === 'development';

const { APP_ENV = 'development', COUNTRY = 'in', PRODUCT_USER = 'enterprise' } = process.env;
const remotes = getDynamicVersionedRemoteMap('gl-stream-fe', mfVersion, APP_ENV, COUNTRY, PRODUCT_USER);

const base = baseConfig({ isTailwindCssUsed: false });
const sentryConfigData = sentryConfig[COUNTRY][PRODUCT_USER];
module.exports = merge(
  base,
  defineConfig({
    devtool: 'source-map',
    output: {
      path: path.join(process.cwd(), 'build'),
      publicPath: 'auto',
      uniqueName: 'gl-stream-fe-remote',
      chunkFilename: 'js/[id].[contenthash].js',
      filename: 'js/[name].[contenthash].js',
      clean: true,
    },
    devServer: {
      port: 3016,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
      },
      hot: true,
      proxy: [
        {
          context: ['/api/ingestion/config'],
          target: 'https://ingestionv2-dev-http.internal.cleartax.co',
          changeOrigin: true,
          secure: false,
          bypass: function (req, res, proxyOptions) {
            if (req.headers.accept && req.headers.accept?.indexOf('html') !== -1) {
              console.log('Skipping proxy for browser request.');
              return '/index.html';
            }
          },
        },
        {
          context: ['/ingestion/latest', '/api'],
          target: 'https://app-dev-http.clear.in',
          changeOrigin: true,
          secure: false,
          bypass: function (req, res, proxyOptions) {
            if (req.headers.accept && req.headers.accept?.indexOf('html') !== -1) {
              console.log('Skipping proxy for browser request.');
              return '/index.html';
            }
          },
        },
      ],
    },
    plugins: [
      new rspack.HtmlRspackPlugin({
        template: 'src/public/index.html',
        templateParameters: {
          isDev: isDev.toString(),
          CSPContent: createCSPs(APP_ENV),
        },
      }),
      new Dotenv({
        path: path.resolve(__dirname, 'config', COUNTRY, APP_ENV, '.defined.urls'),
        defaults: path.resolve(__dirname, 'config', 'in', APP_ENV, '.defined.urls'),
      }),
      new ForkTsCheckerWebpackPlugin({ async: true }),
      sentryConfigData
        ? sentryWebpackPlugin({
            moduleMetadata: ({ release }) => ({
              dsn: sentryConfigData.dsnId,
              release,
            }),
            authToken: process.env.SENTRY_AUTH_TOKEN,
            org: sentryConfigData.sentryOrg,
            project: sentryConfigData.project,
            release: {
              deploy: {
                env: APP_ENV,
                name: sentryConfigData.releaseName,
              },
              dist: pkg.version,
            },
          })
        : null,
      new rspack.container.ModuleFederationPluginV1({
        name: `GlStreamFe`,
        filename: `gl-stream-fe-remote.js`,
        exposes: {
          './App': './src/components/Shell',
          './GlStreamNotificationConfig': './src/notification',
          './GlStreamSidebar': './src/components/DataBrowserSidebar',
          './DataBrowser': './src/components/DataBrowser',
          './DataBrowserWithQueryClient': './src/components/DataBrowserWithQueryClient',
          './BusinessSelectionDrawerV2': './src/components/BusinessSelectionV2',
          './BusinessSelectionDrawerV2WithQueryClient': './src/components/BusinessSelectionDrawerV2WithQueryClient',
          './GlStreamQueryClientProvider': './src/components/GlStreamQueryClientProvider',
          './BusinessSelectionUtils': './src/utils/businessSelectionUtils',
          './one-integration': './src/one-integration/Shell',
          './OneIntegrationSideBar': './src/one-integration/components/OneIntegrationSidebar',
          './ConnectionSettings': './src/one-integration/ui-components/ConnectionSettings',
          './NewRecons': './src/recons/NewRecons',
          './useSyncStatus': './src/shared/hooks/useSyncStatus',
          './IngestionController': './src/queries/IngestionController',
        },
        remotes: {
          ...remotes,
          // 'clear-data-viewer-remote': `ClearDataViewer@http://localhost:3012/clear-data-viewer-remote.js`
          // 'enterprise-shell-remote': 'EnterpriseShell@http://localhost:8000/enterprise-shell-remote.js',
          // 'gl-stream-fe-remote': 'GlStreamFe@http://localhost:3016/gl-stream-fe-remote.js',
        },

        shared: {
          ...mfSharedConfig,
          '@cleartax/mtsg-ui': {
            requiredVersion: pkg.dependencies['@cleartax/mtsg-ui'],
          },
          '@cleartax/mint': {
            requiredVersion: pkg.dependencies['@cleartax/mint'],
          },
        },
      }),
    ],
  }),
);
