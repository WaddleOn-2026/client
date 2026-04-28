import BaseScene from '@scenes/base/BaseScene'


const basePath = 'assets/media/flash/'
const gamesPath = `${basePath}games/`

const keys = [
    'getGamesPath',
    'getMyPlayer',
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
        this.gameRoomId = null
        this.gameSessionId = null
        this.pendingGameStart = null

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

                this.network.send('game_over', {
                    sessionId: this.gameSessionId,
                    roomId: this.gameRoomId,
                    coins: coins
                })
            },

            sendJoinLastRoom: () => {
                this.close()

                this.world.client.sendJoinLastRoom()
            },

            joinRoom: (roomId) => {
                this.close()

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

                if (!music) {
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

        this.playerStyle = {
            width: '100%',
            height: '100%',
            pointerEvents: 'auto'
        }

        this.container = this.add.dom(760, 480)
        this.container.visible = false

        if (data?.path) {
            this.bootGame(data.path, data.music, data.gameId)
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

    bootGame(path, music, gameRoomId) {
        this.path = `${gamesPath}${path}`
        this.music = music || 0
        this.gameRoomId = gameRoomId

        this.startGameSession()

        this.events.once('update', () => this.boot())
    }

    startGameSession() {
        this.gameSessionId = null

        if (this.pendingGameStart) {
            this.network.events.off('game_start', this.pendingGameStart)
        }

        this.pendingGameStart = (args) => {
            if (args.roomId !== this.gameRoomId) {
                return
            }

            this.gameSessionId = args.sessionId
            this.pendingGameStart = null
        }

        this.network.events.once('game_start', this.pendingGameStart)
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

        coins = Math.floor(coins)

        return coins >= 0 ? coins : null
    }

    boot() {
        const ruffle = window.RufflePlayer.newest()

        this.player = ruffle.createPlayer()
        this.container.setElement(this.player, this.playerStyle)

        this.player.load({
            url: `${basePath}boot.swf`,
            allowScriptAccess: true,
            menu: false,
            contextMenu: 'off',
            scale: 'noborder',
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
        this.gameRoomId = null
        this.gameSessionId = null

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

}
