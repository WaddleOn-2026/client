import Plugin from '../Plugin'


export default class Moderation extends Plugin {

    constructor(network) {
        super(network)

        this.events = {
            'moderation_disconnect': this.disconnect
        }
    }

    disconnect(args) {
        this.network.moderationDisconnect = true
        this.interface.prompt.showError(
            args.message || 'Banned:\nYour account has been suspended.',
            'Okay',
            () => window.location.reload()
        )
    }

}
