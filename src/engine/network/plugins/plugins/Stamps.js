import Plugin from '../Plugin'


export default class Stamps extends Plugin {

    constructor(network) {
        super(network)
        this.events = {
            'stamp_earned': this.stampEarned
        }
    }

    stampEarned(args) {
        if (this.interface.hasStamp(args.id)) {
            return
        }

        if (args.showPrompt) {
            this.interface.main.stampPrompt.stampEarned(args.id)
        }

        this.world.client.stamps.push(args.id)
    }

}
