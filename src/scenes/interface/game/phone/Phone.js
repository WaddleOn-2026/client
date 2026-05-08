/* START OF COMPILED CODE */

import BaseWidget from "../../../base/BaseWidget";
import DraggableContainer from "../../../components/DraggableContainer";
import SimpleButton from "../../../components/SimpleButton";
import Button from "../../../components/Button";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Phone extends BaseWidget {

    constructor(scene, x, y) {
        super(scene, x ?? 760, y ?? 480);

        // body
        const body = scene.add.image(-2, -1, "main", "phone/body");
        this.add(body);

        // phone_screen
        const phone_screen = scene.add.image(-2.5, 3, "main", "phone/screen");
        this.add(phone_screen);

        // close
        const close = scene.add.image(224.5, -365, "main", "phone/close");
        this.add(close);

        // home
        const home = scene.add.image(-2, 338.5, "main", "phone/home");
        this.add(home);

        // text_1
        const text_1 = scene.add.text(-144, -105, "", {});
        text_1.text = "Feature in\ndevelopment!";
        text_1.setStyle({ "align": "center", "color": "#58DCD5", "fontFamily": "Burbank Small", "fontSize": "45px" });
        this.add(text_1);

        // this (components)
        const thisDraggableContainer = new DraggableContainer(this);
        thisDraggableContainer.handle = body;

        // close (components)
        const closeSimpleButton = new SimpleButton(close);
        closeSimpleButton.callback = () => this.closePhone();

        // home (components)
        const homeButton = new Button(home);
        homeButton.spriteName = "phone/home";
        homeButton.callback = () => this.closePhone();

        /* START-USER-CTR-CODE */
        this.defaultX = this.x
        this.defaultY = this.y
        /* END-USER-CTR-CODE */
    }

    /* START-USER-CODE */

    show() {
        this.scene.tweens.killTweensOf(this)

        this.setScale(0.1)
        this.setPosition(87, 762)

        super.show()

        this.interface.main.phone_button.visible = false
        this.scene.tweens.add({
            targets: this,
            x: this.defaultX,
            y: this.defaultY,
            scaleX: 1,
            scaleY: 1,
            duration: 460,
            ease: 'Back.Out'
        })
    }

    closePhone() {
        this.scene.tweens.killTweensOf(this)

        this.scene.tweens.add({
            targets: this,
            x: 87,
            y: 762,
            scaleX: 0.1,
            scaleY: 0.1,
            duration: 460,
            ease: 'Cubic.In',
            onComplete: () => {
                this.interface.main.phone_button.visible = true
                super.close()
            }
        })
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
