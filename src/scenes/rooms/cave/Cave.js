import RoomScene from '../RoomScene'

import { Animation, Button, SimpleButton, MoveTo, Zone } from '@components/components'


/* START OF COMPILED CODE */

export default class Cave extends RoomScene {

    constructor() {
        super("Cave");

        /** @type {Phaser.GameObjects.Sprite} */
        this.locker;
        /** @type {Phaser.GameObjects.Sprite} */
        this.locker1;
        /** @type {Phaser.GameObjects.Sprite} */
        this.locker2;
        /** @type {Phaser.GameObjects.Sprite} */
        this.locker3;
        /** @type {Phaser.GameObjects.Image} */
        this.duck;
        /** @type {Phaser.GameObjects.Image} */
        this.inflatable;
        /** @type {Phaser.GameObjects.Image} */
        this.pizza;
        /** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Sprite|Phaser.GameObjects.Container>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'boiler': () => this.triggerRoom(804, 624, 616),
            'plaza': () => this.triggerRoom(300, 428, 732),
            'mine': () => this.triggerRoom(808, 308, 554)
        }

        this.music = 'Sneak_Peek_Theme'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("cave-pack", "assets/media/rooms/cave/cave-pack.json");
    }

    /** @returns {void} */
    _create() {

        // bg_water
        this.add.image(869, 238, "cave", "bg_water");

        // fish
        const fish = this.add.sprite(906, 140, "cave", "fish/fish0001");

        // bg
        this.add.image(868, 678, "cave", "bg");

        // water
        const water = this.add.image(833, 466.6714431201118, "cave", "water/water");
        water.setOrigin(0.5, 0.9075400866697723);

        // water1
        const water1 = this.add.image(822, 496.78801226876004, "cave", "water/water1");
        water1.setOrigin(0.5, 0.8456219532097309);

        // water2
        const water2 = this.add.image(846, 531.6182879756341, "cave", "water/water2");
        water2.setOrigin(0.5, 0.8846917888324757);

        // water3
        const water3 = this.add.image(862, 564.4770615085051, "cave", "water/water3");
        water3.setOrigin(0.5, 0.8850589002430037);

        // water4
        const water4 = this.add.image(868, 596.4581687829815, "cave", "water/water4");
        water4.setOrigin(0.5, 0.8370049642053379);

        // water5
        const water5 = this.add.image(863, 630.9366421743339, "cave", "water/water5");
        water5.setOrigin(0.5, 0.8804894757157025);

        // water6
        const water6 = this.add.image(828, 663.7342481164787, "cave", "water/water6");
        water6.setOrigin(0.5, 0.8745367093081982);

        // water7
        const water7 = this.add.image(808, 696.3112488188498, "cave", "water/water7");
        water7.setOrigin(0.5, 0.8231785376814221);

        // water8
        const water8 = this.add.image(820, 728.8004015413645, "cave", "water/water8");
        water8.setOrigin(0.5, 0.8176588688636625);

        // water9
        const water9 = this.add.image(850, 763.0468590301784, "cave", "water/water9");
        water9.setOrigin(0.5, 0.8650563342478315);

        // water10
        const water10 = this.add.image(794, 796.1336453297254, "cave", "water/water10");
        water10.setOrigin(0.5, 0.8568719214625108);

        // water11
        const water11 = this.add.image(785, 829.3178181865144, "cave", "water/water11");
        water11.setOrigin(0.5, 0.8233662339004111);

        // water12
        const water12 = this.add.image(797, 863.7382840646162, "cave", "water/water12");
        water12.setOrigin(0.5, 0.8452436489593003);

        // water13
        const water13 = this.add.image(820, 893.8150274462062, "cave", "water/water13");
        water13.setOrigin(0.5, 0.7592655131237106);

        // water_effect2
        const water_effect2 = this.add.sprite(479, 729, "cave", "water_effect/water_effect20001");

        // water_effect1
        const water_effect1 = this.add.sprite(1119, 512, "cave", "water_effect/water_effect10001");

        // water_box
        const water_box = this.add.image(447.2578018309714, 743.4221808701865, "cave", "water_box");
        water_box.setOrigin(0.7929519391887184, 0.39359880907710043);

        // bg_2
        this.add.image(846, 862, "cave", "bg_2");

        // water_effect
        const water_effect = this.add.sprite(275, 838, "cave", "water_effect/water_effect0001");

        // water_effect3
        const water_effect3 = this.add.sprite(1200, 838, "cave", "water_effect/water_effect30001");

        // wall
        this.add.image(113, 409, "cave", "wall");

        // boiler
        const boiler = this.add.image(110, 454, "cave", "boiler");

        // bg_1
        this.add.image(690.5, 235, "cave", "bg_1");

        // tube
        this.add.image(1065, 413, "cave", "tube");

        // rock2
        this.add.image(1612, 278, "cave", "rock2");

        // rock1
        this.add.image(1481, 130, "cave", "rock1");

        // rock
        this.add.image(1295, 312, "cave", "rock");

        // rock5
        this.add.image(1588, 530, "cave", "rock5");

        // tubes
        const tubes = this.add.sprite(43, 621.9231505400096, "cave", "tubes/tubes0001");
        tubes.setOrigin(0.5, 0.7646158686806995);

        // wood
        this.add.image(1160, 341, "cave", "wood");

        // rocks_front
        const rocks_front = this.add.container(1440.3480224609375, 345.9350318666761);

        // rock4
        const rock4 = this.add.image(112.65193974560816, -45.935021390002305, "cave", "rock4");
        rocks_front.add(rock4);

        // stairs
        const stairs = this.add.image(23.65193974560816, -122.9350213900023, "cave", "stairs");
        rocks_front.add(stairs);

        // stairs_over
        const stairs_over = this.add.sprite(1475, 65, "cave", "stairs_over/stairs_over0001");

        // ice1
        const ice1 = this.add.image(1682.0201416015625, 715.9034012063095, "cave", "ice1");
        ice1.setOrigin(0.620463696053186, 0.9100581910279534);

        // ice
        const ice = this.add.image(1607.5931869700928, 878.3733591241498, "cave", "ice");
        ice.setOrigin(0.6032841909063281, 0.48731632508192424);

        // fence
        const fence = this.add.image(326.3833923339844, 712.566995019922, "cave", "fence");
        fence.setOrigin(0.8625810514183195, 0.5359604893525391);

        // fence1
        const fence1 = this.add.image(1162.8756771386873, 737.2324782393814, "cave", "fence1");
        fence1.setOrigin(0.07320980508988471, 0.1479429877782475);

        // coconut
        const coconut = this.add.image(1256, 798.5410688925325, "cave", "coconut");
        coconut.setOrigin(0.5, 0.37613984802610884);

        // locker
        const locker = this.add.sprite(317, 372, "cave", "locker/locker0001");

        // locker1
        const locker1 = this.add.sprite(428.5, 352, "cave", "locker/locker10001");

        // locker2
        const locker2 = this.add.sprite(480, 336, "cave", "locker/locker20001");

        // locker3
        const locker3 = this.add.sprite(528, 321, "cave", "locker/locker30001");

        // thing
        this.add.image(1310, 375, "cave", "thing");

        // thing1
        this.add.image(308, 312, "cave", "thing1");

        // table
        this.add.image(686, 268, "cave", "table");

        // tv
        const tv = this.add.container(144, 718.5518780279299);

        // screen
        const screen = this.add.sprite(6, -43.5518661379765, "cave", "screen/screen0001");
        tv.add(screen);

        // tv_back
        const tv_back = this.add.image(0, -33.5518661379765, "cave", "tv");
        tv.add(tv_back);

        // duck
        const duck = this.add.image(197, 830.5931524905408, "cave", "duck");
        duck.setOrigin(0.5, 0.43982881226351933);

        // water_effect4
        const water_effect4 = this.add.container(227, 829.8395875688807);
        water_effect4.scaleX = 1.5;
        water_effect4.scaleY = 1.5;
        water_effect4.alpha = 0.2;

        // effect
        const effect = this.add.sprite(0, -56.55973005507417, "cave", "effect/effect0001");
        water_effect4.add(effect);

        // effect1
        const effect1 = this.add.sprite(1, -9.55973005507417, "cave", "effect/effect10001");
        water_effect4.add(effect1);

        // water_effect5
        const water_effect5 = this.add.container(326, 821.3118338957826);
        water_effect5.scaleX = -1;
        water_effect5.alpha = 0.2;

        // effect_1
        const effect_1 = this.add.sprite(0, -55.3118162859887, "cave", "effect/effect0001");
        water_effect5.add(effect_1);

        // effect_2
        const effect_2 = this.add.sprite(1, -8.311816285988698, "cave", "effect/effect10001");
        water_effect5.add(effect_2);

        // water_effect6
        const water_effect6 = this.add.container(1194, 839.1458843897494);
        water_effect6.alpha = 0.2;

        // effect_3
        const effect_3 = this.add.sprite(0, -54.14588915444335, "cave", "effect/effect0001");
        water_effect6.add(effect_3);

        // effect_4
        const effect_4 = this.add.sprite(1, -7.145889154443353, "cave", "effect/effect10001");
        water_effect6.add(effect_4);

        // boombox
        const boombox = this.add.sprite(501, 841.7185965782346, "cave", "boombox/boombox0001");
        boombox.setOrigin(0.5, 0.635827688893412);

        // inflatable
        const inflatable = this.add.image(679, 490.0038345089732, "cave", "inflatable");
        inflatable.setOrigin(0.5, 0.24564767113134411);
        inflatable.visible = false;

        // pizza
        const pizza = this.add.image(978, 682.7590933466905, "cave", "pizza");
        pizza.setOrigin(0.5, 0.5700726796490044);

        // fg
        const fg = this.add.image(1212.5, 163, "cave", "fg");
        fg.setOrigin(1, 1);

        // lists
        const sort = [fg, boombox, inflatable, pizza, water_effect6, water_effect5, water_effect4, tv, coconut, fence1, fence, ice, duck, ice1, tubes, rocks_front, water_box, water13, water12, water11, water10, water9, water8, water7, water6, water5, water4, water3, water2, water1, water];

        // fish (components)
        const fishAnimation = new Animation(fish);
        fishAnimation.key = "fish/fish";
        fishAnimation.end = 99;

        // water_effect2 (components)
        const water_effect2Animation = new Animation(water_effect2);
        water_effect2Animation.key = "water_effect/water_effect2";
        water_effect2Animation.end = 30;

        // water_effect1 (components)
        const water_effect1Animation = new Animation(water_effect1);
        water_effect1Animation.key = "water_effect/water_effect1";
        water_effect1Animation.end = 30;

        // water_effect (components)
        const water_effectAnimation = new Animation(water_effect);
        water_effectAnimation.key = "water_effect/water_effect";
        water_effectAnimation.end = 17;

        // water_effect3 (components)
        const water_effect3Animation = new Animation(water_effect3);
        water_effect3Animation.key = "water_effect/water_effect3";
        water_effect3Animation.end = 17;

        // boiler (components)
        const boilerButton = new Button(boiler);
        boilerButton.spriteName = "boiler";
        boilerButton.hoverCallback = () => this.soundManager.play('sfx_DoorBoilerOpen');
        boilerButton.hoverOutCallback = () => this.soundManager.play('sfx_DoorBoilerClose');
        boilerButton.activeFrame = false;
        boilerButton.pixelPerfect = true;
        const boilerMoveTo = new MoveTo(boiler);
        boilerMoveTo.x = 115;
        boilerMoveTo.y = 530;

        // tubes (components)
        const tubesAnimation = new Animation(tubes);
        tubesAnimation.key = "tubes/tubes";
        tubesAnimation.end = 34;
        tubesAnimation.autoPlay = false;
        tubesAnimation.onHover = true;
        const tubesSimpleButton = new SimpleButton(tubes);
        tubesSimpleButton.pixelPerfect = true;

        // stairs_over (components)
        const stairs_overAnimation = new Animation(stairs_over);
        stairs_overAnimation.key = "stairs_over/stairs_over";
        stairs_overAnimation.end = 12;
        stairs_overAnimation.repeat = 0;
        stairs_overAnimation.autoPlay = false;
        stairs_overAnimation.onHover = true;
        new SimpleButton(stairs_over);
        const stairs_overMoveTo = new MoveTo(stairs_over);
        stairs_overMoveTo.x = 1430;
        stairs_overMoveTo.y = 455;

        // locker (components)
        const lockerSimpleButton = new SimpleButton(locker);
        lockerSimpleButton.hoverCallback = () => this.onLockerOver();
        lockerSimpleButton.hoverOutCallback = () => this.onLockerOut();
        lockerSimpleButton.pixelPerfect = true;

        // locker1 (components)
        const locker1SimpleButton = new SimpleButton(locker1);
        locker1SimpleButton.hoverCallback = () => this.onLockerOver("1");
        locker1SimpleButton.hoverOutCallback = () => this.onLockerOut("1");
        locker1SimpleButton.pixelPerfect = true;

        // locker2 (components)
        const locker2SimpleButton = new SimpleButton(locker2);
        locker2SimpleButton.hoverCallback = () => this.onLockerOver("2");
        locker2SimpleButton.hoverOutCallback = () => this.onLockerOut("2");
        locker2SimpleButton.pixelPerfect = true;

        // locker3 (components)
        const locker3SimpleButton = new SimpleButton(locker3);
        locker3SimpleButton.hoverCallback = () => this.onLockerOver("3");
        locker3SimpleButton.hoverOutCallback = () => this.onLockerOut("3");
        locker3SimpleButton.pixelPerfect = true;

        // screen (components)
        const screenAnimation = new Animation(screen);
        screenAnimation.key = "screen/screen";
        screenAnimation.end = 40;

        // effect (components)
        const effectAnimation = new Animation(effect);
        effectAnimation.key = "effect/effect";
        effectAnimation.end = 60;

        // effect1 (components)
        const effect1Animation = new Animation(effect1);
        effect1Animation.key = "effect/effect1";
        effect1Animation.end = 30;

        // effect_1 (components)
        const effect_1Animation = new Animation(effect_1);
        effect_1Animation.key = "effect/effect";
        effect_1Animation.end = 60;

        // effect_2 (components)
        const effect_2Animation = new Animation(effect_2);
        effect_2Animation.key = "effect/effect1";
        effect_2Animation.end = 30;

        // effect_3 (components)
        const effect_3Animation = new Animation(effect_3);
        effect_3Animation.key = "effect/effect";
        effect_3Animation.end = 60;

        // effect_4 (components)
        const effect_4Animation = new Animation(effect_4);
        effect_4Animation.key = "effect/effect1";
        effect_4Animation.end = 30;

        // boombox (components)
        const boomboxAnimation = new Animation(boombox);
        boomboxAnimation.key = "boombox/boombox";
        boomboxAnimation.end = 15;

        this.locker = locker;
        this.locker1 = locker1;
        this.locker2 = locker2;
        this.locker3 = locker3;
        this.duck = duck;
        this.inflatable = inflatable;
        this.pizza = pizza;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    create() {
        super.create();

        this.tweens.add({
            targets: this.duck,
            y: this.duck.y - 6,
            duration: 1400,
            repeat: -1,
            yoyo: true,
            ease: Phaser.Math.Easing.Sine.InOut
        })

        this.tweens.add({
            targets: this.pizza,
            y: this.pizza.y - 6,
            duration: 1600,
            delay: 150,
            repeat: -1,
            yoyo: true,
            ease: Phaser.Math.Easing.Sine.InOut
        })

        this.pizza.depth = 1000;
    }

    update() {
        super.update()
        this.cameras.main.setBounds(0, 0, 1720, 1040);
        this.cameras.main.startFollow(this.world.client.penguin, true);
    }

    onLockerOver(locker = "") {
        this[`locker${locker}`].play(`locker${locker}_open`);
        this.soundManager.play('sfx_LockerOpen');
    }

    onLockerOut(locker = "") {
        this[`locker${locker}`].play(`locker${locker}_close`);
        this.soundManager.play('sfx_LockerClose');
    }

    onZoneClick() {
        this.world.client.sendMove(1266, 572)
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
