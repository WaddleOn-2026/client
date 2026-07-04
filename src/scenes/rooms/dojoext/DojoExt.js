import RoomScene from '../RoomScene'

import { Button, Animation, MoveTo } from '@components/components'


/* START OF COMPILED CODE */

export default class DojoExt extends RoomScene {

    constructor() {
        super("DojoExt");

        /** @type {Phaser.GameObjects.Image} */
        this.card;
        /** @type {Phaser.GameObjects.Image[]} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'shack': () => this.triggerRoom(807, 800, 430),
            'dojo': () => this.triggerRoom(320, 760, 710)
        }

        this.music = 'Master_the_Elements'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("dojoext-pack", "assets/media/rooms/dojoext/dojoext-pack.json");
    }

    /** @returns {void} */
    _create() {

        // bg
        this.add.image(758, 450, "dojoext", "bg");

        // water
        const water = this.add.sprite(315, 348.5, "dojoext", "water0001");

        // bg1
        this.add.image(853, 535, "dojoext", "bg1");

        // dojo
        const dojo = this.add.image(776, 501, "dojoext", "dojo");

        // dojo_bg
        this.add.image(664, 484, "dojoext", "dojo_bg");

        // fire
        const fire = this.add.sprite(66, 135, "dojoext", "fire0001");

        // tree1
        const tree1 = this.add.image(1375, 728.4416062577832, "dojoext", "tree1");
        tree1.setOrigin(0.5, 0.6813014630793642);

        // tree
        const tree = this.add.image(1296, 805.2873441166911, "dojoext", "tree");
        tree.setOrigin(0.5, 0.6664557401364861);

        // puffle
        const puffle = this.add.image(462, 807.8215728834756, "dojoext", "puffle");
        puffle.setOrigin(0.5, 0.3802222847778902);

        // puffle1
        const puffle1 = this.add.image(1105.0992431640625, 800.9521129208862, "dojoext", "puffle1");
        puffle1.setOrigin(0.4653668467670159, 0.3739583302707988);

        // fg
        const fg = this.add.image(1632.5, 980.5, "dojoext", "fg");
        fg.setOrigin(1, 1);

        // card
        const card = this.add.image(1632.643602434221, 980.7751017182776, "dojoext", "card");
        card.setOrigin(1.8678158593235863, 1.444420478718057);
        card.visible = false;

        // lists
        const sort = [puffle1, puffle, tree, tree1, fg, card];

        // water (components)
        const waterAnimation = new Animation(water);
        waterAnimation.key = "water";
        waterAnimation.end = 24;

        // dojo (components)
        const dojoButton = new Button(dojo);
        dojoButton.spriteName = "dojo";
        dojoButton.activeFrame = false;
        dojoButton.pixelPerfect = true;
        const dojoMoveTo = new MoveTo(dojo);
        dojoMoveTo.x = 776;
        dojoMoveTo.y = 580;

        // fire (components)
        const fireAnimation = new Animation(fire);
        fireAnimation.key = "fire";
        fireAnimation.end = 96;

        // card (components)
        const cardButton = new Button(card);
        cardButton.spriteName = "card";
        cardButton.callback = () => this.interface.loadWidget('NinjaProgress');
        cardButton.activeFrame = false;
        cardButton.pixelPerfect = true;

        this.card = card;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    get userHasDeck() {
        return this.world.client.inventory.award.includes(821)
    }

    create() {
        super.create()

        if (this.userHasDeck) {
            this.card.visible = true
        } else {
            this.interface.main.showCourtyardSensei()
        }
    }

    update() {
        super.update()

        if (this.userHasDeck) {
            this.card.visible = true
        }
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
