import BaseScene from '@scenes/base/BaseScene'

import { Button, SimpleButton } from '@components/components'


/* START OF COMPILED CODE */

export default class Start extends BaseScene {

    constructor() {
        super("Start");

        /* START-USER-CTR-CODE */
        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    create() {

        // bg
        const bg = this.add.image(0, 0, "load", "bg");
        bg.setOrigin(0, 0);

        // startscreen
        this.add.image(760, 420, "start", "startscreen");

        // bottom
        this.add.image(760, 766, "start", "bottom");

        // blog-text
        this.add.image(364, 884, "start", "blog-text");

        // blogButton
        const blogButton = this.add.image(364, 812, "start", "blog");

        // createButton
        const createButton = this.add.image(1115, 826, "start", "create-button");

        // penguin_1
        this.add.image(1281, 820, "start", "penguin-1");

        // startButton
        const startButton = this.add.sprite(760, 826, "start", "start-button");

        // startText
        this.add.image(760, 826, "start", "start-text");

        // logo
        const logo = this.add.image(760, 682, "load", "logo");
        logo.scaleX = 0.35;
        logo.scaleY = 0.35;

        // blogButton (components)
        const blogButtonSimpleButton = new SimpleButton(blogButton);
        blogButtonSimpleButton.callback = () => this.onBlogClick();

        // createButton (components)
        const createButtonButton = new Button(createButton);
        createButtonButton.spriteName = "create-button";
        createButtonButton.callback = () => this.onCreateClick();
        createButtonButton.activeFrame = false;

        // startButton (components)
        const startButtonButton = new Button(startButton);
        startButtonButton.spriteName = "start-button";
        startButtonButton.callback = () => this.onStartClick();

        this.events.emit("scene-awake");
    }

    /* START-USER-CODE */

    onBlogClick() {
        window.location.href = '/whats-new'
    }

    onStartClick() {
        if (this.network.isSavedPenguins) return this.scene.start('PenguinSelect')

        this.scene.start('Login')
    }

    onCreateClick() {
        window.location.href = '/register'
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
