import Plugin from '../Plugin'


export default class Get extends Plugin {

    constructor(network) {
        super(network)
        this.events = {
            'get_player': this.getPlayer,
            'get_characters': this.getCharacters
        }
    }

    getPlayer(args) {
        this.interface.main.playerCard.updatePlayer(args.penguin)
    }

    getCharacters(args){
        this.world.crumbs.characters = args.characters
    }

}
