import RoomScene from '../RoomScene'

import { MoveTo, SimpleButton, ShowHint, Animation } from '@components/components'


/* START OF COMPILED CODE */

export default class Berg extends RoomScene {

    constructor() {
        super("Berg");

        /** @type {Phaser.GameObjects.Sprite} */
        this.aqua;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            "aqua": () => this.triggerGame(916)
        }

        this.music = "584"

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("berg-pack", "assets/media/rooms/berg/berg-pack.json");
    }

    /** @returns {void} */
    _create() {

        // bg
        const bg = this.add.image(-16, -95, "berg", "bg");
        bg.setOrigin(0, 0);

        // water1
        const water1 = this.add.sprite(345, 295, "berg", "water/water10001");

        // water
        const water = this.add.sprite(359, 304, "berg", "water/water0001");

        // water_1
        const water_1 = this.add.sprite(440, 291, "berg", "water/water10001");

        // water_2
        const water_2 = this.add.sprite(497, 303, "berg", "water/water0001");

        // water_3
        const water_3 = this.add.sprite(525, 281, "berg", "water/water10001");

        // water_4
        const water_4 = this.add.sprite(760, 281, "berg", "water/water0001");

        // water_5
        const water_5 = this.add.sprite(936, 272, "berg", "water/water10001");

        // water_6
        const water_6 = this.add.sprite(838, 268, "berg", "water/water0001");

        // water_7
        const water_7 = this.add.sprite(1036, 267, "berg", "water/water10001");

        // water_8
        const water_8 = this.add.sprite(1162, 278, "berg", "water/water0001");

        // water_9
        const water_9 = this.add.sprite(1242, 282, "berg", "water/water10001");

        // water_10
        const water_10 = this.add.sprite(1292, 272, "berg", "water/water10001");

        // water_11
        const water_11 = this.add.sprite(217, 326, "berg", "water/water10001");

        // water_12
        const water_12 = this.add.sprite(119, 322, "berg", "water/water0001");

        // berg
        this.add.image(773, 823, "berg", "berg");

        // aqua
        const aqua = this.add.sprite(1350, 324, "berg", "aqua/aqua0001");
        aqua.setOrigin(0.5, 0.4014336917562724);

        // water1 (components)
        const water1Animation = new Animation(water1);
        water1Animation.key = "water/water1";
        water1Animation.end = 18;

        // water (components)
        const waterAnimation = new Animation(water);
        waterAnimation.key = "water/water";
        waterAnimation.end = 42;

        // water_1 (components)
        const water_1Animation = new Animation(water_1);
        water_1Animation.key = "water/water1";
        water_1Animation.end = 18;

        // water_2 (components)
        const water_2Animation = new Animation(water_2);
        water_2Animation.key = "water/water";
        water_2Animation.end = 42;

        // water_3 (components)
        const water_3Animation = new Animation(water_3);
        water_3Animation.key = "water/water1";
        water_3Animation.end = 18;

        // water_4 (components)
        const water_4Animation = new Animation(water_4);
        water_4Animation.key = "water/water";
        water_4Animation.end = 42;

        // water_5 (components)
        const water_5Animation = new Animation(water_5);
        water_5Animation.key = "water/water1";
        water_5Animation.end = 18;

        // water_6 (components)
        const water_6Animation = new Animation(water_6);
        water_6Animation.key = "water/water";
        water_6Animation.end = 42;

        // water_7 (components)
        const water_7Animation = new Animation(water_7);
        water_7Animation.key = "water/water1";
        water_7Animation.end = 18;

        // water_8 (components)
        const water_8Animation = new Animation(water_8);
        water_8Animation.key = "water/water";
        water_8Animation.end = 42;

        // water_9 (components)
        const water_9Animation = new Animation(water_9);
        water_9Animation.key = "water/water1";
        water_9Animation.end = 18;

        // water_10 (components)
        const water_10Animation = new Animation(water_10);
        water_10Animation.key = "water/water1";
        water_10Animation.end = 18;

        // water_11 (components)
        const water_11Animation = new Animation(water_11);
        water_11Animation.key = "water/water1";
        water_11Animation.end = 18;

        // water_12 (components)
        const water_12Animation = new Animation(water_12);
        water_12Animation.key = "water/water";
        water_12Animation.end = 42;

        // aqua (components)
        const aquaSimpleButton = new SimpleButton(aqua);
        aquaSimpleButton.hoverCallback = () => this.onAquaOver();
        aquaSimpleButton.callback = () => this.onAquaClick();
        aquaSimpleButton.pixelPerfect = true;
        const aquaMoveTo = new MoveTo(aqua);
        aquaMoveTo.x = 1345;
        aquaMoveTo.y = 365;
        const aquaShowHint = new ShowHint(aqua);
        aquaShowHint.text = "sub_hint";

        this.aqua = aqua;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    get aquaFrame() {
        let frame = this.aqua.frame.name
        return parseInt(frame.substr(frame.length - 4))
    }

    create() {
        super.create()

        this.aqua.on('animationcomplete', (animation) => this.onAquaAnimComplete(animation))
        this.aqua.play('aqua_float')
    }

    update() {
        super.update()

        this.cameras.main.setBounds(0, 0, 1654, 1066);
        this.cameras.main.startFollow(this.world.client.penguin, true);
    }

    onAquaAnimComplete(animation) {
        switch (animation.key) {
            case 'aqua_lights_on':
                this.aqua.play('aqua_lights_float')
                break
            case 'aqua_open':
                this.aqua.play('aqua_float')
                break
            default:
                break
        }
    }

    onAquaOver() {
        let frame = this.aquaFrame
        if (frame <= 81 || frame >= 400) {
            this.aqua.play('aqua_lights_on')
        }
    }

    onAquaClick() {
        let frame = this.aquaFrame
        if (frame <= 180 || frame >= 348) {
            this.aqua.play('aqua_open')
        }
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
