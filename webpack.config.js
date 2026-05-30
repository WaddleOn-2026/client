const fs = require('fs')
const path = require('path')

const BannerPlugin = require('./webpack_plugins/BannerPlugin')
const createAccountHandler = require('./utils/create-account-handler')
const createWhatsNewPostsHandler = require('./utils/whats-new-posts-handler')
const DefinePlugin = require('webpack').DefinePlugin
const HtmlWebpackPlugin = require('html-webpack-plugin')
const TerserPlugin = require('terser-webpack-plugin')
const WebpackObfuscator = require('webpack-obfuscator')

const timestamp = + Date.now()


let config = {
    mode: 'development',
    entry: {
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
            publicPath: '/',
            watch: false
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
            },
            {
                context: '/uploads',
                target: process.env.API_BASE_URL || 'http://localhost:3001',
                changeOrigin: true
            }
        ],
        setupMiddlewares: (middlewares, devServer) => {
            devServer.app.post('/auth/register', createAccountHandler())
            devServer.app.post('/create/scripts/php/create.php', createAccountHandler())
            devServer.app.get('/api/whats-new/posts', createWhatsNewPostsHandler())
            devServer.app.get('/whats-new/:slug([^/.]+)', (request, response) => {
                response.sendFile(path.resolve(__dirname, 'whats-new', 'post.html'))
            })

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
            '@igloos': path.resolve(__dirname, 'src/scenes/igloos')
        }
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
                test: /\.css$/i,
                use: ['style-loader', 'css-loader']
            }
        ]
    },
    plugins: [
        new DefinePlugin({
            VERSION: JSON.stringify(require('./package.json').version),
            TIMESTAMP: timestamp
        }),
        new HtmlWebpackPlugin({
            filename: 'index.html',
            inject: false,
            template: 'index.ejs',
            templateParameters: {
                baseDomain: process.env.BASE_DOMAIN || "https://www.cpinfinite.com",
                hcaptchaSiteKey: JSON.stringify(process.env.HCAPTCHA_SITE_KEY || '10000000-ffff-ffff-ffff-000000000001'),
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
