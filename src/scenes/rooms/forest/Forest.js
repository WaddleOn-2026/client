import RoomScene from '../RoomScene'
import { Animation, SimpleButton } from '@components/components'

/* START OF COMPILED CODE */

export default class Forest extends RoomScene {

    constructor() {
        super("Forest");

        /** @type {Phaser.GameObjects.Sprite} */
        this.rock_cave;
        /** @type {Array<Phaser.GameObjects.Container|Phaser.GameObjects.Image|Phaser.GameObjects.Sprite>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'plaza': () => this.triggerRoom(300, 1240, 660),
            'shack': () => this.triggerRoom(807, 400, 660),
            'cove': () => this.triggerRoom(810, 520, 416),
            'lake': null // 440, 320
        }

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("forest-pack", "assets/media/rooms/forest/forest-pack.json");
    }

    /** @returns {void} */
    _create() {

        // bg
        this.add.image(786, 456, "forest", "bg");

        // water_effect
        const water_effect = this.add.sprite(828, 169, "forest", "water_effect0001");

        // water_effect1
        const water_effect1 = this.add.sprite(837, 234, "forest", "water_effect10001");

        // water_effect2
        const water_effect2 = this.add.sprite(843, 307, "forest", "water_effect20001");

        // water_effect3
        const water_effect3 = this.add.sprite(831, 237, "forest", "water_effect30001");

        // bg_tree
        this.add.image(622, 178, "forest", "bg_tree");

        // tree1
        const tree1 = this.add.image(791.5, 315, "forest", "tree1");
        tree1.setOrigin(1, 1);

        // rock1
        const rock1 = this.add.image(827.6537119106777, 328.56419205954825, "forest", "rock1");
        rock1.setOrigin(0.9582321243021692, 0.55483372399305);

        // stem1
        const stem1 = this.add.image(903.7658931749075, 359.1275985161622, "forest", "stem1");
        stem1.setOrigin(0.9803421010187705, 0.4567773491582529);

        // bush
        const bush = this.add.image(378.7895839268506, 265.3533480235123, "forest", "bush");
        bush.setOrigin(0.8482465327237548, 0.6125643850675442);

        // bush1
        const bush1 = this.add.image(391.5, 285.19189164549806, "forest", "bush1");
        bush1.setOrigin(0, 0.6896929093891134);

        // tree
        const tree = this.add.image(351.43597412109375, 297.68428558796893, "forest", "tree");
        tree.setOrigin(0.3761646798630416, 0.9381688199228705);

        // bush2
        const bush2 = this.add.image(379.5, 316.6278367098295, "forest", "bush2");
        bush2.setOrigin(0, 0.688781314257728);

        // stem
        const stem = this.add.image(392, 333.8763072990345, "forest", "stem");
        stem.setOrigin(0, 0.5779833233606588);

        // shadows
        const shadows = this.add.container(1087, 318.8365173339844);

        // shadow
        const shadow = this.add.image(0, -46.83653894599166, "forest", "shadow");
        shadows.add(shadow);

        // shadow1
        const shadow1 = this.add.image(0, -46.83653894599166, "forest", "shadow1");
        shadows.add(shadow1);

        // shadow2
        const shadow2 = this.add.image(0, -46.83653894599166, "forest", "shadow2");
        shadows.add(shadow2);

        // cave
        const cave = this.add.image(1042.7049560546875, 319.53705884060736, "forest", "cave");
        cave.setOrigin(0.3554397224655975, 0.8643190882821106);

        // rock
        const rock = this.add.image(1150.5, 341.2247080377287, "forest", "rock");
        rock.setOrigin(0, 0.350772126179022);

        // bush3
        const bush3 = this.add.image(1419.5, 452.18628218039737, "forest", "bush3");
        bush3.setOrigin(0, 0.6063410330622186);

        // tree2
        const tree2 = this.add.image(1353.5, 464.33951029568976, "forest", "tree2");
        tree2.setOrigin(0, 0.6594124937206773);

        // tree4
        const tree4 = this.add.image(1484.659647051017, 489.56078747913375, "forest", "tree4");
        tree4.setOrigin(0.3684293966666517, 0.9131294703413081);

        // rock3
        const rock3 = this.add.image(1449.794677734375, 499.35054905301456, "forest", "rock3");
        rock3.setOrigin(0.1918437163995366, 0.3685250641885733);

        // tree3
        const tree3 = this.add.image(1512.5, 532.7471830336054, "forest", "tree3");
        tree3.setOrigin(0, 0.7284552598402111);

        // bush7
        const bush7 = this.add.image(276.9530899456095, 594.3633691730074, "forest", "bush7");
        bush7.setOrigin(0.8765849755826547, 0.6248598695543062);

        // bush8
        const bush8 = this.add.image(245.48944559829673, 606.8668790288999, "forest", "bush8");
        bush8.setOrigin(0.8188145066957067, 0.4333380508416154);

        // bush6
        const bush6 = this.add.image(40.43717977940315, 680.0004945202046, "forest", "bush6");
        bush6.setOrigin(0.8809882523563478, 0.5574766760020347);

        // rock_cave
        const rock_cave = this.add.sprite(116.61711786437976, 731.5289581694684, "forest", "rock_cave0001");
        rock_cave.setOrigin(0.6210713575692607, 0.6773250396576136);

        // bush4
        const bush4 = this.add.image(1336, 694.9683876109962, "forest", "bush4");
        bush4.setOrigin(0, 0.47445888658553476);

        // sign
        const sign = this.add.image(1371.5, 709.6224458241556, "forest", "sign");
        sign.setOrigin(0, 0.7773175315315429);

        // cove
        const cove = this.add.image(1355.61669921875, 758.3684935940939, "forest", "cove");
        cove.setOrigin(0.4133266754747968, 0.36208194918570163);

        // back
        const back = this.add.image(1165.5, 540, "forest", "back");
        back.setOrigin(1, 0.5);

        // tree7
        const tree7 = this.add.image(793.81201171875, 572.708285964779, "forest", "tree7");
        tree7.setOrigin(0.8239048292599925, 0.7706873895740636);

        // front
        const front = this.add.image(398.5, 606.3251475764873, "forest", "front");
        front.setOrigin(0, 0.636695512841812);

        // rock2
        const rock2 = this.add.image(610.5, 809.0619814638488, "forest", "rock2");
        rock2.setOrigin(0, 0.3414781789956957);

        // foreground
        const foreground = this.add.image(1367.5, 1054.5, "forest", "foreground");
        foreground.setOrigin(1, 1);

        // lists
        const sort = [shadows, cave, rock, rock1, stem1, tree1, bush, bush1, bush2, tree, stem, bush3, tree2, tree4, rock3, tree3, bush7, bush8, bush6, rock_cave, sign, bush4, cove, foreground, rock2, back, tree7, front];

        // water_effect (components)
        const water_effectAnimation = new Animation(water_effect);
        water_effectAnimation.key = "water_effect";
        water_effectAnimation.end = 6;

        // water_effect1 (components)
        const water_effect1Animation = new Animation(water_effect1);
        water_effect1Animation.key = "water_effect1";
        water_effect1Animation.end = 6;

        // water_effect2 (components)
        const water_effect2Animation = new Animation(water_effect2);
        water_effect2Animation.key = "water_effect2";
        water_effect2Animation.end = 16;

        // water_effect3 (components)
        const water_effect3Animation = new Animation(water_effect3);
        water_effect3Animation.key = "water_effect3";
        water_effect3Animation.end = 30;

        // rock_cave (components)
        const rock_caveSimpleButton = new SimpleButton(rock_cave);
        rock_caveSimpleButton.hoverCallback = () => this.onRockOver();
        rock_caveSimpleButton.pixelPerfect = true;
        rock_caveSimpleButton.useHandCursor = false;

        this.rock_cave = rock_cave;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    onRockOver() {
        const frame = parseInt(this.rock_cave.frame.name.slice(-4))

        if (frame === 1 || frame === 28) {
            this.rock_cave.play('cave_enter');
        } else if (frame === 14) {
            this.rock_cave.play('cave_close');
        }
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
