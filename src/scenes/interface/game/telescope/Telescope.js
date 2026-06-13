/* START OF COMPILED CODE */

import BaseDynamicWidget from "../../../base/BaseDynamicWidget";
import Interactive from "../../../components/Interactive";
import Animation from "../../../components/Animation";
import Button from "../../../components/Button";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Telescope extends BaseDynamicWidget {

    constructor(scene, x, y) {
        super(scene, x ?? 0, y ?? 0);

        /** @type {Phaser.GameObjects.Sprite[]} */
        this.water_effects;


        // block
        const block = scene.add.rectangle(0, 0, 1520, 960);
        block.setOrigin(0, 0);
        block.isFilled = true;
        block.fillColor = 0;
        block.fillAlpha = 0;
        this.add(block);

        // bg
        const bg = scene.add.image(760, 454, "telescope", "bg");
        this.add(bg);

        // water
        const water = scene.add.sprite(753, 375, "telescope", "water/water0001");
        water.visible = false;
        this.add(water);

        // front
        const front = scene.add.image(760, 480, "telescope", "front");
        this.add(front);

        // close
        const close = scene.add.image(1162, 107, "telescope", "close");
        this.add(close);

        // lists
        const water_effects = [water];

        // block (components)
        new Interactive(block);

        // water (components)
        const waterAnimation = new Animation(water);
        waterAnimation.key = "water/water";
        waterAnimation.end = 75;

        // close (components)
        const closeButton = new Button(close);
        closeButton.spriteName = "close";
        closeButton.callback = () => this.close();

        this.water_effects = water_effects;

        /* START-USER-CTR-CODE */
        /* END-USER-CTR-CODE */
    }


    /* START-USER-CODE */
    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
