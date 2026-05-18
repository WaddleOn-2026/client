const fs = require('fs')
const path = require('path')
const querystring = require('querystring')
const crypto = require('crypto')


const hcaptchaSecret = process.env.HCAPTCHA_SECRET || '0x0000000000000000000000000000000000000000'
const rateLimits = new Map()


function createAccountHandler() {
    return async (request, response) => {
        try {
            if (!isSameOrigin(request)) {
                return sendJson(response, {
                    username: 'Forbidden.'
                }, 403)
            }

            if (!checkRateLimit(`create:${getClientIp(request)}`, 3, 2 * 60 * 1000)) {
                return sendJson(response, {
                    username: 'Please wait before trying again.'
                }, 429)
            }

            let fields = querystring.parse(await readBody(request))
            let errors = validate(fields)

            if (Object.keys(errors).length) {
                return sendJson(response, errors)
            }

            if (!await verifyCaptcha(fields['h-captcha-response'], request)) {
                return sendJson(response, {
                    'h-captcha-response': 'Please provide a valid Captcha.'
                })
            }

            let db = await connectDatabase()

            try {
                if (!await requestedUsernameAvailable(db.connection, fields.username)) {
                    return sendJson(response, {
                        username: 'That username is already taken or waiting for review.'
                    })
                }

                let password = await db.bcrypt.hash(fields.password, db.rounds)
                password = password.replace('$2b$', '$2a$')

                await db.connection.beginTransaction()

                try {
                    let temporaryDisplayName = await generateUnusedTemporaryUsername(db.connection)
                    let userId = await insertUser(db.connection, {
                        username: fields.username,
                        displayName: temporaryDisplayName,
                        email: fields.email,
                        password,
                        color: Number(fields.color),
                        emailVerified: false,
                        emailVerifiedAt: null
                    })

                    await insertNameApprovalRequest(db.connection, userId, fields.username)
                    await db.connection.commit()

                } catch (error) {
                    await db.connection.rollback()
                    throw error
                }

                return sendJson(response, {
                    success: true
                })

            } finally {
                await db.connection.end()
            }

        } catch (error) {
            console.error('[create-account] Failed to create account:', error)

            return sendJson(response, {
                username: 'There was an error.'
            }, 500)
        }
    }
}

async function verifyCaptcha(captcha, request) {
    if (!captcha) {
        return false
    }

    let body = new URLSearchParams({
        secret: hcaptchaSecret,
        response: captcha
    })

    let ip = getClientIp(request)

    if (ip) {
        body.set('remoteip', ip)
    }

    try {
        let verification = await fetch('https://hcaptcha.com/siteverify', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: body.toString()
        })

        if (!verification.ok) {
            return false
        }

        let result = await verification.json()

        return Boolean(result.success)

    } catch (error) {
        console.error('[create-account] Failed to verify captcha:', error)

        return false
    }
}

function isSameOrigin(request) {
    let origin = request.headers.origin

    if (!origin) {
        return true
    }

    try {
        return new URL(origin).host === request.headers.host
    } catch (error) {
        return false
    }
}

function getClientIp(request) {
    return request.socket?.remoteAddress || 'unknown'
}

function checkRateLimit(key, limit, windowMs) {
    let now = Date.now()
    let attempts = (rateLimits.get(key) || []).filter(timestamp => timestamp > now - windowMs)

    if (attempts.length >= limit) {
        rateLimits.set(key, attempts)
        return false
    }

    attempts.push(now)
    rateLimits.set(key, attempts)

    if (rateLimits.size > 1000) {
        pruneRateLimits(now)
    }

    return true
}

function pruneRateLimits(now) {
    for (let [key, attempts] of rateLimits) {
        let activeAttempts = attempts.filter(timestamp => timestamp > now - 10 * 60 * 1000)

        if (activeAttempts.length) {
            rateLimits.set(key, activeAttempts)
        } else {
            rateLimits.delete(key)
        }
    }
}

function readBody(request) {
    return new Promise((resolve, reject) => {
        let chunks = []

        request.on('data', chunk => {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
        })
        request.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
        request.on('error', reject)
    })
}

function validate(fields) {
    let errors = {}

    validateUsername(fields.username, errors)
    validateEmail(fields.email, errors)
    validateColor(fields.color, errors)
    validatePassword(fields.password, errors)
    validatePasswordRepeat(fields['password-repeat'], fields.password, errors)
    validateTerms(fields.terms, errors)
    validateCaptcha(fields['h-captcha-response'], errors)

    return errors
}

