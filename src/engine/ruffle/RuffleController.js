import BaseScene from '@scenes/base/BaseScene'

import installDisneyMinigameApiStub from './installDisneyMinigameApiStub'


const basePath = 'assets/media/flash/'
const gamesPath = `${basePath}games/`
const frameColorHex = '#22a4f3'
const gameWidth = 1520
const gameHeight = 960

const keys = [
    'getGamesPath',
    'getMyPlayer',
    'getMyPlayerNickname',
    'getMyPlayerHex',
    'getMyPlayerId',
    'getPlayerObjectById',
    'isItemOnMyPlayer',
    'isMyPlayerMember',
    'sendGameOver',
    'sendJoinLastRoom',
    'buyInventory'
]

export default class RuffleController extends BaseScene {

    constructor(key) {
        super(key)

        this.player = null
        this.container = null

        this.path = ''
        this.as3 = null
        this.gameRoomId = null
        this.gameSessionId = null
        this.pendingGameStart = null
        this.pendingGameOver = null
        this.gameStartParams = {}
        this.loadGameStartTime = 0
        this.gameName = ''
        this.myStampsByIds = []
        this.lastReportedCoins = 0
        this.gameOverSent = false

        installDisneyMinigameApiStub()

        // Object accessed from Flash ExternalInterface
        window.ruffle = {
            getKeys: () => {
                return keys
            },

            getFrameColor: () => {
                return this.crumbs.frameColor
            },

            getPath: () => {
                return this.path
            },

            getGamesPath: () => {
                return gamesPath
            },

            getMyPlayer: () => {
                return this.clientObject
            },

            getMyPlayerNickname: () => {
                return this.client.penguin.displayName || this.client.penguin.username
            },

            getMyPlayerHex: () => {
                return this.world.getColor(this.clientObject.color)
            },

            getMyPlayerId: () => {
                return this.client.id
            },

            getMyLastRoom: () => {
                return this.world.lastRoom
            },

            getPlayerObjectById: ([id]) => {
                if (id === this.client.id) {
                    return this.clientObject
                }
            },

            isItemOnMyPlayer: ([id]) => {
                return Object.values(this.clientObject).includes(id)
            },

            isMyPlayerMember: () => {
                return true
            },

            sendGameOver: (obj = {}) => {
                const coins = this.getGameOverCoins(obj)

                if (coins === null) {
                    return
                }

                this.lastReportedCoins = coins

                if (this.gameOverSent) {
                    return
                }

                this.gameOverSent = true
                this.reportFlashGameOver(coins)
            },

            sendJoinLastRoom: () => {
                if (this.gameRoomId != null) {
                    // The server replies with a game_over packet, which is
                    // handled in MiniGame to show the coin prompt and exit.
                    // If a payout was already reported, do nothing here and
                    // wait for that reply.
                    if (this.gameOverSent) {
                        return
                    }

                    // No payout was sent (e.g. quitting from the title screen):
                    // report a 0-coin game over so the server tears the session
                    // down and replies, then leave immediately.
                    this.gameOverSent = true
                    this.reportFlashGameOver(0)
                    this.leaveFlashGame()

                    return
                }

                this.exitGame()
                this.world.client.sendJoinLastRoom()
            },

            joinRoom: (roomId) => {
                this.exitGame()

                if (roomId in this.crumbs.rooms) {
                    const room = this.crumbs.rooms[roomId]

                    this.world.client.sendJoinRoom(roomId, room.key, room.x, room.y)
                }
            },

            buyInventory: ([itemId]) => {
                this.interface.prompt.showItem(itemId)
            },

            onLoadComplete: () => {
                this.interface.hideLoading()
                this.interface.hideInterface()

                this.stopMusic()

                this.container.visible = true
            },

            startGameMusic: () => {
                const music = this.music

                // Flash game already plays its own music track.
                if (!music || this.useFlashMusic) {
                    return
                }

                if (this.cache.audio.exists(music)) {
                    return this.playMusic(music)
                }

                this.load.audio(music, `assets/media/music/${music}.mp3`)
                this.load.start()

                this.load.once(`filecomplete-audio-${music}`, () => {
                    this.playMusic(music)
                })
            },

            getGameData: () => {
                const client = this.client

                return {
                    gameStartParams: this.gameStartParams,
                    gamePath: this.path,
                    isMusicMuted: this.soundManager?.muteMusic ?? false,
                    loadGameStartTime: this.loadGameStartTime,
                    gameName: this.gameName,
                    assetsPath: window.location.origin + "/assets/media/flash",
                    myStampsByIds: this.myStampsByIds,
                    userId: client?.id ?? 0,
                    swid: client ? `character_${client.id}` : '',
                    sessionId: this.gameSessionId ?? '',
                }
            },

            getString: (string) => {
                return this.getString(string)
            }
        }
    }

    get client() {
        return this.world.client
    }

    get clientObject() {
        return this.client.penguin.items.flat
    }

