import Plugin from '../Plugin'


export default class Register extends Plugin {

    constructor(network) {
        super(network)
        this.events = {
            'register': this.register
        }
    }

    get createScene() {
        return null
    }

    register(args) {
        this.interface.hideLoading()

        if (args.success) {
            return this.scene.start('Servers', args)
        }

        window.location.href = '/register'
    }

    onRegisterError(message) {
        this.interface.prompt.showError(message, 'Okay', () => {
            this.interface.prompt.error.visible = false
        })
    }

}
