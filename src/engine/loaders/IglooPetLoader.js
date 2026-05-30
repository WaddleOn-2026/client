import BaseLoader from './BaseLoader'


export default class IglooPetLoader extends BaseLoader {

    constructor(scene) {
        super(scene)

        this.baseURL = '/assets/media/pet/igloo/'
        this.keyPrefix = 'pet/igloo/'
    }

    loadPet(typeId, callback) {
        if (!(typeId in this.crumbs.pets)) return

        const name = this.crumbs.pets[typeId].key
        const key = this.getKey(name)

        if (this.checkComplete('json', key, () => {
            this.onFileComplete(key, callback)
        })) {
            return
        }

        this.multiatlas(key, `${name}.json`)
        this.start()
    }

    onFileComplete(key, callback) {
        if (!this.textureExists(key)) {
            return
        }

        this.memory.register(key)

        callback(key)
    }

}
