import BaseContainer from '@scenes/base/BaseContainer'

import { Button, Interactive, ShowHint } from '@components/components'


/* START OF COMPILED CODE */

export default class IglooItem extends BaseContainer {

    constructor(scene, x, y) {
        super(scene, x ?? 760, y ?? 480);

        /** @type {Phaser.GameObjects.Image} */
        this.icon;
        /** @type {Phaser.GameObjects.Text} */
        this.username;
        /** @type {Phaser.GameObjects.Text} */
        this.likes;


        // buddy_item
        const buddy_item = scene.add.image(0, 0, "map", "igloo/user_button");
        this.add(buddy_item);

        // igloo_best_friend
        const igloo_best_friend = scene.add.image(-165, -27, "map", "igloo/best_friend");
        igloo_best_friend.visible = false;
        this.add(igloo_best_friend);

        // icon
        const icon = scene.add.image(-139, -1, "map", "igloo/everyone");
        this.add(icon);

        // igloo_lock
        const igloo_lock = scene.add.image(146.5, 0, "map", "igloo/lock");
        igloo_lock.visible = false;
        this.add(igloo_lock);

        // username
        const username = scene.add.text(29, -9, "", {});
        username.setOrigin(0.5, 0.5);
        username.text = "Penguin1234";
        username.setStyle({ "color": "#4283C0", "fixedWidth": 270, "fontFamily": "Burbank Small", "fontSize": "25.4px", "fontStyle": "bold" });
        this.add(username);

        // likes_txt
        const likes_txt = scene.add.text(29, 14, "", {});
        likes_txt.setOrigin(0.5, 0.5);
        likes_txt.text = "Likes";
        likes_txt.setStyle({ "color": "#1F5380", "fixedWidth": 270, "fontFamily": "Burbank Small", "fontSize": "17.2px" });
        this.add(likes_txt);

        // likes
        const likes = scene.add.text(77, 14.5, "", {});
        likes.setOrigin(0.5, 0.5);
        likes.text = "0";
        likes.setStyle({ "color": "#1F5380", "fixedWidth": 270, "fontFamily": "Burbank Small", "fontSize": "17.2px", "fontStyle": "bold" });
        this.add(likes);

        // buddy_item (components)
        const buddy_itemButton = new Button(buddy_item);
        buddy_itemButton.spriteName = "igloo/user_button";
        buddy_itemButton.callback = () => this.onClick();

        this.icon = icon;
        this.username = username;
        this.likes = likes;

        /* START-USER-CTR-CODE */

        this.id

        /* END-USER-CTR-CODE */
    }


    /* START-USER-CODE */

    setItem(igloo) {
        if (!igloo) {
            return this.clearItem()
        }

        this.visible = true
        this.id = igloo.id
        this.username.text = igloo.username
        this.likes.text = igloo.likes ?? '0'

        let texture;
        if (igloo.id === this.world.client.id) {
            texture = 'igloo/star'
        } else if (this.world.isBuddy(igloo.id)) {
            texture = 'igloo/friends'
        } else {
            texture = 'igloo/everyone'
        }

        this.icon.setFrame(texture)
    }

    clearItem() {
        this.visible = false
        this.id = null
        this.username.text = ''
        this.likes.text = ''
        this.icon.setFrame('igloo/everyone')
    }

    onClick() {
        if (this.id) {
            if (this.world.room.id == this.id) {
                const map = this.interface.widgets.getWidget('Map')
                if (map) {
                    map.close()
                }

                return
            }

            this.world.client.sendJoinIgloo(this.id)
        }
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
