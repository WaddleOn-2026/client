import RoomScene from '../RoomScene'

import { Animation, Button, MoveTo } from '@components/components'


/* START OF COMPILED CODE */

export default class Shack extends RoomScene {

    constructor() {
        super("Shack");

        /** @type {Phaser.GameObjects.Sprite} */
        this.voleyball;
        /** @type {Phaser.GameObjects.Image} */
        this.minute_hand_thick;
        /** @type {Phaser.GameObjects.Image} */
        this.hour_hand_thick;
        /** @type {Phaser.GameObjects.Image} */
        this.minute_hand;
        /** @type {Phaser.GameObjects.Image} */
        this.hour_hand;
        /** @type {Phaser.GameObjects.Polygon} */
        this.hitball;
        /** @type {Phaser.GameObjects.Polygon} */
        this.hitball1;
        /** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Sprite>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'forest': () => this.triggerRoom(809, 1260, 410),
            'dojo': () => this.triggerRoom(321, 780, 760),
            'school': () => this.triggerRoom(122, 1290, 740),
            'mine': () => this.triggerRoom(808, 790, 350),
            'skatepark': () => this.interface.prompt.showWindow('Feature under development.', 'single'), // 240, 320
        }

        this.music = 'Flipper_Stomper'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("shack-pack", "assets/media/rooms/shack/shack-pack.json");
    }

    /** @returns {void} */
    _create() {

        // bg
        this.add.image(768.5, 461, "shack", "bg");

        // door
        const door = this.add.image(481, 354, "shack", "door");

        // bar
        this.add.image(543.5, 452.5, "shack", "bar");

        // structure
        const structure = this.add.image(210.02185721658054, 407.15010291822216, "shack", "structure");
        structure.setOrigin(0.6609329076745619, 0.8165794547571582);

        // tree
        const tree = this.add.image(19.395339941451027, 482.0324401855469, "shack", "tree");
        tree.setOrigin(0.3759409416554386, 0.7944346842111724);

        // flag
        const flag = this.add.sprite(274, 125, "shack", "flag0001");

        // stick
        this.add.image(327.5, 242, "shack", "stick");

        // mine
        const mine = this.add.image(987, 376.5, "shack", "mine");

        // mine_sign
        this.add.image(993, 279, "shack", "mine_sign");

        // bucket
        const bucket = this.add.image(1342, 751, "shack", "bucket");

        // stick1
        const stick1 = this.add.image(1027, 765.8897057978324, "shack", "stick1");
        stick1.setOrigin(0.5, 0.9288126733780389);

        // grid
        const grid = this.add.image(1267.2313232421875, 815.2354789010537, "shack", "grid");
        grid.setOrigin(0.9765499670535956, 1.3953725055986967);

        // stick2
        const stick2 = this.add.image(1263.35205078125, 842.3741141810656, "shack", "stick2");
        stick2.setOrigin(0.3100589636557418, 0.9325704241405943);

        // voleyball
        const voleyball = this.add.sprite(1064.6162916292592, 821.6640939790467, "shack", "ball0001");
        voleyball.setOrigin(0.12381888167721596, 0.8836381379040601);

        // block
        this.add.image(-1037, 451, "shack", "block");

        // plant
        const plant = this.add.image(1515, 856, "shack", "plant");

        // plants
        const plants = this.add.image(1652, 1018, "shack", "plants");
        plants.setOrigin(1, 1);

        // tree1
        const tree1 = this.add.image(1479.5150710577457, 619.6655883789062, "shack", "tree1");
        tree1.setOrigin(0.48106016879209607, 0.6314934173586396);

        // rock
        const rock = this.add.image(1473.0555419921875, 699.3332963261798, "shack", "rock");
        rock.setOrigin(0.5130719671419436, 0.44238651518921196);

        // fg_back
        const fg_back = this.add.image(52.23633154907475, 666.5919189453125, "shack", "fg_back");
        fg_back.setOrigin(0.631225188468189, 0.7682217981641057);

        // fg
        const fg = this.add.image(1421, 1002, "shack", "fg");
        fg.setOrigin(1, 1);

        // cpu_text
        this.add.image(170, 533, "shack", "cpu_text");

        // minute_hand_thick
        const minute_hand_thick = this.add.image(470, 129.38356386483443, "shack", "minute_hand_thick");
        minute_hand_thick.setOrigin(0.5, 0.9326483422350181);

        // hour_hand_thick
        const hour_hand_thick = this.add.image(470, 129.31583179845046, "shack", "hour_hand_thick");
        hour_hand_thick.setOrigin(0.5, 0.8947398916013967);

        // minute_hand
        const minute_hand = this.add.image(472, 129.209316384189, "shack", "minute_hand");
        minute_hand.setOrigin(0.5, 0.925388424801253);

        // hour_hand
        const hour_hand = this.add.image(472, 129.29540477381516, "shack", "hour_hand");
        hour_hand.setOrigin(0.5, 0.8934632317433984);

        // hitball
        const hitball = this.add.polygon(1068.325990301107, 859.6431689635423, "6.9194592302519595 65.77825969290917 100.22344683623919 13.019121001125669 321.0636447947493 84.69580480683807 226.34041426243164 170.6471271987834");
        hitball.setOrigin(0.5105874641452628, 0.5675207992556619);
        hitball.fillColor = 1690752;

        // hitball1
        const hitball1 = this.add.polygon(1211.0490739849254, 728.4196295939702, "16.70033602403305 86.90515906750039 116.85887151180935 10.135860078345459 328.64258995191994 52.56238399324678 231.37059352447721 149.0745683472717");
        hitball1.setOrigin(0.5514488620340465, 0.5462047594507968);
        hitball1.fillColor = 1690752;

        // lists
        const sort = [fg, bucket, fg_back, rock, tree1, plants, plant, tree, structure, stick1, stick2, grid, voleyball];

        // door (components)
        const doorButton = new Button(door);
        doorButton.spriteName = "door";
        doorButton.activeFrame = false;
        doorButton.pixelPerfect = true;
        const doorMoveTo = new MoveTo(door);
        doorMoveTo.x = 480;
        doorMoveTo.y = 400;

        // flag (components)
        const flagAnimation = new Animation(flag);
        flagAnimation.key = "flag";
        flagAnimation.end = 12;

        // mine (components)
        const mineButton = new Button(mine);
        mineButton.spriteName = "mine";
        mineButton.activeFrame = false;
        mineButton.pixelPerfect = true;
        const mineMoveTo = new MoveTo(mine);
        mineMoveTo.x = 990;
        mineMoveTo.y = 420;

        // voleyball (components)
        const voleyballAnimation = new Animation(voleyball);
        voleyballAnimation.key = "ball";
        voleyballAnimation.start = 2;
        voleyballAnimation.end = 29;
        voleyballAnimation.autoPlay = false;

        this.voleyball = voleyball;
        this.minute_hand_thick = minute_hand_thick;
        this.hour_hand_thick = hour_hand_thick;
        this.minute_hand = minute_hand;
        this.hour_hand = hour_hand;
        this.hitball = hitball;
        this.hitball1 = hitball1;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    create() {
        super.create()

        this.time.addEvent({
            delay: 1000,
            callback: () => this.updateTime(),
            loop: true,
            startAt: 1000
        })        
    }

    update() {
        let zone1 = 0;
        let zone2 = 0;

        for (let p of Object.values(this.penguins)) {
            if (!p || p.x === undefined || p.y === undefined) continue
            if (Phaser.Geom.Polygon.Contains(this.hitball.geom, this.hitball.getLocalPoint(p.x, p.y).x, this.hitball.getLocalPoint(p.x, p.y).y)) zone1++;
            if (Phaser.Geom.Polygon.Contains(this.hitball1.geom, this.hitball1.getLocalPoint(p.x, p.y).x, this.hitball1.getLocalPoint(p.x, p.y).y)) zone2++;
        }

        const valid = zone1 >= 1 && zone2 >= 1;
        if (valid && !this.voleyball.anims.isPlaying) this.voleyball.__Animation.play();
        else if (!valid && this.voleyball.anims.isPlaying) this.voleyball.__Animation.stop();
    }

    updateTime() {
        const now = this.world.getWorldTime()
        const hourRotation = 30 * now.getHours();
        const minuteRotation = 6 * now.getMinutes();

        this.hour_hand.setRotation(Phaser.Math.DegToRad(hourRotation));
        this.hour_hand_thick.setRotation(Phaser.Math.DegToRad(hourRotation));

        this.minute_hand.setRotation(Phaser.Math.DegToRad(minuteRotation));
        this.minute_hand_thick.setRotation(Phaser.Math.DegToRad(minuteRotation));
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
