import PathEngine from './pathfinding/PathEngine'
import WorldStampListener from './WorldStampListener'

export default class ClientController {

    constructor(world, args) {
        this.world = world

        this.interface = world.interface
        this.network = world.network
        this.crumbs = world.crumbs

        this.getString = world.getString

        // Assign user attributes
        let { user, ...attributes } = args
        Object.assign(this, attributes)

        this.id = user.id
        this.joinTime = user.joinTime
        this.agentStatus = user.agentStatus

        this.connectDisneyFriendsEarly()

        this.iglooOpen = false

        this.lastRoom
        this.activeSeat
        this.lastSledId
        this.tablePromptSuppressed = false

        // Item inventory
        this.slots = ['color', 'head', 'face', 'neck', 'body', 'hand', 'feet', 'flag', 'photo', 'award']
        this.inventory = this.initInventory()

        this.sortPostcards()

        // Reference to ClientPenguin object
        this.penguin

        // If expecting emote key combo
        this.emoteKeyPressed = false

        // Input
        this.keys = this.crumbs.quick_keys.keys
        this.emotes = this.crumbs.quick_keys.emotes

        this.keyActions = {
            'send_frame': (id) => this.sendFrame(id),
            'send_wave': () => this.sendFrame(25, false),
            'send_sit': () => this.sendSit(this.input.mousePointer),

            'show_crosshair': () => this.showCrosshair(),

            'emote_key': () => this.emoteKeyPressed = true,
            'send_emote': (id) => this.sendEmote(id),
            'send_safe': (id) => this.sendSafe(id),
            'send_joke': () => this.sendJoke()
        }

        this.lockRotation = false
        this.movementLocked = false
        this.lastDisneyPointerDown = false

        this.input.on('pointermove', (pointer) => this.onPointerMove(pointer))

        this.input.keyboard.on('keydown', (event) => this.onKeyDown(event))

        // Listen for HUD pointer events to prevent movement blocking
        document.addEventListener('disneyUIPointerDown', (e) => {
            this.lastDisneyPointerDown = e.detail?.isDisneyClick || false
        }, true)

        this.worldStampListener = new WorldStampListener(this.world, this)
    }

    connectDisneyFriendsEarly() {
        this.interface.buddies?.connectDisneyFriendsEarly(this.id, this.buddies)
    }

    get isTweening() {
        return this.penguin.isTweening
    }

    get visible() {
        return this.penguin.visible
    }

    get input() {
        return this.interface.main.input
    }

    get isModerator() {
        return this.rank > 1
    }

    get isTourGuide() {
        return this.inventory.head.includes(428)
    }

    get isSecretAgent() {
        return this.inventory.award.includes(800)
    }

    get daysOld() {
        const oneDay = 1000 * 60 * 60 * 24
        const timeDiff = Date.now() - Date.parse(this.joinTime)

        return Math.round(timeDiff / oneDay)
    }

    get mailCount() {
        return this.postcards.length
    }

    get unreadMailCount() {
        return this.postcards.filter(postcard => !postcard.hasRead).length
    }

    get camera() {
        return this.penguin.scene.cameras.main
    }

    cameraX(x) {
        return x + this.camera.scrollX
    }

    cameraY(y) {
        return y + this.camera.scrollY
    }

    initInventory() {
         // Generates object from slots in format: { color: [], head: [], ... }
        let inventory = Object.fromEntries(this.slots.map(slot => [slot, []]))

        // Assigns inventory list to slots
        for (let item of this.inventory) {
            item = parseInt(item)

            if (!(item in this.crumbs.items)) {
                continue
            }

            let type = this.crumbs.items[item].type
            let slot = this.slots[type - 1]

            inventory[slot].push(item)
        }

        return inventory
    }

    onPointerMove(pointer) {
        if (this.interface.main.crosshair?.visible) {
            this.interface.main.onCrosshairMove(pointer)
        }

        if (!this.visible || this.isTweening || this.lockRotation) {
            return
        }

        this.penguin.rotate(this.cameraX(pointer.x), this.cameraY(pointer.y))
    }

