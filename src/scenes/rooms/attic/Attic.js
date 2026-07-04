import RoomScene from '../RoomScene'
import { Animation, SimpleButton, Zone, MoveTo } from '@components/components'
import FourTable4 from '@scenes/shared_prefabs/tables/four/FourTable4'
import FourTable5 from '@scenes/shared_prefabs/tables/four/FourTable5'
import FourTable6 from '@scenes/shared_prefabs/tables/four/FourTable6'
import FourTable7 from '@scenes/shared_prefabs/tables/four/FourTable7'


/* START OF COMPILED CODE */

export default class Attic extends RoomScene {

    constructor() {
        super("Attic");

        /** @type {FourTable5} */
        this.table203;
        /** @type {FourTable4} */
        this.table202;
        /** @type {FourTable7} */
        this.table201;
        /** @type {FourTable6} */
        this.table200;
        /** @type {Phaser.GameObjects.Image} */
        this.box_close;
        /** @type {Phaser.GameObjects.Sprite} */
        this.dimension_anim;
        /** @type {Phaser.GameObjects.Sprite} */
        this.dimension_ring;
        /** @type {Phaser.GameObjects.Sprite} */
        this.dimension_stars;
        /** @type {Phaser.GameObjects.Image} */
        this.box_open;
        /** @type {Array<FourTable7|FourTable6|FourTable4|FourTable5|Phaser.GameObjects.Container|Phaser.GameObjects.Image|Phaser.GameObjects.Sprite>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'lodge': () => this.triggerRoom(220, 1140, 450),
            'table200': () => this.triggerTable('four', 200),
            'table201': () => this.triggerTable('four', 201),
            'table202': () => this.triggerTable('four', 202),
            'table203': () => this.triggerTable('four', 203),
            'boxdimension': null // 1080, 320
        }

        this.music = 'Adventure_Seekers'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("attic-pack", "assets/media/rooms/attic/attic-pack.json");
        this.load.pack("four_tables-pack", "assets/media/shared/tables/four/four_tables-pack.json");
    }

    /** @returns {void} */
    _create() {

        // bg
        this.add.image(788, 478, "attic", "bg");

        // puffle
        const puffle = this.add.image(1332, 501.11796818253663, "attic", "puffle");
        puffle.setOrigin(0.5, 0.48207583340859705);

        // puffle1
        const puffle1 = this.add.image(1386, 574.9704018712539, "attic", "puffle1");
        puffle1.setOrigin(0.5, 0.7390189712434452);

        // horse
        const horse = this.add.sprite(1461.4442007718626, 621.2958592278852, "attic", "horse/horse0001");
        horse.setOrigin(0.5123707021648405, 0.7235918122472429);

        // seat
        const seat = this.add.image(1155.8809814453125, 600.7294607773533, "attic", "seat");
        seat.setOrigin(0.6648470933318208, 0.10673530704467385);

        // seat1
        const seat1 = this.add.image(1053, 704.0420790185194, "attic", "seat1");
        seat1.setOrigin(0.5, 0.09418845148245343);

        // table
        const table = this.add.image(1084.523019794673, 720.4983649243786, "attic", "table");
        table.setOrigin(0.008420808548419277, 0.5963999216365182);

        // seat2
        const seat2 = this.add.image(1162.6038885132582, 774.3983731261834, "attic", "seat2");
        seat2.setOrigin(0.5343571036901844, 0.1483740104554538);

        // seat6
        const seat6 = this.add.image(308, 439.03916198120277, "attic", "seat6");
        seat6.setOrigin(0.5, 0.14437183321156027);

        // seat3
        const seat3 = this.add.image(141.26142008076602, 526.6515248001309, "attic", "seat3");
        seat3.setOrigin(0.4454818257173255, 0.4885996349520918);

        // seat_top
        const seat_top = this.add.image(70.75527954101562, 583.2256958383667, "attic", "seat_top");
        seat_top.setOrigin(0.713122647472496, 0.6509395929776443);

        // fence
        const fence = this.add.image(742.1574172888048, 491.2649230957031, "attic", "fence");
        fence.setOrigin(0.4846795194349356, 0.400662428829339);

        // fence1
        const fence1 = this.add.image(873.5, 589, "attic", "fence1");

        // seat5
        const seat5 = this.add.image(794.6602172851562, 705.0594427255791, "attic", "seat5");
        seat5.setOrigin(0.6459698247361143, 0.22759071807568423);

        // seat5_top
        const seat5_top = this.add.image(615.434869469569, 854.636962890625, "attic", "seat5_top");
        seat5_top.setOrigin(0.35602157648051413, 0.5429830400230791);

        // seat4
        const seat4 = this.add.image(120.19107055664062, 678.0384100370438, "attic", "seat4");
        seat4.setOrigin(0.5125923526370734, 0.28774015586133217);

        // seat4_top
        const seat4_top = this.add.image(324.37069357696066, 732.4210815429688, "attic", "seat4_top");
        seat4_top.setOrigin(1.022011039249839, 0.2001099770261797);

        // table203
        const table203 = new FourTable5(this, 663, 644);
        this.add.existing(table203);

        // table202
        const table202 = new FourTable4(this, 541, 700);
        this.add.existing(table202);

        // table201
        const table201 = new FourTable7(this, 393.5, 705);
        this.add.existing(table201);

        // table200
        const table200 = new FourTable6(this, 276, 610.5);
        this.add.existing(table200);

        // foreground
        const foreground = this.add.container(1680.993585368835, 1149.502389886177);

        // box_back
        const box_back = this.add.image(-696.9936312226112, -274.5022933690366, "attic", "box");
        foreground.add(box_back);

        // box_close
        const box_close = this.add.image(-705.9936312226112, -304.5022933690366, "attic", "box_close");
        foreground.add(box_close);

        // dimension_anim
        const dimension_anim = this.add.sprite(-695.9936312226112, -315.0022933690366, "attic", "dimension/bg");
        dimension_anim.visible = false;
        foreground.add(dimension_anim);

        // dimension_ring
        const dimension_ring = this.add.sprite(-696, -314.5, "attic", "dimension/ring0001");
        dimension_ring.visible = false;
        foreground.add(dimension_ring);

        // dimension_stars
        const dimension_stars = this.add.sprite(-696, -315, "attic", "dimension/stars0001");
        dimension_stars.visible = false;
        foreground.add(dimension_stars);

        // box_open
        const box_open = this.add.image(-674.9936312226112, -348.5022933690366, "attic", "box_open");
        box_open.visible = false;
        foreground.add(box_open);

        // thing
        const thing = this.add.image(-801.9936312226112, -305.5022933690366, "attic", "thing");
        foreground.add(thing);

        // fg
        const fg = this.add.image(-921.9936312226112, -281.0022933690366, "attic", "fg");
        foreground.add(fg);

        // lodge
        const lodge = this.add.rectangle(1227, 303, 275, 430);
        lodge.isFilled = true;
        lodge.fillColor = 1690752;
        lodge.fillAlpha = 0.5;

        // dimension
        const dimension = this.add.rectangle(997, 837, 155, 120);
        dimension.isFilled = true;
        dimension.fillColor = 1690752;
        dimension.fillAlpha = 0.5;

        // lists
        const sort = [table201, table200, table202, table203, foreground, seat6, seat3, seat_top, puffle, puffle1, horse, table, seat, seat1, seat2, fence, fence1, seat5_top, seat5, seat4, seat4_top];

        // horse (components)
        const horseAnimation = new Animation(horse);
        horseAnimation.key = "horse/horse";
        horseAnimation.end = 55;
        horseAnimation.repeat = 0;
        horseAnimation.autoPlay = false;
        horseAnimation.onHover = true;
        horseAnimation.stopOnOut = false;
        const horseSimpleButton = new SimpleButton(horse);
        horseSimpleButton.pixelPerfect = true;
        horseSimpleButton.useHandCursor = false;

        // dimension_ring (components)
        const dimension_ringAnimation = new Animation(dimension_ring);
        dimension_ringAnimation.key = "dimension/ring";
        dimension_ringAnimation.end = 20;
        dimension_ringAnimation.autoPlay = false;

        // dimension_stars (components)
        const dimension_starsAnimation = new Animation(dimension_stars);
        dimension_starsAnimation.key = "dimension/stars";
        dimension_starsAnimation.end = 25;
        dimension_starsAnimation.autoPlay = false;

        // lodge (components)
        new Zone(lodge);
        const lodgeMoveTo = new MoveTo(lodge);
        lodgeMoveTo.x = 1242;
        lodgeMoveTo.y = 504;

        // dimension (components)
        const dimensionZone = new Zone(dimension);
        dimensionZone.hoverCallback = () => this.onDimensionOver();
        dimensionZone.hoverOutCallback = () => this.onDimensionOut();
        const dimensionMoveTo = new MoveTo(dimension);
        dimensionMoveTo.x = 976;
        dimensionMoveTo.y = 816;

        this.table203 = table203;
        this.table202 = table202;
        this.table201 = table201;
        this.table200 = table200;
        this.box_close = box_close;
        this.dimension_anim = dimension_anim;
        this.dimension_ring = dimension_ring;
        this.dimension_stars = dimension_stars;
        this.box_open = box_open;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    onDimensionOver() {
        this.dimension_anim.visible = true;
        this.dimension_stars.visible = true;
        this.dimension_ring.visible = true;
        this.dimension_stars.__Animation.play();
        this.dimension_ring.__Animation.play();
        this.box_close.visible = false;
        this.box_open.visible = true;
    }

    onDimensionOut() {
        this.dimension_anim.visible = false;
        this.dimension_stars.visible = false;
        this.dimension_ring.visible = false;
        this.dimension_stars.__Animation.stop();
        this.dimension_ring.__Animation.stop();
        this.box_close.visible = true;
        this.box_open.visible = false;
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
