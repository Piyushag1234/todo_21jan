/* eslint-disable @typescript-eslint/no-var-requires */
const { merge } = require('webpack-merge');
const { defineConfig } = require('@rspack/cli');
const Dotenv = require('dotenv-webpack');
require('dotenv').config();
const { rspack } = require('@rspack/core');
const { mfSharedConfig, getDynamicVersionedRemoteMap, createCSPs } = require('@cleartax/enterprise-shell-configs');
const path = require('path');
const { sentryWebpackPlugin } = require('@sentry/webpack-plugin');
const { sentryConfig } = require('./config/sentry-config');
const { baseConfig } = require('./rspack.base.config');
const { mfVersion } = require('./config/microfrontend-version');
const pkg = require('./package.json');
const ForkTsCheckerWebpackPlugin = require('fork-ts-checker-webpack-plugin');

const isDev = process.env.NODE_ENV === 'development';

const FV_ORG_IDS = ['45f18d0e-e77d-4357-8f5f-f8f6345f7de3', 'c280af38-0f14-41f2-bc61-0cc317c9928e'];

const { APP_ENV = 'development', COUNTRY = 'in', PRODUCT_USER = 'enterprise' } = process.env;
const remotes = getDynamicVersionedRemoteMap('gl-stream-fe', mfVersion, APP_ENV, 'in', PRODUCT_USER);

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
          FULL_VIEW_ORG_ID: FV_ORG_IDS[process.env.APP_ENV === 'production' ? 1 : 0],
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
        name: `ClearDataViewer`,
        filename: `gl-stream-fe-remote.js`,
        exposes: {
          './App': './src/components/Shell',
          './ClearDataBrowser': './src/containers/ClearDataBrowser',
          './ClearDataBrowserUtils': './src/containers/ClearDataBrowser/utils',
          './DataBrowserNotificationConfig': './src/notification',
          './HarvesterUI': './src/containers/HarvesterSummaryTable',
          './HarvesterUITypes': './src/containers/HarvesterSummaryTable/types.ts',
          './HarvesterTableNotificationConfig': './src/containers/HarvesterSummaryTable/notification',
          './DataBrowserSideBar': './src/components/DataBrowserSidebar',
          './DataBrowserCharts': './src/components/Charts',
        },
        remotes: {
          ...remotes,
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
