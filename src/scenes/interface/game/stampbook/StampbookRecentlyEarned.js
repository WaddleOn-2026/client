/* START OF COMPILED CODE */

import BaseContainer from "../../../base/BaseContainer";
import Interactive from "../../../components/Interactive";
import Button from "../../../components/Button";
/* START-USER-IMPORTS */
import Stamp from "./Stamp";
/* END-USER-IMPORTS */

export default class StampbookRecentlyEarned extends BaseContainer {

    constructor(scene, x, y) {
        super(scene, x ?? 0, y ?? 0);

        /** @type {Phaser.GameObjects.NineSlice} */
        this.bg;
        /** @type {Phaser.GameObjects.NineSlice} */
        this.stamps_earned_bg;
        /** @type {Phaser.GameObjects.Container} */
        this.next_btn;
        /** @type {Phaser.GameObjects.Container} */
        this.prev_btn;
        /** @type {Phaser.GameObjects.Container} */
        this.information;
        /** @type {Phaser.GameObjects.Text} */
        this.earned;
        /** @type {Phaser.GameObjects.Container} */
        this.stamps_container;


        // block
        const block = scene.add.rectangle(0, 0, 1520, 960);
        block.isFilled = true;
        block.fillColor = 0;
        block.fillAlpha = 0.6;
        this.add(block);

        // bg
        const bg = scene.add.nineslice(0, 0, "prompt", "window", 735, 625, 40, 40, 40, 40);
        this.add(bg);

        // stamps_earned_bg
        const stamps_earned_bg = scene.add.nineslice(0, 0, "stampbook", "stamps-earned-bg", 500, 300, 40, 40, 40, 40);
        this.add(stamps_earned_bg);

        // next_btn
        const next_btn = scene.add.container(300, 0);
        this.add(next_btn);

        // next_bg
        const next_bg = scene.add.image(0, 0, "main", "blue-button");
        next_btn.add(next_bg);

        // next_arrow
        const next_arrow = scene.add.image(0, -2, "main", "blue-arrow");
        next_arrow.angle = 90;
        next_btn.add(next_arrow);

        // prev_btn
        const prev_btn = scene.add.container(-300, 0);
        this.add(prev_btn);

        // prev_bg
        const prev_bg = scene.add.image(0, 0, "main", "blue-button");
        prev_btn.add(prev_bg);

        // prev_arrow
        const prev_arrow = scene.add.image(0, -2, "main", "blue-arrow");
        prev_arrow.angle = -90;
        prev_btn.add(prev_arrow);

        // information
        const information = scene.add.container(-350, -275);
        this.add(information);

        // title
        const title = scene.add.text(0, 0, "", {});
        title.text = "Your New Stamps";
        title.setStyle({ "align": "center", "fixedWidth": 700, "fontFamily": "Burbank Small", "fontSize": "50px", "fontStyle": "bold" });
        information.add(title);

        // description
        const description = scene.add.text(0, 60, "", {});
        description.text = "These are your recently earned stamps:";
        description.setStyle({ "align": "center", "fixedWidth": 700, "fontFamily": "Burbank Small", "fontSize": "32px" });
        information.add(description);

        // close_btn
        const close_btn = scene.add.image(661, 17, "main", "blue-button");
        information.add(close_btn);

        // blue_x
        const blue_x = scene.add.image(661, 15, "main", "blue-x");
        information.add(blue_x);

        // earned
        const earned = scene.add.text(-350, 185, "", {});
        earned.text = "Congratulations on earning\n99 stamps!";
        earned.setStyle({ "align": "center", "fixedWidth": 700, "fontFamily": "Burbank Small", "fontSize": "32px" });
        this.add(earned);

        // stamps_container
        const stamps_container = scene.add.container(0, 0);
        this.add(stamps_container);

        // block (components)
        new Interactive(block);

        // next_bg (components)
        const next_bgButton = new Button(next_bg);
        next_bgButton.spriteName = "blue-button";
        next_bgButton.callback = () => this.nextPage();

        // prev_bg (components)
        const prev_bgButton = new Button(prev_bg);
        prev_bgButton.spriteName = "blue-button";
        prev_bgButton.callback = () => this.prevPage();

        // close_btn (components)
        const close_btnButton = new Button(close_btn);
        close_btnButton.spriteName = "blue-button";
        close_btnButton.callback = () => this.close();

        this.bg = bg;
        this.stamps_earned_bg = stamps_earned_bg;
        this.next_btn = next_btn;
        this.prev_btn = prev_btn;
        this.information = information;
        this.earned = earned;
        this.stamps_container = stamps_container;

        /* START-USER-CTR-CODE */
        /* END-USER-CTR-CODE */
    }


    /* START-USER-CODE */

    show(stampsEarned) {
        super.show();

        this.allStampsEarned = stampsEarned;
        this.currentPage = 0;

        this.loadStamps();
        this.earned.text = `Congratulations on earning\n${stampsEarned.length} stamps!`;
    }

    loadStamps() {
        this.stamps_container.removeAll(true);

        const cols = 3;
        const rows = 2;

        this.itemsPerPage = cols * rows;

        const startIndex = this.currentPage * this.itemsPerPage;
        const pageItems = this.allStampsEarned.slice(startIndex, startIndex + this.itemsPerPage);
        const count = pageItems.length;

        let stampsWidth = 500;
        if (count === 1) {
            stampsWidth = 170;
        } else if (count === 2) {
            stampsWidth = 330;
        }

        const stampsHeight = (count <= 3) ? 150 : 300;
        this.stamps_earned_bg.setSize(stampsWidth, stampsHeight);

        const rowsUsed = Math.ceil(count / cols);
        this.bg.setSize(735, rowsUsed <= 1 ? 480 : 625);

        if (rowsUsed <= 1) {
            this.information.y = -205;
            this.earned.y = 120;
        } else {
            this.information.y = -275;
            this.earned.y = 185;
        }

        const spacingX = 160;
        const spacingY = 150;
        
        const colsUsed = Math.min(cols, count);
        const rowsUsedGrid = Math.ceil(count / cols);
        const gridWidth = (colsUsed - 1) * spacingX;
        const gridHeight = (rowsUsedGrid - 1) * spacingY;

        const startX = -gridWidth / 2;
        const startY = -gridHeight / 2;

        pageItems.forEach((earned, index) => {
            const col = index % cols;
            const row = Math.floor(index / cols);

            const stampData = this.world.crumbs.stamps.flatMap(group => group.stamps).find(s => s.stamp_id === earned.id);
            const stamp = new Stamp(this.scene, startX + col * spacingX, startY + row * spacingY);
            stamp.setStamp(stampData);
            this.stamps_container.add(stamp);
        });

        const totalPages = Math.ceil(this.allStampsEarned.length / this.itemsPerPage);
        this.prev_btn.visible = this.currentPage > 0;
        this.next_btn.visible = this.currentPage < totalPages - 1;
    }

    nextPage() {
        const totalPages = Math.ceil(this.allStampsEarned.length / this.itemsPerPage);
        if (this.currentPage < totalPages - 1) {
            this.currentPage++;
            this.loadStamps();
        }
    }

    prevPage() {
        if (this.currentPage > 0) {
            this.currentPage--;
            this.loadStamps();
        }
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
