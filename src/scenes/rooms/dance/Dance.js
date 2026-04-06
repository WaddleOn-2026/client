import RoomScene from '../RoomScene'

import { Animation, Button, MoveTo, SimpleButton, Zone, ShowHint } from '@components/components'


/* START OF COMPILED CODE */

export default class Dance extends RoomScene {

    constructor() {
        super("Dance");

        /** @type {Phaser.GameObjects.Image} */
        this.boiler;
        /** @type {Phaser.GameObjects.Sprite} */
        this.audio3;
        /** @type {Phaser.GameObjects.Sprite} */
        this.puffle;
        /** @type {Phaser.GameObjects.Sprite} */
        this.dancetable;
        /** @type {Array<Phaser.GameObjects.Container|Phaser.GameObjects.Image>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'town': () => this.triggerRoom(100, 850, 500),
            'boiler': () => this.triggerRoom(804, 1120, 640),
            'lounge': () => this.triggerRoom(121, 1130, 610),
            'mix': null,
            'dance': () => this.triggerGame(952)
        }

        this.music = '5'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("dance-pack", "assets/media/rooms/dance/dance-pack.json");
    }

    /** @returns {void} */
    _create() {

        // door_back
        this.add.image(174, 379, "dance", "door_back");

        // door
        const door = this.add.sprite(147.5, 268, "dance", "door0001");

        // floor
        const floor = this.add.sprite(712, 658, "dance", "floor0001");

        // bg
        this.add.image(757.5, 480, "dance", "bg");

        // audio1
        const audio1 = this.add.sprite(296, 69, "dance", "audio10001");

        // fence2
        const fence2 = this.add.image(415, 304.79535733841647, "dance", "fence2");
        fence2.setOrigin(0.5, 0.2895349722751715);

        // box
        const box = this.add.container(344, 373.6261003642283);

        // box_audio
        const box_audio = this.add.image(0, -40.626082300026326, "dance", "box");
        box.add(box_audio);

        // audio4
        const audio4 = this.add.sprite(11, -30.626082300026326, "dance", "audio30001");
        audio4.scaleX = -1;
        box.add(audio4);

        // fence1
        const fence1 = this.add.image(277.4068137241016, 428.09320068359375, "dance", "fence1");
        fence1.setOrigin(0.4874346405069149, 0.5145758170119787);

        // fence
        const fence = this.add.image(159.99999357534614, 576.9910800330523, "dance", "fence");
        fence.setOrigin(0.5, 0.670304147747069);

        // seat
        const seat = this.add.image(116, 606.4162612701764, "dance", "seat");
        seat.setOrigin(0.5, 0.12890190413365643);

        // seat1
        const seat1 = this.add.image(1342.3587390483412, 804.6985268535022, "dance", "seat1");
        seat1.setOrigin(0.39120316867608645, 0.09356453863984124);

        // seat1_top
        const seat1_top = this.add.image(1304.1287517775631, 873.3150634765625, "dance", "seat1_top");
        seat1_top.setOrigin(0.42916264578868846, 0.6068287213696675);

        // seat3
        const seat3 = this.add.image(1505.563219062152, 775.5865059395885, "dance", "seat3");
        seat3.setOrigin(0.20123612010279363, 0.24884059232814262);

        // seat2
        const seat2 = this.add.image(1448, 685.908313717351, "dance", "seat2");
        seat2.setOrigin(0.5, 0.4785301060938849);

        // table
        const table = this.add.image(1428, 771.4641761258459, "dance", "table");
        table.setOrigin(0.5, 0.40422002085332454);

        // audio2
        const audio2 = this.add.sprite(1088, 53, "dance", "audio20001");

        // fence3
        const fence3 = this.add.image(966, 308.9697186946349, "dance", "fence3");
        fence3.setOrigin(0.5, 0.29135118795444664);

        // corner
        const corner = this.add.container(1226.8259175804944, 373.3445886724015);

        // boiler
        const boiler = this.add.image(-217.82583729745943, -57.34458277257875, "dance", "boiler");
        corner.add(boiler);

        // audio3
        const audio3 = this.add.sprite(-198.82583729745943, -53.34458277257875, "dance", "audio30001");
        corner.add(audio3);

        // puffle
        const puffle = this.add.sprite(-177.82583729745943, -188.34458277257875, "dance", "puffle/puffle0001");
        corner.add(puffle);

        // dance
        const dance = this.add.image(-70.82583729745943, -66.34458277257875, "dance", "dance");
        corner.add(dance);

        // dancetable
        const dancetable = this.add.sprite(-92.32583729745943, 7.655417227421253, "dance", "dancetable0001");
        dancetable.visible = false;
        corner.add(dancetable);

        // lounge
        const lounge = this.add.image(135.17416270254057, -42.34458277257875, "dance", "lounge");
        corner.add(lounge);

        // corner_top
        const corner_top = this.add.image(79.67416270254057, -137.34458277257875, "dance", "corner");
        corner.add(corner_top);

        // penguin
        const penguin = this.add.sprite(-87.82583729745943, -268.34458277257875, "dance", "penguin0001");
        corner.add(penguin);

        // fence4
        const fence4 = this.add.image(1178, 478.58379970841924, "dance", "fence4");
        fence4.setOrigin(0.5, 0.4157249966865822);

        // soundstudio
        const soundstudio = this.add.image(699, 357.11644648638105, "dance", "soundstudio");
        soundstudio.setOrigin(0.5, 0.35389375528049866);

        // foreground
        const foreground = this.add.container(1664.1993824267024, 1007.6077143923916);

        // fg
        const fg = this.add.image(-935.6993999696685, -531.6077016005369, "dance", "fg");
        foreground.add(fg);

        // audio
        const audio = this.add.sprite(-1172.1993999696685, -885.6077016005369, "dance", "audio0001");
        foreground.add(audio);

        // audio5
        const audio5 = this.add.sprite(-752.1993999696685, -885.6077016005369, "dance", "audio0001");
        audio5.scaleX = -1;
        foreground.add(audio5);

        // zone
        const zone = this.add.ellipse(1046, 220, 64, 63);
        zone.isFilled = true;
        zone.fillColor = 1690752;
        zone.fillAlpha = 0.5;

        // zone_boiler
        const zone_boiler = this.add.rectangle(1025, 321, 80, 126);
        zone_boiler.angle = 8;
        zone_boiler.isFilled = true;
        zone_boiler.fillColor = 1690752;
        zone_boiler.fillAlpha = 0.5;

        // lists
        const sort = [foreground, soundstudio, fence3, fence2, fence1, fence, seat, seat2, seat1_top, seat1, table, seat3, corner, fence4, box];

        // door (components)
        const doorAnimation = new Animation(door);
        doorAnimation.key = "door";
        doorAnimation.end = 15;
        doorAnimation.repeat = 0;
        doorAnimation.autoPlay = false;
        doorAnimation.onHover = true;
        new SimpleButton(door);
        const doorMoveTo = new MoveTo(door);
        doorMoveTo.x = 220;
        doorMoveTo.y = 490;

        // floor (components)
        const floorAnimation = new Animation(floor);
        floorAnimation.key = "floor";
        floorAnimation.end = 36;

        // audio1 (components)
        const audio1Animation = new Animation(audio1);
        audio1Animation.key = "audio1";
        audio1Animation.end = 12;

        // audio4 (components)
        const audio4Animation = new Animation(audio4);
        audio4Animation.key = "audio3";
        audio4Animation.end = 12;

        // audio2 (components)
        const audio2Animation = new Animation(audio2);
        audio2Animation.key = "audio2";
        audio2Animation.end = 12;

        // audio3 (components)
        const audio3Animation = new Animation(audio3);
        audio3Animation.key = "audio3";
        audio3Animation.end = 12;

        // puffle (components)
        const puffleAnimation = new Animation(puffle);
        puffleAnimation.key = "puffle/puffle";
        puffleAnimation.end = 186;

        // dance (components)
        const danceButton = new Button(dance);
        danceButton.spriteName = "dance";
        danceButton.hoverCallback = () => this.onDanceOver();
        danceButton.hoverOutCallback = () => this.onDanceOut();
        danceButton.activeFrame = false;
        danceButton.pixelPerfect = true;
        const danceMoveTo = new MoveTo(dance);
        danceMoveTo.x = 1090;
        danceMoveTo.y = 440;
        const danceShowHint = new ShowHint(dance);
        danceShowHint.text = "dancing_hint";

        // dancetable (components)
        const dancetableAnimation = new Animation(dancetable);
        dancetableAnimation.key = "dancetable";
        dancetableAnimation.end = 55;
        dancetableAnimation.repeat = 0;
        dancetableAnimation.autoPlay = false;

        // lounge (components)
        const loungeButton = new Button(lounge);
        loungeButton.spriteName = "lounge";
        loungeButton.activeFrame = false;
        loungeButton.pixelPerfect = true;
        const loungeMoveTo = new MoveTo(lounge);
        loungeMoveTo.x = 1350;
        loungeMoveTo.y = 510;

        // penguin (components)
        const penguinAnimation = new Animation(penguin);
        penguinAnimation.key = "penguin";
        penguinAnimation.end = 24;

        // soundstudio (components)
        const soundstudioButton = new Button(soundstudio);
        soundstudioButton.spriteName = "soundstudio";
        soundstudioButton.activeFrame = false;
        soundstudioButton.pixelPerfect = true;
        const soundstudioShowHint = new ShowHint(soundstudio);
        soundstudioShowHint.text = "mixmaster_hint";
        const soundstudioMoveTo = new MoveTo(soundstudio);
        soundstudioMoveTo.x = 700;
        soundstudioMoveTo.y = 330;

        // audio (components)
        const audioAnimation = new Animation(audio);
        audioAnimation.key = "audio";
        audioAnimation.end = 12;

        // audio5 (components)
        const audio5Animation = new Animation(audio5);
        audio5Animation.key = "audio";
        audio5Animation.end = 12;

        // zone (components)
        const zoneZone = new Zone(zone);
        zoneZone.hoverCallback = () => this.onPuffleOver();
        zoneZone.useHandCursor = false;

        // zone_boiler (components)
        const zone_boilerZone = new Zone(zone_boiler);
        zone_boilerZone.hoverCallback = () => this.onBoilerOver();
        zone_boilerZone.hoverOutCallback = () => this.onBoilerOut();
        const zone_boilerMoveTo = new MoveTo(zone_boiler);
        zone_boilerMoveTo.x = 1010;
        zone_boilerMoveTo.y = 380;

        this.boiler = boiler;
        this.audio3 = audio3;
        this.puffle = puffle;
        this.dancetable = dancetable;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    onDanceOver() {
        this.dancetable.visible = true;
        this.dancetable.__Animation.play();
    }

    onDanceOut() {
        this.dancetable.__Animation.stop();
        this.dancetable.visible = false;
    }

    onBoilerOver() {
        this.audio3.visible = false;
        this.boiler.setFrame('boiler-hover');
    }

    onBoilerOut() {
        this.audio3.visible = true;
        this.boiler.setFrame('boiler');
    }

    onPuffleOver() {
        this.puffle.play('puffle_over');
        this.puffle.once('animationcomplete-puffle_over', () => {
            this.puffle.__Animation.play();
        });
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
