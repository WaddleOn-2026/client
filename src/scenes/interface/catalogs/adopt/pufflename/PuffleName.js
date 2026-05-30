/* START OF COMPILED CODE */

import BaseContainer from "../../../../base/BaseContainer";
import Interactive from "../../../../components/Interactive";
import Button from "../../../../components/Button";
import SimpleButton from "../../../../components/SimpleButton";
/* START-USER-IMPORTS */
import TextInput from '@engine/interface/text/TextInput'
/* END-USER-IMPORTS */

export default class PuffleName extends BaseContainer {

    constructor(scene, x, y) {
        super(scene, x ?? 0, y ?? 0);

        /** @type {Phaser.GameObjects.Sprite} */
        this.puffle;
        /** @type {Phaser.GameObjects.Text} */
        this.coins_txt;
        /** @type {Phaser.GameObjects.Image} */
        this.inputImage;
        /** @type {Phaser.GameObjects.Image} */
        this.iconImage;
        /** @type {Phaser.GameObjects.Container} */
        this.message;
        /** @type {Phaser.GameObjects.Image} */
        this.adoptImage;


        // block
        const block = scene.add.rectangle(760, 480, 1520, 960);
        block.isFilled = true;
        block.fillColor = 0;
        block.fillAlpha = 0.7;
        this.add(block);

        // wood1
        const wood1 = scene.add.image(761, 910, "adopt", "wood1");
        this.add(wood1);

        // puffle
        const puffle = scene.add.sprite(468, 636, "adopt", "black/black0001");
        puffle.scaleX = 2.5;
        puffle.scaleY = 2.5;
        this.add(puffle);

        // clipboard_adopt
        const clipboard_adopt = scene.add.image(1113, 547, "adopt", "clipboard_adopt");
        this.add(clipboard_adopt);

        // coin
        const coin = scene.add.image(1056, 439, "adopt", "coin");
        coin.scaleX = 1.5;
        coin.scaleY = 1.5;
        this.add(coin);

        // text_1
        const text_1 = scene.add.text(992, 335, "", {});
        text_1.text = "Ready to adopt\nyour new puffle?";
        text_1.setStyle({ "align": "center", "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "30px" });
        this.add(text_1);

        // coins_txt
        const coins_txt = scene.add.text(1080, 425, "", {});
        coins_txt.text = "400";
        coins_txt.setStyle({ "color": "#000000ff", "fixedWidth": 100, "fontFamily": "Burbank Small", "fontSize": "30px", "fontStyle": "bold italic" });
        this.add(coins_txt);

        // inputImage
        const inputImage = scene.add.image(1100, 535, "adopt", "input");
        this.add(inputImage);

        // iconImage
        const iconImage = scene.add.image(1236.6325859514711, 535.2734985351562, "adopt", "spinner");
        iconImage.setOrigin(0.4689235586145266, 0.5060771707598254);
        iconImage.visible = false;
        this.add(iconImage);

        // message
        const message = scene.add.container(950, 432);
        message.visible = false;
        this.add(message);

        // error_bubble
        const error_bubble = scene.add.image(146, 20, "adopt", "error_bubble");
        message.add(error_bubble);

        // text_4
        const text_4 = scene.add.text(0, 0, "", {});
        text_4.text = "Please choose another name";
        text_4.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "22px" });
        message.add(text_4);

        // adoptImage
        const adoptImage = scene.add.image(1102, 784, "adopt", "adopt");
        this.add(adoptImage);

        // text_2
        const text_2 = scene.add.text(1053, 763, "", {});
        text_2.text = "Adopt";
        text_2.setStyle({ "color": "#543810", "fontFamily": "Burbank Small", "fontSize": "36px", "fontStyle": "bold" });
        this.add(text_2);

        // close
        const close = scene.add.image(1355, 204, "adopt", "close");
        this.add(close);

        // block (components)
        new Interactive(block);

        // adoptImage (components)
        const adoptImageButton = new Button(adoptImage);
        adoptImageButton.spriteName = "adopt";
        adoptImageButton.callback = () => this.adoptPuffle();

        // close (components)
        const closeSimpleButton = new SimpleButton(close);
        closeSimpleButton.callback = () => this.closeAdopt();

        this.puffle = puffle;
        this.coins_txt = coins_txt;
        this.inputImage = inputImage;
        this.iconImage = iconImage;
        this.message = message;
        this.adoptImage = adoptImage;

        /* START-USER-CTR-CODE */

        this.adoptButton = adoptImageButton;
        this.adoptButton.callback = () => this.adoptPuffle();

        const style = {
            width: 300,
            height: 30,
            fontFamily: 'Burbank Small',
            fontStyle: 'bold',
            fontSize: 30,
            color: '#000',
            textAlign: 'left'
        }

        this.textInput = new TextInput(scene, 1102, 538, 'text', style, null, 25, false)
        this.textInput.setPlaceholder('Choose a name')

        // Validation state: 'empty', 'loading', 'valid', 'invalid'
        this.validationState = 'empty'
        this.validationTimeout = null
        this.spinnerTween = null
        this.puffleAnimTimer = null
        this.puffleColor = 'black'
        this.isClosing = false
        this.puffleId = null
        this.pufflePositions = {
            blue: { x: 470, y: 640 },
            red: { x: 440, y: 625 },
            orange: { x: 490, y: 605 },
            yellow: { x: 435, y: 330 },
            green: { x: 490, y: 430 },
            purple: { x: 490, y: 400 },
            pink: { x: 470, y: 445 },
            brown: { x: 475, y: 610 },
            black: { x: 468, y: 636 },
            white: { x: 465, y: 660 },
            dog: { x: 550, y: 525 },
            cat: { x: 390, y: 480 }
        };

        scene.add.existing(this.textInput)
        this.add(this.textInput)

        this.setupPuffleAnimation()

        this.textInput.on('input', () => this.handleInput())
        this.updateStates()
        this.scene.time.delayedCall(0, () => this.updateStates())

        /* END-USER-CTR-CODE */
    }


