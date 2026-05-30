export default class RoomManager {

    constructor(scene) {
        this.scene = scene

        this.crumbs = scene.crumbs

        this.loadId = 0
        this.room = null
    }

    joinRoom(roomId, users) {
        const { key, path } = this.crumbs.rooms[roomId]

        this.loadScene(key, `rooms/${path}`, { id: roomId, users })
    }

    joinIgloo(args) {
        const { key, path } = this.crumbs.igloos[args.type]

        this.loadScene(key, `igloos/${path}`, args)
    }

    joinGameRoom(gameId) {
        const { key, path, music, as3 } = this.crumbs.games[gameId]

        if (path.endsWith('.swf')) {
            this.addFlashGame(gameId, path, music, as3)
            return
        }

        this.loadScene(key, `games/${path}`, { id: gameId })
    }

    async loadScene(key, path, data = {}) {
        this.removeCurrent()

        const loadId = ++this.loadId

        const sceneClass = await this.loadSceneClass(path)

        if (sceneClass && loadId === this.loadId) {
            this.addRoom(key, sceneClass, data)
        }
    }

    addRoom(key, scene, data) {
        this.room = this.scene.scene.add(key, scene, true, data)
    }

    addFlashGame(gameId, path, music, as3) {
        this.removeCurrent()

        this.scene.activeFlashGameId = gameId

        const ruffle = this.scene.ruffle

        if (ruffle.scene.isActive()) {
            ruffle.bootGame(path, music, as3, gameId)
        } else {
            this.scene.scene.run('RuffleController', { path, music, as3, gameId })
        }
    }

    removeCurrent() {
        this.removeRoom()
        this.removeGame()
    }

    removeRoom() {
        this.room?.stop()
        this.room = null
    }

    removeGame() {
        this.scene.activeFlashGameId = null
        this.scene.ruffle.stop()
    }

    async loadSceneClass(path) {
        try {
            const sceneClass = (await import(
                /* webpackInclude: /\.js$/ */
                `@scenes/${path}`
            )).default

            return sceneClass

        } catch (error) {
            console.error(error)

            return null
        }
    }

}
