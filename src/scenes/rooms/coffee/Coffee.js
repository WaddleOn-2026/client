import RoomScene from '../RoomScene'

import { Animation, Button, MoveTo, ShowHint, SimpleButton, Zone } from '@components/components'


/* START OF COMPILED CODE */

export default class Coffee extends RoomScene {

    constructor() {
        super("Coffee");

        /** @type {Phaser.GameObjects.Sprite} */
        this.cash;
        /** @type {Phaser.GameObjects.Sprite} */
        this.cash1;
        /** @type {Phaser.GameObjects.Sprite} */
        this.fruit;
        /** @type {Phaser.GameObjects.Image} */
        this.smoothie_light;
        /** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Sprite|Phaser.GameObjects.Container>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'town': () => this.triggerRoom(100, 580, 520),
            'beans': () => this.triggerGame(901),
            'book': () => this.triggerRoom(111, 1250, 490),
            'smoothie': () => this.triggerGame(959)
        }

        this.music = 'King_of_Kingston'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("coffee-pack", "assets/media/rooms/coffee/coffee-pack.json");
    }

    /** @returns {void} */
    _create() {

        // background
        this.add.image(730, 460, "coffee", "background");

        // stair
        this.add.image(1302, 351.5, "coffee", "stair");

        // stair_door
        const stair_door = this.add.image(1311, 377, "coffee", "stair_door");

        // times_title
        this.add.image(1311, 200, "coffee", "times_title");

        // bulb
        this.add.image(1345, 108, "coffee", "bulb");

        // beans
        const beans = this.add.sprite(1351.0478187760016, 766.0652465820312, "coffee", "beans/beans0001");
        beans.setOrigin(0.4720215750056586, 0.5475988199154013);

        // door
        const door = this.add.image(709, 233, "coffee", "door");

        // seat1
        const seat1 = this.add.image(184.5, 436.93992692753056, "coffee", "seat1");
        seat1.setOrigin(0, 0.2609168765577761);

        // seat1_top
        const seat1_top = this.add.image(166, 395.7655952031463, "coffee", "seat1_top");
        seat1_top.setOrigin(0, 0.6011508520685803);

        // seat
        this.add.image(463.5, 265, "coffee", "seat");

        // table
        const table = this.add.image(373.5, 395.19080352675275, "coffee", "table");
        table.setOrigin(0, 0.5322369502057903);

        // table_cash
        const table_cash = this.add.image(782.5, 369.15732362713277, "coffee", "table_cash");
        table_cash.setOrigin(0, 0.44653114429776963);

        // cash
        const cash = this.add.sprite(844, 443.8994957005458, "coffee", "cash/cash0001");
        cash.setOrigin(0, 0.6533291308378817);

        // bars
        const bars = this.add.image(235.791748046875, 507.1856282127975, "coffee", "bars");
        bars.setOrigin(0.12573039027511662, 0.42215547713384094);

        // seat3
        const seat3 = this.add.image(1004, 657.5866175442499, "coffee", "seat3");
        seat3.setOrigin(0, 0.04395120229340674);

        // seat3_top
        const seat3_top = this.add.image(1203, 691.3031866933403, "coffee", "seat3_top");
        seat3_top.setOrigin(0.5, 0.24934840563098085);

        // bean
        const bean = this.add.image(1202.4207763671875, 694.6262163100128, "coffee", "bean");
        bean.setOrigin(0.46514511452704865, 0.25942206084908453);

        // seat2
        this.add.image(711.5, 774, "coffee", "seat2");

        // seat2_top
        const seat2_top = this.add.image(624.5, 686.4787587304966, "coffee", "seat2_top");
        seat2_top.setOrigin(0, 0.2197075011201663);

        // seat2_top1
        const seat2_top1 = this.add.image(638.5, 758.6833104264408, "coffee", "seat2_top1");
        seat2_top1.setOrigin(0, 0.2894605290876033);

        // table1
        const table1 = this.add.image(827.5, 767.448842766603, "coffee", "table1");
        table1.setOrigin(0, 0.6137358203529704);

        // seat5
        const seat5 = this.add.image(373.7064498201415, 773.3377203518476, "coffee", "seat5");
        seat5.setOrigin(0.05984419897917983, 0.19397923262021094);

        // seat4
        const seat4 = this.add.image(397.9209136677793, 659.9732360269649, "coffee", "seat4");
        seat4.setOrigin(0.08529794217599633, 0.18157502749862509);

        // smoothie_bottom
        const smoothie_bottom = this.add.image(56.29037887806908, 539.0231798541784, "coffee", "smoothie_bottom");
        smoothie_bottom.setOrigin(0.36129939797436317, 0.32228674656231343);

        // table_smoothie
        const table_smoothie = this.add.container(260.16718008252894, 708.4959202236516);

        // smoothie_table
        const smoothie_table = this.add.image(-103.66719553381355, 82.50412357696848, "coffee", "smoothie_table");
        table_smoothie.add(smoothie_table);

        // cash1
        const cash1 = this.add.sprite(20.332804466186445, -107.49587642303152, "coffee", "cash1/cash10001");
        table_smoothie.add(cash1);

        // fruit
        const fruit = this.add.sprite(108, 784.5598281323524, "coffee", "fruit/fruit0001");
        fruit.setOrigin(0.5, 0.6959683523648397);

        // smoothie_smash_top
        const smoothie_smash_top = this.add.container(49, 828.3266768312959);

        // smoothie_light
        const smoothie_light = this.add.image(0, -308.32666842645165, "coffee", "smoothie_light");
        smoothie_smash_top.add(smoothie_light);

        // smoothie_top
        const smoothie_top = this.add.image(1, -474.82666842645165, "coffee", "smoothie_top");
        smoothie_smash_top.add(smoothie_top);

        // smoothie_smash
        const smoothie_smash = this.add.container(142.9291615940566, 859.5477173670739);

        // smoothie_sign
        const smoothie_sign = this.add.image(-68.92916579287785, -478.54773462971355, "coffee", "smoothie_sign");
        smoothie_smash.add(smoothie_sign);

        // smoothie_title
        const smoothie_title = this.add.image(-59.92916579287785, -482.54773462971355, "coffee", "smoothie_title");
        smoothie_smash.add(smoothie_title);

        // foreground
        const foreground = this.add.image(1588, 985.5, "coffee", "foreground");
        foreground.setOrigin(1, 1);

        // smoothie_hit
        const smoothie_hit = this.add.polygon(265.0117141597535, 693.225920268907, "-98.55054462533718 -197.50431162233804 200.5111178680727 -194.84748714519708 201.48908727947006 166.61866612031793 49.11268257927554 342.4035396882866 -100.06882421143254 342.84950860349227");
        smoothie_hit.setOrigin(0.8880239792546607, 0.45785337576320384);
        smoothie_hit.isFilled = true;
        smoothie_hit.fillColor = 1690752;
        smoothie_hit.fillAlpha = 0.5;

        // cash_hit
        const cash_hit = this.add.rectangle(898, 448, 84, 60);
        cash_hit.isFilled = true;
        cash_hit.fillColor = 1690752;
        cash_hit.fillAlpha = 0.5;

        // cash1_hit
        const cash1_hit = this.add.rectangle(292, 620, 80, 72);
        cash1_hit.isFilled = true;
        cash1_hit.fillColor = 1690752;
        cash1_hit.fillAlpha = 0.5;

        // lists
        const sort = [foreground, seat3_top, seat3, bean, table1, seat2_top, seat2_top1, beans, table_smoothie, fruit, smoothie_smash, smoothie_smash_top, smoothie_bottom, bars, table, seat1, seat5, seat4, cash, table_cash, seat1_top];

        // stair_door (components)
        const stair_doorButton = new Button(stair_door);
        stair_doorButton.spriteName = "stair_door";
        stair_doorButton.activeFrame = false;
        const stair_doorMoveTo = new MoveTo(stair_door);
        stair_doorMoveTo.x = 1310;
        stair_doorMoveTo.y = 510;

        // beans (components)
        const beansAnimation = new Animation(beans);
        beansAnimation.key = "beans/beans";
        beansAnimation.end = 35;
        beansAnimation.repeat = 0;
        beansAnimation.autoPlay = false;
        beansAnimation.onHover = true;
        const beansSimpleButton = new SimpleButton(beans);
        beansSimpleButton.pixelPerfect = true;
        const beansShowHint = new ShowHint(beans);
        beansShowHint.text = "beans_hint";
        const beansMoveTo = new MoveTo(beans);
        beansMoveTo.x = 1380;
        beansMoveTo.y = 650;

        // door (components)
        const doorButton = new Button(door);
        doorButton.spriteName = "door";
        doorButton.activeFrame = false;
        doorButton.pixelPerfect = true;
        const doorMoveTo = new MoveTo(door);
        doorMoveTo.x = 710;
        doorMoveTo.y = 300;

        // cash (components)
        const cashAnimation = new Animation(cash);
        cashAnimation.key = "cash/cash";
        cashAnimation.end = 53;
        cashAnimation.repeat = 0;
        cashAnimation.autoPlay = false;

        // cash1 (components)
        const cash1Animation = new Animation(cash1);
        cash1Animation.key = "cash1/cash1";
        cash1Animation.end = 39;
        cash1Animation.repeat = 0;
        cash1Animation.autoPlay = false;

        // fruit (components)
        const fruitAnimation = new Animation(fruit);
        fruitAnimation.key = "fruit/fruit";
        fruitAnimation.start = 2;
        fruitAnimation.end = 60;
        fruitAnimation.autoPlay = false;

        // smoothie_hit (components)
        const smoothie_hitZone = new Zone(smoothie_hit);
        smoothie_hitZone.hoverCallback = () => this.onSmoothieHover();
        smoothie_hitZone.hoverOutCallback = () => this.onSmoothieOut();
        smoothie_hitZone.isPolygon = true;
        const smoothie_hitShowHint = new ShowHint(smoothie_hit);
        smoothie_hitShowHint.text = "smoothie_hint";
        const smoothie_hitMoveTo = new MoveTo(smoothie_hit);
        smoothie_hitMoveTo.x = 136;
        smoothie_hitMoveTo.y = 650;

        // cash_hit (components)
        const cash_hitZone = new Zone(cash_hit);
        cash_hitZone.hoverCallback = () => this.onRegisterOver(this.cash);
        cash_hitZone.useHandCursor = false;

        // cash1_hit (components)
        const cash1_hitZone = new Zone(cash1_hit);
        cash1_hitZone.hoverCallback = () => this.onRegisterOver(this.cash1);
        cash1_hitZone.useHandCursor = false;

        this.cash = cash;
        this.cash1 = cash1;
        this.fruit = fruit;
        this.smoothie_light = smoothie_light;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    onRegisterOver(cash) {
        if (!cash.anims.isPlaying) {
            cash.__Animation.play()
        }
    }

    onSmoothieHover() {
        this.smoothie_light.setFrame('smoothie_light-hover');
        this.fruit.__Animation.play();
    }

    onSmoothieOut() {
        this.smoothie_light.setFrame('smoothie_light');
        this.fruit.__Animation.stop();
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