    onPointerUp(pointer, target) {
        if (pointer.button != 0 || !this.visible || this.activeSeat || this.movementLocked) {
            return
        }

        // Don't move if clicking on HUD elements
        if (this.lastDisneyPointerDown) {
            this.lastDisneyPointerDown = false
            return
        }

        // Block movement when clicking a button
        if (target[0] && target[0].isButton) {
            return
        }

        this.sendMove(this.cameraX(pointer.x), this.cameraY(pointer.y))
    }

    onKeyDown(event) {
        const activeElement = document.activeElement

        if (activeElement) {
            const tagName = activeElement.tagName?.toLowerCase?.() || ''
            const isEditable = activeElement.isContentEditable || ['input', 'textarea', 'select', 'button'].includes(tagName)
            const isDisneyUi = activeElement.closest?.('#D_F') || activeElement.closest?.('#D_F_AddFriendPanel') || activeElement.closest?.('#D_F_FriendSection')

            if (isEditable || isDisneyUi) {
                return
            }
        }

        let key = event.key.toLowerCase()

        if (this.emoteKeyPressed) {
            this.processEmote(key)
        } else {
            this.processKey(key)
        }
    }

    processEmote(key) {
        this.emoteKeyPressed = false

        if (key in this.emotes) {
            this.sendEmote(this.emotes[key])
        }
    }

    processKey(key) {
        if (key in this.keys) {
            let k = this.keys[key]

            this.keyActions[k.action](k.value || null)
        }
    }

    sendMove(x, y, frame = null) {
        if (!this.visible || this.movementLocked) {
            return
        }

        this.penguin.move(x, y, frame)
    }

    setMovementLocked(locked) {
        this.movementLocked = locked
    }

    sendFrame(frame, set = true) {
        if (!this.visible || this.isTweening) {
             return
        }

        this.lockRotation = true

        this.penguin.playFrame(frame, set)

        this.world.stampEvents.emit('user changesFrame', { x: this.penguin.x, y: this.penguin.y, frame: frame, set: set })
        this.world.stampEvents.emit('user playerAction', { x: this.penguin.x, y: this.penguin.y, frame: frame, set: set })

        this.network.send('send_frame', { set: set, frame: frame })
    }

    sendSit(pointer) {
        if (!this.visible || this.isTweening) {
            return
        }

        this.lockRotation = true

        this.penguin.sit(this.cameraX(pointer.x), this.cameraY(pointer.y))
    }

    sendSnowball(x, y) {
        if (!this.visible || this.isTweening) {
            return
        }

        this.lockRotation = true

        this.interface.main.snowballFactory.throwBall(this.id, this.cameraX(x), this.cameraY(y))
        this.network.send('snowball', { x: this.cameraX(x), y: this.cameraY(y) })
    }

    sendEmote(emote) {
        if (!this.visible) {
            return
        }

        this.interface.showEmoteBalloon(this.id, emote)
        this.network.send('send_emote', { emote: emote })
        
        this.world.stampEvents.emit('user sendEmote', { emoteID: emote })
    }

    sendSafe(safe) {
        if (!this.visible) {
            return
        }

        let message = this.interface.main.safe.safeMessagesMap[safe]

        this.interface.showTextBalloon(this.id, message)
        this.network.send('send_safe', { safe: safe })
    }

    sendJoke() {
        const randomJokeId = Phaser.Math.Between(0, this.crumbs.jokes.length - 1)

        this.interface.showTextBalloon(this.id, this.crumbs.jokes[randomJokeId], false)
        this.network.send('send_joke', { joke: randomJokeId })
    }

    sendTour() {
        if (this.penguin.equipped.head.id !== 428) {
            this.interface.prompt.showError('Sorry, you must wear the tour guide\nhat to use this feature')
            return
        }

        const roomName = this.world.room.key.toLowerCase()

        if (roomName in this.crumbs.tour_messages) {
            const roomId = this.world.room.id

            this.interface.showTourMessage(this.id, roomId)
            this.network.send('send_tour', { roomId })
        }
    }

    showCrosshair() {
        if (!this.visible || !this.interface.main) {
            return
        }

        this.interface.main.onSnowballClick()
    }

