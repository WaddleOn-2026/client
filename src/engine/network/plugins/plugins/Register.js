import Plugin from '../Plugin'


export default class Register extends Plugin {

    constructor(network) {
        super(network)
        this.events = {
            'register': this.register
        }
    }

    get createScene() {
        return this.scene.getScene('Create')
    }

    register(args) {
        this.interface.hideLoading()

        if (args.success) {
            return this.scene.start('Servers', args)
        }

        let scene = this.scene.getScene('Create')

        scene.events.once('create', () => this.onRegisterError(args.message))
        this.scene.start('Create')
    }

    onRegisterError(message) {
        this.createScene.events.emit('hideinput')

        this.interface.prompt.showError(message, 'Okay', () => {
            this.createScene.events.emit('showinput')

            this.interface.prompt.error.visible = false
        })
    }

}
