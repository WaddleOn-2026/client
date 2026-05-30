import Plugin from '../Plugin'


export default class Login extends Plugin {

    constructor(network) {
        super(network)
        this.events = {
            'login': this.login,
            'game_auth': this.gameAuth
        }
    }

    get loginScene() {
        return this.scene.getScene('Login')
    }

    login(args) {
        this.interface.hideLoading()

        if (args.success) {
            if (!args.populations) {
                return this.onLoginError('Could not load server list. Please try again.')
            }

            return this.scene.start('Servers', args)
        }

        if (!this.network.lastLoginScene) {
            return this.scene.start('Login')
        }

        let scene = this.scene.getScene(this.network.lastLoginScene)

        scene.events.once('create', () => this.onLoginError(args.message))
        this.scene.start(this.network.lastLoginScene)
    }

    onLoginError(message) {
        this.loginScene.events.emit('hideinput')

        this.interface.prompt.showError(message, 'Okay', () => {
            this.loginScene.events.emit('showinput')

            this.interface.prompt.error.visible = false
        })
    }

    gameAuth(args) {
        if (args.token) {
            this.network.token = args.token
        }

        // HUD friend list configuration
        this.network.buddyRequests = Array.isArray(args.buddyRequests) ? args.buddyRequests : []
        this.network.pendingRequestsNeedNotification = this.network.buddyRequests.length > 0
        this.network.syncPendingFromGameAuth = this.network.pendingRequestsNeedNotification
        this.syncDisneyPendingAfterAuth()

        if (args.success) {
            this.network.send('join_server')
        }
    }

    syncDisneyPendingAfterAuth() {
        const pendingRequests = Array.isArray(this.network?.buddyRequests) ? this.network.buddyRequests : []
        const hasPendingRequests = pendingRequests.length > 0
        const shouldNotify = !!this.network?.pendingRequestsNeedNotification
        if (!hasPendingRequests || !shouldNotify) return

        this.interface.buddies?.dispatchPendingRequestsFromAuth?.(pendingRequests)
    }

}
