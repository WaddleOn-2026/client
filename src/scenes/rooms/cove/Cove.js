import RoomScene from '../RoomScene'

import { Animation, Button, MoveTo, ShowHint, SimpleButton } from '@components/components'


/* START OF COMPILED CODE */

export default class Cove extends RoomScene {

    constructor() {
        super("Cove");

        /** @type {Phaser.GameObjects.Sprite} */
        this.catalog_obj;
        /** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Sprite>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers =  {
            'forest': () => this.triggerRoom(809, 1190, 750),
            'waves': () => this.triggerGame(912)
        }

        this.music = 'Campfire_Song'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("cove-pack", "assets/media/rooms/cove/cove-pack.json");
    }

    /** @returns {void} */
    _create() {

        // background
        this.add.image(736, 435, "cove", "background");

        // chair
        const chair = this.add.image(1122.4808349609375, 446.1038406653372, "cove", "chair");
        chair.setOrigin(0.5467248439792574, 0.4692064692645214);

        // chair1
        this.add.image(1312, 536, "cove", "chair1");

        // chair1_front
        const chair1_front = this.add.image(1317.340087890625, 547.2269074048932, "cove", "chair1_front");
        chair1_front.setOrigin(0.22365928761528323, 0.742944114066411);

        // fishs
        const fishs = this.add.image(142.92039723969856, 547.2289428710938, "cove", "fishs");
        fishs.setOrigin(0.6590208375077141, 0.7222794293451765);

        // life_front
        const life_front = this.add.image(840.443603515625, 261.7193440699814, "cove", "life_front");
        life_front.setOrigin(0.31682033293429485, 0.8995799443980665);

        // life_jacket
        const life_jacket = this.add.image(456.8244797162127, 365.2579650878906, "cove", "life_jacket");
        life_jacket.setOrigin(0.41746743154640514, 0.8548379246783714);

        // soda
        const soda = this.add.image(909, 526.3774587700337, "cove", "soda");
        soda.setOrigin(0.5, 0.7481437594225379);

        // surf_shack
        const surf_shack = this.add.image(1251.0020175794402, 366.8509008935769, "cove", "surf_shack");
        surf_shack.setOrigin(0.4294157207440005, 0.8679508425856894);

        // surf_sign
        const surf_sign = this.add.image(1259, 366.9719915325895, "cove", "surf_sign");
        surf_sign.setOrigin(0.5, 2.4150166942513605);

        // table
        const table = this.add.image(1216.5, 476.16162353684047, "cove", "table");
        table.setOrigin(0.5, 0.7057928258608087);

        // rod
        const rod = this.add.image(1031, 499.5418428814006, "cove", "rod");
        rod.setOrigin(0.5, 0.6671832817996444);

        // rod1
        const rod1 = this.add.image(1104.407032804009, 553.6478271484375, "cove", "rod1");
        rod1.setOrigin(0.7432611584676853, 0.837314451704496);

        // rod2
        const rod2 = this.add.image(1268.1595944601638, 575.0101436433706, "cove", "rod2");
        rod2.setOrigin(0.49719864820054605, 0.736068971864122);

        // wood
        const wood = this.add.image(373, 621.541693712318, "cove", "wood");
        wood.setOrigin(0.5, 0.19863505918689348);

        // parasol
        const parasol = this.add.image(242.8691124496595, 526.0635986328125, "cove", "parasol");
        parasol.setOrigin(0.6406012291692872, 0.6477819508637204);

        // water
        const water = this.add.image(1158, 657.0576751733537, "cove", "water");
        water.setOrigin(0.5, 1.2298943260615312);

        // water1
        const water1 = this.add.image(1035, 680.7797024810119, "cove", "water1");
        water1.setOrigin(0.5, 1.3308955673187226);

        // water2
        const water2 = this.add.image(980, 704.362437006169, "cove", "water2");
        water2.setOrigin(0.5, 1.402838045734954);

        // water3
        const water3 = this.add.image(959, 726.4861667779714, "cove", "water3");
        water3.setOrigin(0.5, 1.3766433895881909);

        // water4
        const water4 = this.add.image(1009, 745.3880811197236, "cove", "water4");
        water4.setOrigin(0.5, 1.2449127781692524);

        // water5
        const water5 = this.add.image(1001, 768.028082971439, "cove", "water5");
        water5.setOrigin(0.5, 1.3194583168835885);

        // water6
        const water6 = this.add.image(1002, 787.9986970388215, "cove", "water6");
        water6.setOrigin(0.5, 1.2726680472191612);

        // water7
        const water7 = this.add.image(1002, 810.7825948586367, "cove", "water7");
        water7.setOrigin(0.5, 1.3082997663016676);

        // water8
        const water8 = this.add.image(1053, 832.2027019555122, "cove", "water8");
        water8.setOrigin(0.5, 1.2819398520852745);

        // water9
        const water9 = this.add.image(1077, 854.3146548200544, "cove", "water9");
        water9.setOrigin(0.5, 1.2870297645479292);

        // water10
        const water10 = this.add.image(1086, 877.1566087960617, "cove", "water10");
        water10.setOrigin(0.5, 1.3253003998209878);

        // water11
        const water11 = this.add.image(1029, 899.6875711204416, "cove", "water11");
        water11.setOrigin(0.5, 1.349435050929163);

        // water12
        const water12 = this.add.image(1085, 921.1571955928332, "cove", "water12");
        water12.setOrigin(0.5, 1.3253270724015094);

        // water13
        const water13 = this.add.image(1088, 943.1571955928332, "cove", "water13");
        water13.setOrigin(0.5, 1.3253270724015094);

        // water14
        const water14 = this.add.image(1088, 947.0000112273996, "cove", "water14");

        // waves
        const waves = this.add.image(1241, 667.1501717260732, "cove", "waves");
        waves.setOrigin(0.5, 0.5225885398741379);

        // rock
        const rock = this.add.image(504.4975280761719, 805.0119214847434, "cove", "rock");
        rock.setOrigin(0.48247621138581537, 0.13498361077020107);

        // tree
        const tree = this.add.image(132, 546, "cove", "tree");
        tree.setOrigin(1, 0);

        // tree1
        const tree1 = this.add.image(1445.6316653479041, 592.0672971316501, "cove", "tree1");
        tree1.setOrigin(0.32975986103916705, 0.6007465963288635);

        // chair_front
        this.add.image(470, 239, "cove", "chair_front");

        // binoculars
        const binoculars = this.add.image(440.5, 220, "cove", "binoculars");

        // fire
        const fire = this.add.sprite(375, 623.2751643526394, "cove", "fire0001");
        fire.setOrigin(0.5, 0.6653041393630867);

        // foreground
        const foreground = this.add.image(1537, 988, "cove", "foreground");
        foreground.setOrigin(1, 1);

        // catalog_obj
        const catalog_obj = this.add.sprite(961.0460927912509, 335.2304433022591, "cove", "catalog_obj0001");
        catalog_obj.scaleX = -1;
        catalog_obj.angle = 9;
        catalog_obj.setOrigin(1.0000000061890562, 1.904592702395062);

        // catalog
        const catalog = this.add.image(1502.5, 992.0310891322946, "cove", "catalog");
        catalog.setOrigin(1, 1.4447318129923818);

        // lists
        const sort = [foreground, catalog, tree, parasol, fishs, rock, tree1, water, water1, water2, water3, water4, water5, water6, water7, water8, water9, water10, water11, water12, water13, water14, waves, wood, fire, catalog_obj, life_jacket, soda, life_front, surf_shack, surf_sign, chair, table, chair1_front, rod2, rod, rod1];

        // waves (components)
        const wavesButton = new Button(waves);
        wavesButton.spriteName = "waves";
        wavesButton.activeFrame = false;
        wavesButton.pixelPerfect = true;
        const wavesShowHint = new ShowHint(waves);
        wavesShowHint.text = "waves_hint";
        const wavesMoveTo = new MoveTo(waves);
        wavesMoveTo.x = 1230;
        wavesMoveTo.y = 700;

        // binoculars (components)
        const binocularsButton = new Button(binoculars);
        binocularsButton.spriteName = "binoculars";
        binocularsButton.callback = () => this.onBinocularsClick();
        binocularsButton.activeFrame = false;

        // fire (components)
        const fireAnimation = new Animation(fire);
        fireAnimation.key = "fire";
        fireAnimation.end = 20;

        // catalog_obj (components)
        const catalog_objSimpleButton = new SimpleButton(catalog_obj);
        catalog_objSimpleButton.callback = () => this.openCoveCatalog();
        catalog_objSimpleButton.pixelPerfect = true;
        const catalog_objAnimation = new Animation(catalog_obj);
        catalog_objAnimation.key = "catalog_obj";
        catalog_objAnimation.end = 7;
        catalog_objAnimation.repeat = 0;
        catalog_objAnimation.autoPlay = false;
        catalog_objAnimation.onHover = true;

        // catalog (components)
        const catalogButton = new Button(catalog);
        catalogButton.spriteName = "catalog";
        catalogButton.callback = () => this.openCoveCatalog();
        catalogButton.activeFrame = false;
        catalogButton.pixelPerfect = true;

        this.catalog_obj = catalog_obj;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    onBinocularsClick() {
        this.interface.loadWidget("Binoculars");
    }

    openCoveCatalog() {
        this.interface.loadWidget("CoveCatalog");
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
