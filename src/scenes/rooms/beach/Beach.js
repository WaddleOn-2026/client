import RoomScene from '../RoomScene'

import { Button, MoveTo, SimpleButton, Animation } from '@components/components'


/* START OF COMPILED CODE */

export default class Beach extends RoomScene {

    constructor() {
        super("Beach");

        /** @type {Phaser.GameObjects.Sprite} */
        this.bucket;
        /** @type {Array<Phaser.GameObjects.Sprite|Phaser.GameObjects.Image>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'village': () => this.triggerRoom(200, 320, 790),
            'dock': () => this.triggerRoom(800, 460, 360),
            'lighthouse': () => this.triggerRoom(410, 600, 550),
            'ship': null
        }

        this.music = 'The_Beach'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("beach-pack", "assets/media/rooms/beach/beach-pack.json");
    }

    /** @returns {void} */
    _create() {

        // background
        this.add.image(719, 444, "beach", "background");

        // ship
        const ship = this.add.sprite(430, 178, "beach", "ship/ship0001");
        ship.visible = false;

        // floor
        this.add.image(802, 441.5, "beach", "floor");

        // light
        const light = this.add.image(387.5, 299, "beach", "light");

        // trees
        const trees = this.add.image(1373, 471.29121022718437, "beach", "trees");
        trees.setOrigin(0.5, 0.6171256312403698);

        // fence
        const fence = this.add.image(1341, 632.1693475930812, "beach", "fence");
        fence.setOrigin(0.5, 0.679134113841442);

        // fence2
        const fence2 = this.add.image(239, 593.4314491434974, "beach", "fence2");
        fence2.setOrigin(0.5, 0.30806808764227334);

        // fence1
        const fence1 = this.add.image(153, 530.4650602782189, "beach", "fence1");
        fence1.setOrigin(0.5, 0.7268190980918928);

        // light_front
        const light_front = this.add.image(374, 393.80781244708857, "beach", "light_front");
        light_front.setOrigin(0.5, 0.35228712541183466);

        // seat1
        const seat1 = this.add.image(999, 509.49611215294556, "beach", "seat1");
        seat1.setOrigin(0.5, 0.7656047886691733);

        // seat
        const seat = this.add.image(836.5, 533.0985731395742, "beach", "seat");
        seat.setOrigin(0.5, 0.4527887878357715);

        // seat1_front
        const seat1_front = this.add.image(932, 544.2467321668045, "beach", "seat1_front");
        seat1_front.setOrigin(0.5, 0.7974676605341722);

        // bucket
        const bucket = this.add.sprite(992, 630.453857421875, "beach", "bucket/bucket0001");
        bucket.setOrigin(0.8863109, 0.951590907498914);

        // igloo
        const igloo = this.add.image(768, 665.0674964897102, "beach", "igloo");
        igloo.setOrigin(0.5, 0.3553831434859284);

        // lists
        const sort = [bucket, seat, seat1_front, seat1, light_front, fence1, fence2, fence, trees, igloo];

        // ship (components)
        const shipAnimation = new Animation(ship);
        shipAnimation.key = "ship/ship";
        shipAnimation.end = 100;

        // light (components)
        const lightButton = new Button(light);
        lightButton.spriteName = "light";
        lightButton.activeFrame = false;
        lightButton.pixelPerfect = true;
        const lightMoveTo = new MoveTo(light);
        lightMoveTo.x = 440;
        lightMoveTo.y = 400;

        // bucket (components)
        const bucketSimpleButton = new SimpleButton(bucket);
        bucketSimpleButton.hoverCallback = () => this.onBucketOver();
        bucketSimpleButton.pixelPerfect = true;
        bucketSimpleButton.useHandCursor = false;

        this.bucket = bucket;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    onBucketOver() {
        let frame = this.bucket.frame.name
        frame = frame.substr(frame.length - 4)

        switch (frame) {
            case '0001':
            case '0346':
                this.bucket.play('bucket1')
                break
            case '0070':
                this.bucket.play('bucket2')
                break
            case '0137':
                this.bucket.play('bucket3')
                break
            case '0210':
                this.bucket.play('bucket4')
                break
            case '0269':
                this.bucket.play('bucket5')
                break
            default:
                break
        }
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