    /* START-USER-CODE */

    adoptPuffle() {
        this.network.send('adopt_pet', { typeId: this.puffleId, name: this.textInput.text })
        this.closeAdopt(true)
    }

    getAdoptAtlasName() {
        return this.crumbs.pets[this.puffleId]?.key || this.puffleColor
    }

    initPuffle(color, puffleId) {
        this.isClosing = false
        if (this.puffleAnimTimer) {
            this.puffleAnimTimer.remove(false)
            this.puffleAnimTimer = null
        }

        this.resetPuffleNameState()
        this.puffleColor = color
        this.puffleId = puffleId
        this.puffle.setPosition(this.pufflePositions?.[color].x, this.pufflePositions?.[color].y)

        if (this.puffle && this.puffle.anims) this.puffle.stop()
        this.playNextPuffleAnimation()
    }

    resetPuffleNameState() {
        if (this.validationTimeout) {
            clearTimeout(this.validationTimeout)
            this.validationTimeout = null
        }

        this.validationState = 'empty'
        this.textInput.clearText()

        if (this.textInput.node) this.textInput.node.blur()
        this.updateStates()
    }

    closeAdopt(closeParent = false) {
        this.isClosing = true
        this.cleanupPuffleAnimation()

        if (closeParent) return this.parentContainer.close()
        this.close()
        this.parentContainer.syncClipboardVisibility()
    }

    handleInput() {
        const text = this.textInput.text?.trim() ?? ''
        if (this.validationTimeout) clearTimeout(this.validationTimeout)
        if (!text) {
            this.validationState = 'empty'
            this.updateStates()
            return
        }

        this.validationState = 'loading'
        this.updateStates()
        this.validationTimeout = setTimeout(() => this.validateName(text), 500)
    }

    validateName(name) {
        // Simulation of a banned word filter
        const bannedWords = ['banana']
        const nameLower = name.toLowerCase()
        const isBanned = bannedWords.some(word => nameLower.includes(word))

        if (isBanned) {
            this.validationState = 'invalid'
        } else {
            this.validationState = 'valid'
        }

        this.updateStates()
    }

