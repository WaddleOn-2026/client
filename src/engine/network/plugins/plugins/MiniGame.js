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

        // Table games (Find Four, Mancala) run inside normal rooms — stay put.
        // Dedicated game rooms (Sled, Sensei, etc.) load from crumbs.games.
        if (this.isDedicatedGameRoom()) {
            this.world.client.sendJoinLastRoom()
        }

        // Difference in coins = coins earned
        this.interface.prompt.showCoin(args.coins - this.world.client.coins)

        this.world.client.coins = args.coins

        this.interface.refreshPlayerCard()
        this.interface.updateCatalogCoins(args.coins)
    }

    isDedicatedGameRoom() {
        const roomId = this.world.room?.id

        return roomId != null && String(roomId) in this.crumbs.games
    }

}
