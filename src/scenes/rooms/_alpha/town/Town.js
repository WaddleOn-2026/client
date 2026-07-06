import RoomScene from '../../RoomScene'

import { Animation, Button, MoveTo, SimpleButton, Zone } from '@components/components'


/* START OF COMPILED CODE */

export default class Town extends RoomScene {

    constructor() {
        super("Town");

        /** @type {Phaser.GameObjects.Image} */
        this.bg_cloud;
        /** @type {Phaser.GameObjects.Image} */
        this.bg_cloud_1;
        /** @type {Phaser.GameObjects.Sprite} */
        this.dance;
        /** @type {Phaser.GameObjects.Sprite} */
        this.dance_awning;
        /** @type {Phaser.GameObjects.Ellipse} */
        this.seat1_hitbox;
        /** @type {Phaser.GameObjects.Rectangle} */
        this.hats_hit;
        /** @type {Array<Phaser.GameObjects.Container|Phaser.GameObjects.Image>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'dock': () => this.triggerRoom(800, 1270, 390),
            'forts': () => this.triggerRoom(801, 220, 520),
            'coffee': () => this.triggerRoom(110, 710, 400),
            'dance': () => this.triggerRoom(120, 340, 540),
            'gift': () => this.triggerRoom(130, 1110, 420),
            'box': () => this.interface.prompt.showItem(413)
        }

        this.music = 'Celebration'
        this.physicsKey = 'town-alpha-physics'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("town-alpha-pack", "assets/media/rooms/_alpha/town/town-alpha-pack.json");
        this.load.pack("town-pack", "assets/media/rooms/town/town-pack.json");
    }

    /** @returns {void} */
    _create() {

        // bg_sky
        this.add.image(902, 115, "town", "bg_sky");

        // bg_cloud
        const bg_cloud = this.add.image(900, 172, "town", "bg_cloud");

        // bg_cloud_1
        const bg_cloud_1 = this.add.image(2700, 172, "town", "bg_cloud");

        // bg_distant
        this.add.image(1042, 172, "town", "bg_distant");

        // dance
        const dance = this.add.sprite(986, 311, "town", "dance/dance0001");

        // bg
        this.add.image(945, 689, "town", "bg");

        // coffee
        const coffee = this.add.image(559, 422, "town", "coffee");

        // shop
        const shop = this.add.image(1257, 375, "town", "shop");

        // box
        const box = this.add.sprite(986, 321, "town", "box/box0001");

        // leds
        const leds = this.add.sprite(980, 43, "town", "leds/leds0001");

        // dance_lights
        const dance_lights = this.add.sprite(982, 104, "town", "dance_lights/dance_lights0001");

        // signs_top
        this.add.image(983, 300, "town", "signs_top");

        // signs
        this.add.image(909, 286, "town", "signs");

        // gift_top
        this.add.image(1213, 177, "town", "gift_top");

        // alpha
        this.add.image(954, 254, "town-alpha", "alpha");

        // dance_enter
        const dance_enter = this.add.container(991, 440.2855305497571);

        // dance_enter_back
        const dance_enter_back = this.add.image(1, -82.28553054975708, "town", "dance_enter");
        dance_enter.add(dance_enter_back);

        // dance_awning
        const dance_awning = this.add.sprite(0, -125.28553054975708, "town", "dance_awning/dance_awning0001");
        dance_awning.visible = false;
        dance_enter.add(dance_awning);

        // dance_star
        const dance_star = this.add.image(1, -125.28553054975708, "town", "dance_star");
        dance_enter.add(dance_star);

        // fence
        const fence = this.add.image(1090, 447.7058907986024, "town", "fence");
        fence.setOrigin(0.5, 0.6069522944302382);

        // clothes
        const clothes = this.add.image(1344, 483.03603839405827, "town", "clothes");
        clothes.setOrigin(0.5, 0.6046612584217325);

        // seat_top
        const seat_top = this.add.image(403, 543.9459669909596, "town", "seat_top");
        seat_top.setOrigin(0.5, 0.7266587158063593);

        // seat3
        const seat3 = this.add.image(687.6554506397158, 453.5462065649077, "town", "seat3");
        seat3.setOrigin(0.5080921289656999, 0.37027305751862843);

        // seat4
        const seat4 = this.add.image(841.6722471141904, 444.1848725366548, "town", "seat4");
        seat4.setOrigin(0.4953181253841324, 0.3849454216738564);

        // table_1
        const table_1 = this.add.image(766, 496, "town-alpha", "table");
        table_1.setOrigin(0.5, 0.7262542069071106);

        // fountain
        const fountain = this.add.container(990, 975.9587657226739);

        // fountain_back
        const fountain_back = this.add.image(0, -74.95876572267389, "town", "fountain");
        fountain.add(fountain_back);

        // water
        const water = this.add.sprite(0, -179.9587657226739, "town", "water/water0001");
        fountain.add(water);

        // seat
        const seat = this.add.image(722.3778857289943, 1049.316671904317, "town", "seat");
        seat.setOrigin(0.29808998067418246, 0.06325539125331574);

        // seat_1
        const seat_1 = this.add.image(1251.59619140625, 806.2142091781179, "town", "seat");
        seat_1.setOrigin(0.2990778674619363, 0.07435204261953418);

        // fg_2
        this.add.image(1784, 759, "town", "fg_2");

        // fg_1
        const fg_1 = this.add.image(1769.19873046875, 821.8924357451294, "town", "fg_1");
        fg_1.setOrigin(0.6787830747974726, 0.19790878298430098);

        // fountain1
        const fountain1 = this.add.container(1642, 986.9335010598144);

        // bloons_6
        const bloons_6 = this.add.image(12, -156.9334716796875, "town-alpha", "bloons3");
        fountain1.add(bloons_6);

        // fountain1_back
        const fountain1_back = this.add.image(2, -31.933501059814375, "town", "fountain_back");
        fountain1.add(fountain1_back);

        // water1
        const water1 = this.add.sprite(0, -66.93350105981438, "town", "water/water10001");
        fountain1.add(water1);

        // snow
        this.add.image(46, 709, "town", "snow");

        // board
        const board = this.add.image(45, 594.3330861936576, "town", "board");
        board.setOrigin(0.5, 0.45512725459099057);

        // board1
        const board1 = this.add.image(248, 688.6181653732527, "town", "board1");
        board1.setOrigin(0.5, 0.6145019687291993);

        // table3
        const table3 = this.add.image(52, 803, "town", "table3");
        table3.setOrigin(0.5, 0.6293078012154389);

        // table3_top
        const table3_top = this.add.image(233.4641571044922, 822.0862642792538, "town", "table3_top");
        table3_top.setOrigin(0.681337471364918, 0.504356254548944);

        // table_4
        const table_4 = this.add.image(169, 1013.8890436387244, "town-alpha", "table3");
        table_4.setOrigin(0.5, 0.5863182448383123);

        // parasol
        const parasol = this.add.image(124.30307006835938, 822.162546250923, "town", "parasol");
        parasol.setOrigin(0.5344484579277241, 0.8974191955216596);

        // seat_2
        const seat_2 = this.add.image(421, 715.0774463680777, "town", "seat1");
        seat_2.setOrigin(0.5, 0.1242207327761345);

        // seat_3
        const seat_3 = this.add.image(330.7650146484375, 713.3603784574764, "town", "seat1");
        seat_3.setOrigin(0.5275782370324515, 0.12885825583363697);

        // table_2
        const table_2 = this.add.image(368, 773, "town-alpha", "table1");
        table_2.setOrigin(0.5, 0.6623657319113703);

        // seat1
        const seat1 = this.add.image(421.5600549971641, 773.6273157886459, "town", "seat1");
        seat1.setOrigin(0.5556258593306893, 0.100447799813867);

        // seat2
        const seat2 = this.add.image(464.96462981500787, 886.7868498196133, "town", "seat2");
        seat2.setOrigin(0.5977809028270807, 0.1235063776593749);

        // table_3
        const table_3 = this.add.image(445, 970, "town-alpha", "table2");
        table_3.setOrigin(0.5, 0.7999610241277393);

        // seat_4
        const seat_4 = this.add.image(432.4528811582051, 981.1885292304136, "town", "seat2");
        seat_4.setOrigin(0.5893912935437903, 0.13031397246297113);

        // snow1
        const snow1 = this.add.image(255, 1031.0777125929162, "town", "snow1");
        snow1.setOrigin(0.5, 0.03771241886943392);

        // fg
        const fg = this.add.container(1856.0290244646478, 1419.43419268503);

        // bloons
        const bloons = this.add.image(-1465, -493, "town-alpha", "bloons");
        fg.add(bloons);

        // bloons1
        const bloons1 = this.add.image(-355, -377, "town-alpha", "bloons1");
        bloons1.scaleX = -1;
        fg.add(bloons1);

        // fg_back
        const fg_back = this.add.image(-976.029072663699, -226.43413434785975, "town", "fg");
        fg.add(fg_back);

        // boombox
        const boombox = this.add.sprite(-134.02907266369903, -428.43413434785975, "town", "boombox/boombox0001");
        fg.add(boombox);

        // seat1_hitbox
        const seat1_hitbox = this.add.ellipse(838, 468, 55, 35);
        seat1_hitbox.isFilled = true;
        seat1_hitbox.fillColor = 1690752;
        seat1_hitbox.fillAlpha = 0.5;

        // seat_hitbox
        const seat_hitbox = this.add.ellipse(695, 474, 55, 35);
        seat_hitbox.isFilled = true;
        seat_hitbox.fillColor = 1690752;
        seat_hitbox.fillAlpha = 0.5;

        // hats
        const hats = this.add.image(1359.607385358562, 542.1038713541176, "town-alpha", "hats");
        hats.setOrigin(0.6556141695123964, 0.5431986458328167);

        // bloons3
        this.add.image(1168, 309, "town-alpha", "bloons3");

        // bloons_1
        const bloons_1 = this.add.image(1319, 349, "town-alpha", "bloons1");
        bloons_1.scaleX = -1;

        // bloons_2
        this.add.image(689, 362, "town-alpha", "bloons1");

        // bloons_3
        this.add.image(87, 416, "town-alpha", "bloons1");

        // bloons_4
        const bloons_4 = this.add.image(809, 318, "town-alpha", "bloons3");
        bloons_4.scaleX = -1;

        // bloons_5
        const bloons_5 = this.add.image(383, 419, "town-alpha", "bloons1");
        bloons_5.scaleX = -1;

        // hats_hit
        const hats_hit = this.add.rectangle(1360, 541, 120, 120);
        hats_hit.fillColor = 1690752;
        hats_hit.fillAlpha = 0.5;

        // lists
        const sort = [fg, fountain, fountain1, fence, clothes, seat_top, parasol, table3_top, table3, snow1, seat_4, seat2, seat1, seat_3, seat_2, board1, seat3, seat4, seat_1, seat, board, fg_1, table_3, table_2, table_4, table_1, hats];

        // dance (components)
        const danceSimpleButton = new SimpleButton(dance);
        danceSimpleButton.hoverCallback = () => this.onDanceDoorOver();
        danceSimpleButton.hoverOutCallback = () => this.onDanceDoorOut();
        const danceMoveTo = new MoveTo(dance);
        danceMoveTo.x = 990;
        danceMoveTo.y = 405;

        // coffee (components)
        const coffeeButton = new Button(coffee);
        coffeeButton.spriteName = "coffee";
        coffeeButton.hoverCallback = () => this.soundManager.play('sfx_DoorCoffeeOpen');
        coffeeButton.hoverOutCallback = () => this.soundManager.play('sfx_DoorCoffeeClose');
        coffeeButton.activeFrame = false;
        const coffeeMoveTo = new MoveTo(coffee);
        coffeeMoveTo.x = 570;
        coffeeMoveTo.y = 460;

        // shop (components)
        const shopButton = new Button(shop);
        shopButton.spriteName = "shop";
        shopButton.hoverCallback = () => this.soundManager.play('sfx_DoorShopOpen');
        shopButton.hoverOutCallback = () => this.soundManager.play('sfx_DoorShopClose');
        shopButton.activeFrame = false;
        const shopMoveTo = new MoveTo(shop);
        shopMoveTo.x = 1250;
        shopMoveTo.y = 415;

        // box (components)
        const boxAnimation = new Animation(box);
        boxAnimation.key = "box/box";
        boxAnimation.end = 12;

        // leds (components)
        const ledsAnimation = new Animation(leds);
        ledsAnimation.key = "leds/leds";
        ledsAnimation.end = 48;

        // dance_lights (components)
        const dance_lightsAnimation = new Animation(dance_lights);
        dance_lightsAnimation.key = "dance_lights/dance_lights";
        dance_lightsAnimation.end = 170;

        // dance_awning (components)
        const dance_awningAnimation = new Animation(dance_awning);
        dance_awningAnimation.key = "dance_awning/dance_awning";
        dance_awningAnimation.end = 118;
        dance_awningAnimation.autoPlay = false;

        // water (components)
        const waterAnimation = new Animation(water);
        waterAnimation.key = "water/water";
        waterAnimation.end = 14;

        // water1 (components)
        const water1Animation = new Animation(water1);
        water1Animation.key = "water/water1";
        water1Animation.end = 20;

        // boombox (components)
        const boomboxAnimation = new Animation(boombox);
        boomboxAnimation.key = "boombox/boombox";
        boomboxAnimation.end = 15;

        // seat1_hitbox (components)
        const seat1_hitboxZone = new Zone(seat1_hitbox);
        seat1_hitboxZone.callback = () => this.world.client.sendMove(838, 467);
        seat1_hitboxZone.useHandCursor = false;

        // seat_hitbox (components)
        const seat_hitboxZone = new Zone(seat_hitbox);
        seat_hitboxZone.callback = () => this.world.client.sendMove(695, 475);
        seat_hitboxZone.useHandCursor = false;

        this.bg_cloud = bg_cloud;
        this.bg_cloud_1 = bg_cloud_1;
        this.dance = dance;
        this.dance_awning = dance_awning;
        this.seat1_hitbox = seat1_hitbox;
        this.hats_hit = hats_hit;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    create() {
        super.create()

        this.penguinOnBetaBox = false
    }

    update() {
        super.update()
        this.cameras.main.setBounds(0, 0, 1806, 1300);
        this.cameras.main.startFollow(this.world.client.penguin, true);

        // Cloud movement
        const cloudSpeed = 0.15;
        const cloudWidth = 1805;

        this.bg_cloud.x -= cloudSpeed;
        this.bg_cloud_1.x -= cloudSpeed;

        if (this.bg_cloud.x < -cloudWidth / 2) this.bg_cloud.x = this.bg_cloud_1.x + cloudWidth;
        if (this.bg_cloud_1.x < -cloudWidth / 2) this.bg_cloud_1.x = this.bg_cloud.x + cloudWidth;
    }

    onDanceDoorOver() {
        this.dance.play("dance_open");
        this.soundManager.play('sfx_DoorDanceOpen');
        this.dance_awning.visible = true;
        this.dance_awning.__Animation.play();
    }

    onDanceDoorOut() {
        this.dance.play("dance_close");
        this.soundManager.play('sfx_DoorDanceClose');
        this.dance_awning.visible = false;
        this.dance_awning.__Animation.stop();
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
