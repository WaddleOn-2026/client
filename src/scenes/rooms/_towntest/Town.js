/* START OF COMPILED CODE */

import RoomScene from "../RoomScene";
import SimpleButton from "../../components/SimpleButton";
import MoveTo from "../../components/MoveTo";
import Animation from "../../components/Animation";
import Button from "../../components/Button";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Town extends RoomScene {

    constructor() {
        super("Town");

        /** @type {Phaser.GameObjects.Sprite} */
        this.dance;
        /** @type {Phaser.GameObjects.Sprite} */
        this.dance_awning;
        /** @type {Array<Phaser.GameObjects.Container|Phaser.GameObjects.Image>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'dock': () => this.triggerRoom(800, 1270, 390),
            'forts': () => this.triggerRoom(801, 220, 520),
            'coffee': () => this.triggerRoom(110, 710, 400),
            'dance': () => this.triggerRoom(120, 340, 540),
            'gift': () => this.triggerRoom(130, 1110, 420),
        }

        this.music = '581'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("townnew-pack", "assets/media/rooms/_towntest/townnew-pack.json");
    }

    /** @returns {void} */
    _create() {

        // dance
        const dance = this.add.sprite(986, 311, "townnew", "dance0001");

        // bg
        this.add.image(987, 666, "townnew", "bg");

        // leds
        const leds = this.add.sprite(981, 44, "townnew", "leds/leds0001");

        // lights
        const lights = this.add.sprite(982, 104, "townnew", "lights/lights0001");

        // coffee
        const coffee = this.add.image(559, 422, "townnew", "coffee");

        // shop
        const shop = this.add.image(1257, 375, "townnew", "shop");

        // gift_back
        this.add.image(983, 300, "townnew", "gift_back");

        // signs
        this.add.image(909, 286, "townnew", "signs");

        // gift_top
        this.add.image(1213, 178, "townnew", "gift_top");

        // dance_enter
        const dance_enter = this.add.container(991, 432.08752655943783);

        // dance_enter_back
        const dance_enter_back = this.add.image(1, -74.08752690864071, "townnew", "dance_enter");
        dance_enter.add(dance_enter_back);

        // dance_awning
        const dance_awning = this.add.sprite(0, -117.08752690864071, "townnew", "dance_awning/dance_awning0001");
        dance_awning.visible = false;
        dance_enter.add(dance_awning);

        // stars
        const stars = this.add.image(1, -116.08752690864071, "townnew", "stars");
        dance_enter.add(stars);

        // box
        const box = this.add.sprite(986, 321, "townnew", "box0001");

        // clothes
        const clothes = this.add.image(1344, 471, "townnew", "clothes");

        // fence
        const fence = this.add.image(1090, 447.4426747867242, "townnew", "fence");
        fence.setOrigin(0.5, 0.6009698815164587);

        // fence1
        const fence1 = this.add.image(403, 542.2018462030106, "townnew", "fence1");
        fence1.setOrigin(0.5, 0.7068391613978481);

        // seat7
        const seat7 = this.add.image(687, 451.7904995755742, "townnew", "seat7");
        seat7.setOrigin(0.5, 0.3519843705788978);

        // seat8
        const seat8 = this.add.image(842, 445.5269997170495, "townnew", "seat8");
        seat8.setOrigin(0.5, 0.3992234012452072);

        // table3
        const table3 = this.add.image(766, 477, "townnew", "table3");

        // snow2
        this.add.image(1784, 759, "townnew", "snow2");

        // snow1
        const snow1 = this.add.image(1722, 793.4658189776019, "townnew", "snow1");
        snow1.setOrigin(0.5, 0.13240972114654811);

        // water
        const water = this.add.container(1642, 986.7420741418883);

        // water_back
        const water_back = this.add.image(1, -31.742074345153924, "townnew", "water_back");
        water.add(water_back);

        // water_effect1
        const water_effect1 = this.add.sprite(0, -66.74207434515392, "townnew", "water/water_effect10001");
        water.add(water_effect1);

        // table
        const table = this.add.image(214, 991.8833311724313, "townnew", "table");
        table.setOrigin(0.5, 0.41373014844014916);

        // snow
        this.add.image(196, 930, "townnew", "snow");

        // board
        const board = this.add.image(45, 577.0845863421633, "townnew", "board");
        board.setOrigin(0.5, 0.38878687054678207);

        // board1
        const board1 = this.add.image(247, 694.8335828425036, "townnew", "board1");
        board1.setOrigin(0.5, 0.6884950338393283);

        // seat1
        const seat1 = this.add.image(458, 887.0687778553774, "townnew", "seat1");
        seat1.setOrigin(0.5, 0.11133480150829393);

        // table1
        const table1 = this.add.image(445, 938, "townnew", "table1");

        // seat_2
        const seat_2 = this.add.image(426, 979.5191039563192, "townnew", "seat1");
        seat_2.setOrigin(0.5, 0.10201871112405446);

        // seat3
        const seat3 = this.add.image(421, 713.2184548450075, "townnew", "seat3");
        seat3.setOrigin(0.5, 0.09374516139356558);

        // seat_3
        const seat_3 = this.add.image(329, 712.6181571862171, "townnew", "seat3");
        seat_3.setOrigin(0.5, 0.10029765879044433);

        // seat5
        const seat5 = this.add.image(368, 756, "townnew", "seat5");

        // seat_4
        const seat_4 = this.add.image(418, 775.4725376411175, "townnew", "seat3");
        seat_4.setOrigin(0.5, 0.1306973383789749);

        // table2
        const table2 = this.add.image(86, 791.7735362552323, "townnew", "table2");
        table2.setOrigin(0.5, 0.571365472825038);

        // parasol
        const parasol = this.add.image(117, 809.4978076828589, "townnew", "parasol");
        parasol.setOrigin(0.5, 0.8501935533718985);

        // table2_1
        const table2_1 = this.add.image(221, 849.5282435062787, "townnew", "table2_1");
        table2_1.setOrigin(0.5, 0.602026194483202);

        // seat
        const seat = this.add.image(724.4786190706519, 1053.6464424623514, "townnew", "seat");
        seat.setOrigin(0.3075955614056648, 0.08857568691433561);

        // seat_1
        const seat_1 = this.add.image(1252.434532376168, 810.3202959773679, "townnew", "seat");
        seat_1.setOrigin(0.30287103620947686, 0.09836414628878228);

        // fountain
        const fountain = this.add.container(990, 960.6934615901415);

        // fountain_back
        const fountain_back = this.add.image(0, -61.69346159014151, "townnew", "fountain");
        fountain.add(fountain_back);

        // water_effect
        const water_effect = this.add.sprite(0, -163.6934615901415, "townnew", "water/water_effect0001");
        fountain.add(water_effect);

        // fg
        const fg = this.add.container(1837.9619406062359, 1420.5095032961874);

        // fg_back
        const fg_back = this.add.image(-966.9618753509187, -226.50949114401396, "townnew", "fg");
        fg.add(fg_back);

        // boombox
        const boombox = this.add.sprite(-115.96187535091872, -429.50949114401396, "townnew", "boombox0001");
        fg.add(boombox);

        // lists
        const sort = [fg, fountain, seat_1, seat, table2_1, parasol, table2, seat_4, seat5, seat_3, seat3, seat_2, table1, seat1, board1, board, table, water, snow1, table3, seat8, seat7, fence1, fence, clothes, dance_enter];

        // dance (components)
        const danceSimpleButton = new SimpleButton(dance);
        danceSimpleButton.hoverCallback = () => this.onDanceDoorOver();
        danceSimpleButton.hoverOutCallback = () => this.onDanceDoorOut();
        const danceMoveTo = new MoveTo(dance);
        danceMoveTo.x = 990;
        danceMoveTo.y = 405;

        // leds (components)
        const ledsAnimation = new Animation(leds);
        ledsAnimation.key = "leds/leds";
        ledsAnimation.end = 48;

        // lights (components)
        const lightsAnimation = new Animation(lights);
        lightsAnimation.key = "lights/lights";
        lightsAnimation.end = 170;

        // coffee (components)
        const coffeeButton = new Button(coffee);
        coffeeButton.spriteName = "coffee";
        coffeeButton.activeFrame = false;
        coffeeButton.pixelPerfect = true;
        const coffeeMoveTo = new MoveTo(coffee);
        coffeeMoveTo.x = 565;
        coffeeMoveTo.y = 450;

        // shop (components)
        const shopButton = new Button(shop);
        shopButton.spriteName = "shop";
        shopButton.activeFrame = false;
        shopButton.pixelPerfect = true;
        const shopMoveTo = new MoveTo(shop);
        shopMoveTo.x = 1250;
        shopMoveTo.y = 425;

        // dance_awning (components)
        const dance_awningAnimation = new Animation(dance_awning);
        dance_awningAnimation.key = "dance_awning/dance_awning";
        dance_awningAnimation.end = 118;
        dance_awningAnimation.autoPlay = false;

        // box (components)
        const boxAnimation = new Animation(box);
        boxAnimation.key = "box";
        boxAnimation.end = 12;

        // water_effect1 (components)
        const water_effect1Animation = new Animation(water_effect1);
        water_effect1Animation.key = "water/water_effect1";
        water_effect1Animation.end = 20;

        // water_effect (components)
        const water_effectAnimation = new Animation(water_effect);
        water_effectAnimation.key = "water/water_effect";
        water_effectAnimation.end = 14;

        // boombox (components)
        const boomboxAnimation = new Animation(boombox);
        boomboxAnimation.key = "boombox";
        boomboxAnimation.end = 15;

        this.dance = dance;
        this.dance_awning = dance_awning;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    update() {
        this.cameras.main.setBounds(0, 0, 1800, 1300);
        this.cameras.main.startFollow(this.world.client.penguin, true);
    }

    onDanceDoorOver() {
        this.dance.play("dance_open");
        this.dance_awning.visible = true;
        this.dance_awning.__Animation.play();
    }

    onDanceDoorOut() {
        this.dance.play("dance_close");
        this.dance_awning.visible = false;
        this.dance_awning.__Animation.stop();
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