    sendJoinRoom(id, name, x = 0, y = 0, randomRange = 40) {
        if (this.activeSeat) {
            return this.interface.prompt.showError('Please exit your game before leaving the room')
        }

        this.interface.showLoading(this.getString('joining', name))

        this.lockRotation = false

        let random = PathEngine.getRandomPos(x, y, randomRange)
        this.network.send('join_room', { room: id, x: random.x, y: random.y })
    }

    sendJoinLastRoom() {
        if (this.world.room && this.world.lastRoom === this.world.room.id) {
            return
        }

        if (this.world.lastRoom) {
            const room = this.crumbs.rooms[this.world.lastRoom]

            if (room) {
                return this.sendJoinRoom(this.world.lastRoom, room.key, room.x, room.y, 80)
            }
        }

        const spawn = this.getSpawnRoom()

        if (spawn) {
            this.sendJoinRoom(spawn.id, spawn.key, spawn.x, spawn.y, 80)
        }
    }

    getSpawnRoom() {
        const rooms = Object.entries(this.crumbs.rooms)

        const spawnRoom = rooms.find(([, room]) => room.spawn && !room.game)

        if (spawnRoom) {
            return { id: Number(spawnRoom[0]), ...spawnRoom[1] }
        }

        const town = rooms.find(([, room]) => room.key === 'town' && !room.game)

        if (town) {
            return { id: Number(town[0]), ...town[1] }
        }

        return null
    }

    sendJoinIgloo(id) {
        if (this.world.room.isIgloo && this.world.room.id == id) {
            return
        }

        if (this.activeSeat) {
            return this.interface.prompt.showError('Please exit your game before leaving the room')
        }

        this.interface.showLoading(this.getString('joining', 'igloo'))

        this.lockRotation = false

        this.network.send('join_igloo', { igloo: id, x: 0, y: 0 })
    }

    sendJoinGame(id) {
        if (this.activeSeat) {
            return this.interface.prompt.showError('Please exit your game before leaving the room')
        }

        this.network.send('join_room', { room: id, x: 0, y: 0 })
    }

    sendJoinTable(id) {
        this.network.send('join_table', { table: id })
    }

    sendMoveToSeat(id, seat, type = 'table') {
        let container

        switch (type) {
            case 'table':
                container = this.world.room.getTable(id)
                break
            case 'waddle':
                container = this.world.room.getWaddle(id)
                break
        }

        if (!container) {
            return
        }

        seat = container[`seat${seat}`]

        if (seat) {
            this.activeSeat = seat

            let pos = this.getSeatWorldPos(seat)
            this.sendMove(pos.x, pos.y, seat.sitFrame)
        } else {
            this.activeSeat = true
        }
    }

    sendLeaveSeat() {
        if (!this.activeSeat) {
            return
        }

        let done = this.activeSeat.donePoint

        if (done) {
            this.suppressTablePrompt(4000)
            let pos = this.getSeatWorldPos(done)
            this.sendMove(pos.x, pos.y)
        }

        this.activeSeat = null
        this.world.events.emit('leftseat')
    }

    suppressTablePrompt(duration = 4000) {
        this.tablePromptSuppressed = true

        this.world.time.delayedCall(duration, () => {
            this.tablePromptSuppressed = false
        })
    }

    getSeatWorldPos(seat) {
        let matrix = seat.getWorldTransformMatrix()

        return {
            x: matrix.getX(0, 0),
            y: matrix.getY(0, 0)
        }
    }

    addPostcard(postcard) {
        this.postcards.push(postcard)

        this.refreshPostcards()
    }

    /**
     * Sort by newest first.
     */
    sortPostcards() {
        this.postcards.sort((a, b) => new Date(b.sendDate) - new Date(a.sendDate))
    }

    filterPostcards(filter) {
        this.postcards = this.postcards.filter(postcard => filter(postcard))

        this.refreshPostcards()
    }

    refreshPostcards() {
        this.sortPostcards()

        if (this.interface.main.mail?.visible) {
            // Read mail before updating count
            this.interface.main.mail.goToFirstPage()
        }

        this.interface.main.updateMailCount()
    }

    startWalkingPet(petId) {
        this.network.send('pet_start_walk', { id: petId })
    }

}
