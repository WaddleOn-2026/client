/* START OF COMPILED CODE */

import BaseDynamicWidget from "../../../base/BaseDynamicWidget";
import Interactive from "../../../components/Interactive";
import Animation from "../../../components/Animation";
import Button from "../../../components/Button";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Binoculars extends BaseDynamicWidget {

    constructor(scene, x, y) {
        super(scene, x ?? 0, y ?? 0);

        // block
        const block = scene.add.rectangle(0, 0, 1520, 960);
        block.setOrigin(0, 0);
        block.isFilled = true;
        block.fillColor = 0;
        block.fillAlpha = 0;
        this.add(block);

        // bg
        const bg = scene.add.image(720, 483, "binoculars", "bg");
        this.add(bg);

        // water
        const water = scene.add.sprite(389, 433, "binoculars", "water/water0001");
        this.add(water);

        // water1
        const water1 = scene.add.sprite(359, 423, "binoculars", "water/water10001");
        this.add(water1);

        // water_1
        const water_1 = scene.add.sprite(496, 432, "binoculars", "water/water0001");
        this.add(water_1);

        // water_2
        const water_2 = scene.add.sprite(512, 419, "binoculars", "water/water0001");
        this.add(water_2);

        // water_3
        const water_3 = scene.add.sprite(497, 415, "binoculars", "water/water10001");
        this.add(water_3);

        // water_4
        const water_4 = scene.add.sprite(687, 419, "binoculars", "water/water0001");
        water_4.angle = 2;
        this.add(water_4);

        // water_5
        const water_5 = scene.add.sprite(749, 408, "binoculars", "water/water0001");
        water_5.angle = 2;
        this.add(water_5);

        // water_6
        const water_6 = scene.add.sprite(794, 415, "binoculars", "water/water10001");
        this.add(water_6);

        // water_7
        const water_7 = scene.add.sprite(953, 411, "binoculars", "water/water0001");
        water_7.angle = 3;
        this.add(water_7);

        // water_8
        const water_8 = scene.add.sprite(1010, 426, "binoculars", "water/water0001");
        water_8.angle = 3;
        this.add(water_8);

        // water_9
        const water_9 = scene.add.sprite(1044, 426, "binoculars", "water/water10001");
        this.add(water_9);

        // water_10
        const water_10 = scene.add.sprite(1167, 431, "binoculars", "water/water0001");
        water_10.angle = 7;
        this.add(water_10);

        // water_11
        const water_11 = scene.add.sprite(1275, 442, "binoculars", "water/water0001");
        water_11.angle = 7;
        this.add(water_11);

        // front
        const front = scene.add.image(754, 483, "binoculars", "front");
        this.add(front);

        // close
        const close = scene.add.image(1453, 64, "binoculars", "close");
        this.add(close);

        // block (components)
        new Interactive(block);

        // water_2 (components)
        const water_2Animation = new Animation(water_2);
        water_2Animation.key = "water/water";
        water_2Animation.end = 42;

        // water_3 (components)
        const water_3Animation = new Animation(water_3);
        water_3Animation.key = "water/water1";
        water_3Animation.end = 18;

        // water_6 (components)
        const water_6Animation = new Animation(water_6);
        water_6Animation.key = "water/water1";
        water_6Animation.end = 18;

        // close (components)
        const closeButton = new Button(close);
        closeButton.spriteName = "close";
        closeButton.callback = () => this.close();

        /* START-USER-CTR-CODE */

        water.play({ key: "water", startFrame: 27 });
        water1.play({ key: "water1", startFrame: 5 });
        water_1.play({ key: "water", startFrame: 41 });
        water_4.play({ key: "water", startFrame: 13 });
        water_5.play({ key: "water", startFrame: 21 });
        water_7.play({ key: "water", startFrame: 41 });
        water_8.play({ key: "water", startFrame: 31 });
        water_9.play({ key: "water1", startFrame: 17 });
        water_10.play({ key: "water", startFrame: 13 });
        water_11.play({ key: "water", startFrame: 21 });

        /* END-USER-CTR-CODE */
    }

    /* START-USER-CODE */
    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
