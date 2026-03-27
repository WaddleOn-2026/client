import BaseContainer from '@scenes/base/BaseContainer'

import { Button, Interactive, NineSlice } from '@components/components'


/* START OF COMPILED CODE */

export default class LoadingPrompt extends BaseContainer {

    constructor(scene, x, y) {
        super(scene, x ?? 760, y ?? 480);

        /** @type {Phaser.GameObjects.Rectangle} */
        this.bg;
        /** @type {Phaser.GameObjects.Text} */
        this.text;
        /** @type {Phaser.GameObjects.Image} */
        this.progress;
        /** @type {Phaser.GameObjects.Image} */
        this.spinner;
        /** @type {Phaser.GameObjects.Container} */
        this.bar;


        this.visible = false;

        // block
        const block = scene.add.rectangle(0, 0, 1520, 960);
        block.isFilled = true;
        block.fillColor = 0;
        block.fillAlpha = 0.2;
        this.add(block);

        // bg
        const bg = scene.add.rectangle(0, -40, 708, 584);
        bg.isFilled = true;
        bg.fillColor = 164045;
        this.add(bg);

        // blueButton
        const blueButton = scene.add.image(295, -273, "main", "blue-button");
        this.add(blueButton);

        // blueX
        const blueX = scene.add.image(295, -275, "main", "blue-x");
        this.add(blueX);

        // text
        const text = scene.add.text(0, 19, "", {});
        text.setOrigin(0.5, 0);
        text.visible = false;
        text.setStyle({ "align": "center", "fixedWidth": 800, "fixedHeight": 40, "fontFamily": "Arial", "fontSize": "32px" });
        this.add(text);

        // bar
        const bar = scene.add.container(8, -78);
        this.add(bar);

        // outline
        const outline = scene.add.image(-8, 43, "load", "outline");
        bar.add(outline);

        // progress
        const progress = scene.add.image(-71.5, 41.5, "load", "progress");
        progress.scaleX = 0;
        progress.setOrigin(0, 0.5);
        bar.add(progress);

        // spinner
        const spinner = scene.add.image(-93.5, 43, "load", "spinner");
        bar.add(spinner);

        // block (components)
        new Interactive(block);

        // bg (components)
        const bgNineSlice = new NineSlice(bg);
        bgNineSlice.corner = 50;

        // blueButton (components)
        const blueButtonButton = new Button(blueButton);
        blueButtonButton.spriteName = "blue-button";
        blueButtonButton.callback = () => this.close();

        this.bg = bg;
        this.text = text;
        this.progress = progress;
        this.spinner = spinner;
        this.bar = bar;

        /* START-USER-CTR-CODE */

        this.tween = scene.tweens.add({
            targets: this.spinner,
            angle: { from: 0, to: 180 },
            duration: 900,
            repeat: -1,
            ease: 'Cubic'
        })

        /* END-USER-CTR-CODE */
    }


    /* START-USER-CODE */

    show(text) {
        this.text.text = text

        this.setProgress(0)

        super.show()
    }

    setProgress(progress) {
        this.bar.visible = progress
        this.progress.scaleX = progress
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
