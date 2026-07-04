/* START OF COMPILED CODE */

import RoomScene from "../RoomScene";
import Animation from "../../components/Animation";
import SimpleButton from "../../components/SimpleButton";
import Waddle103 from "./waddle/Waddle103";
import Waddle102 from "./waddle/Waddle102";
import Waddle101 from "./waddle/Waddle101";
import Waddle100 from "./waddle/Waddle100";
import Button from "../../components/Button";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Mtn extends RoomScene {

    constructor() {
        super("Mtn");

        /** @type {Waddle103} */
        this.waddle103;
        /** @type {Waddle102} */
        this.waddle102;
        /** @type {Waddle101} */
        this.waddle101;
        /** @type {Waddle100} */
        this.waddle100;
        /** @type {Array<Waddle100|Waddle101|Waddle102|Waddle103|Phaser.GameObjects.Image>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'village': () => this.triggerRoom(200, 446, 584),
            'waddle100': () => this.triggerWaddle(100),
            'waddle101': () => this.triggerWaddle(101),
            'waddle102': () => this.triggerWaddle(102),
            'waddle103': () => this.triggerWaddle(103)
        }

        this.waddles = {}
        this.music = 'Downhill_Hoedown'

        // Don't show waddle seat for sled hand items
        this.sleds = [5021, 5046, 5047]

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("mtn-pack", "assets/media/rooms/mtn/mtn-pack.json");
    }

    /** @returns {void} */
    _create() {

        // bg
        this.add.image(737, 442, "mtn", "bg");

        // cable
        this.add.image(1202, 358.5, "mtn", "cable");

        // chairlift
        const chairlift = this.add.sprite(1288, 409, "mtn", "chairlift/chairlift0001");

        // mtn
        this.add.image(771, 553, "mtn", "mtn");

        // chairlift_back
        const chairlift_back = this.add.sprite(468, 134, "mtn", "chairlift_back/chairlift_back0001");

        // line1
        this.add.image(898, 89, "mtn", "line1");

        // mtn_part
        this.add.image(951, 335, "mtn", "mtn_part");

        // line
        this.add.image(997, 89, "mtn", "line");

        // sleds
        this.add.image(606, 206, "mtn", "sleds");

        // chairlift_front
        const chairlift_front = this.add.sprite(503, 144, "mtn", "chairlift_front/chairlift_front0001");

        // store_back
        this.add.image(1037, 265, "mtn", "store_back");

        // store
        const store = this.add.image(1039.9154135662588, 322.98218392635795, "mtn", "store");
        store.setOrigin(0.315492528441402, 0.8916072609818072);

        // catalog_obj
        const catalog_obj = this.add.sprite(487, 179, "mtn", "catalog_obj0001");
        catalog_obj.angle = -10;

        // sticker
        this.add.image(477, 158, "mtn", "sticker");

        // waddle103
        const waddle103 = new Waddle103(this, 1141, 583);
        this.add.existing(waddle103);
        waddle103.visible = true;

        // waddle102
        const waddle102 = new Waddle102(this, 937, 629);
        this.add.existing(waddle102);
        waddle102.visible = true;

        // waddle101
        const waddle101 = new Waddle101(this, 634, 609);
        this.add.existing(waddle101);
        waddle101.visible = true;

        // waddle100
        const waddle100 = new Waddle100(this, 205, 479);
        this.add.existing(waddle100);
        waddle100.visible = true;

        // sign
        const sign = this.add.image(1195.2647459711436, 575.854244837002, "mtn", "sign");
        sign.setOrigin(0.34504394417725565, 0.8315338868765686);

        // sign1
        const sign1 = this.add.image(1001.1810042887467, 673.9150520548454, "mtn", "sign1");
        sign1.setOrigin(0.4128689728769982, 0.8450648121298073);

        // sign2
        const sign2 = this.add.image(483.73960916307084, 604.6912387953245, "mtn", "sign2");
        sign2.setOrigin(0.5971067684785649, 0.821581190305114);

        // fg
        const fg = this.add.image(884, 969, "mtn", "fg");
        fg.setOrigin(1, 1);

        // catalog
        const catalog = this.add.image(1501, 947.5, "mtn", "catalog");
        catalog.setOrigin(1, 1);

        // lists
        const sort = [waddle100, waddle101, waddle102, waddle103, fg, catalog, store, sign, sign1, sign2];

        // chairlift (components)
        const chairliftAnimation = new Animation(chairlift);
        chairliftAnimation.key = "chairlift/chairlift";
        chairliftAnimation.end = 235;

        // chairlift_back (components)
        const chairlift_backAnimation = new Animation(chairlift_back);
        chairlift_backAnimation.key = "chairlift_back/chairlift_back";
        chairlift_backAnimation.end = 235;

        // chairlift_front (components)
        const chairlift_frontAnimation = new Animation(chairlift_front);
        chairlift_frontAnimation.key = "chairlift_front/chairlift_front";
        chairlift_frontAnimation.end = 235;

        // catalog_obj (components)
        const catalog_objAnimation = new Animation(catalog_obj);
        catalog_objAnimation.key = "catalog_obj";
        catalog_objAnimation.end = 7;
        catalog_objAnimation.repeat = 0;
        catalog_objAnimation.autoPlay = false;
        catalog_objAnimation.onHover = true;
        const catalog_objSimpleButton = new SimpleButton(catalog_obj);
        catalog_objSimpleButton.callback = () => this.openMtnCatalog();
        catalog_objSimpleButton.pixelPerfect = true;

        // catalog (components)
        const catalogButton = new Button(catalog);
        catalogButton.spriteName = "catalog";
        catalogButton.callback = () => this.openMtnCatalog();
        catalogButton.activeFrame = false;
        catalogButton.pixelPerfect = true;

        this.waddle103 = waddle103;
        this.waddle102 = waddle102;
        this.waddle101 = waddle101;
        this.waddle100 = waddle100;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    setWaddles(waddles) {
        super.setWaddles(waddles)

        for (const [waddle, seats] of Object.entries(waddles)) {
            // Update waddles to show seats
            for (let i = 0; i < seats.length; i++) {
                this.updateWaddle(waddle, i, seats[i])
            }
        }
    }

    updateWaddle(waddle, seat, username) {
        const show = this.checkShowSeat(username)

        this.getWaddle(waddle)[`seat${seat}`].visible = show

        super.updateWaddle(waddle, seat, username)
    }

    checkShowSeat(username) {
        if (username === null) {
            return false
        }

        const penguin = this.getPenguinByUsername(username)
        if (!penguin) {
            return false
        }

        const hand = penguin.items.all.hand.id
        return !this.sleds.includes(hand)
    }

    triggerWaddle(id) {
        const text = this.getString('sled_prompt')

        this.interface.prompt.showWindow(text, 'dual', () => {
            this.world.client.lastSledId = id
            this.network.send('join_waddle', { waddle: id })

            this.interface.prompt.window.visible = false
        })
    }

    openMtnCatalog() {
        this.interface.loadWidget("MtnCatalog");
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
