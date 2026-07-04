import RoomScene from '../RoomScene'

import { Animation, Button, MoveTo, ShowHint, SimpleButton, Zone } from '@components/components'


/* START OF COMPILED CODE */

export default class Pet extends RoomScene {

    constructor() {
        super("Pet");

        /** @type {Phaser.GameObjects.Sprite} */
        this.pufflescape;
        /** @type {Phaser.GameObjects.Sprite} */
        this.cannon_window;
        /** @type {Phaser.GameObjects.Sprite} */
        this.cannon;
        /** @type {Phaser.GameObjects.Sprite} */
        this.anim2;
        /** @type {Phaser.GameObjects.Sprite} */
        this.anim3;
        /** @type {Phaser.GameObjects.Sprite} */
        this.anim4;
        /** @type {Phaser.GameObjects.Sprite} */
        this.puffle_park;
        /** @type {Phaser.GameObjects.Sprite} */
        this.machine;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_8;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_5;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_4;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_3;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_2;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_1;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_44;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_43;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_9;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_10;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_11;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_12;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_13;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_14;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_15;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_16;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_17;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_18;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_19;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_20;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_21;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_22;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_23;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_24;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_25;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_26;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_27;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_28;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_29;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_30;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_31;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_32;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_33;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_34;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_35;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_36;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_37;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_38;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_39;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_40;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_41;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_42;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_6;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_light_7;
        /** @type {Phaser.GameObjects.Container} */
        this.berry_mini_lights;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mini_lights;
        /** @type {Phaser.GameObjects.Sprite} */
        this.anim1;
        /** @type {Phaser.GameObjects.Image} */
        this.berry_hover;
        /** @type {Phaser.GameObjects.Sprite} */
        this.spout;
        /** @type {Phaser.GameObjects.Sprite} */
        this.spout_overlay;
        /** @type {Phaser.GameObjects.Sprite} */
        this.white;
        /** @type {Phaser.GameObjects.Sprite} */
        this.purple;
        /** @type {Phaser.GameObjects.Sprite} */
        this.yellow;
        /** @type {Phaser.GameObjects.Sprite} */
        this.brown;
        /** @type {Phaser.GameObjects.Sprite} */
        this.green;
        /** @type {Phaser.GameObjects.Sprite} */
        this.dog;
        /** @type {Phaser.GameObjects.Sprite} */
        this.blue;
        /** @type {Phaser.GameObjects.Sprite} */
        this.cat;
        /** @type {Phaser.GameObjects.Sprite} */
        this.red;
        /** @type {Phaser.GameObjects.Image} */
        this.light;
        /** @type {Phaser.GameObjects.Sprite} */
        this.orange;
        /** @type {Phaser.GameObjects.Sprite} */
        this.pink;
        /** @type {Phaser.GameObjects.Image} */
        this.rug_puffles;
        /** @type {Phaser.GameObjects.Sprite} */
        this.flying_berry;
        /** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Container|Phaser.GameObjects.Sprite>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'plaza': () => this.triggerRoom(300, 380, 560),
            'berry': () => this.interface.prompt.showWindow('Feature under development.', 'single'),
            'cannon': () => this.interface.prompt.showWindow('Feature under development.', 'single'),
            'pufflescape': () => this.interface.prompt.showWindow('Feature under development.', 'single'),
            'adopt': () => this.onAdoptCatalogClick(),
            'park': () => this.interface.prompt.showWindow('Feature under development.', 'single'), // 240, 390
            'hotel': () => this.interface.prompt.showWindow('Feature under development.', 'single') // 1260, 500
        }

        this.music = 'Me_And_My_Puffle'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("pet-pack", "assets/media/rooms/pet/pet-pack.json");
    }

    /** @returns {void} */
    _create() {

        // plaza_back
        this.add.image(930, 308, "pet", "plaza_back");

        // pufflescape_back
        this.add.image(984, 185, "pet", "pufflescape_back");

        // pufflescape
        const pufflescape = this.add.sprite(995, 220, "pet", "pufflescape/pufflescape0001");

        // pufflescape_tube
        this.add.image(1003, 121, "pet", "pufflescape_tube");

        // cannon_back1
        this.add.image(1194, 218, "pet", "cannon_back1");

        // cannon_window
        const cannon_window = this.add.sprite(1186, 157, "pet", "cannon_window/cannon_window0001");

        // cannon_back
        this.add.image(1212, 278, "pet", "cannon_back");

        // cannon
        const cannon = this.add.sprite(1237, 226, "pet", "cannon/cannon0001");

        // cannon_top
        this.add.image(1209, 188, "pet", "cannon_top");

        // plaza
        const plaza = this.add.image(761.5, 194, "pet", "plaza");

        // tubes1
        this.add.image(770, 480, "pet", "tubes1");

        // anim2
        const anim2 = this.add.sprite(989, 615, "pet", "anim2/blue/blue0001");

        // anim3
        const anim3 = this.add.sprite(174, 149, "pet", "anim3/blue/blue0001");

        // anim4
        const anim4 = this.add.sprite(832, 12, "pet", "anim4/blue/blue0001");

        // park
        const park = this.add.image(1459.5, 344, "pet", "park");

        // puffle_park
        const puffle_park = this.add.sprite(1478.5, 445, "pet", "puffle_park/puffle_park0001");
        puffle_park.visible = false;

        // bg
        this.add.image(771, 480, "pet", "bg");

        // exit_sign
        this.add.image(1463, 145, "pet", "exit_sign");

        // machine
        const machine = this.add.sprite(562, 170, "pet", "machine/machine0001");

        // berry_mini_lights
        const berry_mini_lights = this.add.container(519, 34);

        // mini_light_8
        const mini_light_8 = this.add.sprite(8, 29, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_8);

        // mini_light_5
        const mini_light_5 = this.add.sprite(25, 12, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_5);

        // mini_light_4
        const mini_light_4 = this.add.sprite(32, 7, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_4);

        // mini_light_3
        const mini_light_3 = this.add.sprite(40, 3, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_3);

        // mini_light_2
        const mini_light_2 = this.add.sprite(48, 1, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_2);

        // mini_light_1
        const mini_light_1 = this.add.sprite(57, 0, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_1);

        // mini_light_44
        const mini_light_44 = this.add.sprite(66, 1, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_44);

        // mini_light_43
        const mini_light_43 = this.add.sprite(75, 3, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_43);

        // mini_light_9
        const mini_light_9 = this.add.sprite(4, 36, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_9);

        // mini_light_10
        const mini_light_10 = this.add.sprite(1, 44, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_10);

        // mini_light_11
        const mini_light_11 = this.add.sprite(0, 52, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_11);

        // mini_light_12
        const mini_light_12 = this.add.sprite(0, 60, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_12);

        // mini_light_13
        const mini_light_13 = this.add.sprite(1, 68, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_13);

        // mini_light_14
        const mini_light_14 = this.add.sprite(3, 76, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_14);

        // mini_light_15
        const mini_light_15 = this.add.sprite(6, 84, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_15);

        // mini_light_16
        const mini_light_16 = this.add.sprite(10, 91, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_16);

        // mini_light_17
        const mini_light_17 = this.add.sprite(14, 97, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_17);

        // mini_light_18
        const mini_light_18 = this.add.sprite(20, 102, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_18);

        // mini_light_19
        const mini_light_19 = this.add.sprite(26, 107, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_19);

        // mini_light_20
        const mini_light_20 = this.add.sprite(33, 111, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_20);

        // mini_light_21
        const mini_light_21 = this.add.sprite(40, 114, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_21);

        // mini_light_22
        const mini_light_22 = this.add.sprite(48, 115.5, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_22);

        // mini_light_23
        const mini_light_23 = this.add.sprite(56, 116, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_23);

        // mini_light_24
        const mini_light_24 = this.add.sprite(64, 115, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_24);

        // mini_light_25
        const mini_light_25 = this.add.sprite(72, 113, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_25);

        // mini_light_26
        const mini_light_26 = this.add.sprite(79, 110, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_26);

        // mini_light_27
        const mini_light_27 = this.add.sprite(86, 106, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_27);

        // mini_light_28
        const mini_light_28 = this.add.sprite(93, 101, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_28);

        // mini_light_29
        const mini_light_29 = this.add.sprite(99, 96, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_29);

        // mini_light_30
        const mini_light_30 = this.add.sprite(104, 89, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_30);

        // mini_light_31
        const mini_light_31 = this.add.sprite(108, 81, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_31);

        // mini_light_32
        const mini_light_32 = this.add.sprite(112, 73, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_32);

        // mini_light_33
        const mini_light_33 = this.add.sprite(114, 65, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_33);

        // mini_light_34
        const mini_light_34 = this.add.sprite(114, 57, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_34);

        // mini_light_35
        const mini_light_35 = this.add.sprite(113, 50, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_35);

        // mini_light_36
        const mini_light_36 = this.add.sprite(111, 42, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_36);

        // mini_light_37
        const mini_light_37 = this.add.sprite(108, 34.5, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_37);

        // mini_light_38
        const mini_light_38 = this.add.sprite(105, 27, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_38);

        // mini_light_39
        const mini_light_39 = this.add.sprite(101, 21, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_39);

        // mini_light_40
        const mini_light_40 = this.add.sprite(96, 15, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_40);

        // mini_light_41
        const mini_light_41 = this.add.sprite(89, 10, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_41);

        // mini_light_42
        const mini_light_42 = this.add.sprite(82, 6, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_42);

        // mini_light_6
        const mini_light_6 = this.add.sprite(18.5, 17, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_6);

        // mini_light_7
        const mini_light_7 = this.add.sprite(12.5, 22.4, "pet", "mini_light/mini_light0001");
        berry_mini_lights.add(mini_light_7);

        // puffle_berry
        this.add.image(575.5, 92, "pet", "puffle_berry");

        // mini_lights
        const mini_lights = this.add.sprite(584.5, 72.5, "pet", "mini_lights/mini_lights0001");

        // tubes
        this.add.image(840.5, 200.5, "pet", "tubes");

        // anim1
        const anim1 = this.add.sprite(1355, 56.5, "pet", "anim1/blue/blue0001");

        // berry_bottom
        this.add.image(546.5, 378, "pet", "berry_bottom");

        // berry_hover
        const berry_hover = this.add.image(548, 252, "pet", "berry_hover");
        berry_hover.visible = false;

        // spout
        const spout = this.add.sprite(485, 306, "pet", "spout/spout0001");

        // spout_overlay
        const spout_overlay = this.add.sprite(485, 306, "pet", "spout/spout0001");
        spout_overlay.visible = false;
        spout_overlay.alpha = 0.15;
        spout_overlay.alphaTopLeft = 0.15;
        spout_overlay.alphaTopRight = 0.15;
        spout_overlay.alphaBottomLeft = 0.15;
        spout_overlay.alphaBottomRight = 0.15;
        spout_overlay.tintFill = true;
        spout_overlay.tintTopLeft = 16776841;
        spout_overlay.tintTopRight = 16776841;
        spout_overlay.tintBottomLeft = 16776841;
        spout_overlay.tintBottomRight = 16776841;

        // puffles_house
        const puffles_house = this.add.container(230.5, 255);

        // house
        const house = this.add.image(79.5, 89, "pet", "house");
        puffles_house.add(house);

        // white
        const white = this.add.sprite(147, 21.5, "pet", "white/white0001");
        puffles_house.add(white);

        // house_top
        const house_top = this.add.image(177.5, 1, "pet", "house_top");
        puffles_house.add(house_top);

        // purple
        const purple = this.add.sprite(54.5, 0, "pet", "purple/purple0001");
        puffles_house.add(purple);

        // yellow
        const yellow = this.add.sprite(121, 58, "pet", "yellow/yellow0001");
        puffles_house.add(yellow);

        // brown
        const brown = this.add.sprite(64.5, 60.5, "pet", "brown/brown0001");
        puffles_house.add(brown);

        // green
        const green = this.add.sprite(0, 73, "pet", "green/green0001");
        puffles_house.add(green);

        // dog
        const dog = this.add.sprite(42, 97.5, "pet", "dog/dog0001");
        puffles_house.add(dog);

        // blue
        const blue = this.add.sprite(1.5, 129, "pet", "blue/blue0001");
        puffles_house.add(blue);

        // cat
        const cat = this.add.sprite(104.5, 103, "pet", "cat/cat0001");
        puffles_house.add(cat);

        // red
        const red = this.add.sprite(151.5, 93.5, "pet", "red/red0001");
        puffles_house.add(red);

        // light
        const light = this.add.image(79.5, 40, "pet", "light");
        light.visible = false;
        puffles_house.add(light);

        // bg_top
        this.add.image(760, 397, "pet", "bg_top");

        // stick
        this.add.image(313, 458, "pet", "stick");

        // sign
        this.add.image(317.5, 127, "pet", "sign");

        // orange
        const orange = this.add.sprite(339.5, 145.5, "pet", "orange/orange0001");

        // pink
        const pink = this.add.sprite(258, 161, "pet", "pink/pink0001");

        // black
        const black = this.add.sprite(415, 159, "pet", "black/black0001");

        // rug
        this.add.image(760, 689, "pet", "rug");

        // rug_puffles
        const rug_puffles = this.add.image(766, 684, "pet", "rug_puffles_blue");

        // flying_berry
        const flying_berry = this.add.sprite(312.5, 262, "pet", "flying_berry/flying_berry0001");

        // car
        const car = this.add.image(1216, 464.68134624717806, "pet", "car");
        car.setOrigin(0.5, 0.635286148555971);

        // cart_top
        const cart_top = this.add.image(1213.564453125, 513.2967529739611, "pet", "cart_top");
        cart_top.setOrigin(0.5411108349968449, 0.5116824612191809);

        // fence1
        const fence1 = this.add.image(1425, 614.3793805183531, "pet", "fence1");
        fence1.setOrigin(0.5, 0.8031330702923276);

        // furniture2
        const furniture2 = this.add.image(1322.43359375, 684.3692793488968, "pet", "furniture2");
        furniture2.setOrigin(0.3651525107685712, 0.7442982335822032);

        // fence
        const fence = this.add.image(1316, 525.3094038741312, "pet", "fence");
        fence.setOrigin(0.5, 0.8124760109401405);

        // furniture2_top
        const furniture2_top = this.add.image(1319.5, 919.5634869061205, "pet", "furniture2_top");
        furniture2_top.setOrigin(0.5, 0.7502073860700367);

        // book
        const book = this.add.sprite(256, 544.7243407522749, "pet", "book/book0001");
        book.setOrigin(0.5, 0.7222353760492819);

        // dish2
        const dish2 = this.add.image(1022.7523193359375, 835.5432871731036, "pet", "dish2");
        dish2.setOrigin(0.5015668808983741, 0.20127943966623718);

        // skate
        const skate = this.add.image(974.122214802725, 763.2178344726562, "pet", "skate");
        skate.setOrigin(0.43395923590264346, 0.3002261788743753);

        // ball
        const ball = this.add.image(469, 426.359130859375, "pet", "ball");
        ball.setOrigin(0.5, 0.6947516417637722);

        // dish
        const dish = this.add.image(898.5, 408.08927650124315, "pet", "dish");
        dish.setOrigin(0.5, 0.6263948864052793);

        // dish1
        const dish1 = this.add.image(935, 437.43565069779834, "pet", "dish1");
        dish1.setOrigin(0.5, 0.49026951957104503);

        // hotel
        const hotel = this.add.image(58, 539.5, "pet", "hotel");

        // hotel_top
        const hotel_top = this.add.image(190.38850781937077, 579.2120933453892, "pet", "hotel_top");
        hotel_top.setOrigin(0.9357210100331851, 0.532060905865007);

        // art
        const art = this.add.image(242.42232745520653, 587.3221435546875, "pet", "art");
        art.setOrigin(0.32011454341863327, 0.5039525613018365);

        // thing
        const thing = this.add.image(220.5, 657.5115620989584, "pet", "thing");
        thing.setOrigin(0.5, 0.5163155177251354);

        // furniture
        const furniture = this.add.image(330.5, 804.7364669666064, "pet", "furniture");
        furniture.setOrigin(0.5, 0.160253217230167);

        // furniture1
        const furniture1 = this.add.image(550, 791.8356849615805, "pet", "furniture1");
        furniture1.setOrigin(0.5, 0.2069308318710905);

        // furniture1_top
        const furniture1_top = this.add.image(573, 833.0157993126588, "pet", "furniture1_top");
        furniture1_top.setOrigin(0.5, 0.67386264081892);

        // fg
        const fg = this.add.image(1540, 1003, "pet", "fg");
        fg.setOrigin(1, 1);

        // interface_catalogs
        const interface_catalogs = this.add.container(1542.3895263671875, 1004.160158751343);

        // adopt
        const adopt = this.add.image(-116.8895747603433, -127.16016049433586, "pet", "adopt");
        interface_catalogs.add(adopt);

        // book_obj
        const book_obj = this.add.image(-136.8895747603433, -264.16016049433586, "pet", "book_obj");
        interface_catalogs.add(book_obj);

        // berry_hit
        const berry_hit = this.add.polygon(597, 252, "-34.19240876302051 392.66415537054763 -24.915453511824595 204.93737507295134 23.01677336594541 -0.4086813147219459 172.9161403305666 0.010438152546470292 171.29687287408743 375.7026136649632 212.97439684528652 412.24594990057994 211.58011978543746 429.80147328847755 204.4400719570531 439.9403412047833 188.98806847761492 455.14828209585426 169.52700888719554 461.6353019593273 144.2276314196503 466.17621586375856 108.18781298875115 467.6271153053014 77.4332280726941 459.36688420170447 54.966192654200455 447.9170813620191");
        berry_hit.isFilled = true;
        berry_hit.fillColor = 1690752;
        berry_hit.fillAlpha = 0.5;

        // adopt_hit
        const adopt_hit = this.add.polygon(311, 250, "16.86987253044086 371.73480582667725 5.567454044788008 166.81786737921448 24.035551134291865 65.03750426918774 229.84148340596298 11.310665995545634 269.988429302114 113.94849461039635 262.45210337392325 355.36465473518166 144.66933640890218 405.09446449881364 117.42325330455137 370.8051905961");
        adopt_hit.isFilled = true;
        adopt_hit.fillColor = 1690752;
        adopt_hit.fillAlpha = 0.5;

        // pufflescape_hit
        const pufflescape_hit = this.add.polygon(1011, 162, "-8.13908247707181 295.6064531457886 -7.857254237564689 72.05667983849571 5.102595212658784 64.37716503404867 27.314892126109825 57.603908576135325 44.24803327089329 54.31688705979502 77.44850545421355 53.643211704869046 115.07764349681871 55.7491039939715 128.33704485010287 57.45388416796517 140.45992608739095 60.48460447728722 156.93946776932978 66.73546511526398 165.46336863929798 72.03922565657759 165.5309161503942 101.32006631372857 166.0228781527452 316.94096288719555");
        pufflescape_hit.isFilled = true;
        pufflescape_hit.fillColor = 1690752;
        pufflescape_hit.fillAlpha = 0.5;

        // cannon_hit
        const cannon_hit = this.add.polygon(1220, 172.27289500932199, "-18.9465733814106 301.1859856405868 -9.306493784007131 64.12619857888143 -6.7173815203240395 51.840278722680864 -0.3062742433718597 37.923484877589715 7.981254675614849 26.8213234955507 20.80346922951921 16.501004464359482 31.453771521786933 11.248206470432876 47.90564815522302 6.2137524186709925 62.559505484458526 4.146030218840224 83.37836551130076 3.052951678030979 108.16527269240655 4.259453450807371 124.14626830881033 6.922952720208002 143.55176298587193 13.201200998080878 161.8157579760476 21.952698597540063 181.5236100654009 40.620637893296646 189.09825664363288 51.261212848432024 196.49255449381175 67.13190091710851 203.34362763830538 90.62059442182505 200.93489452676863 379.6289826149621");
        cannon_hit.setOrigin(0.5, 0.18737492972281436);
        cannon_hit.isFilled = true;
        cannon_hit.fillColor = 1690752;
        cannon_hit.fillAlpha = 0.5;

        // lists
        const sort = [fg, interface_catalogs, car, cart_top, fence1, furniture2, fence, furniture2_top, book, dish2, skate, ball, dish, dish1, hotel_top, art, thing, furniture, furniture1, furniture1_top];

        // pufflescape (components)
        const pufflescapeAnimation = new Animation(pufflescape);
        pufflescapeAnimation.key = "pufflescape/pufflescape";
        pufflescapeAnimation.end = 70;
        pufflescapeAnimation.autoPlay = false;

        // cannon_window (components)
        const cannon_windowAnimation = new Animation(cannon_window);
        cannon_windowAnimation.key = "cannon_window/cannon_window";
        cannon_windowAnimation.end = 61;
        cannon_windowAnimation.repeat = 0;
        cannon_windowAnimation.autoPlay = false;

        // cannon (components)
        const cannonAnimation = new Animation(cannon);
        cannonAnimation.key = "cannon/cannon";
        cannonAnimation.end = 61;
        cannonAnimation.repeat = 0;
        cannonAnimation.autoPlay = false;

        // plaza (components)
        const plazaButton = new Button(plaza);
        plazaButton.spriteName = "plaza";
        plazaButton.activeFrame = false;
        const plazaMoveTo = new MoveTo(plaza);
        plazaMoveTo.x = 760;
        plazaMoveTo.y = 320;

        // park (components)
        const parkButton = new Button(park);
        parkButton.spriteName = "park";
        parkButton.hoverCallback = () => this.onParkOver();
        parkButton.hoverOutCallback = () => this.onParkOut();
        parkButton.activeFrame = false;
        const parkMoveTo = new MoveTo(park);
        parkMoveTo.x = 1380;
        parkMoveTo.y = 510;

        // puffle_park (components)
        const puffle_parkAnimation = new Animation(puffle_park);
        puffle_parkAnimation.key = "puffle_park/puffle_park";
        puffle_parkAnimation.end = 67;
        puffle_parkAnimation.autoPlay = false;

        // spout (components)
        const spoutAnimation = new Animation(spout);
        spoutAnimation.key = "spout/spout";
        spoutAnimation.end = 11;
        spoutAnimation.repeat = 0;
        spoutAnimation.autoPlay = false;

        // spout_overlay (components)
        const spout_overlayAnimation = new Animation(spout_overlay);
        spout_overlayAnimation.key = "spout/spout";
        spout_overlayAnimation.end = 11;
        spout_overlayAnimation.repeat = 0;
        spout_overlayAnimation.autoPlay = false;

        // white (components)
        const whiteAnimation = new Animation(white);
        whiteAnimation.key = "white/white";
        whiteAnimation.end = 55;

        // purple (components)
        const purpleAnimation = new Animation(purple);
        purpleAnimation.key = "purple/purple";
        purpleAnimation.end = 61;

        // yellow (components)
        const yellowAnimation = new Animation(yellow);
        yellowAnimation.key = "yellow/yellow";
        yellowAnimation.end = 59;

        // brown (components)
        const brownAnimation = new Animation(brown);
        brownAnimation.key = "brown/brown";
        brownAnimation.end = 52;

        // green (components)
        const greenAnimation = new Animation(green);
        greenAnimation.key = "green/green";
        greenAnimation.end = 56;

        // dog (components)
        const dogAnimation = new Animation(dog);
        dogAnimation.key = "dog/dog";
        dogAnimation.end = 50;

        // blue (components)
        const blueAnimation = new Animation(blue);
        blueAnimation.key = "blue/blue";
        blueAnimation.end = 57;

        // cat (components)
        const catAnimation = new Animation(cat);
        catAnimation.key = "cat/cat";
        catAnimation.end = 50;

        // red (components)
        const redAnimation = new Animation(red);
        redAnimation.key = "red/red";
        redAnimation.end = 64;

        // pink (components)
        const pinkAnimation = new Animation(pink);
        pinkAnimation.key = "pink/pink";
        pinkAnimation.end = 62;

        // black (components)
        const blackAnimation = new Animation(black);
        blackAnimation.key = "black/black";
        blackAnimation.end = 67;

        // book (components)
        const bookSimpleButton = new SimpleButton(book);
        bookSimpleButton.callback = () => this.onPetCatalogClick();
        const bookAnimation = new Animation(book);
        bookAnimation.key = "book/book";
        bookAnimation.start = 2;
        bookAnimation.end = 10;
        bookAnimation.repeat = 0;
        bookAnimation.autoPlay = false;
        bookAnimation.onHover = true;

        // hotel (components)
        const hotelButton = new Button(hotel);
        hotelButton.spriteName = "hotel";
        hotelButton.activeFrame = false;
        const hotelMoveTo = new MoveTo(hotel);
        hotelMoveTo.x = 100;
        hotelMoveTo.y = 700;

        // adopt (components)
        const adoptButton = new Button(adopt);
        adoptButton.spriteName = "adopt";
        adoptButton.callback = () => this.onAdoptCatalogClick();
        adoptButton.activeFrame = false;
        adoptButton.pixelPerfect = true;

        // book_obj (components)
        const book_objButton = new Button(book_obj);
        book_objButton.spriteName = "book_obj";
        book_objButton.callback = () => this.onPetCatalogClick();
        book_objButton.activeFrame = false;
        book_objButton.pixelPerfect = true;

        // berry_hit (components)
        const berry_hitZone = new Zone(berry_hit);
        berry_hitZone.hoverCallback = () => this.onBerryOver();
        berry_hitZone.hoverOutCallback = () => this.onBerryOut();
        berry_hitZone.isPolygon = true;
        const berry_hitMoveTo = new MoveTo(berry_hit);
        berry_hitMoveTo.x = 578;
        berry_hitMoveTo.y = 430;

        // adopt_hit (components)
        const adopt_hitZone = new Zone(adopt_hit);
        adopt_hitZone.hoverCallback = () => this.onAdoptOver();
        adopt_hitZone.hoverOutCallback = () => this.onAdoptOut();
        adopt_hitZone.isPolygon = true;
        const adopt_hitMoveTo = new MoveTo(adopt_hit);
        adopt_hitMoveTo.x = 360;
        adopt_hitMoveTo.y = 480;

        // pufflescape_hit (components)
        const pufflescape_hitZone = new Zone(pufflescape_hit);
        pufflescape_hitZone.hoverCallback = () => this.onPufflescapeOver();
        pufflescape_hitZone.hoverOutCallback = () => this.onPufflescapeOut();
        pufflescape_hitZone.isPolygon = true;
        const pufflescape_hitShowHint = new ShowHint(pufflescape_hit);
        pufflescape_hitShowHint.text = "pufflescape_hint";
        const pufflescape_hitMoveTo = new MoveTo(pufflescape_hit);
        pufflescape_hitMoveTo.x = 1000;
        pufflescape_hitMoveTo.y = 300;

        // cannon_hit (components)
        const cannon_hitZone = new Zone(cannon_hit);
        cannon_hitZone.hoverCallback = () => this.onCannonOver();
        cannon_hitZone.hoverOutCallback = () => this.onCannonOut();
        cannon_hitZone.isPolygon = true;
        const cannon_hitShowHint = new ShowHint(cannon_hit);
        cannon_hitShowHint.text = "launch_hint";
        const cannon_hitMoveTo = new MoveTo(cannon_hit);
        cannon_hitMoveTo.x = 1150;
        cannon_hitMoveTo.y = 420;

        this.pufflescape = pufflescape;
        this.cannon_window = cannon_window;
        this.cannon = cannon;
        this.anim2 = anim2;
        this.anim3 = anim3;
        this.anim4 = anim4;
        this.puffle_park = puffle_park;
        this.machine = machine;
        this.mini_light_8 = mini_light_8;
        this.mini_light_5 = mini_light_5;
        this.mini_light_4 = mini_light_4;
        this.mini_light_3 = mini_light_3;
        this.mini_light_2 = mini_light_2;
        this.mini_light_1 = mini_light_1;
        this.mini_light_44 = mini_light_44;
        this.mini_light_43 = mini_light_43;
        this.mini_light_9 = mini_light_9;
        this.mini_light_10 = mini_light_10;
        this.mini_light_11 = mini_light_11;
        this.mini_light_12 = mini_light_12;
        this.mini_light_13 = mini_light_13;
        this.mini_light_14 = mini_light_14;
        this.mini_light_15 = mini_light_15;
        this.mini_light_16 = mini_light_16;
        this.mini_light_17 = mini_light_17;
        this.mini_light_18 = mini_light_18;
        this.mini_light_19 = mini_light_19;
        this.mini_light_20 = mini_light_20;
        this.mini_light_21 = mini_light_21;
        this.mini_light_22 = mini_light_22;
        this.mini_light_23 = mini_light_23;
        this.mini_light_24 = mini_light_24;
        this.mini_light_25 = mini_light_25;
        this.mini_light_26 = mini_light_26;
        this.mini_light_27 = mini_light_27;
        this.mini_light_28 = mini_light_28;
        this.mini_light_29 = mini_light_29;
        this.mini_light_30 = mini_light_30;
        this.mini_light_31 = mini_light_31;
        this.mini_light_32 = mini_light_32;
        this.mini_light_33 = mini_light_33;
        this.mini_light_34 = mini_light_34;
        this.mini_light_35 = mini_light_35;
        this.mini_light_36 = mini_light_36;
        this.mini_light_37 = mini_light_37;
        this.mini_light_38 = mini_light_38;
        this.mini_light_39 = mini_light_39;
        this.mini_light_40 = mini_light_40;
        this.mini_light_41 = mini_light_41;
        this.mini_light_42 = mini_light_42;
        this.mini_light_6 = mini_light_6;
        this.mini_light_7 = mini_light_7;
        this.berry_mini_lights = berry_mini_lights;
        this.mini_lights = mini_lights;
        this.anim1 = anim1;
        this.berry_hover = berry_hover;
        this.spout = spout;
        this.spout_overlay = spout_overlay;
        this.white = white;
        this.purple = purple;
        this.yellow = yellow;
        this.brown = brown;
        this.green = green;
        this.dog = dog;
        this.blue = blue;
        this.cat = cat;
        this.red = red;
        this.light = light;
        this.orange = orange;
        this.pink = pink;
        this.rug_puffles = rug_puffles;
        this.flying_berry = flying_berry;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    create() {
        super.create();

        this._adoptOutRequested = false;
        this._adoptSteps = [
            { frame: 2, targets: [this.purple] },
            { frame: 4, targets: [this.green] },
            { frame: 6, targets: [this.pink] },
            { frame: 8, targets: [this.blue] },
            { frame: 9, targets: [this.dog] },
            { frame: 10, targets: [this.red] },
            { frame: 12, targets: [this.brown, this.orange, this.cat] },
            { frame: 14, targets: [this.yellow] }
        ];

        this.puffleTargets = [this.purple, this.green, this.pink, this.blue, this.dog, this.red, this.brown, this.orange, this.cat, this.yellow];
        this.puffleTargets.forEach(o => this.resetAdoptState(o));
        this.resetAdoptState(this.white);

        for (let i = 1; i <= 44; i++) {
            const obj = this[`mini_light_${i}`];
            obj.play("mini_light");
            obj.anims.setCurrentFrame(obj.anims.currentAnim.frames[i - 1]);
        }

        this._puffleColors = ["blue", "pink", "red", "green", "purple", "yellow", "black", "white", "orange", "brown"];
        [this.anim1, this.anim2, this.anim3, this.anim4].forEach((animSprite, index) => {
            this.playPuffleTubeAnimation(animSprite, index + 1);
        });

        switch (this.client.penguin.equipped.puffle.id) {
            case 751:
                this.rug_puffles.setFrame("rug_puffles_pink")
                break
            case 752:
                this.rug_puffles.setFrame("rug_puffles_black")
                break
            case 753:
                this.rug_puffles.setFrame("rug_puffles_green")
                break
            case 754:
                this.rug_puffles.setFrame("rug_puffles_purple")
                break
            case 755:
                this.rug_puffles.setFrame("rug_puffles_red")
                break
            case 756:
                this.rug_puffles.setFrame("rug_puffles_yellow")
                break
            case 757:
                this.rug_puffles.setFrame("rug_puffles_white")
                break
            case 758:
                this.rug_puffles.setFrame("rug_puffles_orange")
                break
            case 759:
                this.rug_puffles.setFrame("rug_puffles_brown")
                break
            case 1007:
                this.rug_puffles.setFrame("rug_puffles_orange");
                break
            default:
                this.rug_puffles.setFrame("rug_puffles_blue")
                break
            }
    }

    onPetCatalogClick() {
        this.interface.loadWidget('PetsCatalog')
    }

    onAdoptCatalogClick() {
        this.interface.loadWidget('AdoptCatalog')
    }

    onParkOver() {
        this.puffle_park.visible = true;
        this.puffle_park.__Animation.play();
    }

    onParkOut() {
        this.puffle_park.visible = false;
        this.puffle_park.__Animation.stop();
    }

    onCannonOver() {
        this.cannon.__Animation.play();
        this.cannon_window.__Animation.play();
    }

    onCannonOut() {
        this.cannon.__Animation.stop();
        this.cannon_window.__Animation.stop();
    }

    onPufflescapeOver() {
        this.pufflescape.__Animation.play();
    }

    onPufflescapeOut() {
        this.pufflescape.__Animation.stop();
    }

    onBerryOver() {
        this.berry_hover.visible = true;
        this.spout_overlay.visible = true;
    }

    onBerryOut() {
        this.berry_hover.visible = false;
        this.spout_overlay.visible = false;
    }

    onAdoptOver() {
        this._adoptOutRequested = false;
        this.light.visible = true;

        const allTargets = [...this.puffleTargets, this.white];
        allTargets.forEach(o => {
            o.removeAllListeners();
            this.resetAdoptState(o);
        });

        const events = this._adoptSteps.map(step => ({
            frame: step.frame,
            action: () => {
                if (step.frame === 2) {
                    this.white.play("white_anim");
                    this.white._jumped = true;
                    this.white.once("animationcomplete", () => this.white.play("white_jumping"));
                }

                step.targets.forEach(target => {
                    const base = this.getPuffleAnimBase(target);
                    if (!base) return;

                    target.play(base + "_jumping");
                    target._jumped = true;

                    if (this._adoptOutRequested) this.queueEnd(target);
                });
            }
        }));

        this.playTimeline(events);
    }

    onAdoptOut() {
        if (this._adoptOutRequested) return;
        this._adoptOutRequested = true;
        this.light.visible = false;

        this.white.once("animationrepeat", () => {
            if (this._adoptOutRequested && !this.white._ended) {
                this.white._ended = true;
                this.white.play("white_end");
            }
        });

        this.puffleTargets.forEach(o => this.queueEnd(o));
    }

    resetAdoptState(obj) {
        if (!obj) return;

        obj._jumped = false;
        obj._endQueued = false;
        obj._ended = false;
    }

    queueEnd(obj, jumpKeyOverride = null, endKeyOverride = null) {
        if (!obj || (!obj._jumped && obj !== this.white)) return;
        if (obj._endQueued || obj._ended) return;

        obj._endQueued = true;
        obj.removeAllListeners();

        let base;
        if (jumpKeyOverride) {
            base = jumpKeyOverride.replace("_anim", "").replace("_jumping", "");
        } else {
            base = this.getPuffleAnimBase(obj);
        }

        const jumpKey = jumpKeyOverride || base + "_jumping";
        const endKey = endKeyOverride || base + "_end";
        const finish = () => {
            if (!this._adoptOutRequested || obj._ended) return;

            obj._ended = true;
            obj.play(endKey);
            obj.once("animationcomplete", () => {
                if (obj === this.orange) {
                    obj.setFrame("orange/orange0001");
                } else if (obj !== this.white) {
                    obj.__Animation.play();
                }
            });
        };

        const current = obj.anims?.currentAnim?.key || "";
        if ((current.includes(jumpKey) || current === "white_jumping") && obj.anims?.isPlaying) {
            obj.once("animationrepeat", finish);
            obj.once("animationcomplete", finish);
        } else {
            finish();
        }
    }

    getPuffleAnimBase(obj) {
        const frameName = obj?.frame?.name || "";
        if (!frameName) return "";

        const slashIndex = frameName.indexOf("/");
        if (slashIndex === -1) return "";

        return frameName.slice(0, slashIndex);
    }

    playTimeline(events, fps = 24) {
        this.stopTimeline();
        this._timelineEvents = [];

        events.forEach(e => {
            this._timelineEvents.push(
                this.time.addEvent({
                    delay: e.frame * 1000 / fps,
                    callback: e.action,
                    callbackScope: this
                })
            );
        });
    }

    stopTimeline() {
        this._timelineEvents?.forEach(t => t.remove());
        this._timelineEvents = [];
    }

    playPuffleTubeAnimation(animSprite, animNumber) {
        if (animSprite._frameIndex === undefined) {
            animSprite._frameIndex = Phaser.Math.Between(0, this._puffleColors.length - 1);
        } else {
            animSprite._frameIndex += Phaser.Math.Between(1, this._puffleColors.length - 1);
            if (animSprite._frameIndex >= this._puffleColors.length) animSprite._frameIndex -= this._puffleColors.length;
        }

        animSprite.play(`anim${animNumber}_${this._puffleColors[animSprite._frameIndex]}`);
        animSprite.once("animationcomplete", () => {
            this.playPuffleTubeAnimation(animSprite, animNumber);
        });
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
