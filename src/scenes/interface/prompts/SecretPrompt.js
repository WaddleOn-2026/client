import BaseContainer from '@scenes/base/BaseContainer'
import PromptIcon from '@scenes/interface/prompts/icon/PromptIcon'
import { Interactive, Button, SimpleButton } from "@components/components";

/* START OF COMPILED CODE */

export default class SecretPrompt extends BaseContainer {

    constructor(scene, x, y) {
        super(scene, x ?? 760, y ?? 480);

        /** @type {PromptIcon} */
        this.promptIcon;
        /** @type {Phaser.GameObjects.Text} */
        this.item_name;
        /** @type {Phaser.GameObjects.Image} */
        this.buyButton;
        /** @type {Phaser.GameObjects.Text} */
        this.item_cost;
        /** @type {number} */
        this.itemId = 0;


        this.visible = false;

        // block
        const block = scene.add.rectangle(0, 0, 1520, 960);
        block.isFilled = true;
        block.fillColor = 0;
        block.fillAlpha = 0.2;
        this.add(block);

        // secret_bg
        const secret_bg = scene.add.image(0, 0, "prompt", "secret_bg");
        this.add(secret_bg);

        // promptIcon
        const promptIcon = new PromptIcon(scene, -10, -35);
        this.add(promptIcon);

        // item_name
        const item_name = scene.add.text(-220, 72, "", {});
        item_name.text = "Microphone";
        item_name.setStyle({ "align": "center", "color": "#000000ff", "fixedWidth": 420, "fontFamily": "Burbank Small", "fontSize": "25px", "fontStyle": "bold" });
        this.add(item_name);

        // buyButton
        const buyButton = scene.add.image(-18, 131, "prompt", "buy");
        this.add(buyButton);

        // item_cost
        const item_cost = scene.add.text(-83, 115, "", {});
        item_cost.text = "300";
        item_cost.setStyle({ "align": "center", "color": "#693300", "fixedWidth": 145, "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold", "shadow.offsetX": 1, "shadow.offsetY": 1, "shadow.color": "#FFFFCC", "shadow.blur": 1, "shadow.fill": true });
        this.add(item_cost);

        // close
        const close = scene.add.image(245, -260, "prompt", "close");
        this.add(close);

        // block (components)
        new Interactive(block);

        // secret_bg (components)
        const secret_bgSimpleButton = new SimpleButton(secret_bg);
        secret_bgSimpleButton.callback = () => this.close();
        secret_bgSimpleButton.pixelPerfect = true;

        // buyButton (components)
        const buyButtonButton = new Button(buyButton);
        buyButtonButton.spriteName = "buy";

        // close (components)
        const closeSimpleButton = new SimpleButton(close);
        closeSimpleButton.callback = () => this.close();
        closeSimpleButton.pixelPerfect = true;

        this.promptIcon = promptIcon;
        this.item_name = item_name;
        this.buyButton = buyButton;
        this.item_cost = item_cost;

        /* START-USER-CTR-CODE */

        this.buyButtonComponent = buyButtonButton;

        /* END-USER-CTR-CODE */
    }


    /* START-USER-CODE */

    show(name, itemId, cost, loadConfig = {}, callback = () => this.close()) {
        this.item_name.text = name
        this.item_cost.text = cost.toString()
        this.buyButtonComponent.callback = () => this.promptItem(itemId);

        this.callback = callback

        super.show()

        this.promptIcon.loadIcon(loadConfig)
    }

    close() {
        this.promptIcon.reset()

        super.close()
    }

    promptItem(itemId) {
        const item = this.crumbs.items[itemId];
        if (item.cost > this.world.client.coins) return this.interface.prompt.showNotEnoughCoins();
        this.interface.prompt.showItem(itemId);
    }

    showItem(id) {
        const data = this.crumbs.items[id]
        if (!data) return

        const loadConfig = {
            key: `clothing/icon/240/${id}`,
            url: `/assets/media/clothing/icon/240/${id}.png`
        }

        this.show(data.name, id, data.cost, loadConfig, () => this.sendAddItem(id))
    }

    showFurniture(id) {
        const data = this.crumbs.furniture[id]
        if (!data) return

        const loadConfig = {
            key: `furniture/icon/@5x/${id}`,
            url: `/assets/media/furniture/icon/@5x/${id}.png`,
            scale: 0.65
        }

        this.show(data.name, id, data.cost, loadConfig, () => this.sendAddFurniture(id))
    }

    noCallback() {
        this.close()
    }

    send(action, args) {
        this.network.send(action, args)
        this.close()
    }

    sendAddItem(id) {
        this.send('add_item', { item: id })
    }

    sendAddFurniture(id) {
        this.send('add_furniture', { furniture: id })
    }

    inventoryIncludes(item) {
        return Object.values(this.world.client.inventory).flat().includes(item)
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
