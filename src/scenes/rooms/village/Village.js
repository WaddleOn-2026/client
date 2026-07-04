/* START OF COMPILED CODE */

import RoomScene from "../RoomScene";
import Animation from "../../components/Animation";
import Button from "../../components/Button";
import MoveTo from "../../components/MoveTo";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Village extends RoomScene {

    constructor() {
        super("Village");

        /** @type {Phaser.GameObjects.Image[]} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'lodge': () => this.triggerRoom(220, 320, 640),
            'dock': () => this.triggerRoom(800, 680, 342),
            'beach': () => this.triggerRoom(400, 890, 350),
            'mtn': () => this.triggerRoom(230, 840, 320),
            'epf': () => this.triggerRoom(212, 360, 600),
            'pufflewild': () => this.triggerRoom(436, 720, 600)
        }

        this.music = 'Welcome_Home'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("village-pack", "assets/media/rooms/village/village-pack.json");
    }

    /** @returns {void} */
    _create() {

        // bg
        this.add.image(751, 479, "village", "bg");

        // sleds1
        const sleds1 = this.add.sprite(152, 303, "village", "sleds1/sleds10001");

        // sleds
        const sleds = this.add.sprite(493, 442, "village", "sleds/sleds0001");

        // chairlift_enter
        const chairlift_enter = this.add.sprite(216, 123, "village", "chairlift_enter/chairlift_enter0001");

        // bg_front
        this.add.image(755, 333, "village", "bg_front");

        // belt
        const belt = this.add.sprite(435, 344, "village", "belt/belt0001");

        // lines
        const lines = this.add.sprite(449, 342, "village", "lines/lines0001");

        // chairlift_left
        const chairlift_left = this.add.sprite(196, 159, "village", "chairlift_left/chairlift_left0001");

        // sign
        const sign = this.add.image(1384, 617, "village", "sign");

        // epf_sign
        this.add.image(1332, 262, "village", "epf_sign");

        // epf_door
        const epf_door = this.add.image(1343.5, 432, "village", "epf_door");

        // lodge_door
        const lodge_door = this.add.image(1016, 352, "village", "lodge_door");

        // tours
        const tours = this.add.image(257.8154891404748, 648.9863902149439, "village", "tours");
        tours.setOrigin(0.7450644865329827, 0.7119954089656719);

        // fg
        const fg = this.add.image(1660.5, 1031, "village", "fg");
        fg.setOrigin(1, 1);

        // lists
        const sort = [fg, tours, sign];

        // sleds1 (components)
        const sleds1Animation = new Animation(sleds1);
        sleds1Animation.key = "sleds1/sleds1";
        sleds1Animation.end = 42;

        // sleds (components)
        const sledsAnimation = new Animation(sleds);
        sledsAnimation.key = "sleds/sleds";
        sledsAnimation.end = 42;

        // chairlift_enter (components)
        const chairlift_enterAnimation = new Animation(chairlift_enter);
        chairlift_enterAnimation.key = "chairlift_enter/chairlift_enter";
        chairlift_enterAnimation.end = 210;

        // belt (components)
        const beltAnimation = new Animation(belt);
        beltAnimation.key = "belt/belt";
        beltAnimation.end = 58;

        // lines (components)
        const linesAnimation = new Animation(lines);
        linesAnimation.key = "lines/lines";
        linesAnimation.end = 45;

        // chairlift_left (components)
        const chairlift_leftAnimation = new Animation(chairlift_left);
        chairlift_leftAnimation.key = "chairlift_left/chairlift_left";
        chairlift_leftAnimation.end = 210;

        // epf_door (components)
        const epf_doorButton = new Button(epf_door);
        epf_doorButton.spriteName = "epf_door";
        epf_doorButton.activeFrame = false;
        epf_doorButton.pixelPerfect = true;
        const epf_doorMoveTo = new MoveTo(epf_door);
        epf_doorMoveTo.x = 1320;
        epf_doorMoveTo.y = 520;

        // lodge_door (components)
        const lodge_doorButton = new Button(lodge_door);
        lodge_doorButton.spriteName = "lodge_door";
        lodge_doorButton.activeFrame = false;
        lodge_doorButton.pixelPerfect = true;
        const lodge_doorMoveTo = new MoveTo(lodge_door);
        lodge_doorMoveTo.x = 1008;
        lodge_doorMoveTo.y = 402;

        // tours (components)
        const toursButton = new Button(tours);
        toursButton.spriteName = "tours";
        toursButton.callback = () => this.onToursClick();
        toursButton.activeFrame = false;
        toursButton.pixelPerfect = true;

        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    onToursClick() {
        if (this.world.client.isTourGuide) {
            this.interface.loadWidget('GiveTour')
        } else {
            this.interface.loadWidget('TakeTour')
        }

    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
