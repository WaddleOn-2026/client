const fs = require('fs')
const path = require('path')

const BannerPlugin = require('./webpack_plugins/BannerPlugin')
const createAccountHandler = require('./utils/create-account-handler')
const DefinePlugin = require('webpack').DefinePlugin
const HtmlWebpackPlugin = require('html-webpack-plugin')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const TerserPlugin = require('terser-webpack-plugin')
const WebpackObfuscator = require('webpack-obfuscator')

const timestamp = + Date.now()


let config = {
    mode: 'development',
    entry: {
        main: './pages/main/main.js',
        play: './src/Game.js'
    },
    output: {
        filename: '[name].bundle.js',
        chunkFilename: '[id].bundle.js',
        path: path.resolve(__dirname, 'assets/scripts/client')
    },
    optimization : {
        minimize: false
    },
    devServer: {
        static: {
            directory: path.resolve(__dirname),
            publicPath: '/'
        },
        devMiddleware: {
            writeToDisk: true
        },
        proxy: [
            {
                context: '/world/login',
                target: 'http://localhost:6111',
                pathRewrite: { '^/world/login': '' },
                ws: true
            },
            {
                context: '/world/blizzard',
                target: 'http://localhost:6112',
                pathRewrite: { '^/world/blizzard': '' },
                ws: true
            }
        ],
        setupMiddlewares: (middlewares, devServer) => {
            devServer.app.post('/create/scripts/php/create.php', createAccountHandler())

            return middlewares
        },
        client: {
            overlay: false
        },
        host: 'localhost',
        port: 8080,
        hot: false
    },
    resolve: {
        alias: {
            '@engine': path.resolve(__dirname, 'src/engine'),
            '@scenes': path.resolve(__dirname, 'src/scenes'),
            '@components': path.resolve(__dirname, 'src/scenes/components'),
            '@igloos': path.resolve(__dirname, 'src/scenes/igloos'),
            svelte: path.resolve(__dirname, 'node_modules', 'svelte/src/runtime')
        },
        extensions: ['.mjs', '.js', '.svelte'],
        mainFields: ['svelte', 'browser', 'module', 'main'],
        conditionNames: ['svelte', 'browser', 'import']
    },
    module: {
        rules: [
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader'
                }
            },
            {
                test: /\.svelte$/,
                use: {
                    loader: 'svelte-loader',
                    options: {
                        emitCss: true
                    }
                }
            },
            {
                test: /\.css$/i,
                use: [
                    MiniCssExtractPlugin.loader,
                    {
                        loader: 'css-loader',
                        options: {
                            url: false
                        }
                    }
                ]
            },
            {
                test: /node_modules\/svelte\/.*\.mjs$/,
                resolve: {
                    fullySpecified: false
                }
            }
        ]
    },
    plugins: [
        new MiniCssExtractPlugin(),
        new DefinePlugin({
            VERSION: JSON.stringify(require('./package.json').version),
            TIMESTAMP: timestamp
        }),
        new HtmlWebpackPlugin({
            filename: 'index.html',
            inject: true,
            template: 'pages/main/index.ejs',
            chunks: ['main'],
            templateParameters: {
                timestamp: timestamp
            }
        }),
        new HtmlWebpackPlugin({
            filename: 'play',
            inject: false,
            template: 'pages/play/index.ejs',
            chunks: ['play'],
            templateParameters: {
                timestamp: timestamp
            }
        })
    ]
}

module.exports = (env, argv) => {
    if (argv.mode !== 'production') {
        return config
    }

    config.output = {
        filename: 'assets/scripts/client/[name].bundle.min.js',
        chunkFilename: 'assets/scripts/client/[id].bundle.min.js',
        path: path.resolve(__dirname, 'dist'),
        clean: true,
    }

    config.optimization.minimize = true
    config.optimization.minimizer = [
        new TerserPlugin({
            extractComments: false
        })
    ]

    config.plugins.push(
        // MIT License do not remove
        new BannerPlugin({
            banner: fs.readFileSync('./LICENSE', 'utf-8')
        })
    )

    if (env.obfuscate === 'true') {
        config.plugins.push(
            new WebpackObfuscator({
                rotateStringArray: true,
                reservedStrings: ['\s*']
            }, [])
        )
    }

    return config
}
