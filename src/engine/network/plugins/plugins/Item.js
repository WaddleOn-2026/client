import Plugin from '../Plugin'


export default class Item extends Plugin {

    constructor(network) {
        super(network)
        this.events = {
            'update_player': this.updatePlayer,
            'add_item': this.addItem,
            'remove_inventory_item': this.removeInventoryItem,
            'sync_inventory': this.syncInventory,
            'sync_coins': this.syncCoins
        }
    }

    get client() {
        return this.world.client
    }

    updatePlayer(args) {
        if (!this.world.room.isReady) {
            return this.world.room.updateWaiting(args.id, { [args.slot]: args.item })
        }

        this.world.room.penguins[args.id].update(args.item, args.slot)
    }

    addItem(args) {
        const item = parseInt(args.item)

        // If item already in inventory
        if (this.client.inventory[args.slot].includes(item)) return

        // Update player data
        this.client.coins = args.coins
        this.client.inventory[args.slot].push(item)
        this.client.inventory[args.slot].sort((a, b) => a - b)

        // Update player card
        this.interface.refreshPlayerCard()

        // Update catalog coins
        this.interface.updateCatalogCoins(args.coins)

        if (args.silent) {
            return
        }

        // Check no purchase popup
        const data = this.crumbs.items[item]
        if ('no_purchase_popup' in data && data.no_purchase_popup === 1) {
            return
        }

        // Show prompt
        let text = `${args.name}\nhas been added to your inventory.`
        this.interface.prompt.showWindow(text, 'single')
    }

    syncCoins(args) {
        const coins = Number(args.coins)

        if (!Number.isFinite(coins)) {
            return
        }

        this.client.coins = coins
        this.interface.updateCatalogCoins(coins)
        this.interface.refreshPlayerCard()
    }

    syncInventory(args) {
        const inventory = Array.isArray(args.inventory) ? args.inventory : []

        for (const slot of this.client.slots) {
            this.client.inventory[slot] = []
        }

        for (const rawItem of inventory) {
            const item = parseInt(rawItem)

            if (!(item in this.crumbs.items)) {
                continue
            }

            const type = this.crumbs.items[item].type
            const slot = this.client.slots[type - 1]

            this.client.inventory[slot].push(item)
        }

        for (const slot of this.client.slots) {
            this.client.inventory[slot].sort((a, b) => a - b)
        }

        this.unequipMissingItems()
        this.interface.refreshPlayerCard()
    }

    removeInventoryItem(args) {
        const item = parseInt(args.item)

        for (const slot of this.client.slots) {
            if (!this.client.inventory[slot]) {
                continue
            }

            this.client.inventory[slot] = this.client.inventory[slot].filter(id => id !== item)
        }

        this.unequipItem(item)
        this.interface.refreshPlayerCard()
    }

    unequipMissingItems() {
        for (const slot of this.client.slots) {
            const equipped = Number(this.client[slot]) || 0

            if (!equipped) {
                continue
            }

            const type = this.crumbs.items[equipped]?.type
            const inventorySlot = type ? this.client.slots[type - 1] : null
            const owned = inventorySlot && this.client.inventory[inventorySlot].includes(equipped)

            if (!owned) {
                this.unequipItem(equipped, slot)
            }
        }
    }

    unequipItem(item, equippedSlot = null) {
        const slots = equippedSlot ? [equippedSlot] : this.client.slots

        for (const slot of slots) {
            if (this.client[slot] != item) {
                continue
            }

            this.client[slot] = 0

            if (this.world.room.isReady && this.client.penguin) {
                this.client.penguin.update(0, slot)
            }
        }
    }

}
