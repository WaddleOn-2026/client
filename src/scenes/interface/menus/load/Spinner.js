export default class Spinner extends Phaser.GameObjects.Image {

    constructor(scene, x, y) {
        super(scene, x ?? 0, y ?? 0, 'load', 'spinner')

        this.tween = null
    }

    start() {
        this.visible = true

        if (this.tween) {
            this.tween.restart()
            return
        }

        this.tween = this.scene.tweens.add({
            targets: this,
            angle: { from: 0, to: 180 },
            duration: 900,
            repeat: -1,
            ease: 'Cubic'
        })
    }

    stop() {
        this.visible = false
        this.angle = 0

        if (this.tween) {
            this.tween.stop()
            this.tween.remove()
            this.tween = null
        }
    }

    preDestroy() {
        if (this.tween) {
            this.tween.remove()
            this.tween = null
        }

        super.preDestroy()
    }
}
