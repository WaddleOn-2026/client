import BookContainer from '@scenes/interface/books/BookContainer'
import { Button, Interactive, SimpleButton, Animation } from '@components/components'
import BuyButton from '@scenes/interface/prompts/buttons/BuyButton'

/* START OF COMPILED CODE */

export default class LightCatalog extends BookContainer {

    constructor(scene, x, y) {
        super(scene, x ?? 0, y ?? 0);

        /** @type {Phaser.GameObjects.Sprite} */
        this.secret;
        /** @type {Phaser.GameObjects.Sprite} */
        this.secret_1;
        /** @type {Phaser.GameObjects.Text} */
        this.coins;
        /** @type {Phaser.GameObjects.Container} */
        this.buttons;
        /** @type {Phaser.GameObjects.Container[]} */
        this.pages;


        // block
        const block = scene.add.rectangle(760, 480, 1520, 960);
        block.isFilled = true;
        block.fillColor = 0;
        block.fillAlpha = 0.2;
        this.add(block);

        // page4
        const page4 = scene.add.container(0, 0);
        page4.visible = false;
        this.add(page4);

        // pages_page0004
        const pages_page0004 = scene.add.image(756, 478, "lightcatalog", "pages/page0004");
        page4.add(pages_page0004);

        // prev_page_1
        const prev_page_1 = scene.add.image(520, 739, "lightcatalog", "prev_page");
        page4.add(prev_page_1);

        // close_2
        const close_2 = scene.add.image(1149, 72, "lightcatalog", "close");
        page4.add(close_2);

        // page3
        const page3 = scene.add.container(0, 0);
        page3.visible = false;
        this.add(page3);

        // pages_page0003
        const pages_page0003 = scene.add.image(756, 478, "lightcatalog", "pages/page0003");
        page3.add(pages_page0003);

        // buyButton_3
        const buyButton_3 = new BuyButton(scene, 313, 204);
        page3.add(buyButton_3);

        // buyButton_4
        const buyButton_4 = new BuyButton(scene, 848, 164);
        page3.add(buyButton_4);

        // buyButton_5
        const buyButton_5 = new BuyButton(scene, 1059, 195);
        page3.add(buyButton_5);

        // buyButton_6
        const buyButton_6 = new BuyButton(scene, 1256, 128);
        page3.add(buyButton_6);

        // buyButton_7
        const buyButton_7 = new BuyButton(scene, 1138, 406);
        page3.add(buyButton_7);

        // buyButton_8
        const buyButton_8 = new BuyButton(scene, 476, 751);
        page3.add(buyButton_8);

        // buyButton_9
        const buyButton_9 = new BuyButton(scene, 1060, 741);
        page3.add(buyButton_9);

        // text_4
        const text_4 = scene.add.text(192, 160, "", {});
        text_4.text = "Blue Electric Bass";
        text_4.setStyle({ "fontFamily": "Burbank Small", "fontSize": "30px", "fontStyle": "bold" });
        page3.add(text_4);

        // text_5
        const text_5 = scene.add.text(771, 120, "", {});
        text_5.text = "Green Keytar";
        text_5.setStyle({ "fontFamily": "Burbank Small", "fontSize": "30px", "fontStyle": "bold" });
        page3.add(text_5);

        // text_6
        const text_6 = scene.add.text(985, 152, "", {});
        text_6.text = "Drumsticks";
        text_6.setStyle({ "fontFamily": "Burbank Small", "fontSize": "30px", "fontStyle": "bold" });
        page3.add(text_6);

        // text_7
        const text_7 = scene.add.text(1181, 88, "", {});
        text_7.text = "Snare Drum";
        text_7.setStyle({ "fontFamily": "Burbank Small", "fontSize": "30px", "fontStyle": "bold" });
        page3.add(text_7);

        // text_8
        const text_8 = scene.add.text(1090, 362, "", {});
        text_8.text = "Trumpet";
        text_8.setStyle({ "fontFamily": "Burbank Small", "fontSize": "30px", "fontStyle": "bold" });
        page3.add(text_8);

        // text_9
        const text_9 = scene.add.text(379, 671, "", {});
        text_9.text = "Orange Double\nNecked Guitar";
        text_9.setStyle({ "fontFamily": "Burbank Small", "fontSize": "30px", "fontStyle": "bold" });
        text_9.setLineSpacing(-3);
        page3.add(text_9);

        // text_10
        const text_10 = scene.add.text(960, 698, "", {});
        text_10.text = "Acoustic Guitar";
        text_10.setStyle({ "fontFamily": "Burbank Small", "fontSize": "30px", "fontStyle": "bold" });
        page3.add(text_10);

        // secret
        const secret = scene.add.sprite(603, 97, "lightcatalog", "secret/secret0001");
        page3.add(secret);

        // page2
        const page2 = scene.add.container(0, 0);
        page2.visible = false;
        this.add(page2);

        // pages_page0002
        const pages_page0002 = scene.add.image(756, 478, "lightcatalog", "pages/page0002");
        page2.add(pages_page0002);

        // buyButton
        const buyButton = new BuyButton(scene, 422, 654);
        page2.add(buyButton);

        // buyButton_1
        const buyButton_1 = new BuyButton(scene, 252, 421);
        page2.add(buyButton_1);

        // buyButton_2
        const buyButton_2 = new BuyButton(scene, 256, 164);
        page2.add(buyButton_2);

        // text_2
        const text_2 = scene.add.text(231, 122, "", {});
        text_2.text = "Tuba";
        text_2.setStyle({ "fontFamily": "Burbank Small", "fontSize": "30px", "fontStyle": "bold" });
        page2.add(text_2);

        // text
        const text = scene.add.text(125, 378, "", {});
        text.text = "Red Electric Guitar";
        text.setStyle({ "fontFamily": "Burbank Small", "fontSize": "30px", "fontStyle": "bold" });
        page2.add(text);

        // text_3
        const text_3 = scene.add.text(287, 612, "", {});
        text_3.text = "Blue Electric Guitar";
        text_3.setStyle({ "fontFamily": "Burbank Small", "fontSize": "30px", "fontStyle": "bold" });
        page2.add(text_3);

        // secret_1
        const secret_1 = scene.add.sprite(477, 129, "lightcatalog", "secret/secret0001");
        page2.add(secret_1);

        // page1
        const page1 = scene.add.container(0, 0);
        this.add(page1);

        // pages_page0001
        const pages_page0001 = scene.add.image(760, 480, "lightcatalog", "pages/page0001");
        page1.add(pages_page0001);

        // title
        const title = scene.add.text(439, 118, "", {});
        title.text = "Music Catalog";
        title.setStyle({ "align": "center", "fixedWidth": 680, "fontFamily": "Burbank Small", "fontSize": "68px", "fontStyle": "bold italic", "shadow.offsetX": 4, "shadow.offsetY": 4, "shadow.color": "#000000", "shadow.stroke": true, "shadow.fill": true });
        page1.add(title);

        // next_page_1
        const next_page_1 = scene.add.image(1059, 736, "lightcatalog", "next_page");
        page1.add(next_page_1);

        // close_1
        const close_1 = scene.add.image(1128, 51, "lightcatalog", "close");
        page1.add(close_1);

        // buttons
        const buttons = scene.add.container(0, 0);
        buttons.visible = false;
        this.add(buttons);

        // next_page
        const next_page = scene.add.image(1381, 735, "lightcatalog", "next_page");
        buttons.add(next_page);

        // prev_page
        const prev_page = scene.add.image(132, 735, "lightcatalog", "prev_page");
        buttons.add(prev_page);

        // text_1
        const text_1 = scene.add.text(808, 865, "", {});
        text_1.angle = -7;
        text_1.text = "Your Coins:";
        text_1.setStyle({ "color": "#312412", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold italic", "shadow.offsetX": 1, "shadow.offsetY": 1, "shadow.color": "#FFFFFF", "shadow.stroke": true, "shadow.fill": true });
        buttons.add(text_1);

        // coins
        const coins = scene.add.text(817, 898, "", {});
        coins.angle = -7;
        coins.text = "1,000,000";
        coins.setStyle({ "color": "#312412", "fixedWidth": 180, "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold italic", "shadow.offsetX": 1, "shadow.offsetY": 1, "shadow.color": "#FFFFFF", "shadow.stroke": true, "shadow.fill": true });
        buttons.add(coins);

        // close
        const close = scene.add.image(1439, 49, "lightcatalog", "close");
        buttons.add(close);

        // lists
        const pages = [page1, page2, page3, page4];

        // block (components)
        new Interactive(block);

        // prev_page_1 (components)
        const prev_page_1Button = new Button(prev_page_1);
        prev_page_1Button.spriteName = "prev_page";
        prev_page_1Button.callback = () => this.prevPage();

        // close_2 (components)
        const close_2SimpleButton = new SimpleButton(close_2);
        close_2SimpleButton.callback = () => this.close();

        // buyButton_3 (prefab fields)
        buyButton_3._itemId = 729;

        // buyButton_4 (prefab fields)
        buyButton_4._itemId = 5066;

        // buyButton_5 (prefab fields)
        buyButton_5._itemId = 340;

        // buyButton_6 (prefab fields)
        buyButton_6._itemId = 180;

        // buyButton_7 (prefab fields)
        buyButton_7._itemId = 5014;

        // buyButton_8 (prefab fields)
        buyButton_8._itemId = 5064;

        // buyButton_9 (prefab fields)
        buyButton_9._itemId = 234;

        // secret (components)
        const secretAnimation = new Animation(secret);
        secretAnimation.key = "secret/secret";
        secretAnimation.end = 50;
        secretAnimation.autoPlay = false;
        secretAnimation.onHover = true;
        const secretSimpleButton = new SimpleButton(secret);
        secretSimpleButton.callback = () => this.interface.prompt.showSecretItem(343);

        // buyButton (prefab fields)
        buyButton._itemId = 5063;

        // buyButton_1 (prefab fields)
        buyButton_1._itemId = 233;

        // buyButton_2 (prefab fields)
        buyButton_2._itemId = 293;

        // secret_1 (components)
        const secret_1Animation = new Animation(secret_1);
        secret_1Animation.key = "secret/secret";
        secret_1Animation.end = 50;
        secret_1Animation.autoPlay = false;
        secret_1Animation.onHover = true;
        const secret_1SimpleButton = new SimpleButton(secret_1);
        secret_1SimpleButton.callback = () => this.interface.prompt.showSecretItem(732);

        // next_page_1 (components)
        const next_page_1Button = new Button(next_page_1);
        next_page_1Button.spriteName = "next_page";
        next_page_1Button.callback = () => this.nextPage();

        // close_1 (components)
        const close_1SimpleButton = new SimpleButton(close_1);
        close_1SimpleButton.callback = () => this.close();

        // next_page (components)
        const next_pageButton = new Button(next_page);
        next_pageButton.spriteName = "next_page";
        next_pageButton.callback = () => this.nextPage();

        // prev_page (components)
        const prev_pageButton = new Button(prev_page);
        prev_pageButton.spriteName = "prev_page";
        prev_pageButton.callback = () => this.prevPage();

        // close (components)
        const closeSimpleButton = new SimpleButton(close);
        closeSimpleButton.callback = () => this.close();

        this.secret = secret;
        this.secret_1 = secret_1;
        this.coins = coins;
        this.buttons = buttons;
        this.pages = pages;

        /* START-USER-CTR-CODE */
        /* END-USER-CTR-CODE */
    }


    /* START-USER-CODE */
    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
