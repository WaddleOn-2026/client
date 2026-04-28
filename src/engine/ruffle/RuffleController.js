import BaseScene from '@scenes/base/BaseScene'


const basePath = 'assets/media/flash/'
const gamesPath = `${basePath}games/`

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
        this.gameStartParams = {}
        this.loadGameStartTime = 0
        this.gameName = ''
        this.myStampsByIds = []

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
                return this.client.penguin.username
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

            sendGameOver: (obj) => {
                const coins = obj.coins ? obj.coins : obj[0] / 10
                this.network.send('game_over', { coins: this.as3 ? coins / 10 : coins })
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
            },

            getGameData: () => {
                return {
                    gameStartParams: this.gameStartParams,
                    gamePath: this.path,
                    isMusicMuted: this.soundManager?.muteMusic ?? false,
                    loadGameStartTime: this.loadGameStartTime,
                    gameName: this.gameName,
                    assetsPath: window.location.origin + "/assets/media/flash",
                    myStampsByIds: this.myStampsByIds,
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

        this.playerStyle = {
            width: '100%',
            height: '100%',
            pointerEvents: 'auto'
        }

        this.container = this.add.dom(760, 480)
        this.container.visible = false

        if (data?.path) {
            this.bootGame(data.path, data.music, data.as3)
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

    bootGame(path, music, as3 = false) {
        this.path = `${gamesPath}${path}`
        this.music = music || 0
        this.as3 = as3
        this.gameStartParams = {}
        this.loadGameStartTime = Date.now()
        this.gameName = path.split('/').pop()?.replace(/\.swf$/i, '') || ''

        this.events.once('update', () => this.boot())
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
        this.as3 = null
        this.gameStartParams = {}
        this.loadGameStartTime = 0
        this.gameName = ''
        this.myStampsByIds = []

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
