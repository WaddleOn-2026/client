import BaseContainer from '@scenes/base/BaseContainer'

import { Button, Interactive, SimpleButton } from '@components/components'

import IglooButton from './igloo_button/IglooButton'
import IglooItem from './igloo_item/IglooItem'


/* START OF COMPILED CODE */

export default class IglooMap extends BaseContainer {

    constructor(scene, x, y) {
        super(scene, x ?? 760, y ?? 480);

        /** @type {Phaser.GameObjects.Image} */
        this.spinner;
        /** @type {Phaser.GameObjects.Image} */
        this.igloo_tab;
        /** @type {Phaser.GameObjects.Image} */
        this.igloo_tab_1;
        /** @type {Phaser.GameObjects.Image} */
        this.igloo_tab_2;
        /** @type {Phaser.GameObjects.Image} */
        this.igloo_selected_tab;
        /** @type {Phaser.GameObjects.Image} */
        this.igloo_selected_tab_1;
        /** @type {Phaser.GameObjects.Image} */
        this.igloo_selected_tab_2;
        /** @type {IglooItem} */
        this.iglooClient;
        /** @type {Phaser.GameObjects.Image} */
        this.spinner_1;
        /** @type {Phaser.GameObjects.Image} */
        this.downButton;
        /** @type {Phaser.GameObjects.Container} */
        this.down;
        /** @type {Phaser.GameObjects.Image} */
        this.upButton;
        /** @type {Phaser.GameObjects.Container} */
        this.up;
        /** @type {Phaser.GameObjects.Container} */
        this.panel;
        /** @type {IglooButton[]} */
        this.iglooSprites;
        /** @type {IglooItem[]} */
        this.items;


        // block
        const block = scene.add.rectangle(0, 0, 1520, 960);
        block.isFilled = true;
        block.fillColor = 0;
        block.fillAlpha = 0.2;
        this.add(block);

        // igloo_bg
        const igloo_bg = scene.add.image(-118, -4, "map", "igloo/bg");
        this.add(igloo_bg);

        // igloo_igloo_27
        const igloo_igloo_27 = new IglooButton(scene, -417, 22);
        igloo_igloo_27.scaleX = 0.9;
        igloo_igloo_27.scaleY = 0.9;
        igloo_igloo_27.flipX = false;
        igloo_igloo_27.flipY = false;
        this.add(igloo_igloo_27);

        // igloo_igloo_22
        const igloo_igloo_22 = new IglooButton(scene, -353, 43);
        igloo_igloo_22.scaleX = 0.9;
        igloo_igloo_22.scaleY = 0.9;
        igloo_igloo_22.flipX = false;
        igloo_igloo_22.flipY = false;
        this.add(igloo_igloo_22);

        // igloo_igloo_21
        const igloo_igloo_21 = new IglooButton(scene, -289, 65);
        igloo_igloo_21.scaleX = 0.9;
        igloo_igloo_21.scaleY = 0.9;
        igloo_igloo_21.flipX = false;
        igloo_igloo_21.flipY = false;
        this.add(igloo_igloo_21);

        // igloo_igloo_9
        const igloo_igloo_9 = new IglooButton(scene, -225, 86);
        igloo_igloo_9.scaleX = 0.9;
        igloo_igloo_9.scaleY = 0.9;
        igloo_igloo_9.flipX = false;
        igloo_igloo_9.flipY = false;
        this.add(igloo_igloo_9);

        // igloo_igloo_5
        const igloo_igloo_5 = new IglooButton(scene, -175, 138);
        igloo_igloo_5.scaleX = 1;
        igloo_igloo_5.scaleY = 1;
        igloo_igloo_5.flipX = false;
        igloo_igloo_5.flipY = false;
        this.add(igloo_igloo_5);

        // igloo_igloo_16
        const igloo_igloo_16 = new IglooButton(scene, -294, 169);
        igloo_igloo_16.scaleX = 1;
        igloo_igloo_16.scaleY = 1;
        igloo_igloo_16.angle = 10;
        igloo_igloo_16.flipX = true;
        igloo_igloo_16.flipY = false;
        this.add(igloo_igloo_16);

        // igloo_igloo_20
        const igloo_igloo_20 = new IglooButton(scene, -219, 202);
        igloo_igloo_20.scaleX = 1;
        igloo_igloo_20.scaleY = 1;
        igloo_igloo_20.flipX = false;
        igloo_igloo_20.flipY = false;
        this.add(igloo_igloo_20);

        // igloo_igloo_19
        const igloo_igloo_19 = new IglooButton(scene, -154, 224);
        igloo_igloo_19.scaleX = 1;
        igloo_igloo_19.scaleY = 1;
        igloo_igloo_19.flipX = false;
        igloo_igloo_19.flipY = false;
        this.add(igloo_igloo_19);

        // igloo_igloo_29
        const igloo_igloo_29 = new IglooButton(scene, -523, 57);
        igloo_igloo_29.scaleX = 0.9;
        igloo_igloo_29.scaleY = 0.9;
        igloo_igloo_29.angle = 11;
        igloo_igloo_29.flipX = true;
        igloo_igloo_29.flipY = false;
        this.add(igloo_igloo_29);

        // igloo_igloo_28
        const igloo_igloo_28 = new IglooButton(scene, -465, 114);
        igloo_igloo_28.scaleX = 1;
        igloo_igloo_28.scaleY = 1;
        igloo_igloo_28.flipX = false;
        igloo_igloo_28.flipY = false;
        this.add(igloo_igloo_28);

        // igloo_igloo_18
        const igloo_igloo_18 = new IglooButton(scene, -402, 135);
        igloo_igloo_18.scaleX = 1;
        igloo_igloo_18.scaleY = 1;
        igloo_igloo_18.flipX = false;
        igloo_igloo_18.flipY = false;
        this.add(igloo_igloo_18);

        // igloo_igloo_17
        const igloo_igloo_17 = new IglooButton(scene, -362, 200);
        igloo_igloo_17.scaleX = 1;
        igloo_igloo_17.scaleY = 1;
        igloo_igloo_17.angle = 7;
        igloo_igloo_17.flipX = true;
        igloo_igloo_17.flipY = false;
        this.add(igloo_igloo_17);

        // igloo_igloo_10
        const igloo_igloo_10 = new IglooButton(scene, 57, 145);
        igloo_igloo_10.scaleX = 1;
        igloo_igloo_10.scaleY = 1;
        igloo_igloo_10.flipX = true;
        igloo_igloo_10.flipY = false;
        this.add(igloo_igloo_10);

        // igloo_igloo_6
        const igloo_igloo_6 = new IglooButton(scene, 28, 199);
        igloo_igloo_6.scaleX = 1;
        igloo_igloo_6.scaleY = 1;
        igloo_igloo_6.flipX = true;
        igloo_igloo_6.flipY = false;
        this.add(igloo_igloo_6);

        // igloo_igloo_8
        const igloo_igloo_8 = new IglooButton(scene, 143, 183);
        igloo_igloo_8.scaleX = 1;
        igloo_igloo_8.scaleY = 1;
        igloo_igloo_8.flipX = true;
        igloo_igloo_8.flipY = false;
        this.add(igloo_igloo_8);

        // igloo_igloo_13
        const igloo_igloo_13 = new IglooButton(scene, -188, -78);
        igloo_igloo_13.scaleX = 0.8;
        igloo_igloo_13.scaleY = 0.8;
        igloo_igloo_13.flipX = false;
        igloo_igloo_13.flipY = false;
        this.add(igloo_igloo_13);

        // igloo_igloo_12
        const igloo_igloo_12 = new IglooButton(scene, -139, -39);
        igloo_igloo_12.scaleX = 0.8;
        igloo_igloo_12.scaleY = 0.8;
        igloo_igloo_12.flipX = false;
        igloo_igloo_12.flipY = false;
        this.add(igloo_igloo_12);

        // igloo_igloo_25
        const igloo_igloo_25 = new IglooButton(scene, -97, 3);
        igloo_igloo_25.scaleX = 0.8;
        igloo_igloo_25.scaleY = 0.8;
        igloo_igloo_25.flipX = false;
        igloo_igloo_25.flipY = false;
        this.add(igloo_igloo_25);

        // igloo_igloo_2
        const igloo_igloo_2 = new IglooButton(scene, -108, 67);
        igloo_igloo_2.scaleX = 0.9;
        igloo_igloo_2.scaleY = 0.9;
        igloo_igloo_2.flipX = false;
        igloo_igloo_2.flipY = false;
        this.add(igloo_igloo_2);

        // igloo_igloo_14
        const igloo_igloo_14 = new IglooButton(scene, 89, 21);
        igloo_igloo_14.scaleX = 0.9;
        igloo_igloo_14.scaleY = 0.9;
        igloo_igloo_14.flipX = true;
        igloo_igloo_14.flipY = false;
        this.add(igloo_igloo_14);

        // igloo_igloo_3
        const igloo_igloo_3 = new IglooButton(scene, 44, 45);
        igloo_igloo_3.scaleX = 0.9;
        igloo_igloo_3.scaleY = 0.9;
        igloo_igloo_3.angle = 7;
        igloo_igloo_3.flipX = true;
        igloo_igloo_3.flipY = false;
        this.add(igloo_igloo_3);

        // igloo_igloo_1
        const igloo_igloo_1 = new IglooButton(scene, -10, 81);
        igloo_igloo_1.scaleX = 0.9;
        igloo_igloo_1.scaleY = 0.9;
        igloo_igloo_1.angle = 7;
        igloo_igloo_1.flipX = true;
        igloo_igloo_1.flipY = false;
        this.add(igloo_igloo_1);

        // igloo_igloo_0
        const igloo_igloo_0 = new IglooButton(scene, -65, 117);
        igloo_igloo_0.scaleX = 0.9;
        igloo_igloo_0.scaleY = 0.9;
        igloo_igloo_0.flipX = false;
        igloo_igloo_0.flipY = false;
        this.add(igloo_igloo_0);

        // igloo_igloo_15
        const igloo_igloo_15 = new IglooButton(scene, 142, 60);
        igloo_igloo_15.scaleX = 0.9;
        igloo_igloo_15.scaleY = 0.9;
        igloo_igloo_15.flipX = false;
        igloo_igloo_15.flipY = false;
        this.add(igloo_igloo_15);

        // igloo_igloo_23
        const igloo_igloo_23 = new IglooButton(scene, -203, -5);
        igloo_igloo_23.scaleX = 0.8;
        igloo_igloo_23.scaleY = 0.8;
        igloo_igloo_23.angle = 7;
        igloo_igloo_23.flipX = true;
        igloo_igloo_23.flipY = false;
        this.add(igloo_igloo_23);

        // igloo_igloo_24
        const igloo_igloo_24 = new IglooButton(scene, -258, -7);
        igloo_igloo_24.scaleX = 0.8;
        igloo_igloo_24.scaleY = 0.8;
        igloo_igloo_24.angle = 10;
        igloo_igloo_24.flipX = true;
        igloo_igloo_24.flipY = false;
        this.add(igloo_igloo_24);

        // igloo_igloo_26
        const igloo_igloo_26 = new IglooButton(scene, -92, -117);
        igloo_igloo_26.scaleX = 0.8;
        igloo_igloo_26.scaleY = 0.8;
        igloo_igloo_26.flipX = false;
        igloo_igloo_26.flipY = false;
        this.add(igloo_igloo_26);

        // igloo_igloo_7
        const igloo_igloo_7 = new IglooButton(scene, -49, -91);
        igloo_igloo_7.scaleX = 0.8;
        igloo_igloo_7.scaleY = 0.8;
        igloo_igloo_7.flipX = false;
        igloo_igloo_7.flipY = false;
        this.add(igloo_igloo_7);

        // igloo_igloo_11
        const igloo_igloo_11 = new IglooButton(scene, 22, -76);
        igloo_igloo_11.scaleX = 0.8;
        igloo_igloo_11.scaleY = 0.8;
        igloo_igloo_11.angle = 8;
        igloo_igloo_11.flipX = true;
        igloo_igloo_11.flipY = false;
        this.add(igloo_igloo_11);

        // igloo_igloo_4
        const igloo_igloo_4 = new IglooButton(scene, -19, -39);
        igloo_igloo_4.scaleX = 0.8;
        igloo_igloo_4.scaleY = 0.8;
        igloo_igloo_4.flipX = false;
        igloo_igloo_4.flipY = false;
        this.add(igloo_igloo_4);

        // igloo_note
        const igloo_note = scene.add.image(-600, -231, "map", "igloo/note");
        this.add(igloo_note);

        // text_1
        const text_1 = scene.add.text(-701, -264, "", {});
        text_1.angle = -10;
        text_1.text = "CLICK AN\nIGLOO\nTO VISIT";
        text_1.setStyle({ "align": "center", "color": "#00000", "fontFamily": "CCComicrazy", "fontSize": "30px" });
        text_1.setWordWrapWidth(169);
        this.add(text_1);

        // spinner
        const spinner = scene.add.image(-127, 0, "map", "igloo/spinner");
        spinner.setOrigin(0.5076923076923077, 0.5);
        this.add(spinner);

        // panel
        const panel = scene.add.container(295, -297);
        this.add(panel);

        // igloo_background
        const igloo_background = scene.add.image(199, 327, "map", "igloo/background");
        panel.add(igloo_background);

        // igloo_tab
        const igloo_tab = scene.add.image(61.6, 76, "map", "igloo/tab");
        igloo_tab.visible = false;
        panel.add(igloo_tab);

        // igloo_tab_1
        const igloo_tab_1 = scene.add.image(195.5, 76, "map", "igloo/tab");
        panel.add(igloo_tab_1);

        // igloo_tab_2
        const igloo_tab_2 = scene.add.image(330, 76, "map", "igloo/tab");
        panel.add(igloo_tab_2);

        // igloo_card
        const igloo_card = scene.add.image(196, 393.5, "map", "igloo/card");
        panel.add(igloo_card);

        // igloo_selected_tab
        const igloo_selected_tab = scene.add.image(61.5, 61, "map", "igloo/selected_tab");
        panel.add(igloo_selected_tab);

        // igloo_selected_tab_1
        const igloo_selected_tab_1 = scene.add.image(195.7, 61, "map", "igloo/selected_tab");
        igloo_selected_tab_1.visible = false;
        panel.add(igloo_selected_tab_1);

        // igloo_selected_tab_2
        const igloo_selected_tab_2 = scene.add.image(330, 61, "map", "igloo/selected_tab");
        igloo_selected_tab_2.visible = false;
        panel.add(igloo_selected_tab_2);

        // iglooClient
        const iglooClient = new IglooItem(scene, 182, -15);
        iglooClient.visible = true;
        panel.add(iglooClient);

        // popular
        const popular = scene.add.text(26, 53, "", {});
        popular.text = "Popular";
        popular.setStyle({ "color": "#4283C0", "fontFamily": "Burbank Small", "fontSize": "20px", "fontStyle": "bold" });
        panel.add(popular);

        // friends
        const friends = scene.add.text(163, 53, "", {});
        friends.text = "Friends";
        friends.setStyle({ "color": "#4283C0", "fontFamily": "Burbank Small", "fontSize": "20px", "fontStyle": "bold" });
        panel.add(friends);

        // everyone
        const everyone = scene.add.text(290, 53, "", {});
        everyone.text = "Everyone";
        everyone.setStyle({ "color": "#4283C0", "fontFamily": "Burbank Small", "fontSize": "20px", "fontStyle": "bold" });
        panel.add(everyone);

        // iglooItem_6
        const iglooItem_6 = new IglooItem(scene, 173, 642);
        iglooItem_6.visible = true;
        panel.add(iglooItem_6);

        // iglooItem_5
        const iglooItem_5 = new IglooItem(scene, 173, 561);
        iglooItem_5.visible = true;
        panel.add(iglooItem_5);

        // iglooItem_4
        const iglooItem_4 = new IglooItem(scene, 173, 481);
        iglooItem_4.visible = true;
        panel.add(iglooItem_4);

        // iglooItem_3
        const iglooItem_3 = new IglooItem(scene, 173, 400);
        iglooItem_3.visible = true;
        panel.add(iglooItem_3);

        // iglooItem_2
        const iglooItem_2 = new IglooItem(scene, 173, 319);
        iglooItem_2.visible = true;
        panel.add(iglooItem_2);

        // iglooItem_1
        const iglooItem_1 = new IglooItem(scene, 173, 239);
        iglooItem_1.visible = true;
        panel.add(iglooItem_1);

        // iglooItem
        const iglooItem = new IglooItem(scene, 173, 158);
        iglooItem.visible = true;
        panel.add(iglooItem);

        // spinner_1
        const spinner_1 = scene.add.image(198, 377, "map", "igloo/spinner");
        spinner_1.setOrigin(0.5076923076923077, 0.5);
        panel.add(spinner_1);

        // down
        const down = scene.add.container(373, 667);
        down.visible = false;
        panel.add(down);

        // downButton
        const downButton = scene.add.image(0, 2, "main", "grey-button");
        down.add(downButton);

        // downArrow
        const downArrow = scene.add.image(0, 0, "main", "grey-arrow");
        downArrow.flipY = true;
        down.add(downArrow);

        // up
        const up = scene.add.container(375, 117);
        up.visible = false;
        panel.add(up);

        // upButton
        const upButton = scene.add.image(0, 2, "main", "grey-button");
        up.add(upButton);

        // upArrow
        const upArrow = scene.add.image(0, 0, "main", "grey-arrow");
        up.add(upArrow);

        // igloo_close
        const igloo_close = scene.add.image(682, -326, "map", "igloo/close");
        this.add(igloo_close);

        // lists
        const iglooSprites = [igloo_igloo_0, igloo_igloo_1, igloo_igloo_2, igloo_igloo_3, igloo_igloo_4, igloo_igloo_5, igloo_igloo_6, igloo_igloo_7, igloo_igloo_8, igloo_igloo_9, igloo_igloo_10, igloo_igloo_11, igloo_igloo_12, igloo_igloo_13, igloo_igloo_14, igloo_igloo_15, igloo_igloo_16, igloo_igloo_17, igloo_igloo_18, igloo_igloo_19, igloo_igloo_20, igloo_igloo_21, igloo_igloo_22, igloo_igloo_23, igloo_igloo_24, igloo_igloo_25, igloo_igloo_26, igloo_igloo_27, igloo_igloo_28, igloo_igloo_29];
        const items = [iglooItem, iglooItem_1, iglooItem_2, iglooItem_3, iglooItem_4, iglooItem_5, iglooItem_6];

        // block (components)
        new Interactive(block);

        // igloo_tab (components)
        const igloo_tabSimpleButton = new SimpleButton(igloo_tab);
        igloo_tabSimpleButton.callback = () => this.setActiveTab(0);

        // igloo_tab_1 (components)
        const igloo_tab_1SimpleButton = new SimpleButton(igloo_tab_1);
        igloo_tab_1SimpleButton.callback = () => this.setActiveTab(1);

        // igloo_tab_2 (components)
        const igloo_tab_2SimpleButton = new SimpleButton(igloo_tab_2);
        igloo_tab_2SimpleButton.callback = () => this.setActiveTab(2);

        // igloo_selected_tab (components)
        new Interactive(igloo_selected_tab);

        // igloo_selected_tab_1 (components)
        new Interactive(igloo_selected_tab_1);

        // igloo_selected_tab_2 (components)
        new Interactive(igloo_selected_tab_2);

        // downButton (components)
        const downButtonButton = new Button(downButton);
        downButtonButton.spriteName = "grey-button";
        downButtonButton.callback = () => this.nextPage();

        // upButton (components)
        const upButtonButton = new Button(upButton);
        upButtonButton.spriteName = "grey-button";
        upButtonButton.callback = () => this.prevPage();

        // igloo_close (components)
        const igloo_closeButton = new Button(igloo_close);
        igloo_closeButton.spriteName = "igloo/close";
        igloo_closeButton.callback = () => this.visible = false;

        this.spinner = spinner;
        this.igloo_tab = igloo_tab;
        this.igloo_tab_1 = igloo_tab_1;
        this.igloo_tab_2 = igloo_tab_2;
        this.igloo_selected_tab = igloo_selected_tab;
        this.igloo_selected_tab_1 = igloo_selected_tab_1;
        this.igloo_selected_tab_2 = igloo_selected_tab_2;
        this.iglooClient = iglooClient;
        this.spinner_1 = spinner_1;
        this.downButton = downButton;
        this.down = down;
        this.upButton = upButton;
        this.up = up;
        this.panel = panel;
        this.iglooSprites = iglooSprites;
        this.items = items;

        /* START-USER-CTR-CODE */

        this.updateClientIglooItem()
        this.tween = scene.tweens.add({
            targets: [this.spinner, this.spinner_1],
            angle: { from: 0, to: 180 },
            duration: 900,
            repeat: -1,
            ease: 'Cubic',
            paused: true
        })

        this.igloos
        this.allIgloos = []
        this.popularIgloos = []
        this.friendIgloos = []
        this.everyoneIgloos = []
        this.activeTab = 0

        this.page = 1
        this.pageSize = 7

        scene.events.on('sleep', this.stopSpinner, this)

        /* END-USER-CTR-CODE */
    }


