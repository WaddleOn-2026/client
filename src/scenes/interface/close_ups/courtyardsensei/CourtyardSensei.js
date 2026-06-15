/* START OF COMPILED CODE */

import BaseContainer from "../../../base/BaseContainer";
import Interactive from "../../../components/Interactive";
import Animation from "../../../components/Animation";
import Button from "../../../components/Button";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class CourtyardSensei extends BaseContainer {

    constructor(scene, x, y) {
        super(scene, x ?? 0, y ?? 0);

        /** @type {Phaser.GameObjects.Image} */
        this.cards;
        /** @type {Phaser.GameObjects.Sprite} */
        this.card_effect;
        /** @type {Phaser.GameObjects.Text} */
        this.bubble_txt;
        /** @type {Phaser.GameObjects.Image} */
        this.doneButton;
        /** @type {Phaser.GameObjects.Text} */
        this.done_txt;
        /** @type {Phaser.GameObjects.Image} */
        this.backButton;
        /** @type {Phaser.GameObjects.Image} */
        this.nextButton;
        /** @type {Phaser.GameObjects.Container} */
        this.bubble;
        /** @type {Phaser.GameObjects.Sprite} */
        this.sensei;
        /** @type {Phaser.GameObjects.Sprite} */
        this.beard;
        /** @type {Phaser.GameObjects.Sprite} */
        this.mouth;


        // block
        const block = scene.add.rectangle(0, 0, 1520, 960);
        block.setOrigin(0, 0);
        block.isFilled = true;
        block.fillColor = 0;
        block.fillAlpha = 0.6;
        this.add(block);

        // cards
        const cards = scene.add.image(1420, 878, "courtyardsensei", "cards");
        cards.visible = false;
        this.add(cards);

        // card_effect
        const card_effect = scene.add.sprite(1415, 833, "courtyardsensei", "card_effect/card_effect0001");
        this.add(card_effect);

        // bubble
        const bubble = scene.add.container(968, 223);
        bubble.visible = false;
        this.add(bubble);

        // bubble_bg
        const bubble_bg = scene.add.image(0, 0, "courtyardsensei", "bubble");
        bubble.add(bubble_bg);

        // bubble_txt
        const bubble_txt = scene.add.text(-490, -139, "", {});
        bubble_txt.visible = false;
        bubble_txt.text = "Greetings Ninja. Train here in the ancient art\nof Card-Jitsu.";
        bubble_txt.setStyle({ "align": "center", "color": "#333333", "fixedWidth": 980, "fontFamily": "Burbank Small", "fontSize": "42px", "fontStyle": "bold" });
        bubble_txt.setLineSpacing(17.5);
        bubble.add(bubble_txt);

        // doneButton
        const doneButton = scene.add.image(389, 75, "courtyardsensei", "done");
        doneButton.visible = false;
        bubble.add(doneButton);

        // done_txt
        const done_txt = scene.add.text(314, 62, "", {});
        done_txt.visible = false;
        done_txt.text = "Done";
        done_txt.setStyle({ "align": "center", "color": "#333333", "fixedWidth": 150, "fontFamily": "Burbank Small", "fontSize": "24px", "fontStyle": "bold" });
        bubble.add(done_txt);

        // backButton
        const backButton = scene.add.image(286, 75, "courtyardsensei", "back");
        backButton.visible = false;
        bubble.add(backButton);

        // nextButton
        const nextButton = scene.add.image(413, 75, "courtyardsensei", "next");
        bubble.add(nextButton);

        // sensei
        const sensei = scene.add.sprite(400, 678, "courtyardsensei", "sensei/sensei0190");
        this.add(sensei);

        // beard
        const beard = scene.add.sprite(354, 767, "courtyardsensei", "beard/beard0001");
        beard.visible = false;
        this.add(beard);

        // mouth
        const mouth = scene.add.sprite(411, 508, "courtyardsensei", "mouth/mouth0001");
        mouth.visible = false;
        this.add(mouth);

        // block (components)
        new Interactive(block);

        // card_effect (components)
        const card_effectAnimation = new Animation(card_effect);
        card_effectAnimation.key = "card_effect/card_effect";
        card_effectAnimation.end = 14;
        card_effectAnimation.repeat = 0;
        card_effectAnimation.autoPlay = false;
        card_effectAnimation.showOnStart = true;
        card_effectAnimation.hideOnComplete = true;

        // doneButton (components)
        const doneButtonButton = new Button(doneButton);
        doneButtonButton.spriteName = "done";
        doneButtonButton.callback = () => this.doneDialogue();

        // backButton (components)
        const backButtonButton = new Button(backButton);
        backButtonButton.spriteName = "back";
        backButtonButton.callback = () => this.backDialogue();

        // nextButton (components)
        const nextButtonButton = new Button(nextButton);
        nextButtonButton.spriteName = "next";
        nextButtonButton.callback = () => this.nextDialogue();

        // beard (components)
        const beardAnimation = new Animation(beard);
        beardAnimation.key = "beard/beard";
        beardAnimation.end = 28;

        // mouth (components)
        const mouthAnimation = new Animation(mouth);
        mouthAnimation.key = "mouth/mouth";
        mouthAnimation.end = 28;
        mouthAnimation.repeat = 0;

        this.cards = cards;
        this.card_effect = card_effect;
        this.bubble_txt = bubble_txt;
        this.doneButton = doneButton;
        this.done_txt = done_txt;
        this.backButton = backButton;
        this.nextButton = nextButton;
        this.bubble = bubble;
        this.sensei = sensei;
        this.beard = beard;
        this.mouth = mouth;

        /* START-USER-CTR-CODE */

        this.sensei.on('animationupdate', this.onSenseiAnimUpdate, this)
        this.mouth.on('animationcomplete', () => this.mouth.setFrame('mouth/mouth0001'))
        this.card_effect.on('animationupdate', this.onCardAnimUpdate, this)
        this.dialogueIndex = "start"

        /* END-USER-CTR-CODE */
    }


    /* START-USER-CODE */

    show() {
        super.show()
        this.sensei.play('sensei_start')
    }

    onSenseiAnimUpdate(_, frame) {
        switch (frame.textureFrame) {
            case 'sensei/sensei0027':
                this.bubble.visible = true;
                break;
            case 'sensei/sensei0029':
                this.mouth.visible = true;
                this.mouth.__Animation.play();
                this.beard.visible = true;
                this.beard.__Animation.play();
                break;
            case 'sensei/sensei0030':
                this.bubble_txt.visible = true;
                break;
            case 'sensei/sensei0137':
                this.card_effect.__Animation.play();
                break;
            case 'sensei/sensei0245':
                this.mouth.visible = false;
                this.mouth.__Animation.stop();
                this.beard.visible = false;
                this.beard.__Animation.stop();
                break;
            case 'sensei/sensei0252':
                this.bubble.visible = false;
                break;
        }
    }

    onCardAnimUpdate(_, frame) {
        if (frame.textureFrame === 'card_effect/card_effect0007') {
            this.cards.visible = true
        }
    }

    nextDialogue() {
        switch (this.dialogueIndex) {
            case "start":
                this.mouth.__Animation.play();
                this.sensei.play('sensei_1');
                this.backButton.visible = true;
                this.bubble_txt.text = "Use these cards to master Fire, Water, and\nSnow.";
                this.dialogueIndex = "next";
                break;
            case "next":
                this.mouth.__Animation.play();
                this.sensei.play('sensei_2');
                this.bubble_txt.text = "This Amulet is a symbol of your ninja\ntriumphs. You are ready. Begin.";
                this.backButton.x = 240;
                this.cards.visible = true;
                this.nextButton.visible = false;
                this.done_txt.visible = true;
                this.doneButton.visible = true;
                this.dialogueIndex = "done";
                break;
        }
    }

    backDialogue() {
        switch (this.dialogueIndex) {
            case "next":
                this.mouth.__Animation.play();
                this.sensei.stop();
                this.sensei.setFrame('sensei/sensei0029');
                this.cards.visible = false;
                this.backButton.visible = false;
                this.bubble_txt.text = "Greetings Ninja. Train here in the ancient art\nof Card-Jitsu.";
                this.dialogueIndex = "start";
                break;
            case "done":
                this.mouth.__Animation.play();
                this.sensei.play('sensei_1');
                this.backButton.x = 286;
                this.nextButton.visible = true;
                this.done_txt.visible = false;
                this.doneButton.visible = false;
                this.cards.visible = false;
                this.bubble_txt.text = "Use these cards to master Fire, Water, and\nSnow.";
                this.dialogueIndex = "next";
                break;
        }
    }

    doneDialogue() {
        this.sensei.play('sensei_end')
        this.doneButton.disableInteractive()
        this.backButton.disableInteractive()
        this.sensei.once('animationcomplete', () => {
            this.close()
            this.network.send('add_starter_deck')
        })
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
