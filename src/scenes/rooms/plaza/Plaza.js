import RoomScene from '../RoomScene'

import { Animation, Button, MoveTo, Zone } from '@components/components'


/* START OF COMPILED CODE */

export default class Plaza extends RoomScene {

    constructor() {
        super("Plaza");

        /** @type {Phaser.GameObjects.Image} */
        this.park;
        /** @type {Phaser.GameObjects.Sprite} */
        this.cannon;
        /** @type {Phaser.GameObjects.Sprite} */
        this.manhole;
        /** @type {Phaser.GameObjects.Sprite} */
        this.smoke;
        /** @type {Phaser.GameObjects.Sprite} */
        this.puffle;
        /** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Sprite>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'forts': () => this.triggerRoom(801, 1310, 470),
            'pet': () => this.triggerRoom(310, 760, 420),
            'cave': () => this.triggerRoom(806, 1180, 614),
            'stage1': null, // 210, 660
            'stage2': null, // 210, 660
            'pizza': () => this.triggerRoom(330, 730, 390),
            'forest': () => this.triggerRoom(809, 270, 430),
            'hotel': null, // 760, 420
            'park': null, // 670, 290
        }

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("plaza-pack", "assets/media/rooms/plaza/plaza-pack.json");
    }

    /** @returns {void} */
    _create() {

        // bg
        this.add.image(746, 450, "plaza", "bg");

        // park
        const park = this.add.image(137, 359, "plaza", "park");

        // bg1
        this.add.image(771, 312, "plaza", "bg1");

        // cannon
        const cannon = this.add.sprite(324, 436, "plaza", "cannon0001");

        // tree
        const tree = this.add.image(1575, 707.4575983969573, "plaza", "tree");
        tree.setOrigin(0.5, 0.5726029790931244);

        // hotel
        const hotel = this.add.image(685, 409, "plaza", "hotel");

        // pet
        const pet = this.add.image(419.5, 433, "plaza", "pet");

        // pizza
        const pizza = this.add.image(1259, 426, "plaza", "pizza");

        // stage
        const stage = this.add.image(857, 401, "plaza", "stage");
        stage.scaleX = -1;

        // stage1
        const stage1 = this.add.image(1046, 403, "plaza", "stage");

        // ticket
        this.add.image(951.5, 391, "plaza", "ticket");

        // plaza_top
        this.add.image(529, 285.5, "plaza", "plaza_top");

        // stage_lights1
        const stage_lights1 = this.add.sprite(952, 164, "plaza", "stage_lights10001");

        // stage_lights
        const stage_lights = this.add.sprite(952.5, 155, "plaza", "stage_lights0001");

        // stage_top
        this.add.image(946.5, 182, "plaza", "stage_top");

        // signs
        this.add.image(821, 187, "plaza", "signs");

        // manhole
        const manhole = this.add.sprite(544, 519.1740398125452, "plaza", "manhole0001");
        manhole.setOrigin(0.5, 0.6462841009642936);

        // fg
        const fg = this.add.image(1686, 1008.5, "plaza", "fg");
        fg.setOrigin(1, 1);

        // smoke
        const smoke = this.add.sprite(227, 237, "plaza", "smoke/smoke0001");

        // puffle
        const puffle = this.add.sprite(35, 245, "plaza", "puffle/puffle0001");

        // park_hit
        const park_hit = this.add.rectangle(168, 360, 200, 270);
        park_hit.isFilled = true;
        park_hit.fillColor = 1690752;
        park_hit.fillAlpha = 0.5;

        // cannon_hit
        const cannon_hit = this.add.rectangle(309, 425, 48, 90);
        cannon_hit.isFilled = true;
        cannon_hit.fillColor = 1690752;
        cannon_hit.fillAlpha = 0.5;

        // manhole_hit
        const manhole_hit = this.add.ellipse(544, 547, 115, 55);
        manhole_hit.angle = -5;
        manhole_hit.isFilled = true;
        manhole_hit.fillColor = 1690752;
        manhole_hit.fillAlpha = 0.5;

        // lists
        const sort = [fg, manhole, tree];

        // cannon (components)
        const cannonAnimation = new Animation(cannon);
        cannonAnimation.key = "cannon";
        cannonAnimation.end = 13;
        cannonAnimation.repeat = 0;
        cannonAnimation.autoPlay = false;

        // hotel (components)
        const hotelButton = new Button(hotel);
        hotelButton.spriteName = "hotel";
        hotelButton.activeFrame = false;
        hotelButton.pixelPerfect = true;
        const hotelMoveTo = new MoveTo(hotel);
        hotelMoveTo.x = 682;
        hotelMoveTo.y = 470;

        // pet (components)
        const petButton = new Button(pet);
        petButton.spriteName = "pet";
        petButton.activeFrame = false;
        petButton.pixelPerfect = true;
        const petMoveTo = new MoveTo(pet);
        petMoveTo.x = 426;
        petMoveTo.y = 490;

        // pizza (components)
        const pizzaButton = new Button(pizza);
        pizzaButton.spriteName = "pizza";
        pizzaButton.activeFrame = false;
        pizzaButton.pixelPerfect = true;
        const pizzaMoveTo = new MoveTo(pizza);
        pizzaMoveTo.x = 1254;
        pizzaMoveTo.y = 490;

        // stage (components)
        const stageButton = new Button(stage);
        stageButton.spriteName = "stage";
        stageButton.activeFrame = false;
        stageButton.pixelPerfect = true;
        const stageMoveTo = new MoveTo(stage);
        stageMoveTo.x = 858;
        stageMoveTo.y = 470;

        // stage1 (components)
        const stage1Button = new Button(stage1);
        stage1Button.spriteName = "stage";
        stage1Button.activeFrame = false;
        stage1Button.pixelPerfect = true;
        const stage1MoveTo = new MoveTo(stage1);
        stage1MoveTo.x = 1038;
        stage1MoveTo.y = 470;

        // stage_lights1 (components)
        const stage_lights1Animation = new Animation(stage_lights1);
        stage_lights1Animation.key = "stage_lights1";
        stage_lights1Animation.end = 15;

        // stage_lights (components)
        const stage_lightsAnimation = new Animation(stage_lights);
        stage_lightsAnimation.key = "stage_lights";
        stage_lightsAnimation.end = 15;

        // smoke (components)
        const smokeAnimation = new Animation(smoke);
        smokeAnimation.key = "smoke/smoke";
        smokeAnimation.end = 12;
        smokeAnimation.repeat = 0;
        smokeAnimation.autoPlay = false;

        // puffle (components)
        const puffleAnimation = new Animation(puffle);
        puffleAnimation.key = "puffle/puffle";
        puffleAnimation.end = 12;
        puffleAnimation.repeat = 0;
        puffleAnimation.autoPlay = false;

        // park_hit (components)
        const park_hitZone = new Zone(park_hit);
        park_hitZone.hoverCallback = () => this.park.setFrame("park-hover");;
        park_hitZone.hoverOutCallback = () => this.park.setFrame("park");;
        const park_hitMoveTo = new MoveTo(park_hit);
        park_hitMoveTo.x = 170;
        park_hitMoveTo.y = 530;

        // cannon_hit (components)
        const cannon_hitZone = new Zone(cannon_hit);
        cannon_hitZone.hoverCallback = () => this.onCannonOver();
        cannon_hitZone.useHandCursor = false;

        // manhole_hit (components)
        const manhole_hitZone = new Zone(manhole_hit);
        manhole_hitZone.hoverCallback = () => this.onManholeOver();
        manhole_hitZone.hoverOutCallback = () => this.onManholeOut();
        const manhole_hitMoveTo = new MoveTo(manhole_hit);
        manhole_hitMoveTo.x = 540;
        manhole_hitMoveTo.y = 550;

        this.park = park;
        this.cannon = cannon;
        this.manhole = manhole;
        this.smoke = smoke;
        this.puffle = puffle;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    onCannonOver() {
        this.cannon.__Animation.play();
        this.smoke.__Animation.play();
        this.puffle.__Animation.play();
    }

    onManholeOver() {
        this.manhole.play('manhole_open');
    }

    onManholeOut() {
        this.manhole.play('manhole_close');
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