    create(data) {
        window.RufflePlayer = window.RufflePlayer || {}
        window.RufflePlayer.config = {
            backgroundColor: frameColorHex,
            letterbox: 'off',
            warnOnUnsupportedContent: false,
            ...window.RufflePlayer.config
        }

        this.playerStyle = {
            width: '100%',
            height: '100%',
            pointerEvents: 'auto',
            display: 'block'
        }

        this.container = this.add.dom(gameWidth / 2, gameHeight / 2, 'div', '', {
            style: [
                `width:${gameWidth}px`,
                `height:${gameHeight}px`,
                `background:${frameColorHex}`,
                'overflow:hidden'
            ].join(';')
        })
        this.container.visible = false

        if (data?.path) {
            this.bootGame(data.path, data.music, data.as3, data.gameId)
        }
    }

    update() {
        if (this.interface.prompt.isPromptVisible) {
            // Lower DOM container depth so that prompt is above Ruffle content
            this.sendToBack()
        } else {
            this.resetDepth()
        }
    }

    bootGame(path, music, as3 = false, gameRoomId = null) {
        const gameConfig = gameRoomId != null ? this.crumbs.games[gameRoomId] : null

        this.path = `${gamesPath}${path}`
        this.music = music || 0
        this.useFlashMusic = gameConfig?.flashMusic === true
        this.as3 = as3
        this.gameRoomId = gameRoomId
        this.gameStartParams = {
            userId: this.client?.id ?? 0,
            swid: this.client ? `character_${this.client.id}` : '',
            offlineMode: true
        }
        this.loadGameStartTime = Date.now()
        this.gameName = path.split('/').pop()?.replace(/\.swf$/i, '') || ''
        this.gameOverSent = false

        this.startGameSession()

        this.events.once('update', () => this.boot())
    }

    startGameSession() {
        this.gameSessionId = null
        this.pendingGameOver = null

        if (!this.gameRoomId) {
            return
        }

        if (this.pendingGameStart) {
            this.network.events.off('game_start', this.pendingGameStart)
        }

        this.pendingGameStart = (args) => {
            if (args.roomId !== this.gameRoomId) {
                return
            }

            this.gameSessionId = args.sessionId
            this.network.events.off('game_start', this.pendingGameStart)
            this.pendingGameStart = null

            if (this.pendingGameOver !== null) {
                const coins = this.pendingGameOver
                this.pendingGameOver = null
                this.reportFlashGameOver(coins)
            }
        }

        this.network.events.on('game_start', this.pendingGameStart)
        this.network.send('game_start', { roomId: this.gameRoomId })
    }

    getGameOverCoins(obj) {
        let coins = null

        if (obj && Object.prototype.hasOwnProperty.call(obj, 'coins')) {
            coins = obj.coins
        } else if (Array.isArray(obj) && obj.length) {
            coins = obj[0] / 10
        } else if (typeof obj === 'number') {
            coins = obj
        }

        coins = Number(coins)

        if (!Number.isFinite(coins)) {
            return null
        }

        coins = this.as3 ? coins / 10 : coins
        coins = Math.floor(coins)

        return coins >= 0 ? coins : null
    }

    reportFlashGameOver(coins) {
        if (!this.gameSessionId) {
            this.pendingGameOver = coins
            return
        }

        this.network.send('game_over', {
            sessionId: this.gameSessionId,
            roomId: this.gameRoomId,
            coins: coins
        })
    }

    sendGameOver(coins) {
        if (!this.gameSessionId) {
            this.pendingGameOver = coins
            return
        }

        this.reportFlashGameOver(coins)
    }

    leaveFlashGame() {
        this.pendingGameOver = null
        this.world.activeFlashGameId = null
        this.exitGame(false)
        this.world.client.sendJoinLastRoom()
    }

    boot() {
        const ruffle = window.RufflePlayer.newest()

        this.player = ruffle.createPlayer()
        this.container.setElement(this.player, this.playerStyle)

        this.player.load({
            url: this.as3 ? `${basePath}game_launcher.swf` : `${basePath}boot.swf`,
            allowScriptAccess: true,
            menu: false,
            contextMenu: 'off',
            scale: 'showAll',
            letterbox: 'on',
            backgroundColor: frameColorHex,
            autoplay: 'on',
            splashScreen: false,

            logLevel: localStorage.logging === 'true'
                ? 'info'
                : 'error'
        })
    }

    stop() {
        this.events.off('update')

        this.path = null
        this.music = null
        this.useFlashMusic = false
        this.as3 = null
        this.gameRoomId = null
        this.gameSessionId = null
        this.pendingGameOver = null
        this.gameStartParams = {}
        this.loadGameStartTime = 0
        this.gameName = ''
        this.myStampsByIds = []
        this.lastReportedCoins = 0
        this.gameOverSent = false

        if (this.pendingGameStart) {
            this.network.events.off('game_start', this.pendingGameStart)
            this.pendingGameStart = null
        }

        this.removePlayer()
        this.resetDepth()
        this.stopMusic()

        this.scene.stop()
    }

    removePlayer() {
        this.player?.remove()
        this.player = null
    }

    resetDepth() {
        this.game.domContainer.style.zIndex = 'auto'
    }

    sendToBack() {
        this.game.domContainer.style.zIndex = -10
    }

    exitGame(showInterface = true) {
        this.interface.hideLoading()
        this.stop()

        if (showInterface) {
            this.interface.showInterface()
        }
    }

}
