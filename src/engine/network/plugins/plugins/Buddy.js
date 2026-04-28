import Plugin from '../Plugin'


export default class Buddy extends Plugin {

    constructor(network) {
        super(network)
        this.events = {
            'buddy_request': this.buddyRequest,
            'buddy_accept': this.buddyAccept,
            'buddy_remove': this.buddyRemove,
            'buddy_find': this.buddyFind,
            'buddy_search_result': this.buddySearchResult,
            'buddy_online': this.buddyOnline,
            'buddy_offline': this.buddyOffline
        }
    }

    buddyRequest(args) {
        if (!Array.isArray(this.network.buddyRequests)) {
            this.network.buddyRequests = []
        }

        const alreadyPending = this.network.buddyRequests.some(request => request?.id == args?.id)
        if (!alreadyPending && args?.id) {
            this.network.buddyRequests.push(args)
        }

        this.network.pendingRequestsNeedNotification = this.network.buddyRequests.length > 0

        // Keep HUD roster + pending list in sync immediately for real-time requests
        this.interface.buddies?.loadFriendsToDisney?.()
        this.interface.buddies?.syncDisneyPendingRequest(args)
        this.interface.buddies?.notifyDisneyFriendRequest(args)
    }

    buddyAccept(args) {
        let { requester, ...buddy } = args

        if (Array.isArray(this.network.buddyRequests)) {
            this.network.buddyRequests = this.network.buddyRequests.filter(request => request?.id != buddy?.id)
            this.network.pendingRequestsNeedNotification = this.network.buddyRequests.length > 0
        }

        this.interface.buddies?.removeDisneyPendingRequest(buddy.id)

        this.world.client.buddies.push(buddy)
        this.interface.updateBuddies()
        this.interface.buddies?.loadFriendsToDisney?.()

        if (args.online) {
            this.interface.buddies?.notifyDisneyFriendOnline(buddy)
        }
    }

    buddyRemove(args) {
        const removedSwid = args?.id?.toString?.()
        if (removedSwid) this.interface.buddies?.removeDisneyFriend(removedSwid)

        // Filter buddy out of list
        this.world.client.buddies = this.world.client.buddies.filter(obj => obj.id != args.id)
        this.interface.updateBuddies()
        this.interface.buddies?.loadFriendsToDisney?.()
    }

    buddyFind(args) {
        let username = this.interface.main.playerCard.username.text
        let id = this.interface.main.playerCard.id

        let name = this.getRoomName(args, id)

        this.interface.prompt.showWindow(`${username} ${this.getString(`${name}_find`)}`, 'single')
    }

    buddySearchResult(args) {
        this.interface.buddies?.onBuddySearchResult(args)
    }

    buddyOnline(args) {
        let buddy = this.world.client.buddies.find(obj => obj.id == args.id)
        if (!buddy) return

        buddy.online = true
        this.interface.buddies?.loadFriendsToDisney?.()

        if (this.interface.main.scene.isActive()) {
            this.interface.updateBuddies()
        }

        this.interface.buddies?.notifyDisneyFriendOnline(buddy)
    }

    buddyOffline(args) {
        let buddy = this.world.client.buddies.find(obj => obj.id == args.id)

        if (buddy) {
            buddy.online = false
            this.interface.updateBuddies()
            this.interface.buddies?.loadFriendsToDisney?.()
        }
    }

    getRoomName(args, userId) {
        if (!args.igloo && !args.game) {
            return this.crumbs.rooms[args.find].key
        }

        if (args.game) {
            return this.crumbs.games[args.find].key
        }

        let iglooUserId = args.find - this.crumbs.iglooIdOffset

        if (iglooUserId == userId) {
            return 'igloo_theirs'
        }

        if (iglooUserId == this.world.client.id) {
            return 'igloo_yours'
        }

        return 'igloo'
    }

}
