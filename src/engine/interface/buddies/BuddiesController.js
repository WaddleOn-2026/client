export default class BuddiesController {

	constructor(scene) {
		this.interface = scene
		this.network = this.interface.network
		this.pendingBuddySearch = null
		this.pendingDispatchObserver = null
	}

    get friends() {
		return window.Disney?.Friends
    }

	get world() {
		return this.interface.world
	}

	ensureDisneyHudVisible() {
		const hudNotification = this.friends?.UI?.HudNotification
		if (!hudNotification) return

		if (hudNotification.hudVisible !== true) this.friends.API?.hudVisibilityChanged?.(true)
	}

	styleDisneyHudNotification() {
		// Set default cursor on main HUD container
		const hudNotification = document.getElementById('D_F_HudNotification')
		if (hudNotification) {
			hudNotification.style.cursor = 'default'
		}

		// Set pointer cursor only on interactive child elements within HUD
		const interactiveElements = [
			'#D_F_HudNotifBubble',
			'#D_F_HudNotifCard',
			'#D_F_HudNotifAvatar',
			'#D_F_HudNotifBtns',
			'#D_F_HudNotifJump',
			'#D_F_HudNotifBtnJ',
			'#D_F_HudNotifClose',
		]

		interactiveElements.forEach((selector) => {
			const element = document.querySelector(selector)
			if (element) {
				element.style.cursor = 'pointer'
			}
		})
	}

	toggleFriendsSection() {
		this.loadFriendsToDisney()
		this.requestPendingDispatch()

		this.friends.UI?.toggleFriendsSection?.()
	}

	handleBridgeEvent(eventName, eventArgs = []) {
		const findPlayerEvent = this.friends.Event?.FIND_PLAYER
		if (eventName !== findPlayerEvent) return

		const username = eventArgs?.[0]
		this.handleFindPlayer(username)
	}

	connectDisneyFriendsEarly(userId, buddies = []) {
		const disneyFriendsApi = this.friends?.API
		if (!disneyFriendsApi) return

		disneyFriendsApi.connect(userId.toString())
		this.loadFriendsToDisney(buddies)
	}

	startBuddyRequestListener() {
		if (!this.friends?.Event) return

		this.friends.API.showPlayerCard = (swid) => {
			if (!this.friends?.Event) return
			this.friends.Event.updateListeners(this.friends.Event.SHOW_PLAYER_CARD, swid)
		}

		this.friends.Event.addListener(this.friends.Event.FIND_PLAYER, (name) => this.handleFindPlayer(name))
		this.friends.Event.addListener( this.friends.Event.SHOW_PLAYER_CARD, (swid) => this.handleShowPlayerCard(swid))

		this.requestPendingDispatch()
	}

	patchDisneyRosterHandlers() {
		const roster = this.friends?.activeUser?.roster
		if (!this.friends?.Event || !roster || !this.network) return

		roster.requestFriendship = (swid) => {
			const targetId = parseInt(swid, 10)
			if (!Number.isFinite(targetId)) return

			this.network.send('buddy_request', { id: targetId })
		}

		roster.acceptFriendship = (swid) => {
			const targetId = parseInt(swid, 10)
			if (!Number.isFinite(targetId)) return

			this.network.send('buddy_accept', { id: targetId })

			if (roster.pending?.[swid]) {
				delete roster.pending[swid]
			}

			if (Array.isArray(this.network.buddyRequests)) {
				this.network.buddyRequests = this.network.buddyRequests.filter(request => request?.id != targetId)
			}

			this.friends.Event.updateListeners(this.friends.Event.PENDING_REMOVE, swid)
		}

		roster.rejectFriendship = (swid) => {
			const targetId = parseInt(swid, 10)
			if (!Number.isFinite(targetId)) return

			this.network.send('buddy_reject', { id: targetId })

			if (roster.pending?.[swid]) {
				delete roster.pending[swid]
			}

			if (Array.isArray(this.network.buddyRequests)) {
				this.network.buddyRequests = this.network.buddyRequests.filter(request => request?.id != targetId)
			}

			this.friends.Event.updateListeners(this.friends.Event.PENDING_REMOVE, swid)
		}
	}

	handleShowPlayerCard(swid) {
		const friend = this.friends?.activeUser?.roster?.friends?.[swid]
		const username = friend?.name || 'Unknown'

		this.interface.showCard(parseInt(swid), username)
	}

	handleFindPlayer(username) {
		if (!this.friends?.API || !this.network) return

		this.pendingBuddySearch = username
		if (this.friends?.UI?.AddFriend) {
			this.friends.UI.AddFriend.searching = true
		}
		this.network.send('buddy_search', { username })
	}

	toggleLocalBestBuddy(id) {
		const buddyId = parseInt(id, 10)
		if (!Number.isFinite(buddyId)) return

		const list = this.world?.client?.buddies
		if (!Array.isArray(list)) return

		const buddy = list.find((entry) => entry?.id == buddyId)
		if (!buddy) return

		buddy.bestBuddy = !buddy.bestBuddy
	}

	onBuddySearchResult(result) {
		if (!this.friends?.API) return

		const id = result?.id || 0
		const name = result?.username || this.pendingBuddySearch || ''

		if (!id) {
			this.friends.Event.updateListeners(this.friends.Event.FIND_PLAYER_NOT_FOUND, this.pendingBuddySearch)
			this.finishAddFriendSearch()
			this.pendingBuddySearch = null
			return
		}

		const payload = { playerId: id, swid: id.toString(), name }
		if (this.friends?.UI?.AddFriend) this.friends.UI.AddFriend.searching = true
		if (this.friends.activeUser?.roster) {
			this.friends.API.foundPlayer(payload)
			this.patchDisneyRosterHandlers()
		} else {
			this.friends.Event.updateListeners(this.friends.Event.FOUND_PLAYER, payload)
		}

		this.finishAddFriendSearch()
		this.pendingBuddySearch = null
	}

	finishAddFriendSearch() {
		if (this.friends?.UI?.AddFriend) this.friends.UI.AddFriend.searching = false
		if (typeof window.$ === 'function') window.$('#D_F_AddFriendBusy').css('display', 'none')
	}

	loadFriendsToDisney(listArg = null) {
		if (!this.friends?.Event) return

		const onlineStatus = this.friends.Presence?.Status?.ONLINE || 'online'
		const offlineStatus = this.friends.Presence?.Status?.OFFLINE || 'offline'
		const list = Array.isArray(listArg) ? listArg : (Array.isArray(this.world?.client?.buddies) ? this.world.client.buddies : [])

		if (!this.friends.activeUser) this.friends.activeUser = {}
		if (!this.friends.activeUser.roster) this.friends.activeUser.roster = {}

		this.patchDisneyRosterHandlers()

		this.friends.activeUser.roster.friends = {}
		this.friends.activeUser.roster.pending = {}

		list.forEach(f => {
			if (!f || !f.id) return
			const groups = [f.bestBuddy ? 1 : 0]

			this.friends.activeUser.roster.friends[f.id] = {
				swid: f.id.toString(),
				name: f.username || '',
				weight: 1,
				groups,
				presence: {
					status: f.online ? onlineStatus : offlineStatus,
					id: f.id,
					location: {
						world: 'default',
						room: 'default'
					}
				}
			}
		})

		const pendingRequests = Array.isArray(this.network?.buddyRequests) ? this.network.buddyRequests : []
		pendingRequests.forEach(request => {
			if (!request?.id) return

			this.friends.activeUser.roster.pending[request.id] = {
				swid: request.id.toString(),
				name: request.username || '',
				safeChatName: request.username || '',
				presence: {
					status: this.friends.Presence?.Status?.PENDING || 'pending'
				}
			}
		})

		this.friends.Event.updateListeners(this.friends.Event.FRIENDS_NEW, this.friends.activeUser.roster.friends)
		this.friends.Event.updateListeners(this.friends.Event.FRIENDS_UPDATE, this.friends.activeUser.roster.friends)
		if (this.friends.UI?.Friends?.updateList) this.friends.UI.Friends.updateList(this.friends.activeUser.roster.friends)
		if (this.friends.UI?.Event?.FRIENDS_COUNT) this.friends.UI.Event.updateListeners(this.friends.UI.Event.FRIENDS_COUNT, list.length)

		this.patchDisneyRosterHandlers()
	}

	scheduleInitialDisneySync() {
		this.loadFriendsToDisney()
		this.requestPendingDispatch()
	}

	requestPendingDispatch() {
		const hasPendingToNotify = !!this.network?.pendingRequestsNeedNotification
		const pendingRequests = Array.isArray(this.network?.buddyRequests) ? this.network.buddyRequests : []

		if (!hasPendingToNotify || pendingRequests.length === 0) {
			this.stopPendingDispatchObserver()
			return
		}

		this.dispatchPendingRequestsFromAuth(pendingRequests)

		if (this.network?.pendingRequestsNeedNotification) {
			this.ensurePendingDispatchObserver()
		} else {
			this.stopPendingDispatchObserver()
		}
	}

	ensurePendingDispatchObserver() {
		if (this.pendingDispatchObserver) return
		if (typeof MutationObserver === 'undefined' || !document?.body) return

		this.pendingDispatchObserver = new MutationObserver(() => {
			const stillNeedsNotification = !!this.network?.pendingRequestsNeedNotification
			if (!stillNeedsNotification) {
				this.stopPendingDispatchObserver()
				return
			}

			const pendingRequests = Array.isArray(this.network?.buddyRequests) ? this.network.buddyRequests : []
			if (pendingRequests.length === 0) {
				this.stopPendingDispatchObserver()
				return
			}

			this.dispatchPendingRequestsFromAuth(pendingRequests)

			if (!this.network?.pendingRequestsNeedNotification) {
				this.stopPendingDispatchObserver()
			}
		})

		this.pendingDispatchObserver.observe(document.body, {
			childList: true,
			subtree: true,
		})
	}

	stopPendingDispatchObserver() {
		if (!this.pendingDispatchObserver) return
		this.pendingDispatchObserver.disconnect()
		this.pendingDispatchObserver = null
	}

	dispatchPendingRequestsFromAuth(pendingRequests) {
		const hudInitialized = Array.isArray(this.friends?.UI?.HudNotification?.notifyArrays)
		const hudElementReady = typeof window.$ !== 'function' || window.$('#D_F_HudNotification').length > 0
		const hudNotification = this.friends?.UI?.HudNotification
		const canDispatchPending = !!(
			this.friends?.Event?.updateListeners &&
			this.friends?.Event?.PENDING_UPDATE &&
			this.friends?.UI?.Pending?.update &&
			this.friends?.UI?.Event?.PENDINGS_UPDATED
		)

		if (!this.friends?.activeUser) this.friends.activeUser = {}
		if (!this.friends?.activeUser?.roster) this.friends.activeUser.roster = {}
		if (!this.friends?.activeUser?.roster?.pending) this.friends.activeUser.roster.pending = {}

		pendingRequests.forEach((request) => {
			if (!request?.id) return

			this.friends.activeUser.roster.pending[request.id] = {
				swid: request.id.toString(),
				name: request.username || '',
				safeChatName: request.username || '',
				presence: {
					status: this.friends?.Presence?.Status?.PENDING || 'pending'
				}
			}
		})

		if (canDispatchPending) {
			this.ensureDisneyHudVisible()

			if (hudNotification && pendingRequests.length > 1) {
				hudNotification.requestCount = pendingRequests.length
			}

			pendingRequests.forEach((request) => {
				const pendingItem = this.friends.activeUser?.roster?.pending?.[request.id]
				if (!pendingItem?.swid || !pendingItem?.name) return
				this.friends.Event.updateListeners(this.friends.Event.PENDING_UPDATE, pendingItem)
			})

			this.friends.UI?.HudNotification?.rescan?.()

			this.network.pendingRequestsNeedNotification = false
			this.network.syncPendingFromGameAuth = false
			this.stopPendingDispatchObserver()
			return
		}

		if (hudNotification?.notify && hudInitialized && hudElementReady) {
			this.ensureDisneyHudVisible()

			if (pendingRequests.length > 1) {
				hudNotification.requestCount = pendingRequests.length
			}

			for (const request of pendingRequests) {
				const swid = request?.id?.toString?.()
				const username = request?.username
				if (!swid || !username) continue

				hudNotification.notify(username, hudNotification.FRIEND_REQUEST, swid)
			}

			hudNotification.rescan?.()
			this.network.pendingRequestsNeedNotification = false
			this.network.syncPendingFromGameAuth = false
			this.stopPendingDispatchObserver()
		}
	}

	notifyDisneyFriendOnline(buddy) {
		const swid = buddy?.id?.toString?.()
		const username = buddy?.username
		if (!this.friends?.UI?.HudNotification?.notify || !swid || !username) return

		this.ensureDisneyHudVisible()
		this.friends.UI.HudNotification.notify(username, this.friends.UI.HudNotification.FRIEND_ONLINE, swid, { mobile: false })
	}

	notifyDisneyFriendRequest(request) {
		const hudNotification = this.friends?.UI?.HudNotification
		if (!hudNotification?.notify) return

		const pendingRequests = Array.isArray(this.network?.buddyRequests) ? this.network.buddyRequests : []
		this.ensureDisneyHudVisible()

		if (!Array.isArray(hudNotification.notifyArrays)) {
			this.dispatchPendingRequestsFromAuth(pendingRequests)
			return
		}

		if (pendingRequests.length >= 2) {
			hudNotification.requestCount = pendingRequests.length

			for (const pendingRequest of pendingRequests) {
				const pendingSwid = pendingRequest?.id?.toString?.()
				const pendingUsername = pendingRequest?.username
				if (!pendingSwid || !pendingUsername) continue

				hudNotification.notify(pendingUsername, hudNotification.FRIEND_REQUEST, pendingSwid)
			}

			hudNotification.rescan?.()
			return
		}

		const swid = request?.id?.toString?.()
		const username = request?.username
		if (!swid || !username) return

		hudNotification.notify(username, hudNotification.FRIEND_REQUEST, swid)
		hudNotification.rescan?.()
	}

	syncDisneyPendingRequest(request) {
		const swid = request?.id?.toString?.()
		const username = request?.username || ''

		if (!this.friends?.Event || !swid) return
		if (!this.friends.activeUser) this.friends.activeUser = {}
		if (!this.friends.activeUser.roster) this.friends.activeUser.roster = {}
		if (!this.friends.activeUser.roster.pending) this.friends.activeUser.roster.pending = {}

		const pendingItem = {
			swid,
			name: username,
			safeChatName: username,
			presence: {
				status: this.friends.Presence?.Status?.PENDING || 'pending'
			}
		}

		this.friends.activeUser.roster.pending[swid] = pendingItem
		this.friends.Event.updateListeners(this.friends.Event.PENDING_UPDATE, pendingItem)
	}

	removeDisneyPendingRequest(id) {
		const swid = id?.toString?.()
		if (!this.friends?.Event || !swid) return
		if (!this.friends.activeUser?.roster?.pending) return

		delete this.friends.activeUser.roster.pending[swid]
		this.friends.Event.updateListeners(this.friends.Event.PENDING_REMOVE, swid)
	}

	removeDisneyFriend(swid) {
		if (!this.friends?.Event || !swid) return

		const existingFriend = this.friends.activeUser?.roster?.friends?.[swid]
		const existingTile = this.friends.UI?.Friends?.getGroupIndexBySwid?.(swid)
		const groupIndex = Array.isArray(existingTile) ? existingTile[0] : -1
		const tileIndex = Array.isArray(existingTile) ? existingTile[1] : -1

		if (!existingFriend && groupIndex < 0) return
        
		if (this.friends.UI?.Friends?.removeFriend && groupIndex > -1 && tileIndex > -1 && this.friends.UI.Friends.groupArrays?.[groupIndex]) {
			this.friends.UI.Friends.removeFriend(swid)
		}

		if (this.friends.activeUser?.roster?.friends?.[swid]) {
			delete this.friends.activeUser.roster.friends[swid]
		}

		this.friends.Event.updateListeners(this.friends.Event.FRIENDS_REMOVE, swid)

		if (this.friends.activeUser?.roster?.friends) {
			this.friends.Event.updateListeners(this.friends.Event.FRIENDS_UPDATE, this.friends.activeUser.roster.friends)

			if (this.friends.UI?.Event?.FRIENDS_COUNT) {
				this.friends.UI.Event.updateListeners(this.friends.UI.Event.FRIENDS_COUNT, Object.keys(this.friends.activeUser.roster.friends).length)
			}
		}
	}
}
