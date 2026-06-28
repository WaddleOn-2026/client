
// You can write more code here

/* START OF COMPILED CODE */

import BaseContainer from "../../../base/BaseContainer";
import SimpleButton from "../../../components/SimpleButton";
import StampHover from "./StampHover";
/* START-USER-IMPORTS */
import InventoryLoader from "@engine/loaders/InventoryLoader";
/* END-USER-IMPORTS */

export default class Stamp extends BaseContainer {

    constructor(scene, x, y) {
        super(scene, x ?? 0, y ?? 0);

        // stamp
        const stamp = scene.add.image(0, 0, "main", "stamps/5_1");
        stamp.visible = false;
        this.add(stamp);

        // blocker
        const blocker = scene.add.image(0, 0, "main", "stamps/5_1");
        blocker.visible = false;
        blocker.alpha = 0.6;
        blocker.alphaTopLeft = 0.6;
        blocker.alphaTopRight = 0.6;
        blocker.alphaBottomLeft = 0.6;
        blocker.alphaBottomRight = 0.6;
        blocker.tintFill = true;
        this.add(blocker);

        // spinner
        const spinner = scene.add.image(0, 0, "main", "spinner");
        spinner.setOrigin(0.5151515151515151, 0.5172413793103449);
        this.add(spinner);

        // stampHover
        const stampHover = new StampHover(scene, -140, -175);
        stampHover.scaleX = 1;
        stampHover.scaleY = 1;
        stampHover.visible = false;
        this.add(stampHover);

        // stamp (components)
        const stampSimpleButton = new SimpleButton(stamp);
        stampSimpleButton.hoverCallback = () => {this.stampHover.visible = true};
        stampSimpleButton.hoverOutCallback = () => {this.stampHover.visible = false};

        this.stamp = stamp;
        this.blocker = blocker;
        this.spinner = spinner;
        this.stampHover = stampHover;

        /* START-USER-CTR-CODE */

        this.tween = this.scene.tweens.add({
            targets: this.spinner,
            angle: { from: 0, to: 180 },
            duration: 900,
            repeat: -1,
            ease: 'Cubic'
        });

        /* END-USER-CTR-CODE */
    }

    /** @type {Phaser.GameObjects.Image} */
    stamp;
    /** @type {Phaser.GameObjects.Image} */
    blocker;
    /** @type {Phaser.GameObjects.Image} */
    spinner;
    /** @type {StampHover} */
    stampHover;

    /* START-USER-CODE */

    onLoad(id, scale = 2) {
        if (!this.active) return;
        this.isPin = this.interface.stampbook.playerdata.inventory.includes(id);

        let textureKey;
        if (this.isPin) {
            textureKey = (scale === 3) ? `clothing/icon/240/${id}` : `clothing/icon/120/${id}`;
        } else {
            textureKey = `stampbook-assets/stamps/@${scale}x/${id}`;
        }

        this.stamp.setTexture(textureKey);
        this.blocker.setTexture(textureKey);
        
        this.stamp.visible = true;

        if (this.isPin) {
            this.blocker.visible = false;
        } else {
            this.blocker.visible = !this.interface.stampbook.playerdata.stamps.some(s => s.id == id);
        }

        this.spinner.visible = false;
    }

    setStamp(stamp, scale = 2) {
        this.id = stamp.stamp_id;
        this.isPin = false;
        this.spinner.visible = true;
        
        this.stamp.setScale(1);
        this.blocker.setScale(1);

        this.interface.stampbook.loader.loadStamp(this.id, () => {
            this.onLoad(this.id, scale);
        }, scale);

        this.stampHover.setStamp(stamp);
    }

    setAward(stamp, scale = 2) {
        this.id = stamp.stamp_id;
        this.isPin = false;
        this.spinner.visible = true;
        
        this.stamp.setScale(1);
        this.blocker.setScale(1);

        this.interface.stampbook.loader.loadAward(this.id, () => {
            this.onLoad(this.id, scale);
        }, scale);

        this.stampHover.setStamp(stamp);
    }

    setPin(pinId) {
        this.id = pinId;
        this.isPin = true;
        this.spinner.visible = true;

        const pageData = this.interface.stampbook.getPageData(this.interface.stampbook.current_page);
        const isInsideBook = pageData && pageData.group_id == 9001;

        if (isInsideBook) {
            this.interface.stampbook.loader.loadPin(this.id, 1, () => {
                this.onLoad(this.id, 1); 
            });

            this.stampHover.setPin(pinId);
        } else {
            this.stamp.setScale(0.5);
            this.interface.stampbook.loader.loadPin(this.id, 1, () => {
                this.onLoad(this.id, 1);
            });

            this.stampHover = {}; 
        }
    }

    setCoverStamp(stamp, scale = 1) {
        this.id = stamp;
        this.isPin = this.interface.stampbook.playerdata.inventory.includes(stamp); 

        this.spinner.visible = true;

        if (this.isPin) {
            this.stamp.setScale(0.8);
            this.blocker.setScale(0.8);

            if (scale === 3) {
                this.interface.stampbook.loader.loadPin(this.id, 2, () => {
                    this.onLoad(this.id, scale);
                });
            } else {
                this.interface.stampbook.loader.loadPin(this.id, 1, () => {
                    this.onLoad(this.id, scale);
                });
            }
        } else {
            this.stamp.setScale(1);
            this.blocker.setScale(1);

            this.interface.stampbook.loader.loadStamp(this.id, () => {
                this.onLoad(this.id, scale);
            }, scale);
        }
        
        this.stampHover = {};
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
