import RoomScene from '../RoomScene'

import { Animation, Button, MoveTo, SimpleButton, Zone } from '@components/components'


/* START OF COMPILED CODE */

export default class Shop extends RoomScene {

    constructor() {
        super("Shop");

        /** @type {Phaser.GameObjects.Sprite} */
        this.display;
        /** @type {Phaser.GameObjects.Sprite} */
        this.register;
        /** @type {Array<Phaser.GameObjects.Container|Phaser.GameObjects.Image>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'town': () => this.triggerRoom(100, 1060, 360),
            'catalog': () => this.interface.loadWidget('ClothingCatalog'),
            'redemption': null
        }

        this.music = '960'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("shop-pack", "assets/media/rooms/shop/shop-pack.json");
    }

    /** @returns {void} */
    _create() {

        // background
        this.add.image(760, 465, "shop", "background");

        // chair
        const chair = this.add.image(1359, 353.8952732397186, "shop", "chair");
        chair.setOrigin(0.5, 0.4454806780821474);

        // table_shop
        const table_shop = this.add.container(1342.5464033541245, 492.13258640042227);

        // table
        const table = this.add.image(0.4536032442463238, -40.1325795834465, "shop", "table");
        table_shop.add(table);

        // display
        const display = this.add.sprite(62.953603244246324, -64.1325795834465, "shop", "display0001");
        table_shop.add(display);

        // register
        const register = this.add.sprite(-64, -148, "shop", "register0001");
        table_shop.add(register);

        // chest
        const chest = this.add.image(1344.5, 569.5518815505158, "shop", "chest");
        chest.setOrigin(0.5, 0.7794717406146286);

        // seat2
        const seat2 = this.add.image(1105, 581.9390996407741, "shop", "seat2");
        seat2.setOrigin(0.5, 0.13740592624705036);

        // seat3
        const seat3 = this.add.image(1045, 646.2441264040397, "shop", "seat3");
        seat3.setOrigin(0.5, 0.15429675133947532);

        // door
        const door = this.add.image(1098.5, 234, "shop", "door");

        // audio
        const audio = this.add.sprite(756.5, 221, "shop", "audio0001");

        // curtain
        const curtain = this.add.image(454.5, 278, "shop", "curtain");

        // clothes
        const clothes = this.add.image(355, 508.76177551653024, "shop", "clothes");
        clothes.setOrigin(0.5, 0.713772986648012);

        // seat
        const seat = this.add.image(292, 630, "shop", "seat");

        // seat_top
        const seat_top = this.add.image(306, 694.431136560986, "shop", "seat_top");
        seat_top.setOrigin(0.5, 0.7173153450205424);

        // seat1
        const seat1 = this.add.image(335, 748, "shop", "seat1");

        // seat1_top
        const seat1_top = this.add.image(350, 816.804237489733, "shop", "seat1_top");
        seat1_top.setOrigin(0.5, 0.6885430286487126);

        // light
        this.add.image(500, 109, "shop", "light");

        // foreground
        const foreground = this.add.image(1632.5, 978.5, "shop", "foreground");
        foreground.setOrigin(1, 1);

        // interface_catalogs
        const interface_catalogs = this.add.container(1632.4752221961078, 979.3435033898297);

        // clothing
        const clothing = this.add.image(-226.4752633998835, -105.34353973744919, "shop", "clothing");
        interface_catalogs.add(clothing);

        // redemption
        const redemption = this.add.image(-234.4752633998835, -216.3435397374492, "shop", "redemption");
        interface_catalogs.add(redemption);

        // lists
        const sort = [interface_catalogs, foreground, table_shop, chest, chair, clothes, seat, seat_top, seat1, seat1_top, seat2, seat3];

        // display (components)
        const displaySimpleButton = new SimpleButton(display);
        displaySimpleButton.pixelPerfect = true;
        displaySimpleButton.useHandCursor = false;
        const displayAnimation = new Animation(display);
        displayAnimation.key = "display";
        displayAnimation.end = 24;
        displayAnimation.repeat = 0;
        displayAnimation.autoPlay = false;
        displayAnimation.onHover = true;
        displayAnimation.stopOnOut = false;

        // register (components)
        const registerSimpleButton = new SimpleButton(register);
        registerSimpleButton.hoverCallback = () => this.onRegisterOver();
        registerSimpleButton.pixelPerfect = true;
        registerSimpleButton.useHandCursor = false;

        // chest (components)
        const chestButton = new Button(chest);
        chestButton.spriteName = "chest";
        chestButton.activeFrame = false;
        chestButton.pixelPerfect = true;
        const chestMoveTo = new MoveTo(chest);
        chestMoveTo.x = 1320;
        chestMoveTo.y = 590;

        // door (components)
        const doorButton = new Button(door);
        doorButton.spriteName = "door";
        doorButton.activeFrame = false;
        doorButton.pixelPerfect = true;
        const doorMoveTo = new MoveTo(door);
        doorMoveTo.x = 1100;
        doorMoveTo.y = 360;

        // audio (components)
        const audioAnimation = new Animation(audio);
        audioAnimation.key = "audio";
        audioAnimation.end = 10;

        // curtain (components)
        const curtainButton = new Button(curtain);
        curtainButton.spriteName = "curtain";
        curtainButton.activeFrame = false;
        curtainButton.pixelPerfect = true;
        const curtainMoveTo = new MoveTo(curtain);
        curtainMoveTo.x = 470;
        curtainMoveTo.y = 390;

        // clothing (components)
        const clothingButton = new Button(clothing);
        clothingButton.spriteName = "clothing";
        clothingButton.callback = () => this.interface.loadWidget('ClothingCatalog');
        clothingButton.activeFrame = false;
        clothingButton.pixelPerfect = true;

        // redemption (components)
        const redemptionButton = new Button(redemption);
        redemptionButton.spriteName = "redemption";
        redemptionButton.activeFrame = false;
        redemptionButton.pixelPerfect = true;

        this.display = display;
        this.register = register;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    onRegisterOver() {
        const frame = parseInt(this.register.frame.name.slice(-4))

        if(frame === 21) {
            this.register.play('register_out');
        } else {
            this.register.play('register_in');
        }
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