    /* START-USER-CODE */

    get maxPage() {
        return Math.ceil(this.igloos.length / this.pageSize)
    }

    onIglooClick() {
        this.world.client.sendJoinIgloo(this.world.client.id)
    }

    show() {
        this.iglooSprites.map(igloo => igloo.reset())
        this.updateClientIglooItem()

        this.panel.visible = false
        this.startSpinner()

        this.visible = true
        this.interface.input.setDefaultCursor('default')

        this.network.send('get_igloos')
    }

    setIgloos(igloos) {
        if (!this.visible) {
            return
        }

        this.prepareIglooLists(igloos)
        this.applyActiveTab()

        this.panel.visible = true
        this.stopSpinner()

        this.showPage()
    }

    showPage() {
        let page = this.igloos.slice((this.page - 1) * this.pageSize, this.page * this.pageSize)

        for (let [index, item] of this.items.entries()) {
            let igloo = page[index]

            if (igloo) {
                item.setItem(igloo)
            } else {
                item.setItem(null)
            }
        }

        this.updateClientIglooItem()
        this.showIgloos()
        this.updateButtons()
    }

    updateClientIglooItem() {
        this.iglooClient.setItem({
            id: this.world.client.id,
            username: this.world.client.penguin.displayName || this.world.client.penguin.username,
            likes: this.world.client.likes ?? 0
        })
    }

