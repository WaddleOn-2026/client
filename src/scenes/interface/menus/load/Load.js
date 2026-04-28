import BaseScene from '@scenes/base/BaseScene'

import { Interactive, Animation } from '@components/components'


/* START OF COMPILED CODE */

export default class Load extends BaseScene {

    constructor() {
        super("Load");

        /** @type {Phaser.GameObjects.Text} */
        this.text;
        /** @type {Phaser.GameObjects.Sprite} */
        this.cart_surfer;
        /** @type {Phaser.GameObjects.Sprite} */
        this.pizza_toss;
        /** @type {Phaser.GameObjects.Sprite} */
        this.snow_shovel;
        /** @type {Phaser.GameObjects.Image} */
        this.logo;
        /** @type {Phaser.GameObjects.Image} */
        this.progress;
        /** @type {Phaser.GameObjects.Image} */
        this.spinner;
        /** @type {Phaser.GameObjects.Container} */
        this.bar;


        /* START-USER-CTR-CODE */

        this.usedAnimationIndices = [];
        this.logoRequested = false;
        this.logoBusy = false;
        this.logoFx = null;
        this.logoGoTimer = null;
        this.logoQ = [];
        this.activeAnimationIndex = null;

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    preload() {

        this.load.pack("load-pack", "assets/media/interface/menus/load/load-pack.json");
    }

    /** @returns {void} */
    _create() {

        // bg
        const bg = this.add.image(0, 0, "load", "bg");
        bg.setOrigin(0, 0);

        // text
        const text = this.add.text(760, 633, "", {});
        text.setOrigin(0.5, 0);
        text.setStyle({ "align": "center", "fixedWidth": 800, "fixedHeight": 40, "fontFamily": "Burbank Small", "fontSize": "32px" });

        // cart_surfer
        const cart_surfer = this.add.sprite(765, 368, "load", "cart_surfer/cart_surfer0001");

        // pizza_toss
        const pizza_toss = this.add.sprite(755, 296, "load", "pizza_toss/pizza_toss0054");
        pizza_toss.visible = false;

        // snow_shovel
        const snow_shovel = this.add.sprite(824, 401.5, "load", "snow_shovel/snow_shovel0001");
        snow_shovel.visible = false;

        // logo
        const logo = this.add.image(760, 480, "load", "logo");
        logo.visible = false;

        // bar
        const bar = this.add.container(768, 553);

        // outline
        const outline = this.add.image(-8, 43, "load", "outline");
        bar.add(outline);

        // progress
        const progress = this.add.image(-71.5, 41.5, "load", "progress");
        progress.scaleX = 0;
        progress.setOrigin(0, 0.5);
        bar.add(progress);

        // spinner
        const spinner = this.add.image(-93.5, 43, "load", "spinner");
        bar.add(spinner);

        // bg (components)
        new Interactive(bg);

        this.text = text;
        this.cart_surfer = cart_surfer;
        this.pizza_toss = pizza_toss;
        this.snow_shovel = snow_shovel;
        this.logo = logo;
        this.progress = progress;
        this.spinner = spinner;
        this.bar = bar;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    create(data) {
        this.events.on('sleep', this.onSleep, this)
        this.events.on('wake', this.onWake, this)

        this._create()
        this.setContent(data.text, data.showBar, data.isLogoScreen)

        this.tween = this.tweens.add({
            targets: this.spinner,
            angle: { from: 0, to: 180 },
            duration: 900,
            repeat: -1,
            ease: 'Cubic'
        })
    }

    onSleep() {
        this.tween.pause()
        this.spinner.angle = 0

        this.clearLogoEffects()

        this.logoRequested = false
        this.logoBusy = false
        this.logoQ = []
        this.activeAnimationIndex = null

        this.stopAndHidePenguins()
    }

    onWake(sys, data) {
        this.tween.restart()
        this.tween.play()
        this.setContent(data.text, data.showBar, data.isLogoScreen)
    }

    runAfterLogo(callback) {
        if(!callback) return
        if(!this.logoBusy && !this.logoRequested) return callback()

        this.logoQ.push(callback)
    }

    runLogoQueue() {
        const callbacks = this.logoQ
        this.logoQ = []
        callbacks.forEach((callback) => callback())
    }

    clearLogoEffects() {
        if (this.logoFx) {
            this.logoFx.remove()
            this.logoFx = null
        }

        if (this.logoGoTimer) {
            this.logoGoTimer.remove(false)
            this.logoGoTimer = null
        }
    }

    setLoadLayout(isLogoScreen) {
        this.bar.y = isLogoScreen ? 754 : 553
        this.text.y = isLogoScreen ? 833 : 633
    }

    forEachPenguinAnimation(callback) {
        callback(this.pizza_toss, 'pizza_toss', 0)
        callback(this.snow_shovel, 'snow_shovel', 1)
        callback(this.cart_surfer, 'cart_surfer', 2)
    }

    stopAndHidePenguins() {
        this.forEachPenguinAnimation((sprite) => {
            sprite.visible = false
            sprite.stop()
        })
    }

    setContent(text, showBar, isLogoScreen = false) {
        this.text.text = text
        this.bar.visible = showBar

        if(isLogoScreen) {
            if(this.logoFx) {
                this.logo.visible = true
                this.setLoadLayout(true)
                return
            }

            this.logoRequested = false
            this.logoBusy = true
            this.logo.visible = true
            this.logo.setScale(1)
            this.setLoadLayout(true)
            this.activeAnimationIndex = null

            this.stopAndHidePenguins()
            this.clearLogoEffects()

            this.logoGoTimer = this.time.delayedCall(2500, () => { // Change 2500 to the amount of time you want the logo to remain
                this.logoGoTimer = null
                this.runLogoQueue()
            })

            this.logoFx = this.tweens.add({
                targets: this.logo,
                scale: 1.1,
                duration: 7000,
                ease: 'Linear',
                onComplete: () => {
                    this.logoFx = null
                    this.logoBusy = false
                    this.logo.visible = false
                    this.runLogoQueue()
                }
            })

            return
        }

        this.logoRequested = false
        if(this.logoBusy) return this.logo.visible = true

        this.logo.visible = false
        this.setLoadLayout(false)

        if(this.activeAnimationIndex === null) this.activeAnimationIndex = this.getRandomIndex()
        this.showLoadAnimation(this.activeAnimationIndex)
    }

    showLoadAnimation(index) {
        this.forEachPenguinAnimation((sprite, animKey, animIndex) => {
            const isActive = index === animIndex
            sprite.visible = isActive

            if (isActive) {
                if (!sprite.anims.isPlaying) sprite.play(animKey)
            } else {
                sprite.stop()
            }
        })
    }

    getRandomIndex() {
        if(this.usedAnimationIndices.length === 3) this.usedAnimationIndices = []

        let randomIndex
        do { randomIndex = Phaser.Math.Between(0, 2) } while (this.usedAnimationIndices.includes(randomIndex))

        this.usedAnimationIndices.push(randomIndex)
        return randomIndex
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
