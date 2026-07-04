
// You can write more code here

/* START OF COMPILED CODE */

import BaseDynamicWidget from "../../../base/BaseDynamicWidget";
import Interactive from "../../../components/Interactive";
import Button from "../../../components/Button";
import Animation from "../../../components/Animation";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class EPFRecruitment extends BaseDynamicWidget {

    constructor(scene, x, y) {
        super(scene, x ?? 0, y ?? 0);

        /** @type {Phaser.GameObjects.Container} */
        this.page_no;
        /** @type {Phaser.GameObjects.Container} */
        this.page_yes1;
        /** @type {Phaser.GameObjects.Sprite} */
        this.phone;
        /** @type {Phaser.GameObjects.Image} */
        this.phone_button;
        /** @type {Phaser.GameObjects.Image} */
        this.phone_epf_button;
        /** @type {Phaser.GameObjects.Container} */
        this.page_yes;
        /** @type {Phaser.GameObjects.Container} */
        this.page1;


        // block
        const block = scene.add.rectangle(0, 0, 1520, 960);
        block.setOrigin(0, 0);
        block.isFilled = true;
        block.fillColor = 0;
        block.fillAlpha = 0.2;
        this.add(block);

        // page_no
        const page_no = scene.add.container(317, 606);
        page_no.name = "page_no";
        page_no.visible = false;
        this.add(page_no);

        // director_3
        const director_3 = scene.add.image(0, 193, "epfrecruitment", "director");
        page_no.add(director_3);

        // bubble_3
        const bubble_3 = scene.add.image(603, 160, "epfrecruitment", "bubble");
        page_no.add(bubble_3);

        // title_3
        const title_3 = scene.add.text(197, 0, "", {});
        title_3.text = "The Director";
        title_3.setStyle({ "fontFamily": "Burbank Small", "fontSize": "30px" });
        page_no.add(title_3);

        // text_3
        const text_3 = scene.add.text(203.5, 69.5, "", {});
        text_3.text = "Very well. Carry on.\nIf you change your mind, give us a call.";
        text_3.setStyle({ "color": "#333333", "fontFamily": "Burbank Small", "fontSize": "30px" });
        text_3.setLineSpacing(5);
        page_no.add(text_3);

        // button_ok_1
        const button_ok_1 = scene.add.image(1003, 280.5, "epfrecruitment", "button");
        page_no.add(button_ok_1);

        // ok_1
        const ok_1 = scene.add.text(987, 269, "", {});
        ok_1.text = "OK";
        ok_1.setStyle({ "color": "#3A504C", "fontFamily": "Burbank Small", "fontSize": "24px", "fontStyle": "bold" });
        ok_1.setLineSpacing(5);
        page_no.add(ok_1);

        // page_yes1
        const page_yes1 = scene.add.container(317, 606);
        page_yes1.visible = false;
        this.add(page_yes1);

        // director_2
        const director_2 = scene.add.image(0, 193, "epfrecruitment", "director");
        page_yes1.add(director_2);

        // bubble_2
        const bubble_2 = scene.add.image(603, 160, "epfrecruitment", "bubble");
        page_yes1.add(bubble_2);

        // title_2
        const title_2 = scene.add.text(197, 0, "", {});
        title_2.text = "The Director";
        title_2.setStyle({ "fontFamily": "Burbank Small", "fontSize": "30px" });
        page_yes1.add(title_2);

        // text_2
        const text_2 = scene.add.text(203.5, 69.5, "", {});
        text_2.text = "We look forward to working with you, agent.\nEnter the Command Room to hone your skills.\nAnd good luck.";
        text_2.setStyle({ "color": "#333333", "fontFamily": "Burbank Small", "fontSize": "30px" });
        text_2.setLineSpacing(5);
        page_yes1.add(text_2);

        // phone_1
        const phone_1 = scene.add.image(324, 134, "epfrecruitment", "phone/phone0050");
        page_yes1.add(phone_1);

        // button_ok
        const button_ok = scene.add.image(1003, 280.5, "epfrecruitment", "button");
        page_yes1.add(button_ok);

        // ok
        const ok = scene.add.text(987, 269, "", {});
        ok.text = "OK";
        ok.setStyle({ "color": "#3A504C", "fontFamily": "Burbank Small", "fontSize": "24px", "fontStyle": "bold" });
        ok.setLineSpacing(5);
        page_yes1.add(ok);

        // page_yes
        const page_yes = scene.add.container(317, 606);
        page_yes.visible = false;
        this.add(page_yes);

        // director_1
        const director_1 = scene.add.image(0, 193, "epfrecruitment", "director");
        page_yes.add(director_1);

        // bubble_1
        const bubble_1 = scene.add.image(603, 160, "epfrecruitment", "bubble");
        page_yes.add(bubble_1);

        // title_1
        const title_1 = scene.add.text(197, 0, "", {});
        title_1.text = "The Director";
        title_1.setStyle({ "fontFamily": "Burbank Small", "fontSize": "30px" });
        page_yes.add(title_1);

        // text_1
        const text_1 = scene.add.text(203.5, 69.5, "", {});
        text_1.text = "Welcome to the Elite Penguin Force Agent (Skibidi).\nHere's your spy phone - your most important tool.\nKeep it on you to receive your orders.";
        text_1.setStyle({ "color": "#333333", "fontFamily": "Burbank Small", "fontSize": "30px" });
        text_1.setLineSpacing(5);
        page_yes.add(text_1);

        // phone
        const phone = scene.add.sprite(324, 134, "epfrecruitment", "phone/phone0001");
        phone.visible = false;
        page_yes.add(phone);

        // phone_button
        const phone_button = scene.add.image(955.5, 280.5, "epfrecruitment", "phone_button");
        page_yes.add(phone_button);

        // phone_epf_button
        const phone_epf_button = scene.add.image(865, 257.5, "epfrecruitment", "phone_epf_button");
        page_yes.add(phone_epf_button);

        // yes_1
        const yes_1 = scene.add.text(910, 270, "", {});
        yes_1.text = "Add phone";
        yes_1.setStyle({ "color": "#3A504C", "fontFamily": "Burbank Small", "fontSize": "24px", "fontStyle": "bold" });
        yes_1.setLineSpacing(5);
        page_yes.add(yes_1);

        // page1
        const page1 = scene.add.container(317, 606);
        this.add(page1);

        // director
        const director = scene.add.image(0, 193, "epfrecruitment", "director");
        page1.add(director);

        // bubble
        const bubble = scene.add.image(603, 160, "epfrecruitment", "bubble");
        page1.add(bubble);

        // button_yes
        const button_yes = scene.add.image(1003, 280.5, "epfrecruitment", "button");
        page1.add(button_yes);

        // button_no
        const button_no = scene.add.image(825, 280.5, "epfrecruitment", "button");
        page1.add(button_no);

        // no
        const no = scene.add.text(810, 269, "", {});
        no.text = "No";
        no.setStyle({ "color": "#3A504C", "fontFamily": "Burbank Small", "fontSize": "24px", "fontStyle": "bold" });
        no.setLineSpacing(5);
        page1.add(no);

        // yes
        const yes = scene.add.text(984, 269, "", {});
        yes.text = "Yes";
        yes.setStyle({ "color": "#3A504C", "fontFamily": "Burbank Small", "fontSize": "24px", "fontStyle": "bold" });
        yes.setLineSpacing(5);
        page1.add(yes);

        // title
        const title = scene.add.text(197, 0, "", {});
        title.text = "The Director";
        title.setStyle({ "fontFamily": "Burbank Small", "fontSize": "30px" });
        page1.add(title);

        // text
        const text = scene.add.text(203.5, 69.5, "", {});
        text.text = "Skibidi, the island needs you.\nBecome an agent and help protect Club Penguin Infinite.\nWill you take up the challenge?";
        text.setStyle({ "color": "#333333", "fontFamily": "Burbank Small", "fontSize": "30px" });
        text.setLineSpacing(5);
        page1.add(text);

        // block (components)
        new Interactive(block);

        // button_ok_1 (components)
        const button_ok_1Button = new Button(button_ok_1);
        button_ok_1Button.spriteName = "button";
        button_ok_1Button.callback = () => this.finishNoButton();

        // button_ok (components)
        const button_okButton = new Button(button_ok);
        button_okButton.spriteName = "button";
        button_okButton.callback = () => this.finishButton();

        // phone (components)
        const phoneAnimation = new Animation(phone);
        phoneAnimation.key = "phone/phone";
        phoneAnimation.end = 50;
        phoneAnimation.repeat = 0;
        phoneAnimation.autoPlay = false;

        // phone_button (components)
        const phone_buttonButton = new Button(phone_button);
        phone_buttonButton.spriteName = "phone_button";
        phone_buttonButton.hoverCallback = () => this.phone_epf_button.setFrame('phone_epf_button-hover');
        phone_buttonButton.hoverOutCallback = () => this.phone_epf_button.setFrame('phone_epf_button');
        phone_buttonButton.callback = () => this.phoneButton();

        // button_yes (components)
        const button_yesButton = new Button(button_yes);
        button_yesButton.spriteName = "button";
        button_yesButton.callback = () => this.nextYesPage();

        // button_no (components)
        const button_noButton = new Button(button_no);
        button_noButton.spriteName = "button";
        button_noButton.callback = () => this.pageNo();

        this.page_no = page_no;
        this.page_yes1 = page_yes1;
        this.phone = phone;
        this.phone_button = phone_button;
        this.phone_epf_button = phone_epf_button;
        this.page_yes = page_yes;
        this.page1 = page1;

        /* START-USER-CTR-CODE */

        const displayName = this.world.client.penguin.displayName || this.world.client.penguin.username
        text.text = `${displayName}, the island needs you.\nBecome an agent and help protect Club Penguin Infinite.\nWill you take up the challenge?`
        text_1.text = `Welcome to the Elite Penguin Force Agent (${displayName}).\nHere's your spy phone - your most important tool.\nKeep it on you to receive your orders.`

        /* END-USER-CTR-CODE */
    }


    /* START-USER-CODE */

    pageNo() {
        this.page1.visible = false
        this.page_no.visible = true
    }

    finishNoButton() {
        this.close()

        if (this.world.room?.key === 'AgentLobbyMulti') {
            this.world.room.time.delayedCall(0, () => this.world.room.onEPFRecruitmentDeclined?.())
        }
    }

    nextYesPage() {
        this.page1.visible = false
        this.page_yes.visible = true
    }

    phoneButton() {
        this.phone_epf_button.visible = false
        this.phone.visible = true
        this.phone.__Animation.play()
        this.phone_button.removeInteractive()

        this.phone.on('animationcomplete', () => {
            this.page_yes.visible = false
            this.page_yes1.visible = true
        });
    }

    finishButton() {
        this.world.client.agentStatus = true
        this.world.network.send('set_agent_status', { agentStatus: true })
        this.interface.main?.showPhone()

        this.close()

        if (this.world.room?.key === 'AgentLobbyMulti') {
            this.world.room.time.delayedCall(0, () => this.world.room.onEPFRecruitmentAccepted?.())
        }
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
