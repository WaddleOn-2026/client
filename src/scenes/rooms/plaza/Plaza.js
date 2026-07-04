
/* START OF COMPILED CODE */

import RoomScene from "../RoomScene";
import Animation from "../../components/Animation";
import Button from "../../components/Button";
import MoveTo from "../../components/MoveTo";
import Zone from "../../components/Zone";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Plaza extends RoomScene {

    constructor() {
        super("Plaza");

        /** @type {Phaser.GameObjects.Sprite} */
        this.easle;
        /** @type {Phaser.GameObjects.Sprite} */
        this.cannon;
        /** @type {Phaser.GameObjects.Sprite} */
        this.manhole;
        /** @type {Phaser.GameObjects.Sprite} */
        this.cannon_smoke;
        /** @type {Phaser.GameObjects.Sprite} */
        this.cannon_puffle;
        /** @type {Phaser.GameObjects.Rectangle} */
        this.paint_hit;
        /** @type {Array<Phaser.GameObjects.Container|Phaser.GameObjects.Image|Phaser.GameObjects.Sprite>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'forts': () => this.triggerRoom(801, 1310, 470),
            'pet': () => this.triggerRoom(310, 760, 420),
            'cave': () => this.onEnterCave(),
            'mall': () => this.triggerRoom(340, 300, 740), // 210, 660
            'pizza': () => this.triggerRoom(330, 730, 390),
            'forest': () => this.triggerRoom(809, 310, 1055),
            'hotel': () => this.interface.prompt.showWindow('Feature under development.', 'single'), // 760, 420
            'park': () => this.interface.prompt.showWindow('Feature under development.', 'single'), // 670, 290
        }

        this.music = 'Tundrafluff'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("plaza-pack", "assets/media/rooms/plaza/plaza-pack.json");
    }

    /** @returns {void} */
    _create() {

        // bg
        this.add.image(901, 520, "plaza", "bg");

        // polygon_1
        const polygon_1 = this.add.polygon(1561, 851, "36.21091074227894 106.20684880028935 28.713736725355204 92.49296808012527 31.21279473099645 82.49673605756028 22.21618591068801 68.00219962484108 9.720895882481784 66.50276482145638 0 50 77.10793773566087 -4.6330355962246585 123.32716960788157 92.99796968903969 105 100 78.69489683817989 100.98976529930555");
        polygon_1.isFilled = true;
        polygon_1.fillColor = 0;
        polygon_1.fillAlpha = 0.2;

        // smoothie
        const smoothie = this.add.image(1564, 852.7063939085109, "plaza", "smoothie");
        smoothie.setOrigin(0.5, 0.6833569074076669);

        // fg_right
        this.add.image(1722, 749, "plaza", "fg_right");

        // rectangle_1
        const rectangle_1 = this.add.rectangle(1776, 1051, 128, 128);
        rectangle_1.isFilled = true;

        // bg_1
        this.add.image(937, 1107, "plaza", "bg_1");

        // bulb1
        const bulb1 = this.add.image(1716.812626932806, 922.7642604723354, "plaza", "bulb1");
        bulb1.setOrigin(0.35416868147311265, 0.9257080192773078);

        // fg_left
        this.add.image(75, 770.9999768518968, "plaza", "fg_left");

        // bulb
        const bulb = this.add.image(81.86053881034937, 821.5672477994133, "plaza", "bulb");
        bulb.setOrigin(0.23761455228640618, 0.8739249870553722);

        // picnic
        const picnic = this.add.image(877, 1020.0202167415678, "plaza", "picnic");
        picnic.setOrigin(0.5, 0.6061201969596207);

        // easle
        const easle = this.add.sprite(961.9663054307204, 1110.0628965293222, "plaza", "easle/easle0001");
        easle.setOrigin(0.3607991243585218, 0.7048386607979722);

        // seat_1
        const seat_1 = this.add.image(1307.8897375008064, 1038.7794750016128, "plaza", "seat");
        seat_1.setOrigin(0.2979952272873892, 0.10320491074308588);

        // seat
        const seat = this.add.image(1520.7206284947863, 963.0263878327756, "plaza", "seat");
        seat.setOrigin(0.2767386999052054, 0.10761406844242215);

        // table
        const table = this.add.image(1627.5, 1005.912551718751, "plaza", "table");
        table.setOrigin(0.5, 0.670192749732915);

        // table1
        const table1 = this.add.image(1391, 1102.2552048621335, "plaza", "table1");
        table1.setOrigin(0.5, 0.6445143172865812);

        // seat_2
        const seat_2 = this.add.image(1456.7204887408766, 1118.0415414135339, "plaza", "seat");
        seat_2.setOrigin(0.36764524983411984, 0.09002752524167638);

        // seat_3
        const seat_3 = this.add.image(1672.3847264031704, 1018.6925693789015, "plaza", "seat");
        seat_3.scaleX = -1;
        seat_3.setOrigin(0.6566413381241752, 0.13736731033752594);

        // fence
        const fence = this.add.image(1403, 1153.11724218001, "plaza", "fence");
        fence.setOrigin(0.5, 0.6675548100695547);

        // fence_1
        const fence_1 = this.add.image(1776.5, 1187, "plaza", "fence_1");
        fence_1.setOrigin(1, 1);

        // cannon
        const cannon = this.add.sprite(413, 456, "plaza", "cannon/cannon0001");

        // hotel
        const hotel = this.add.image(781, 431, "plaza", "hotel");

        // mall
        const mall = this.add.image(1055, 429, "plaza", "mall");

        // pet
        const pet = this.add.image(522, 454.5, "plaza", "pet");

        // pizza
        const pizza = this.add.image(1364, 451, "plaza", "pizza");

        // top
        this.add.image(616, 306, "plaza", "top");

        // pet_sign
        this.add.image(506, 313, "plaza", "pet_sign");

        // manhole
        const manhole = this.add.sprite(646, 541.891075322402, "plaza", "manhole/manhole0001");
        manhole.setOrigin(0.5, 0.6412327440154968);

        // truck
        const truck = this.add.container(173, 970.6552574509221);

        // truck_back_1
        const truck_back_1 = this.add.image(2, -52.65527679841762, "plaza", "truck_back_1");
        truck.add(truck_back_1);

        // truck_back
        const truck_back = this.add.image(0, -14.655276798417617, "plaza", "truck_back");
        truck.add(truck_back);

        // puffle1
        const puffle1 = this.add.sprite(31, -124.65527679841762, "plaza", "puffle1/puffle10001");
        truck.add(puffle1);

        // truck_base
        const truck_base = this.add.image(360.4984602956032, 977.7720322153725, "plaza", "truck");
        truck_base.setOrigin(0.37994979869657775, 0.12872564125339636);

        // box
        const box = this.add.image(528, 1095.7922234674656, "plaza", "box");
        box.setOrigin(0.5, 0.7383867540740906);

        // stick
        const stick = this.add.image(240, 1023.9652182273433, "plaza", "stick");
        stick.setOrigin(0.5, 0.8595438507624358);

        // truck_top
        const truck_top = this.add.image(438.77185212844245, 1172.6644812410743, "plaza", "truck_top");
        truck_top.setOrigin(0.95129451366892, 0.937423543320028);

        // puffle
        const puffle = this.add.sprite(913, 191, "plaza", "puffle/puffle0001");

        // fg
        const fg = this.add.container(1819.826862548422, 1337.4557912939465);

        // fg_back
        const fg_back = this.add.image(-915.8268953809945, -193.4558065809358, "plaza", "fg");
        fg.add(fg_back);

        // cannon_smoke
        const cannon_smoke = this.add.sprite(-1474.8268953809945, -1079.4558065809358, "plaza", "cannon_smoke/cannon_smoke0001");
        fg.add(cannon_smoke);

        // cannon_puffle
        const cannon_puffle = this.add.sprite(-1666.8268953809945, -1074.4558065809358, "plaza", "cannon_puffle/cannon_puffle0001");
        fg.add(cannon_puffle);

        // mall_top
        const mall_top = this.add.image(-555.826904296875, -1038.455810546875, "plaza", "mall_top");
        fg.add(mall_top);

        // park_hit
        const park_hit = this.add.rectangle(267, 380, 200, 270);
        park_hit.isFilled = true;
        park_hit.fillColor = 1690752;
        park_hit.fillAlpha = 0.5;

        // cannon_hit
        const cannon_hit = this.add.rectangle(408, 456, 48, 70);
        cannon_hit.isFilled = true;
        cannon_hit.fillColor = 1690752;
        cannon_hit.fillAlpha = 0.5;

        // manhole_hit
        const manhole_hit = this.add.ellipse(647, 570, 115, 55);
        manhole_hit.angle = -5;
        manhole_hit.isFilled = true;
        manhole_hit.fillColor = 1690752;
        manhole_hit.fillAlpha = 0.5;

        // paint_hit
        const paint_hit = this.add.rectangle(1007, 1134, 80, 50);
        paint_hit.fillColor = 1690752;
        paint_hit.fillAlpha = 0.5;

        // lists
        const sort = [fg, truck, stick, truck_base, box, truck_top, manhole, fence_1, fence, seat_3, seat_2, table1, table, seat, seat_1, easle, picnic, smoothie, bulb, bulb1];

        // easle (components)
        const easleAnimation = new Animation(easle);
        easleAnimation.key = "easle/easle";
        easleAnimation.end = 140;
        easleAnimation.repeat = 0;
        easleAnimation.autoPlay = false;

        // cannon (components)
        const cannonAnimation = new Animation(cannon);
        cannonAnimation.key = "cannon/cannon";
        cannonAnimation.end = 13;
        cannonAnimation.repeat = 0;
        cannonAnimation.autoPlay = false;

        // hotel (components)
        const hotelButton = new Button(hotel);
        hotelButton.spriteName = "hotel";
        hotelButton.hoverCallback = () => this.soundManager.play('sfx_HotelDoorOpen');
        hotelButton.hoverOutCallback = () => this.soundManager.play('sfx_HotelDoorClose');
        hotelButton.activeFrame = false;
        const hotelMoveTo = new MoveTo(hotel);
        hotelMoveTo.x = 780;
        hotelMoveTo.y = 480;

        // mall (components)
        const mallButton = new Button(mall);
        mallButton.spriteName = "mall";
        mallButton.hoverCallback = () => this.soundManager.play('sfx_StageDoorOpen');
        mallButton.hoverOutCallback = () => this.soundManager.play('sfx_StageDoorClose');
        mallButton.activeFrame = false;
        const mallMoveTo = new MoveTo(mall);
        mallMoveTo.x = 1055;
        mallMoveTo.y = 470;

        // pet (components)
        const petButton = new Button(pet);
        petButton.spriteName = "pet";
        petButton.hoverCallback = () => this.soundManager.play('sfx_PetDoorOpen');
        petButton.hoverOutCallback = () => this.soundManager.play('sfx_PetDoorOpen');
        petButton.activeFrame = false;
        petButton.pixelPerfect = true;
        const petMoveTo = new MoveTo(pet);
        petMoveTo.x = 530;
        petMoveTo.y = 500;

        // pizza (components)
        const pizzaButton = new Button(pizza);
        pizzaButton.spriteName = "pizza";
        pizzaButton.hoverCallback = () => this.soundManager.play('sfx_PizzaDoorOpen');
        pizzaButton.hoverOutCallback = () => this.soundManager.play('sfx_PizzaDoorClose');
        pizzaButton.activeFrame = false;
        pizzaButton.pixelPerfect = true;
        const pizzaMoveTo = new MoveTo(pizza);
        pizzaMoveTo.x = 1355;
        pizzaMoveTo.y = 500;

        // puffle1 (components)
        const puffle1Animation = new Animation(puffle1);
        puffle1Animation.key = "puffle1/puffle1";
        puffle1Animation.end = 353;

        // puffle (components)
        const puffleAnimation = new Animation(puffle);
        puffleAnimation.key = "puffle/puffle";
        puffleAnimation.end = 18;

        // cannon_smoke (components)
        const cannon_smokeAnimation = new Animation(cannon_smoke);
        cannon_smokeAnimation.key = "cannon_smoke/cannon_smoke";
        cannon_smokeAnimation.end = 12;
        cannon_smokeAnimation.repeat = 0;
        cannon_smokeAnimation.autoPlay = false;

        // cannon_puffle (components)
        const cannon_puffleAnimation = new Animation(cannon_puffle);
        cannon_puffleAnimation.key = "cannon_puffle/cannon_puffle";
        cannon_puffleAnimation.end = 12;
        cannon_puffleAnimation.repeat = 0;
        cannon_puffleAnimation.autoPlay = false;

        // park_hit (components)
        new Zone(park_hit);
        const park_hitMoveTo = new MoveTo(park_hit);
        park_hitMoveTo.x = 285;
        park_hitMoveTo.y = 480;

        // cannon_hit (components)
        const cannon_hitZone = new Zone(cannon_hit);
        cannon_hitZone.hoverCallback = () => this.onCannonOver();
        cannon_hitZone.useHandCursor = false;

        // manhole_hit (components)
        const manhole_hitZone = new Zone(manhole_hit);
        manhole_hitZone.hoverCallback = () => this.onManholeOver();
        manhole_hitZone.hoverOutCallback = () => this.onManholeOut();
        const manhole_hitMoveTo = new MoveTo(manhole_hit);
        manhole_hitMoveTo.x = 645;
        manhole_hitMoveTo.y = 570;

        this.easle = easle;
        this.cannon = cannon;
        this.manhole = manhole;
        this.cannon_smoke = cannon_smoke;
        this.cannon_puffle = cannon_puffle;
        this.paint_hit = paint_hit;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    onEnterCave() {
        this.triggerRoom(806, 1180, 614)
        this.world.stampEvents.emit('user hasAchievementEvent', { eventID: 'underground' });
    }

    update() {
        super.update()
        
        let someonePainted = false

        for (let p of Object.values(this.penguins)) {
            if (!p || p.x === undefined || p.y === undefined) continue
            if (this.paint_hit.getBounds().contains(p.x, p.y)) {
                someonePainted = true
                break
            }
        }

        if (someonePainted && !this.easle.anims.isPlaying) this.easle.__Animation.play()
        if (!someonePainted && this.easle.anims.isPlaying) this.easle.__Animation.stop()

        this.cameras.main.setBounds(0, 0, 1800, 1300);
        this.cameras.main.startFollow(this.world.client.penguin, true);
    }

    onCannonOver() {
        this.cannon.__Animation.play();
        this.cannon_smoke.__Animation.play();
        this.cannon_puffle.__Animation.play();
        this.soundManager.play('sfx_puffleCannon');
    }

    onManholeOver() {
        this.soundManager.play('sfx_CaveOpen');
        this.manhole.play('manhole_open');
    }

    onManholeOut() {
        this.soundManager.play('sfx_CaveClose');
        this.manhole.play('manhole_close');
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
