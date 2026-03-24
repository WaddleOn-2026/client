/* START OF COMPILED CODE */

export default class MtnSeat extends Phaser.GameObjects.Image {

    constructor(scene, x, y, texture, frame) {
        super(scene, x ?? 0, y ?? 0, texture || "mtn", frame ?? "sled");

        /** @type {number} */
        this.sitFrame = 18;
        /** @type {Phaser.GameObjects.GameObject} */
        this.donePoint;


        /* START-USER-CTR-CODE */
        /* END-USER-CTR-CODE */
    }


    /* START-USER-CODE */
    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