    prevPage() {
        let page = this.page - 1
        if (page < 1) return

        this.page = page
        this.showPage()
    }

    nextPage() {
        let page = this.page + 1
        if (page > this.maxPage) return

        this.page = page
        this.showPage()
    }

    showIgloos() {
        let max = this.iglooSprites.length

        for (let [index, igloo] of this.igloos.slice(0, max).entries()) {
            let iglooSprite = this.iglooSprites[index]

            if (iglooSprite) {
                iglooSprite.show(igloo)
            }
        }
    }

    updateButtons() {
        let upEnabled = this.page > 1
        let downEnabled = this.page < this.maxPage

        this.upButton.input.enabled = upEnabled
        this.downButton.input.enabled = downEnabled

        this.up.alpha = (upEnabled) ? 1 : 0.6
        this.down.alpha = (downEnabled) ? 1 : 0.6
    }

    startSpinner() {
        this.tween.restart()
        this.tween.play()
        this.spinner_1.visible = true
        this.spinner.visible = true
    }

    stopSpinner() {
        this.tween.pause()
        this.spinner.angle = 0
        this.spinner_1.angle = 0
        this.spinner_1.visible = false
        this.spinner.visible = false
    }

    setActiveTab(active) {
        const tabs = [
            { normal: this.igloo_tab, selected: this.igloo_selected_tab },
            { normal: this.igloo_tab_1, selected: this.igloo_selected_tab_1 },
            { normal: this.igloo_tab_2, selected: this.igloo_selected_tab_2 }
        ];

        tabs.forEach((tab, index) => {
            const isActive = index === active;
            tab.normal.visible = !isActive;
            tab.selected.visible = isActive;
        });

        this.activeTab = active
        this.applyActiveTab()
    }

    prepareIglooLists(igloos) {
        const byUsername = (a, b) => a.username.toLowerCase().localeCompare(b.username.toLowerCase())
        const byLikes = (a, b) => (b.likes || 0) - (a.likes || 0)

        this.allIgloos = [...igloos]
        this.everyoneIgloos = [...this.allIgloos].sort(byUsername)

        const buddyIds = new Set(this.world.client.buddies.map(buddy => buddy.id))
        this.friendIgloos = this.allIgloos.filter(igloo => buddyIds.has(igloo.id)).sort(byUsername)
        this.popularIgloos = [...this.allIgloos].sort(byLikes)
    }

    applyActiveTab() {
        const tabLists = [this.popularIgloos, this.friendIgloos, this.everyoneIgloos]
        this.igloos = tabLists[this.activeTab] || []
        this.page = 1

        if (this.visible && this.panel.visible) this.showPage()
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
