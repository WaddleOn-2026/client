
// You can write more code here

/* START OF COMPILED CODE */

import BaseContainer from "../../../../base/BaseContainer";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class StampPrompt extends BaseContainer {

    constructor(scene, x, y) {
        super(scene, x ?? 0, y ?? 0);

        /** @type {Phaser.GameObjects.Image} */
        this.stamp_prompt_icon;
        /** @type {Phaser.GameObjects.Text} */
        this.stamp_prompt_header;
        /** @type {Phaser.GameObjects.Text} */
        this.stamp_prompt_name;
        /** @type {Phaser.GameObjects.Container} */
        this.stamp_earned;


        // stamp_earned
        const stamp_earned = scene.add.container(-186, 0);
        this.add(stamp_earned);

        // stampprompt_bg
        const stampprompt_bg = scene.add.image(186, 0, "main", "stamps/bg");
        stamp_earned.add(stampprompt_bg);

        // stamp_prompt_icon
        const stamp_prompt_icon = scene.add.image(0, 63, "main", "stamps/8_3");
        stamp_earned.add(stamp_prompt_icon);

        // stamp_prompt_header
        const stamp_prompt_header = scene.add.text(73, 50, "", {});
        stamp_prompt_header.setOrigin(0, 0.5);
        stamp_prompt_header.text = "STAMP EARNED!";
        stamp_prompt_header.setStyle({ "fixedWidth": 600, "fixedHeight": 40, "fontFamily": "CCComiccrazy", "fontSize": "25px", "fontStyle": "italic", "shadow.offsetX": 2, "shadow.offsetY": 2, "shadow.color": "#000000cf", "shadow.fill": true });
        stamp_prompt_header.setPadding({"left":10});
        stamp_earned.add(stamp_prompt_header);

        // stamp_prompt_name
        const stamp_prompt_name = scene.add.text(73, 88, "", {});
        stamp_prompt_name.setOrigin(0, 0.5);
        stamp_prompt_name.text = "Stamp Name";
        stamp_prompt_name.setStyle({ "fixedWidth": 600, "fixedHeight": 40, "fontFamily": "CCComiccrazy", "fontSize": "25px", "fontStyle": "italic", "shadow.offsetX": 2, "shadow.offsetY": 2, "shadow.color": "#000000cf", "shadow.fill": true });
        stamp_prompt_name.setPadding({"left":10});
        stamp_earned.add(stamp_prompt_name);

        this.stamp_prompt_icon = stamp_prompt_icon;
        this.stamp_prompt_header = stamp_prompt_header;
        this.stamp_prompt_name = stamp_prompt_name;
        this.stamp_earned = stamp_earned;

        /* START-USER-CTR-CODE */
        this.stampQueue = [];
        this.isShowingStamp = false;
        /* END-USER-CTR-CODE */
    }


    /* START-USER-CODE */

    stampEarned(id) {
        if (this.interface.hasStamp(id)) return
        if (this.stampQueue.includes(id)) return;
        if (this.currentStampId === id) return;

        this.stampQueue.push(id);

        if (!this.isShowingStamp) {
            this.showNextStamp();
        }
    }

    showNextStamp() {
        if (this.stampQueue.length === 0) {
            this.isShowingStamp = false;
            return;
        }

        this.isShowingStamp = true;

        const id = this.stampQueue.shift();
        this.currentStampId = id;

        let stampGroup = this.crumbs.stamps.find(group =>
            group.stamps.some(stamp => stamp.stamp_id == id)
        );

        if (!stampGroup) {
            this.showNextStamp();
            return;
        }

        let stamp = stampGroup.stamps.find(stamp => stamp.stamp_id == id);
        let frame;
        if (stampGroup.parent_group_id == 0) {
            frame = `${stampGroup.group_id}_${stamp.rank}`;
        } else {
            frame = `${stampGroup.parent_group_id}_${stamp.rank}`;
        }

        this.stamp_prompt_icon.setFrame(`stamps/${frame}`);
        this.stamp_prompt_name.text = stamp.name;

        if (this.scene.sys.settings.key === 'RuffleController') {
            this.scene.setStampPromptVisible(true);
        }

        this.stamp_earned.y = 0;
        this.soundManager.play("stamp")

        this.scene.tweens.add({
            targets: this.stamp_earned,
            y: 153,
            ease: 'Back.Out',
            duration: 400,
            onComplete: () => {
                this.scene.time.delayedCall(3500, () => {
                    this.scene.tweens.add({
                        targets: this.stamp_earned,
                        y: 0,
                        ease: 'Back.In',
                        duration: 300,
                        onComplete: () => {
                            if (this.scene.sys.settings.key === 'RuffleController') {
                                this.scene.setStampPromptVisible(false);
                            }

                            this.currentStampId = null;
                            this.showNextStamp();
                        }
                    });
                });
            }
        });

    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
