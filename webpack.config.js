const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const TerserWebpackPlugin = require("terser-webpack-plugin");

const webpackConfig =  {
    watch: true,
    entry: "./src/server.js",
    output: {
        path: path.resolve(__dirname, "build"),
        filename: "bundle.js",
    },
    resolve: {
        alias: {
            // This is the only choice, since Webpack automatically adds a "src" to the path.
            "src": path.resolve(__dirname, "src")
        }
    },
    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: {
                    loader: "babel-loader",
                }
            },
        ],
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: path.resolve(__dirname, "public/index.html"),
            filename: "index.html",
        }),
        new CopyWebpackPlugin({
            patterns: [
                {   from: "public/styles",
                    to: "styles"
                },
            ],
        })
    ],
    optimization: {
        minimizer: [
            new TerserWebpackPlugin({
                extractComments: false,
                terserOptions: {
                    format: {
                        comments: false,
                    },
                },
            }),
        ],
    },
    devServer: {
        static: {
            directory: path.resolve(__dirname, "public"),
        },
        compress: true,
        port: 80,
        hot: true,
        historyApiFallback: true,
    },
    mode: "development",
};

module.exports = webpackConfig;
