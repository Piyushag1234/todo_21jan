/* eslint-disable @typescript-eslint/no-var-requires */

const { defineConfig } = require('@rspack/cli');
const { rspack } = require('@rspack/core');
const RefreshPlugin = require('@rspack/plugin-react-refresh');

const path = require('path');

const pkg = require('./package.json');

const isDev = process.env.NODE_ENV === 'development';

const cssLoaders = [
  'style-loader',
  {
    loader: 'css-loader',
    options: {
      localIdentName: '[name]__[local]___[hash:base64:5]', // Naming pattern for class names
    },
    importLoaders: 2,
  },
  {
    loader: 'sass-loader',
    options: {
      api: 'modern-compiler',
      implementation: require.resolve('sass-embedded'),
    },
  },
];

const withPostCssLoaders = [...cssLoaders];
withPostCssLoaders.splice(2, 0, 'postcss-loader');

let releaseConfig = [];
if (!isDev) {
  releaseConfig = [
    new rspack.CopyRspackPlugin({
      patterns: [{ from: 'release_metadata.json' }],
    }),
  ];
}

// Target browsers, see: https://github.com/browserslist/browserslist
const targets = ['chrome >= 87', 'edge >= 88', 'firefox >= 78', 'safari >= 14'];

const getBaseRules = (isTailwindCssUsed) => [
  {
    test: /\.svg$/,
    type: 'asset',
  },
  {
    test: /\.(jsx?|tsx?)$/,
    exclude: /node_modules/,
    use: [
      {
        loader: 'builtin:swc-loader',
        options: {
          jsc: {
            parser: {
              syntax: 'typescript',
              tsx: true,
            },
            transform: {
              react: {
                runtime: 'automatic',
                development: isDev,
                refresh: isDev,
              },
            },
          },
          env: { targets },
        },
      },
    ],
  },
  {
    test: /\.s?css$/,
    use: isTailwindCssUsed ? withPostCssLoaders : cssLoaders,
    type: 'javascript/auto',
  },
  {
    test: /\.(jpe?g|png|gif|svg)$/i,
    use: [{ loader: 'file-loader', options: { name: '[hash].[ext]' } }],
  },
];

module.exports = {
  baseConfig: ({ isTailwindCssUsed }) => {
    const rules = getBaseRules(isTailwindCssUsed);
    return defineConfig({
      context: __dirname,
      entry: {
        main: './src/index',
      },
      resolve: {
        extensions: ['...', '.ts', '.tsx', '.jsx', '.scss'],
        tsConfig: {
          configFile: path.resolve(__dirname, 'tsconfig.json'),
        },
      },
      module: {
        rules: rules,
      },
      plugins: [
        ...releaseConfig,
        new rspack.DefinePlugin({
          'process.env.APP_ENV': JSON.stringify(process.env.APP_ENV),
          'process.env.COUNTRY': JSON.stringify(process.env.COUNTRY),
          'process.env.PRODUCT_USER': JSON.stringify(process.env.PRODUCT_USER),
          'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV),
          'process.env.DEBUG': JSON.stringify(process.env.DEBUG),
          'process.env.APP_VERSION': `'v${pkg.version}'`,
        }),
        isDev ? new RefreshPlugin() : null,
        isDev && new rspack.HotModuleReplacementPlugin(),
      ].filter(Boolean),
      optimization: {
        minimizer: [
          new rspack.SwcJsMinimizerRspackPlugin(),
          new rspack.LightningCssMinimizerRspackPlugin({
            minimizerOptions: { targets },
          }),
        ],
      },
      experiments: {
        css: false,
      },
    });
  },
};