    updateStates() {
        const canAdopt = this.validationState === 'valid'
        canAdopt ? this.adoptButton.setInteractive() : this.adoptButton.gameObject.disableInteractive()

        this.adoptButton.lockFrame = !canAdopt
        if (this.adoptImage) this.adoptImage.setFrame(canAdopt ? 'adopt' : 'adopt-disabled')

        switch (this.validationState) {
            case 'empty':
                this.inputImage.setFrame('input')
                this.iconImage.visible = false
                this.message.visible = false
                this.stopSpinnerAnimation()
                break
            case 'loading':
                this.inputImage.setFrame('input-loading')
                this.iconImage.setFrame('spinner')
                this.iconImage.visible = true
                this.message.visible = false
                this.startSpinnerAnimation()
                break
            case 'valid':
                this.inputImage.setFrame('input-good')
                this.iconImage.setFrame('checkmark')
                this.iconImage.visible = true
                this.stopSpinnerAnimation()
                break
            case 'invalid':
                this.inputImage.setFrame('input-error')
                this.iconImage.setFrame('error')
                this.iconImage.visible = true
                this.message.visible = true
                this.stopSpinnerAnimation()
                break
        }
    }

    startSpinnerAnimation() {
        if (this.spinnerTween) return

        this.spinnerTween = this.scene.tweens.add({
            targets: this.iconImage,
            angle: { from: 0, to: 360 },
            duration: 1800,
            repeat: -1,
            ease: 'Cubic'
        })
    }

    stopSpinnerAnimation() {
        if (this.spinnerTween) {
            this.scene.tweens.remove(this.spinnerTween)
            this.spinnerTween = null
            this.iconImage.angle = 0
        }
    }

    setupPuffleAnimation() {
        this.puffle.on(Phaser.Animations.Events.ANIMATION_COMPLETE, (animation) => this.onPuffleAnimationComplete(animation))
        this.playNextPuffleAnimation()
    }

    cleanupPuffleAnimation() {
        if (this.validationTimeout) {
            clearTimeout(this.validationTimeout)
            this.validationTimeout = null
        }

        if (this.spinnerTween) {
            this.scene.tweens.remove(this.spinnerTween)
            this.spinnerTween = null
        }

        if (this.puffleAnimTimer) {
            this.puffleAnimTimer.remove(false)
            this.puffleAnimTimer = null
        }

        if (this.puffle && this.puffle.removeAllListeners) {
            this.puffle.removeAllListeners(Phaser.Animations.Events.ANIMATION_COMPLETE)
        }
    }

    getWeightedPuffleAnimation() {
        const random = Math.random() * 9
        if (random < 5) return 'ambient1'
        if (random < 7) return 'ambient2'
        return 'selected_click'
    }

    playNextPuffleAnimation() {
        if (this.isClosing || !this.puffle || !this.puffle.anims) return
        this.clearPuffleAnimTimer()

        const animationName = this.getWeightedPuffleAnimation()
        this.puffle.play(`${this.puffleColor}_${animationName}`)
        if (animationName !== 'selected_click') this.schedulePuffleAnimTimer()
    }

    onPuffleAnimationComplete(animation) {
        if (this.isClosing || !this.puffle || !this.puffle.anims) return
        if (animation.key === `${this.puffleColor}_selected_click`) return this.puffle.play(`${this.puffleColor}_selected_blink`)
        if (animation.key === `${this.puffleColor}_selected_blink`) return this.puffle.play(`${this.puffleColor}_selected_end`)
        if (animation.key === `${this.puffleColor}_selected_end`) this.schedulePuffleAnimTimer()
    }

    schedulePuffleAnimTimer() {
        this.clearPuffleAnimTimer()
        this.puffleAnimTimer = this.scene.time.delayedCall(4500, () => {
            if (this.isClosing || !this.puffle || !this.puffle.anims) return
            this.playNextPuffleAnimation()
        })
    }

    clearPuffleAnimTimer() {
        if (this.puffleAnimTimer) {
            this.puffleAnimTimer.remove(false)
            this.puffleAnimTimer = null
        }
    }

    destroy(fromScene) {
        this.isClosing = true
        this.cleanupPuffleAnimation()
        super.destroy(fromScene)
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