function validateUsername(username, errors) {
    if (!isValidUsername(username)) {
        errors.username = 'Please provide a valid Username.'
        return
    }

    if (username.length < 4) {
        errors.username = 'Username must be at least 4 characters.'
        return
    }

    if (username.length > 12) {
        errors.username = 'Username must not exceed 12 characters.'
        return
    }

    if (/^P\d{8}$/i.test(username)) {
        errors.username = 'Usernames using the Pxxxxxxxx format are reserved.'
    }
}

function isValidUsername(username) {
    return Boolean(username)
        && username.trim() === username
        && !/\s{2}/.test(username)
        && /^[A-Za-z0-9 ]+$/.test(username)
}

function validateEmail(email, errors) {
    if (!email || email.trim() !== email || email.length < 3 || email.length > 254) {
        errors.email = 'Please provide a valid Email Address.'
        return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.email = 'Please provide a valid Email Address.'
    }
}

function validateColor(color, errors) {
    let parsedColor = Number(color)

    if (!Number.isInteger(parsedColor) || String(parsedColor) !== String(color)) {
        errors.color = 'Please provide a valid Penguin Color.'
        return
    }

    if (parsedColor < 1 || parsedColor > 16) {
        errors.color = 'Penguin Color is not valid.'
    }
}

function validatePassword(password, errors) {
    const invalidCharacters = /[^A-Za-z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~ ]/

    if (!password || password.trim() !== password || /\s{2}/.test(password)) {
        errors.password = 'Please provide a valid Password.'
        return
    }

    if (invalidCharacters.test(password)) {
        errors.password = 'Please provide a valid Password.'
        return
    }

    if (password.length < 8) {
        errors.password = 'Password must be at least 8 characters.'
        return
    }

    if (password.length > 60) {
        errors.password = 'Password must not exceed 60 characters.'
    }
}

function validatePasswordRepeat(passwordRepeat, password, errors) {
    if (passwordRepeat !== password) {
        errors['password-repeat'] = 'Repeat Password does not match Password.'
    }
}

function validateTerms(terms, errors) {
    if (terms !== 'on') {
        errors.terms = 'Please provide a valid Terms.'
    }
}

function validateCaptcha(captcha, errors) {
    if (!captcha) {
        errors['h-captcha-response'] = 'Please provide a valid Captcha.'
    }
}

async function connectDatabase(options = {}) {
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

    let db = {
        connection,
        rounds: config.crypto.rounds,
        config
    }

    if (options.includeBcrypt !== false) {
        db.bcrypt = require(path.join(serverRoot, 'node_modules', 'bcrypt'))
    }

    return db
}

async function usernameExists(connection, username) {
    let [rows] = await connection.execute(
        'SELECT id FROM users WHERE username = ? OR displayName = ? LIMIT 1',
        [username, username]
    )

    return rows.length > 0
}

async function requestedUsernameAvailable(connection, username) {
    if (await usernameExists(connection, username)) {
        return false
    }

    let [rows] = await connection.execute(
        'SELECT id FROM name_approval_requests WHERE requestedUsername = ? AND status IN (?, ?) LIMIT 1',
        [username, 'pending', 'approved']
    )

    return rows.length === 0
}

function generateTemporaryUsername() {
    return `P${crypto.randomInt(0, 100000000).toString().padStart(8, '0')}`
}

async function generateUnusedTemporaryUsername(connection) {
    for (let attempts = 0; attempts < 50; attempts++) {
        let username = generateTemporaryUsername()

        if (!await usernameExists(connection, username)) {
            return username
        }
    }

    throw new Error('Unable to generate a temporary penguin name.')
}

async function insertUser(connection, user) {
    let [result] = await connection.execute(
        'INSERT INTO users (username, displayName, email, password, color, emailVerified, emailVerifiedAt) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [user.username, user.displayName, user.email, user.password, user.color, user.emailVerified, user.emailVerifiedAt]
    )

    return result.insertId
}

async function insertNameApprovalRequest(connection, userId, requestedUsername) {
    await connection.execute(
        'INSERT INTO name_approval_requests (userId, requestedUsername, status) VALUES (?, ?, ?)',
        [userId, requestedUsername, 'pending']
    )
}

function sendJson(response, data, status = 200) {
    response.writeHead(status, {
        'Content-Type': 'application/json'
    })

    response.end(JSON.stringify(data))
}

module.exports = createAccountHandler
