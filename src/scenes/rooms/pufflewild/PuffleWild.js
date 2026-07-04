import { Animation, SimpleButton } from '@components/components';
import RoomScene from '../RoomScene';

/* START OF COMPILED CODE */

export default class PuffleWild extends RoomScene {

    constructor() {
        super("PuffleWild");

        /** @type {Phaser.GameObjects.Sprite} */
        this.fgBushC;
        /** @type {Phaser.GameObjects.Sprite} */
        this.fgBushI;
        /** @type {Phaser.GameObjects.Sprite} */
        this.fgBushF;
        /** @type {Phaser.GameObjects.Sprite} */
        this.fgBushB;
        /** @type {Phaser.GameObjects.Sprite} */
        this.fgBushH;
        /** @type {Phaser.GameObjects.Sprite} */
        this.fgBushD;
        /** @type {Phaser.GameObjects.Sprite} */
        this.fgBushE;
        /** @type {Phaser.GameObjects.Sprite} */
        this.sasquatch_hide;
        /** @type {Phaser.GameObjects.Sprite} */
        this.deer;
        /** @type {Phaser.GameObjects.Sprite} */
        this.raccoon;
        /** @type {Phaser.GameObjects.Sprite} */
        this.bunny;
        /** @type {Phaser.GameObjects.Sprite} */
        this.unicorn;
        /** @type {Phaser.GameObjects.Sprite} */
        this.sasquatch;
        /** @type {Phaser.GameObjects.Image[]} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'village': () => this.triggerRoom(200, 700, 440),
        }

        this.music = 'Puffle_Wild'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("pufflewild-pack", "assets/media/rooms/pufflewild/pufflewild-pack.json");
    }

    /** @returns {void} */
    _create() {

        // bg
        this.add.image(718, 364.5, "pufflewild", "bg");

        // bush2
        this.add.image(141, 308, "pufflewild", "bush2");

        // bush1
        this.add.image(1212, 309, "pufflewild", "bush1");

        // light1
        this.add.image(646, 183, "pufflewild", "light1");

        // tree4
        this.add.image(984, 154, "pufflewild", "tree4");

        // fgBushC
        const fgBushC = this.add.sprite(526, 213, "pufflewild", "fgBushC0001");

        // fgBushI
        const fgBushI = this.add.sprite(602, 211, "pufflewild", "fgBushI0001");

        // fgBushF
        const fgBushF = this.add.sprite(976, 258, "pufflewild", "fgBushF0001");

        // fgBushB
        const fgBushB = this.add.sprite(783, 238, "pufflewild", "fgBushB0001");

        // fgBushH
        const fgBushH = this.add.sprite(738, 142, "pufflewild", "fgBushH0001");

        // light
        this.add.image(434, 226, "pufflewild", "light");

        // rock3
        this.add.image(521.5, 289, "pufflewild", "rock3");

        // tree3
        this.add.image(428, 111, "pufflewild", "tree3");

        // bush3
        this.add.image(396, 321, "pufflewild", "bush3");

        // fgBushD
        const fgBushD = this.add.sprite(970, 290, "pufflewild", "fgBushD0001");

        // bush4
        this.add.image(847, 269, "pufflewild", "bush4");

        // fgBushE
        const fgBushE = this.add.sprite(855, 190, "pufflewild", "fgBushE0001");

        // sasquatch_hide
        const sasquatch_hide = this.add.sprite(857, 234, "pufflewild", "sasquatch/sasquatch_hide0001");

        // wood
        this.add.image(758, 361.5, "pufflewild", "wood");

        // light2
        this.add.image(963, 228, "pufflewild", "light2");

        // rock2
        this.add.image(1045, 307, "pufflewild", "rock2");

        // bush
        this.add.image(1430, 382, "pufflewild", "bush");

        // tree1
        this.add.image(1521, 377, "pufflewild", "tree1");

        // tree2
        const tree2 = this.add.image(1340.482666015625, 625.5802810647057, "pufflewild", "tree2");
        tree2.setOrigin(0.4536682630978108, 0.7879546704100449);

        // house
        this.add.image(1205, 651, "pufflewild", "house");

        // house_top
        const house_top = this.add.image(1250.019775390625, 672.5769216278701, "pufflewild", "house_top");
        house_top.setOrigin(0.38297204268003027, 0.9161055830962461);

        // rock
        const rock = this.add.image(359.2031555175781, 823.1704774448265, "pufflewild", "rock");
        rock.setOrigin(0.6016939795901801, 0.46119581974606144);

        // tree
        const tree = this.add.image(484.31672418436995, 889.1682808657289, "pufflewild", "tree");
        tree.setOrigin(0.5141740090228751, 0.6313887389139554);

        // sign
        const sign = this.add.image(528, 613.5736811110851, "pufflewild", "sign");
        sign.setOrigin(0.5, 0.06086741769523222);

        // rock1
        const rock1 = this.add.image(118.58831932516341, 633.3470015891068, "pufflewild", "rock1");
        rock1.setOrigin(0.6069954617382356, 0.9804393692832327);

        // deer
        const deer = this.add.sprite(555, 78, "pufflewild", "deer/deer_start0001");

        // raccoon
        const raccoon = this.add.sprite(624.5, 52, "pufflewild", "raccoon/raccoon_start0001");

        // bunny
        const bunny = this.add.sprite(902.5, 51, "pufflewild", "bunny/bunny_start0001");

        // unicorn
        const unicorn = this.add.sprite(977, 82, "pufflewild", "unicorn/unicorn_start0001");

        // sasquatch
        const sasquatch = this.add.sprite(769.5, 37, "pufflewild", "sasquatch/sasquatch_start0001");

        // cutlery
        this.add.image(760.5, 341.5, "pufflewild", "cutlery");

        // fg
        const fg = this.add.image(1626.5, 1010.5, "pufflewild", "fg");
        fg.setOrigin(1, 1);

        // lists
        const sort = [fg, rock1, rock, tree, tree2, house_top, sign];

        // fgBushC (components)
        const fgBushCAnimation = new Animation(fgBushC);
        fgBushCAnimation.key = "fgBushC";
        fgBushCAnimation.end = 20;
        fgBushCAnimation.repeat = 0;
        fgBushCAnimation.autoPlay = false;

        // fgBushI (components)
        const fgBushIAnimation = new Animation(fgBushI);
        fgBushIAnimation.key = "fgBushI";
        fgBushIAnimation.end = 12;
        fgBushIAnimation.repeat = 0;
        fgBushIAnimation.autoPlay = false;

        // fgBushF (components)
        const fgBushFAnimation = new Animation(fgBushF);
        fgBushFAnimation.key = "fgBushF";
        fgBushFAnimation.end = 21;
        fgBushFAnimation.repeat = 0;
        fgBushFAnimation.autoPlay = false;

        // fgBushB (components)
        const fgBushBAnimation = new Animation(fgBushB);
        fgBushBAnimation.key = "fgBushB";
        fgBushBAnimation.end = 25;
        fgBushBAnimation.repeat = 0;
        fgBushBAnimation.autoPlay = false;

        // fgBushH (components)
        const fgBushHAnimation = new Animation(fgBushH);
        fgBushHAnimation.key = "fgBushH";
        fgBushHAnimation.end = 18;
        fgBushHAnimation.repeat = 0;
        fgBushHAnimation.autoPlay = false;

        // fgBushD (components)
        const fgBushDAnimation = new Animation(fgBushD);
        fgBushDAnimation.key = "fgBushD";
        fgBushDAnimation.end = 9;
        fgBushDAnimation.repeat = 0;
        fgBushDAnimation.autoPlay = false;

        // fgBushE (components)
        const fgBushEAnimation = new Animation(fgBushE);
        fgBushEAnimation.key = "fgBushE";
        fgBushEAnimation.end = 14;
        fgBushEAnimation.repeat = 0;
        fgBushEAnimation.autoPlay = false;

        // sasquatch_hide (components)
        const sasquatch_hideAnimation = new Animation(sasquatch_hide);
        sasquatch_hideAnimation.key = "sasquatch/sasquatch_hide";
        sasquatch_hideAnimation.end = 160;

        // deer (components)
        const deerAnimation = new Animation(deer);
        deerAnimation.key = "deer/deer_start";
        deerAnimation.end = 27;
        deerAnimation.repeat = 0;
        const deerSimpleButton = new SimpleButton(deer);
        deerSimpleButton.callback = () => this.interface.prompt.showWindow('Feature under development.', 'single');
        deerSimpleButton.pixelPerfect = true;

        // raccoon (components)
        const raccoonAnimation = new Animation(raccoon);
        raccoonAnimation.key = "raccoon/raccoon_start";
        raccoonAnimation.end = 27;
        raccoonAnimation.repeat = 0;
        const raccoonSimpleButton = new SimpleButton(raccoon);
        raccoonSimpleButton.callback = () => this.interface.prompt.showWindow('Feature under development.', 'single');
        raccoonSimpleButton.pixelPerfect = true;

        // bunny (components)
        const bunnyAnimation = new Animation(bunny);
        bunnyAnimation.key = "bunny/bunny_start";
        bunnyAnimation.end = 27;
        bunnyAnimation.repeat = 0;
        const bunnySimpleButton = new SimpleButton(bunny);
        bunnySimpleButton.callback = () => this.interface.prompt.showWindow('Feature under development.', 'single');
        bunnySimpleButton.pixelPerfect = true;

        // unicorn (components)
        const unicornAnimation = new Animation(unicorn);
        unicornAnimation.key = "unicorn/unicorn_start";
        unicornAnimation.end = 27;
        unicornAnimation.repeat = 0;
        const unicornSimpleButton = new SimpleButton(unicorn);
        unicornSimpleButton.callback = () => this.interface.prompt.showWindow('Feature under development.', 'single');
        unicornSimpleButton.pixelPerfect = true;

        // sasquatch (components)
        const sasquatchAnimation = new Animation(sasquatch);
        sasquatchAnimation.key = "sasquatch/sasquatch_start";
        sasquatchAnimation.end = 27;
        sasquatchAnimation.repeat = 0;

        this.fgBushC = fgBushC;
        this.fgBushI = fgBushI;
        this.fgBushF = fgBushF;
        this.fgBushB = fgBushB;
        this.fgBushH = fgBushH;
        this.fgBushD = fgBushD;
        this.fgBushE = fgBushE;
        this.sasquatch_hide = sasquatch_hide;
        this.deer = deer;
        this.raccoon = raccoon;
        this.bunny = bunny;
        this.unicorn = unicorn;
        this.sasquatch = sasquatch;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    create() {
        super.create();

        this.unicorn.on('animationcomplete', () => this.unicorn.play('unicorn'));
        this.deer.on('animationcomplete', () => this.deer.play('deer'));
        this.bunny.on('animationcomplete', () => this.bunny.play('bunny'));
        this.raccoon.on('animationcomplete', () => this.raccoon.play('raccoon'));

        if (Phaser.Math.Between(1, 5) === 1) {
            this.appearSasquatch();
        } else {
            this.sasquatch_hide.visible = true;
            this.sasquatch.visible = false;
        }

        // shrubs function bruhhh this so bored
        const shrubs = [
            [33, () => this.fgBushF.__Animation.play()],
            [36, () => this.fgBushI.__Animation.play()],
            [37, () => this.fgBushC.__Animation.play()],
            [38, () => this.fgBushH.__Animation.play()],
            [39, () => this.fgBushE.__Animation.play()],
            [40, () => this.fgBushB.__Animation.play()],
            [45, () => this.fgBushD.__Animation.play()]
        ];

        const playShrubsTimeline = () => {
            shrubs.forEach(e => {
                this.time.delayedCall(e[0] * 1000 / 24, e[1]);
            });
        };

        playShrubsTimeline();
        this.time.addEvent({
            delay: 145 * 1000 / 24,
            loop: true,
            callback: playShrubsTimeline
        });
    }

    appearSasquatch() {
        this.sasquatch.visible = true;
        this.sasquatch_hide.visible = false;
        this.sasquatch.on('animationcomplete', () => {
            this.sasquatch.setPosition(766, 33);
            this.sasquatch.play('sasquatch');
        });
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
