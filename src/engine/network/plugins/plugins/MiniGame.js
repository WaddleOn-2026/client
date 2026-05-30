import Plugin from '../Plugin'


export default class MiniGame extends Plugin {

    constructor(network) {
        super(network)
        this.events = {
            'game_over': this.gameOver
        }
    }

    gameOver(args) {
        if (this.world.client.activeSeat) {
            this.world.events.once('leftseat', () => this.gameOver(args))
            return
        }

        const earned = args.coins - this.world.client.coins
        const flashGameId = this.world.activeFlashGameId

        this.world.client.coins = args.coins
        this.interface.refreshPlayerCard()
        this.interface.updateCatalogCoins(args.coins)

        // Flash games (Ice Fishing, etc.) run inside the Ruffle scene.
        // Tear down the player and return to the last room first, then show
        // the coin prompt over the room so it never gets stuck behind Ruffle.
        if (flashGameId != null) {
            this.world.activeFlashGameId = null

            if (this.scene.isActive('RuffleController')) {
                this.scene.getScene('RuffleController').exitGame(false)
            }

            this.world.client.sendJoinLastRoom()

            if (earned > 0) {
                this.interface.prompt.showCoin(earned)
            }

            return
        }

        // Table games (Find Four, Mancala) run inside normal rooms — stay put.
        // Dedicated game rooms (Sled, Sensei, etc.) load from crumbs.games.
        if (this.isDedicatedGameRoom()) {
            this.world.client.sendJoinLastRoom()
        }

        this.interface.prompt.showCoin(earned)
    }

    isDedicatedGameRoom() {
        const roomId = this.world.room?.id

        return roomId != null && String(roomId) in this.crumbs.games
    }

}
