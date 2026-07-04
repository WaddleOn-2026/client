/* START OF COMPILED CODE */

import RoomScene from "../RoomScene";
import Animation from "../../components/Animation";
import Button from "../../components/Button";
import MoveTo from "../../components/MoveTo";
import Waddle203 from "./waddle/Waddle203";
import Waddle202 from "./waddle/Waddle202";
import Waddle201 from "./waddle/Waddle201";
import Waddle200 from "./waddle/Waddle200";
import Zone from "../../components/Zone";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Dojo extends RoomScene {

    constructor() {
        super("Dojo");

        /** @type {Phaser.GameObjects.Image} */
        this.exit;
        /** @type {Phaser.GameObjects.Sprite} */
        this.ninjas;
        /** @type {Phaser.GameObjects.Sprite} */
        this.ninjas1;
        /** @type {Phaser.GameObjects.Sprite} */
        this.ninjas2;
        /** @type {Phaser.GameObjects.Sprite} */
        this.ninjas3;
        /** @type {Phaser.GameObjects.Sprite} */
        this.ninjas4;
        /** @type {Phaser.GameObjects.Sprite} */
        this.ninjas5;
        /** @type {Phaser.GameObjects.Sprite} */
        this.ninjas6;
        /** @type {Phaser.GameObjects.Sprite} */
        this.ninjas7;
        /** @type {Waddle203} */
        this.waddle203;
        /** @type {Waddle202} */
        this.waddle202;
        /** @type {Waddle201} */
        this.waddle201;
        /** @type {Waddle200} */
        this.waddle200;
        /** @type {Phaser.GameObjects.Image} */
        this.cards;
        /** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Container>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'door': () => this.triggerRoom(321, 778, 700),
            'fire': () => this.interface.prompt.showWindow('Feature under development.', 'single'), // 1224, 636
            'water': () => this.interface.prompt.showWindow('Feature under development.', 'single'), // 760, 660
            'snow': () => this.interface.prompt.showWindow('Feature under development.', 'single'), // 540, 660
            'sensei': () => this.triggerGame(951),
            'table200': () => this.triggerMat(200),
            'table201': () => this.triggerMat(201),
            'table202': () => this.triggerMat(202),
            'table203': () => this.triggerMat(203)
        }

        this.music = 21

        this.waddles = {}

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("dojo-pack", "assets/media/rooms/dojo/dojo-pack.json");
    }

    /** @returns {void} */
    _create() {

        // bg
        this.add.image(760, 480, "dojo", "bg");

        // exit
        const exit = this.add.image(758, 879, "dojo", "exit");
        exit.visible = false;

        // ninjas
        const ninjas = this.add.sprite(577, -49, "dojo", "ninjas/ninjas0001");

        // ninjas1
        const ninjas1 = this.add.sprite(579, -52, "dojo", "ninjas1/ninjas10001");

        // ninjas2
        const ninjas2 = this.add.sprite(583, -51, "dojo", "ninjas2/ninjas20001");

        // ninjas3
        const ninjas3 = this.add.sprite(581, -48, "dojo", "ninjas3/ninjas30001");

        // ninjas4
        const ninjas4 = this.add.sprite(933, -48, "dojo", "ninjas4/ninjas40001");

        // ninjas5
        const ninjas5 = this.add.sprite(932, -52, "dojo", "ninjas5/ninjas50001");

        // ninjas6
        const ninjas6 = this.add.sprite(937, -52, "dojo", "ninjas6/ninjas60001");

        // ninjas7
        const ninjas7 = this.add.sprite(936, -49, "dojo", "ninjas7/ninjas70001");

        // fire
        const fire = this.add.image(193.5, 374, "dojo", "fire");

        // snow
        const snow = this.add.image(1336, 371, "dojo", "snow");

        // water
        const water = this.add.image(758, 243, "dojo", "water");

        // dojo_top
        this.add.image(760, 338, "dojo", "dojo_top");

        // instructions
        const instructions = this.add.container(1062.5460272805599, 394.7279968261719);

        // pillar1
        const pillar1 = this.add.image(15.453901714922722, -131.7280223421049, "dojo", "pillar1");
        instructions.add(pillar1);

        // instructions_poster
        const instructions_poster = this.add.image(-4.546098285077278, -151.7280223421049, "dojo", "instructions");
        instructions.add(instructions_poster);

        // belts
        const belts = this.add.container(453.9778747558594, 395.0383905880492);

        // pillar
        const pillar = this.add.image(-12.977878469568452, -133.0383971822526, "dojo", "pillar");
        belts.add(pillar);

        // poster
        const poster = this.add.image(7.022121530431548, -152.0383971822526, "dojo", "poster");
        belts.add(poster);

        // sensei
        const sensei = this.add.container(762, 549.0036186622356);

        // sensei_fill
        const sensei_fill = this.add.image(0, -48.00361866223557, "dojo", "sensei");
        sensei.add(sensei_fill);

        // card_jitsu
        const card_jitsu = this.add.image(0, -48.00361866223557, "dojo", "card_jitsu");
        sensei.add(card_jitsu);

        // plant
        const plant = this.add.image(920.8442993164062, 557.0743924667412, "dojo", "plant");
        plant.setOrigin(0.44503842889331324, 0.7467262754781123);

        // thing
        const thing = this.add.container(611.3391723632812, 558.1734641164597);

        // thing_back
        const thing_back = this.add.image(0.6608436086848997, -0.17345325066821715, "dojo", "thing_back");
        thing.add(thing_back);

        // effect
        const effect = this.add.sprite(0.7, -60.5, "dojo", "effect/effect0001");
        thing.add(effect);

        // thing_top
        const thing_top = this.add.image(0.6608436086848997, 2.826546749331783, "dojo", "thing_top");
        thing.add(thing_top);

        // waddle203
        const waddle203 = new Waddle203(this, 1098, 755);
        this.add.existing(waddle203);

        // waddle202
        const waddle202 = new Waddle202(this, 418, 755);
        this.add.existing(waddle202);

        // waddle201
        const waddle201 = new Waddle201(this, 1064, 666);
        this.add.existing(waddle201);

        // waddle200
        const waddle200 = new Waddle200(this, 452, 666);
        this.add.existing(waddle200);

        // fg
        const fg = this.add.image(1654, 1003, "dojo", "fg");
        fg.setOrigin(1, 1);

        // light
        const light = this.add.image(598, 801, "dojo", "light");
        light.setOrigin(0.5, 1);

        // interface_catalogs
        const interface_catalogs = this.add.container(1656.9924462890406, 1004.6818567475759);

        // cards
        const cards = this.add.image(-314.99245933478915, -185.68187785545172, "dojo", "cards");
        cards.setOrigin(0, 0);
        interface_catalogs.add(cards);

        // ninja
        const ninja = this.add.image(-250.99245933478915, -258.6818778554517, "dojo", "ninja");
        interface_catalogs.add(ninja);

        // exit_hit
        const exit_hit = this.add.rectangle(758, 908, 650, 175);
        exit_hit.isFilled = true;
        exit_hit.fillColor = 1690752;
        exit_hit.fillAlpha = 0.5;

        // lists
        const sort = [fg, light, thing, plant, sensei, instructions, belts, interface_catalogs];

        // ninjas (components)
        const ninjasAnimation = new Animation(ninjas);
        ninjasAnimation.key = "ninjas/ninjas";
        ninjasAnimation.end = 68;
        ninjasAnimation.repeat = 0;
        ninjasAnimation.autoPlay = false;

        // ninjas1 (components)
        const ninjas1Animation = new Animation(ninjas1);
        ninjas1Animation.key = "ninjas1/ninjas1";
        ninjas1Animation.end = 85;
        ninjas1Animation.repeat = 0;
        ninjas1Animation.autoPlay = false;

        // ninjas2 (components)
        const ninjas2Animation = new Animation(ninjas2);
        ninjas2Animation.key = "ninjas2/ninjas2";
        ninjas2Animation.end = 85;
        ninjas2Animation.repeat = 0;
        ninjas2Animation.autoPlay = false;

        // ninjas3 (components)
        const ninjas3Animation = new Animation(ninjas3);
        ninjas3Animation.key = "ninjas3/ninjas3";
        ninjas3Animation.end = 68;
        ninjas3Animation.repeat = 0;
        ninjas3Animation.autoPlay = false;

        // ninjas4 (components)
        const ninjas4Animation = new Animation(ninjas4);
        ninjas4Animation.key = "ninjas4/ninjas4";
        ninjas4Animation.end = 68;
        ninjas4Animation.repeat = 0;
        ninjas4Animation.autoPlay = false;

        // ninjas5 (components)
        const ninjas5Animation = new Animation(ninjas5);
        ninjas5Animation.key = "ninjas5/ninjas5";
        ninjas5Animation.end = 85;
        ninjas5Animation.repeat = 0;
        ninjas5Animation.autoPlay = false;

        // ninjas6 (components)
        const ninjas6Animation = new Animation(ninjas6);
        ninjas6Animation.key = "ninjas6/ninjas6";
        ninjas6Animation.end = 85;
        ninjas6Animation.repeat = 0;
        ninjas6Animation.autoPlay = false;

        // ninjas7 (components)
        const ninjas7Animation = new Animation(ninjas7);
        ninjas7Animation.key = "ninjas7/ninjas7";
        ninjas7Animation.end = 68;
        ninjas7Animation.repeat = 0;
        ninjas7Animation.autoPlay = false;

        // fire (components)
        const fireButton = new Button(fire);
        fireButton.spriteName = "fire";
        fireButton.activeFrame = false;
        fireButton.pixelPerfect = true;
        const fireMoveTo = new MoveTo(fire);
        fireMoveTo.x = 188;
        fireMoveTo.y = 470;

        // snow (components)
        const snowButton = new Button(snow);
        snowButton.spriteName = "snow";
        snowButton.activeFrame = false;
        snowButton.pixelPerfect = true;
        const snowMoveTo = new MoveTo(snow);
        snowMoveTo.x = 1330;
        snowMoveTo.y = 462;

        // water (components)
        const waterButton = new Button(water);
        waterButton.spriteName = "water";
        waterButton.activeFrame = false;
        const waterMoveTo = new MoveTo(water);
        waterMoveTo.x = 760;
        waterMoveTo.y = 324;

        // instructions_poster (components)
        const instructions_posterButton = new Button(instructions_poster);
        instructions_posterButton.spriteName = "instructions";
        instructions_posterButton.callback = () => this.interface.loadWidget('NinjaInstructions');
        instructions_posterButton.activeFrame = false;
        instructions_posterButton.pixelPerfect = true;

        // poster (components)
        const posterButton = new Button(poster);
        posterButton.spriteName = "poster";
        posterButton.callback = () => this.interface.loadWidget('NinjaBelts');
        posterButton.activeFrame = false;
        posterButton.pixelPerfect = true;

        // sensei_fill (components)
        const sensei_fillButton = new Button(sensei_fill);
        sensei_fillButton.spriteName = "sensei";
        sensei_fillButton.activeFrame = false;
        const sensei_fillMoveTo = new MoveTo(sensei_fill);
        sensei_fillMoveTo.x = 760;
        sensei_fillMoveTo.y = 620;

        // effect (components)
        const effectAnimation = new Animation(effect);
        effectAnimation.key = "effect/effect";
        effectAnimation.end = 1200;

        // waddle203 (prefab fields)
        waddle203.moveToX = 1100;
        waddle203.moveToY = 748;

        // waddle202 (prefab fields)
        waddle202.moveToX = 416;
        waddle202.moveToY = 748;

        // waddle201 (prefab fields)
        waddle201.moveToX = 1064;
        waddle201.moveToY = 660;

        // waddle200 (prefab fields)
        waddle200.moveToX = 448;
        waddle200.moveToY = 660;

        // cards (components)
        const cardsButton = new Button(cards);
        cardsButton.spriteName = "cards";
        cardsButton.callback = () => this.interface.loadWidget('NinjaProgress');
        cardsButton.activeFrame = false;
        cardsButton.pixelPerfect = true;

        // ninja (components)
        const ninjaButton = new Button(ninja);
        ninjaButton.spriteName = "ninja";
        ninjaButton.callback = () => this.interface.prompt.showWindow('Feature under development.', 'single');
        ninjaButton.activeFrame = false;
        ninjaButton.pixelPerfect = true;

        // exit_hit (components)
        const exit_hitZone = new Zone(exit_hit);
        exit_hitZone.hoverCallback = () => this.exit.visible = true;
        exit_hitZone.hoverOutCallback = () => this.exit.visible = false;
        exit_hitZone.callback = () => this.world.client.sendMove(760, 930);

        this.exit = exit;
        this.ninjas = ninjas;
        this.ninjas1 = ninjas1;
        this.ninjas2 = ninjas2;
        this.ninjas3 = ninjas3;
        this.ninjas4 = ninjas4;
        this.ninjas5 = ninjas5;
        this.ninjas6 = ninjas6;
        this.ninjas7 = ninjas7;
        this.waddle203 = waddle203;
        this.waddle202 = waddle202;
        this.waddle201 = waddle201;
        this.waddle200 = waddle200;
        this.cards = cards;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    get userHasDeck() {
        return this.world.client.inventory.award.includes(821)
    }

    create() {
        super.create()

        this.cards.visible = this.userHasDeck
        this.time.addEvent({
            delay: 1000,
            callback: () => this.updateNinjas(),
            loop: true,
            startAt: 1000
        })
    }

    updateNinjas() {
        const now = this.world.getWorldTime();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();
        if (seconds !== 0) return;

        const schedule = {
            0: this.ninjas5,
            2: this.ninjas,
            5: this.ninjas6,
            9: this.ninjas5,
            11: this.ninjas3,
            15: this.ninjas7,
            18: this.ninjas1,
            23: this.ninjas,
            26: this.ninjas6,
            30: this.ninjas3,
            33: this.ninjas1,
            39: this.ninjas2,
            42: this.ninjas,
            47: this.ninjas4,
            51: this.ninjas2,
            54: this.ninjas,
            58: this.ninjas3
        };

        const ninja = schedule[minutes];
        if (ninja) ninja.__Animation.play();
    }

    triggerMat(id) {
        if (!this.userHasDeck) {
            this.interface.prompt.showWindow(this.getString('starter_deck_prompt'))
            return
        }

        const text = this.getString('card_prompt')

        this.interface.prompt.showWindow(text, 'dual', () => {
            this.network.send('join_waddle', { waddle: id })

            this.interface.prompt.window.visible = false
        })
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
