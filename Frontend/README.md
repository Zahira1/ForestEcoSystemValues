# ForestEcosystemValues_Webpack - ArcGIS API for JavaScript 

This repo is for the redesign of Forest System Values using [`@arcgis/core`](https://www.npmjs.com/package/@arcgis/core) ES modules with webpack.

Used the node version with nvm use 18.10.0


## Known Issues
 If you are using Webpack `4` and experiencing `Module parse failed: Unexpected token. You may need an appropriate loader to handle this file type...` errors during your build process after upgrading to ArcGIS API for JavaScript `4.24`+, then try the following steps. 

  API version `4.24` is the first version to use ES2020 [optional chaining](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining) and [nullish coalescing](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing_operator) operators. These steps can help resolve parsing errors with older versions of Webpack:

   - Install or upgrade these depedencies:

     _Command-line_

   ```
     npm install -D @babel/core @babel/plugin-proposal-nullish-coalescing-operator @babel/plugin-proposal-optional-chaining babel-loader
   ```
   
     _package.json_

{
  "private": true,
  "dependencies": {
    "@esri/calcite-components": "^1.0.0-beta.98",
    "normalize.css": "^8.0.1"
  },
  "devDependencies": {
    "@arcgis/core": "4.25",
    "@babel/core": "^7.20.5",
    "@babel/plugin-proposal-nullish-coalescing-operator": "^7.18.6",
    "@babel/plugin-proposal-optional-chaining": "^7.18.9",
    "@babel/preset-env": "^7.20.2",
    "babel-loader": "^9.1.0",
    "bulma": "^0.9.4",
    "calcite-web": "github:Esri/calcite-web#v1.2.5",
    "copy-webpack-plugin": "^11.0.0",
    "css-loader": "^6.7.2",
    "file-loader": "^6.2.0",
    "html-webpack-plugin": "^5.5.0",
    "mini-css-extract-plugin": "^2.6.1",
    "node-sass": "^8.0.0",
    "sass-loader": "^13.2.0",
    "source-map-loader": "^4.0.1",
    "style-loader": "^3.3.1",
    "url-loader": "^4.1.1",
    "webpack": "^5.74.0",
    "webpack-cli": "^4.10.0",
    "webpack-dev-server": "^4.11.1"
  },
  "scripts": {
    "build": "webpack --mode production",
    "watch": "webpack -w",
    "start": "webpack serve --mode development",
    "scss": "node-sass --watch public/assets/scss -o public/assets/css"
  }
}

   - Add the following to your Webpack config:

     _webpack.config.js_

   ```
      module: {
        rules: [
          {
            test: /\.m?js$/,
            exclude: {
              and: [/node_modules/], // exclude libraries in node_modules ...
              not: [
                // except for ones that needs to be transpiled because they use modern syntax
                /@arcgis[\\/]core/
              ]
            },
            use: {
              loader: "babel-loader",
              options: {
                plugins: [
                  // these are required by Webpack 4 since @arcgis/core@4.24
                  ["@babel/plugin-proposal-nullish-coalescing-operator", { loose: true }],
                  ["@babel/plugin-proposal-optional-chaining", { loose: true }]
                ]
              }
            }
          }
        ]
      }
    };
   ```

- `webpack-dev-server` had a [breaking change](https://github.com/webpack/webpack-dev-server/blob/master/CHANGELOG.md#-breaking-changes-4) in `4.0.0` which removed `contentBase` in favor of the `static` option. 
## Get Started

**Step 1** - Run `npm install` and then start adding modules.

**Step 2** Configure CSS. Here's a basic CSS example:

*index.css*

```css
@import 'https://js.arcgis.com/4.25/@arcgis/core/assets/esri/themes/light/main.css';
```

For additional information, see the [Build with ES modules](https://developers.arcgis.com/javascript/latest/es-modules/) Guide topic in the SDK.

