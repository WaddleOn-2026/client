import BaseLoader from './BaseLoader'


export default class PuffleLoader extends BaseLoader {

    constructor(scene) {
        super(scene)

        this.baseURL = '/assets/media/pet/sprites/'
        this.keyPrefix = 'pet/sprites/'
    }

    normalizeTypeId(typeId) {
        const id = parseInt(typeId)

        if (!isNaN(id) && this.crumbs.pets && (id in this.crumbs.pets) && 'key' in this.crumbs.pets[id]) {
            return id
        }

        if (!isNaN(id) && id >= 750 && id <= 759) {
            const norm = id - 750
            if (this.crumbs.pets && (norm in this.crumbs.pets) && 'key' in this.crumbs.pets[norm]) {
                return norm
            }
        }

        return null
    }

    getPuffleName(typeId) {
        const id = this.normalizeTypeId(typeId)
        if (id === null) return null

        return this.crumbs.pets[id]?.key || null
    }

    getKey(typeId) {
        const name = this.getPuffleName(typeId)

        return super.getKey(name || typeId)
    }

    loadPuffle(typeId, callback) {
        const name = this.getPuffleName(typeId)
        if (!name) return callback()

        const key = this.getKey(typeId)

        if (this.checkComplete('json', key, () => {
            this.onFileComplete(key, callback)
        })) {
            return
        }

        this.multiatlas(key, `${name}.json`)
        this.start()
    }

    loadAdoptPuffle(name, callback) {
        const key = this.getKey(`adopt/${name}`)

        if (this.checkComplete('json', key, () => {
            this.onFileComplete(key, callback)
        })) {
            return
        }

        this.multiatlas(key, `adopt/${name}.json`)
        this.start()
    }

    loadRingAndShadow(penguin) {
        this.removeRingAndShadow(penguin)

        let shadow = penguin.room.add.image(62, 2, 'penguin_base', 'shadow_small')
        shadow.setScale(1.05)
        penguin.puffleShadow = shadow
        penguin.addAt(shadow, 0)

        let ring = penguin.room.add.image(62, 2.5, 'penguin_base', 'ring')
        ring.setScale(0.75)
        penguin.puffleRing = ring
        penguin.addAt(ring, 1)
    }

    removeRingAndShadow(penguin) {
        penguin.puffleShadow?.destroy()
        penguin.puffleRing?.destroy()

        penguin.puffleShadow = null
        penguin.puffleRing = null
    }

    onFileComplete(key, callback) {
        const exists = this.textureExists(key)
        if (!exists) return

        this.memory.register(key)

        callback(key)
    }

}