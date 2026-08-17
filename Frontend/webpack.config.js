const path = require('path');
const HtmlWebPackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CopyPlugin = require("copy-webpack-plugin");
require('dotenv').config({ path: '.env' }); 
const webpack = require('webpack');  // Add Webpack to use DefinePlugin
module.exports = {
    experiments: {
    topLevelAwait: true
  },
  performance: {
    hints: false,
    maxEntrypointSize: 512000,
    maxAssetSize: 512000
},
  entry: {
    index: ['./src/index.css', './src/index.js']
  },
  node: false,
  output: {
    path: path.join(__dirname, 'dist'),
    chunkFilename: 'chunks/[id].js',
    publicPath: '',
    clean: true
  },
  devServer: {
    static: {
      directory: path.join(__dirname, 'public'),
    },
    compress: true,
    port: 3001,
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        enforce: "pre",
        use: ["source-map-loader"],
      },
          {
            //new, if problems REMOVE THIS
      test: /\.css$/,
      use: [
        'style-loader',
        {
          loader: 'css-loader',
          options: {
            import: false,
            modules: true
          }
        }
      ],
      include: /\.module\.css$/
    },
      {
        test: /\.css$/,
        use: [
          MiniCssExtractPlugin.loader,
          'css-loader'
        ]
      },
    ]
  },

  plugins: [
    new webpack.DefinePlugin({
      'process.env.BING_MAPS_KEY': JSON.stringify(process.env.BING_MAPS_KEY),
      'process.env.googleDatesUrl': JSON.stringify(process.env.googleDatesUrl)
    }),
    new CopyPlugin({
      patterns: [
        { from: "public/assets", to: "assets" }
        // {
        //   from: "**",
        //   context: "node_modules/@esri/calcite-components/dist/calcite/",
        //   to: "./",
        // }
      ],
    }),
    new HtmlWebPackPlugin({
      title: 'ArcGIS API  for JavaScript',
      template: './public/index.html',
      filename: './index.html',
      chunksSortMode: 'none',
      inlineSource: '.(css)$'
    }),
    new MiniCssExtractPlugin({
      filename: "[name].[chunkhash].css",
      chunkFilename: "[id].css"
    })
  ]
};