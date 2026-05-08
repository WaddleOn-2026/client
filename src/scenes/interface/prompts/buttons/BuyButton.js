import { Button } from '@components/components'
import BaseContainer from '@scenes/base/BaseContainer'

/* START OF COMPILED CODE */

export default class BuyButton extends BaseContainer {

    constructor(scene, x, y) {
        super(scene, x ?? 0, y ?? -17);

        /** @type {Phaser.GameObjects.Text} */
        this.item_cost;
        /** @type {number} */
        this._itemId = 0;


        // buy
        const buy = scene.add.image(0, 17, "prompt", "buy");
        this.add(buy);

        // item_cost
        const item_cost = scene.add.text(-65, 1, "", {});
        item_cost.text = "300";
        item_cost.setStyle({ "align": "center", "color": "#693300", "fixedWidth": 145, "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold", "shadow.offsetX": 1, "shadow.offsetY": 1, "shadow.color": "#FFFFCC", "shadow.blur": 1, "shadow.fill": true });
        this.add(item_cost);

        // buy (components)
        const buyButton = new Button(buy);
        buyButton.spriteName = "buy";
        buyButton.callback = () => this.showItem();
        buyButton.pixelPerfect = true;

        this.item_cost = item_cost;

        /* START-USER-CTR-CODE */

        this.scene.events.once('update', () => this.updateItemData());

        /* END-USER-CTR-CODE */
    }


    /* START-USER-CODE */

    get item() {
        return this.itemId;
    }

    set item(value) {
        this.itemId = value;
    }

    get itemId() {
        return this._itemId;
    }

    set itemId(value) {
        this._itemId = value;
        this.updateItemData();
    }

    updateItemData() {
        this.itemData = this.crumbs.items[this._itemId];
        this.item_cost.text = this.itemData.cost.toString();
    }

    showItem() {
        if (this.itemData.cost > this.world.client.coins) return this.interface.prompt.showNotEnoughCoins();
        this.interface.prompt.showItem(this._itemId);
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
