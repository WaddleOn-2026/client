import Plugin from '../Plugin'


export default class Pet extends Plugin {

    constructor(network) {
        super(network)

        this.events = {
            'adopt_pet': this.adoptPet,
            'adopt_pet_anim': this.adoptPetAnim,
            'get_pets': this.getPets,
            'pet_move': this.petMove,
            'pet_play': this.petPlay,
            'pet_rest': this.petRest,
            'pet_feed': this.petFeed,
            'pet_bath': this.petBath,
            'pet_gum': this.petGum,
            'pet_cookie': this.petCookie,
            'pet_frame': this.petFrame,
            'update_pets': this.updatePets,
            'pet_start_walk': this.petStartWalk,
            'pet_stop_walk': this.petStopWalk
        }
    }

    get isIglooReady() {
        return this.world.room.isReady && this.world.room.isIgloo
    }

    get pets() {
        return this.isIglooReady ? this.world.room.pets : {}
    }

    petAvailable(id) {
        return id in this.pets
    }

    adoptPet(args) {
        // Update player data
        this.world.client.coins = args.coins
        this.world.client.pets.push(args.id)

        // Update player card
        this.interface.refreshPlayerCard()

        // Update catalog coins
        this.interface.updateCatalogCoins(args.coins)

        this.interface.prompt.showWindow(this.getString('adopt_pet_done'), 'single', () => {
            this.interface.prompt.window.close()
            this.playAdoptAnimation(args.typeId, args.id, this.world.client.id)
        })
    }

    adoptPetAnim(args) {
        if (!args.userId || !args.typeId) return
        if (args.userId === this.world.client.id) return

        this.playAdoptAnimation(args.typeId, args.id, args.userId)
    }

    playAdoptAnimation(typeId, petId = null, userId = null) {
        const scene = this.interface.main
        const loader = this.world.puffleLoader
        const isLocalPlayer = !userId || userId === this.world.client.id
        const penguin = isLocalPlayer ? this.world.client.penguin : this.world.room.penguins[userId]
        const atlasName = this.world.crumbs.pets[typeId].key || null
        if (!scene || !loader || !atlasName) return
        if (isLocalPlayer) this.world.client.setMovementLocked(true)

        let adoptAtlasKey = null
        let adoptAtlasReady = false
        let puffleSpriteReady = false
        let adoptStarted = false

        if (penguin?.equipped?.puffle?.sprite) penguin.removeItem('puffle')

        const unlockMovement = () => {
            if (isLocalPlayer) {
                this.world.client.setMovementLocked(false)
            }
        }

        const startAdoptAnimation = () => {
            if (adoptStarted || !adoptAtlasReady || !puffleSpriteReady || !adoptAtlasKey) return
            adoptStarted = true

            const animationKey = `${adoptAtlasKey}_adopt`
            const texture = scene.textures.get(adoptAtlasKey)
            const frameNames = texture.getFrameNames().filter(frameName => frameName !== '__BASE').sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
            if (!scene.anims.exists(animationKey)) {
                scene.anims.create({
                    key: animationKey,
                    frames: frameNames.map(frame => ({ key: adoptAtlasKey, frame })),
                    frameRate: 24,
                    repeat: 0
                })
            }

            const adoptSprite = scene.add.sprite(penguin.x, penguin.y, adoptAtlasKey)
            adoptSprite.once(Phaser.Animations.Events.ANIMATION_COMPLETE, () => {
                adoptSprite.destroy()
                penguin?.update(typeId, 'puffle')

                if (isLocalPlayer && petId && this.world.client?.startWalkingPet) {
                    this.world.client.startWalkingPet(petId)
                }

                unlockMovement()
            })

            adoptSprite.play(animationKey)
        }

        loader.loadPuffle(typeId, () => {
            puffleSpriteReady = true
            startAdoptAnimation()
        })

        loader.loadAdoptPuffle(atlasName, (key) => {
            adoptAtlasKey = key
            adoptAtlasReady = true
            startAdoptAnimation()
        })
    }

    getPets(args) {
        if (this.isIglooReady) {
            this.world.room.loadPets(args.pets)
        }
    }

    petMove(args) {
        if (this.petAvailable(args.id)) {
            this.pets[args.id].move(args)
        }
    }

    petPlay(args) {
        if (this.petAvailable(args.id)) {
            this.pets[args.id].startPlay(args.playType)
            this.pets[args.id].updateStats(args.energy, args.health, args.rest)
        }
    }

    petRest(args) {
        if (this.petAvailable(args.id)) {
            this.pets[args.id].startRest()
            this.pets[args.id].updateStats(args.energy, args.health, args.rest)
        }
    }

    petFeed(args) {
        if (this.petAvailable(args.id)) {
            this.pets[args.id].startFeed()
            this.pets[args.id].updateStats(args.energy, args.health, args.rest)
        }
    }

    petBath(args) {
        if (this.petAvailable(args.id)) {
            this.pets[args.id].startBath()
            this.pets[args.id].updateStats(args.energy, args.health, args.rest)
        }
    }

    petGum(args) {
        if (this.petAvailable(args.id)) {
            this.pets[args.id].startGum()
            this.pets[args.id].updateStats(args.energy, args.health, args.rest)
        }
    }

    petCookie(args) {
        if (this.petAvailable(args.id)) {
            this.pets[args.id].startCookie()
            this.pets[args.id].updateStats(args.energy, args.health, args.rest)
        }
    }

    petFrame(args) {
        if (this.petAvailable(args.id)) {
            this.pets[args.id].startFrame(args.frame)
        }
    }

    updatePets(args) {
        args.updates.forEach(update => {
            if (this.petAvailable(update.id)) {
                this.pets[update.id].updateStats(update.energy, update.health, update.rest)
            }
        })
    }

    petStartWalk(args) {
        if (this.petAvailable(args.petId)) {
            this.pets[args.petId].startWalk()
        }
    }

    petStopWalk(args) {
        if (this.petAvailable(args.petId)) {
            this.pets[args.petId].stopWalk()
        }
    }

}
