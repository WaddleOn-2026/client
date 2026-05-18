const fs = require('fs')
const path = require('path')


function createWhatsNewPostsHandler() {
    return async (request, response) => {
        let db

        try {
            db = await connectDatabase()
            let [posts] = await db.connection.execute(`
                SELECT
                    id,
                    slug,
                    title,
                    category,
                    author,
                    dateLabel AS date,
                    thumbnail,
                    image,
                    excerpt,
                    body
                FROM whats_new_posts
                WHERE visible = 1
                ORDER BY publishedAt DESC, id ASC
            `)

            return sendJson(response, posts.map(serializePost))

        } catch (error) {
            console.error('[whats-new] Failed to load posts from database:', error.message)
            return sendJson(response, {
                success: false,
                error: 'Unable to load posts.'
            }, 500)

        } finally {
            if (db) {
                await db.connection.end()
            }
        }
    }
}

async function connectDatabase() {
    let serverRoot = path.resolve(__dirname, '..', '..', 'server')
    let configPath = process.env.YUKON_SERVER_CONFIG || path.join(serverRoot, 'config', 'config.json')
    let config = JSON.parse(fs.readFileSync(configPath, 'utf8'))
    let mysql = require(path.join(serverRoot, 'node_modules', 'mysql2', 'promise'))

    let connection = await mysql.createConnection({
        host: config.database.host,
        user: config.database.user,
        password: config.database.password,
        database: config.database.database
    })

    return { connection }
}

function serializePost(post) {
    return {
        ...post,
        body: parseBody(post.body)
    }
}

function parseBody(body) {
    if (Array.isArray(body)) {
        return body
    }

    if (typeof body === 'string') {
        try {
            let parsed = JSON.parse(body)
            return Array.isArray(parsed) ? parsed : []
        } catch (error) {
            return []
        }
    }

    return []
}

function sendJson(response, data, status = 200) {
    response.writeHead(status, {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store'
    })

    response.end(JSON.stringify(data))
}

module.exports = createWhatsNewPostsHandler
