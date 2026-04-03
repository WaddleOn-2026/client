import RoomScene from '../RoomScene'

import { Animation, Button, MoveTo, SimpleButton, Zone } from '@components/components'


/* START OF COMPILED CODE */

export default class Town extends RoomScene {

    constructor() {
        super("Town");

        /** @type {Phaser.GameObjects.Sprite} */
        this.dance_door;
        /** @type {Phaser.GameObjects.Sprite} */
        this.stars_light;
        /** @type {Phaser.GameObjects.Ellipse} */
        this.seat1_hitbox;
        /** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Sprite>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'dock': () => this.triggerRoom(800, 1270, 390),
            'forts': () => this.triggerRoom(801, 220, 520),
            'coffee': () => this.triggerRoom(110, 710, 400),
            'dance': () => this.triggerRoom(120, 340, 540),
            'gift': () => this.triggerRoom(130, 1110, 420),
        }

        this.music = '581'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("town-pack", "assets/media/rooms/town/town-pack.json");
    }

    /** @returns {void} */
    _create() {

        // dance_door
        const dance_door = this.add.sprite(840, 310, "town", "dance_door0001");

        // background
        this.add.image(766, 461, "town", "background");

        // coffee_door
        const coffee_door = this.add.image(414, 422, "town", "coffee_door");

        // clothes_door
        const clothes_door = this.add.image(1108, 375, "town", "clothes_door");

        // lights
        const lights = this.add.sprite(834, 43, "town", "lights0001");

        // town_lights
        const town_lights = this.add.sprite(837, 104, "town", "town_lights0001");

        // audio
        const audio = this.add.sprite(840, 321, "town", "audio0001");

        // places_top
        this.add.image(837, 300, "town", "places_top");

        // signs
        this.add.image(761, 286, "town", "signs");

        // gift
        this.add.image(1067, 177.5, "town", "gift");

        // chair
        const chair = this.add.image(542, 455.06994634463103, "town", "chair");
        chair.setOrigin(0.5, 0.38614520890595116);

        // chair1
        const chair1 = this.add.image(696, 446.42839443989897, "town", "chair1");
        chair1.setOrigin(0.5, 0.40881275389315147);

        // table
        const table = this.add.image(620, 495.1636787290502, "town", "table");
        table.setOrigin(0.5, 0.7064055445205555);

        // clothes
        const clothes = this.add.image(1199, 484.0495073644264, "town", "clothes");
        clothes.setOrigin(0.5, 0.6134740141640513);

        // table_top
        const table_top = this.add.image(257, 544.561774596373, "town", "table_top");
        table_top.setOrigin(0.5, 0.7336563484864924);

        // dance_awning
        const dance_awning = this.add.image(846, 443.1631167600251, "town", "dance_awning");
        dance_awning.setOrigin(0.5, 0.9174662301134887);

        // stars_light
        const stars_light = this.add.sprite(845, 443.87874766489557, "town", "stars_light0001");
        stars_light.setOrigin(0.5, 2.9784374559983604);
        stars_light.visible = false;

        // stars
        const stars = this.add.image(846, 444.4060755243094, "town", "stars");
        stars.setOrigin(0.5, 3.3131758304922005);

        // dance_pass
        const dance_pass = this.add.image(944, 446.7476288557743, "town", "dance_pass");
        dance_pass.setOrigin(0.5, 0.585173076669211);

        // bottom_left
        const bottom_left = this.add.image(203, 693.7814852479618, "town", "bottom_left");
        bottom_left.setOrigin(0.5, 0.34547459508524264);

        // bottom_right
        const bottom_right = this.add.image(1506, 625, "town", "bottom_right");

        // fg
        const fg = this.add.image(1638, 986.5, "town", "foreground");
        fg.setOrigin(1, 1);

        // seat1_hitbox
        const seat1_hitbox = this.add.ellipse(692, 469, 90, 70);
        seat1_hitbox.isFilled = true;
        seat1_hitbox.fillColor = 1690752;
        seat1_hitbox.fillAlpha = 0.5;

        // seat_hitbox
        const seat_hitbox = this.add.ellipse(549, 484, 90, 70);
        seat_hitbox.isFilled = true;
        seat_hitbox.fillColor = 1690752;
        seat_hitbox.fillAlpha = 0.5;

        // lists
        const sort = [table_top, chair, table, chair1, dance_awning, bottom_left, bottom_right, stars_light, stars, fg];

        // dance_door (components)
        const dance_doorSimpleButton = new SimpleButton(dance_door);
        dance_doorSimpleButton.hoverCallback = () => this.onDanceDoorOver();
        dance_doorSimpleButton.hoverOutCallback = () => this.onDanceDoorOut();
        dance_doorSimpleButton.pixelPerfect = true;
        const dance_doorMoveTo = new MoveTo(dance_door);
        dance_doorMoveTo.x = 850;
        dance_doorMoveTo.y = 440;

        // coffee_door (components)
        const coffee_doorButton = new Button(coffee_door);
        coffee_doorButton.spriteName = "coffee_door";
        coffee_doorButton.activeFrame = false;
        coffee_doorButton.pixelPerfect = true;
        const coffee_doorMoveTo = new MoveTo(coffee_door);
        coffee_doorMoveTo.x = 430;
        coffee_doorMoveTo.y = 470;

        // clothes_door (components)
        const clothes_doorButton = new Button(clothes_door);
        clothes_doorButton.spriteName = "clothes_door";
        clothes_doorButton.activeFrame = false;
        clothes_doorButton.pixelPerfect = true;
        const clothes_doorMoveTo = new MoveTo(clothes_door);
        clothes_doorMoveTo.x = 1090;
        clothes_doorMoveTo.y = 460;

        // lights (components)
        const lightsAnimation = new Animation(lights);
        lightsAnimation.key = "lights";
        lightsAnimation.end = 48;

        // town_lights (components)
        const town_lightsAnimation = new Animation(town_lights);
        town_lightsAnimation.key = "town_lights";
        town_lightsAnimation.end = 170;

        // audio (components)
        const audioAnimation = new Animation(audio);
        audioAnimation.key = "audio";
        audioAnimation.end = 12;

        // stars_light (components)
        const stars_lightAnimation = new Animation(stars_light);
        stars_lightAnimation.key = "stars_light";
        stars_lightAnimation.end = 118;
        stars_lightAnimation.autoPlay = false;

        // seat1_hitbox (components)
        const seat1_hitboxZone = new Zone(seat1_hitbox);
        seat1_hitboxZone.callback = () => this.world.client.sendMove(694, 464);
        seat1_hitboxZone.useHandCursor = false;

        // seat_hitbox (components)
        const seat_hitboxZone = new Zone(seat_hitbox);
        seat_hitboxZone.callback = () => this.world.client.sendMove(544, 468);
        seat_hitboxZone.useHandCursor = false;

        this.dance_door = dance_door;
        this.stars_light = stars_light;
        this.seat1_hitbox = seat1_hitbox;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    onDanceDoorOver() {
        this.dance_door.play("dance_open");
        this.stars_light.visible = true;
        this.stars_light.__Animation.play();
    }

    onDanceDoorOut() {
        this.dance_door.play("dance_close");
        this.stars_light.visible = false;
        this.stars_light.__Animation.stop();
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
