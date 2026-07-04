import RoomScene from '../RoomScene'

import { Animation, Button, MoveTo, ShowHint, SimpleButton, Zone } from '@components/components'

import FourTable1 from '@scenes/shared_prefabs/tables/four/FourTable1'
import FourTable2 from '@scenes/shared_prefabs/tables/four/FourTable2'
import FourTable3 from '@scenes/shared_prefabs/tables/four/FourTable3'


/* START OF COMPILED CODE */

export default class Lodge extends RoomScene {

    constructor() {
        super("Lodge");

        /** @type {Phaser.GameObjects.Image} */
        this.hour_hand;
        /** @type {Phaser.GameObjects.Image} */
        this.minute_hand;
        /** @type {Phaser.GameObjects.Sprite} */
        this.fred;
        /** @type {FourTable2} */
        this.table207;
        /** @type {FourTable1} */
        this.table206;
        /** @type {FourTable3} */
        this.table205;
        /** @type {Array<FourTable1|FourTable2|FourTable3|Phaser.GameObjects.Image|Phaser.GameObjects.Container|Phaser.GameObjects.Sprite>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'attic': () => this.triggerRoom(221, 1112, 548),
            'village': () => this.triggerRoom(200, 882, 530),
            'pufflewild': () => this.triggerRoom(436, 800, 700),
            'fish': () => this.triggerGame(904),
            'table205': () => this.triggerTable('four', 205),
            'table206': () => this.triggerTable('four', 206),
            'table207': () => this.triggerTable('four', 207)
        }

        this.tables = {}
        this.music = 'Cabin_Trails'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("lodge-pack", "assets/media/rooms/lodge/lodge-pack.json");
        this.load.pack("four_tables-pack", "assets/media/shared/tables/four/four_tables-pack.json");
    }

    /** @returns {void} */
    _create() {

        // bg
        this.add.image(745.5, 438, "lodge", "bg");

        // seat3
        const seat3 = this.add.image(1016.2698740899018, 488.628664967992, "lodge", "seat3");
        seat3.setOrigin(0.05601792726147587, 0.11552896325950837);

        // seat4
        const seat4 = this.add.image(863.0202968658497, 553.022943865957, "lodge", "seat4");
        seat4.setOrigin(0.06330430017449332, 0.13068441724534133);

        // seat1
        const seat1 = this.add.image(675.1949462890625, 738.4526396062325, "lodge", "seat1");
        seat1.setOrigin(0.37546348406278224, 0.10744956841626553);

        // seat2
        this.add.image(1299, 825, "lodge", "seat2");

        // fence
        const fence = this.add.image(539.6346878673569, 713.0331061384178, "lodge", "fence");
        fence.setOrigin(0.5393238268205625, 0.24317245205932175);

        // fence1
        const fence1 = this.add.image(572.8526780735381, 487.7956237792969, "lodge", "fence1");
        fence1.setOrigin(0.20848981720028664, 0.24121447939612597);

        // fence2
        const fence2 = this.add.image(953.1240844726562, 439.5742875695708, "lodge", "fence2");
        fence2.setOrigin(0.6847940637533333, 0.2530883338924041);

        // fence3
        const fence3 = this.add.image(1376, 444, "lodge", "fence3");

        // fence4
        const fence4 = this.add.image(272.5, 405.2284264941596, "lodge", "fence4");
        fence4.setOrigin(0.5, 0.5256140976340181);

        // wood
        const wood = this.add.image(1337.9625244140625, 502.1309947104151, "lodge", "wood");
        wood.setOrigin(0.463231657710686, 0.38631951875795756);

        // hearth_bottom
        const hearth_bottom = this.add.image(1264.9010838283032, 518.6113098400932, "lodge", "hearth_bottom");
        hearth_bottom.setOrigin(-0.10319828483567015, 0.11249254030223671);

        // fire
        const fire = this.add.sprite(1264.4625244140625, 519.462218231473, "lodge", "fire0001");
        fire.setOrigin(-0.3784325116736256, 0.1674115525844564);

        // hearth_top
        const hearth_top = this.add.image(1264.307373046875, 519.5636592192823, "lodge", "hearth");
        hearth_top.setOrigin(-0.07253422571270478, 0.7557285376425074);

        // clock
        const clock = this.add.container(1264.459005727886, 520.755615234375);

        // hour_hand
        const hour_hand = this.add.image(177.3795727905033, -165.75554112412067, "lodge", "hour_hand");
        hour_hand.setOrigin(0.28098041163645193, 0.5);
        clock.add(hour_hand);

        // minute_hand
        const minute_hand = this.add.image(176.2057446655033, -166.41520909287067, "lodge", "minute_hand");
        minute_hand.setOrigin(0.47206283531428045, 0.7641799836009824);
        clock.add(minute_hand);

        // fred
        const fred = this.add.sprite(72.57293216550329, -172.30125645615192, "lodge", "fred0001");
        clock.add(fred);

        // village_door
        const village_door = this.add.image(99, 420, "lodge", "village_door");

        // table
        const table = this.add.image(244.83546017046393, 673.2070776107581, "lodge", "table");
        table.setOrigin(0.7430970606412414, 0.4294261148563454);

        // chair
        const chair = this.add.image(102.45202861165535, 699.4969842656483, "lodge", "chair");
        chair.setOrigin(0.3367714290560886, 0.8976140493358132);

        // drawers
        const drawers = this.add.image(31.76174483908818, 750.8867626025259, "lodge", "drawers");
        drawers.setOrigin(0.8756871674338279, 0.659153445400532);

        // seat
        const seat = this.add.image(678.4673489934328, 512.9590454101562, "lodge", "seat");
        seat.setOrigin(0.4419198330288581, 0.4965530619194407);

        // seat_bottom
        const seat_bottom = this.add.image(666.1655323729168, 607.0640191733505, "lodge", "seat_bottom");
        seat_bottom.setOrigin(0.600541776893945, 0.629028613680563);

        // fish_door
        const fish_door = this.add.image(992, 186.5, "lodge", "fish_door");

        // puffle_door
        const puffle_door = this.add.image(458.5, 206, "lodge", "puffle_door");

        // kit
        const kit = this.add.image(863, 306, "lodge", "kit");

        // attic
        const attic = this.add.image(1287, 189, "lodge", "attic");

        // table207
        const table207 = new FourTable2(this, 1091, 689);
        this.add.existing(table207);

        // table206
        const table206 = new FourTable1(this, 868, 648);
        this.add.existing(table206);

        // table205
        const table205 = new FourTable3(this, 1026, 539);
        this.add.existing(table205);

        // fg
        const fg = this.add.image(1673.5, 994.5, "lodge", "fg");
        fg.setOrigin(1, 1);

        // catalog
        const catalog = this.add.image(1673.529541015625, 994.6808265901964, "lodge", "catalog");
        catalog.setOrigin(2.320236309277634, 1.4044517621937334);

        // lists
        const sort = [table206, table207, table205, fg, catalog, kit, table, chair, drawers, fence4, seat, seat_bottom, fence3, fence2, fence1, fence, seat1, seat4, seat3, wood, hearth_bottom, clock, hearth_top, fire];

        // fire (components)
        const fireAnimation = new Animation(fire);
        fireAnimation.key = "fire";
        fireAnimation.end = 20;

        // fred (components)
        const fredAnimation = new Animation(fred);
        fredAnimation.key = "fred";
        fredAnimation.end = 24;
        fredAnimation.repeat = 0;
        fredAnimation.autoPlay = false;

        // village_door (components)
        const village_doorButton = new Button(village_door);
        village_doorButton.spriteName = "village_door";
        village_doorButton.activeFrame = false;
        village_doorButton.pixelPerfect = true;
        const village_doorMoveTo = new MoveTo(village_door);
        village_doorMoveTo.x = 120;
        village_doorMoveTo.y = 470;

        // fish_door (components)
        const fish_doorButton = new Button(fish_door);
        fish_doorButton.spriteName = "fish_door";
        fish_doorButton.activeFrame = false;
        fish_doorButton.pixelPerfect = true;
        const fish_doorShowHint = new ShowHint(fish_door);
        fish_doorShowHint.text = "fish_hint";
        const fish_doorMoveTo = new MoveTo(fish_door);
        fish_doorMoveTo.x = 1020;
        fish_doorMoveTo.y = 240;

        // puffle_door (components)
        const puffle_doorButton = new Button(puffle_door);
        puffle_doorButton.spriteName = "puffle_door";
        puffle_doorButton.activeFrame = false;
        puffle_doorButton.pixelPerfect = true;
        const puffle_doorMoveTo = new MoveTo(puffle_door);
        puffle_doorMoveTo.x = 460;
        puffle_doorMoveTo.y = 280;

        // attic (components)
        const atticButton = new Button(attic);
        atticButton.spriteName = "attic";
        atticButton.activeFrame = false;
        const atticMoveTo = new MoveTo(attic);
        atticMoveTo.x = 1300;
        atticMoveTo.y = 290;

        // catalog (components)
        const catalogButton = new Button(catalog);
        catalogButton.spriteName = "catalog";
        catalogButton.callback = () => this.openLodgeCatalog();
        catalogButton.activeFrame = false;
        catalogButton.pixelPerfect = true;

        this.hour_hand = hour_hand;
        this.minute_hand = minute_hand;
        this.fred = fred;
        this.table207 = table207;
        this.table206 = table206;
        this.table205 = table205;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    create() {
        super.create()

        this.setMoveTo(this.table205, 962, 580)
        this.setMoveTo(this.table206, 758, 728)
        this.setMoveTo(this.table207, 1112, 738)

        this.time.addEvent({
            delay: 1000,
            callback: () => this.updateTime(),
            loop: true,
            startAt: 1000
        })
    }

    setMoveTo(table, x, y) {
        table.game.__MoveTo.x = x
        table.game.__MoveTo.y = y
    }

    updateTime() {
        const now = this.world.getWorldTime()
        const hours = now.getHours()
        const minutes = now.getMinutes()
        const seconds = now.getSeconds()

        this.hour_hand.setRotation(Phaser.Math.DegToRad(-((30 * hours) - 90))) // this mf was hard to code
        this.minute_hand.setRotation(Phaser.Math.DegToRad(-((6 * minutes) - 180))) // this too
        if ((minutes === 0 || minutes === 30) && seconds === 0) {
            this.fred.__Animation.play()
        }
    }

    openLodgeCatalog() {
        this.interface.loadWidget("LodgeCatalog");
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
