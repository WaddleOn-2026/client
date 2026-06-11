import BaseContainer from '@scenes/base/BaseContainer'
import { Interactive, Button } from '@components/components'

/* START OF COMPILED CODE */

export default class WarningPrompt extends BaseContainer {

    constructor(scene, x, y) {
        super(scene, x ?? 760, y ?? 480);

        this.visible = false;

        // block
        const block = scene.add.rectangle(0, 0, 1520, 960);
        block.isFilled = true;
        block.fillColor = 0;
        block.fillAlpha = 0.4;
        this.add(block);

        // warn_bg
        const warn_bg = scene.add.image(0, 0, "prompt", "warn-bg");
        this.add(warn_bg);

        // error_button
        const error_button = scene.add.image(0, 231, "prompt", "error-button");
        this.add(error_button);

        // text_2
        const text_2 = scene.add.text(-328, 212, "", {});
        text_2.text = "Rules";
        text_2.setStyle({ "align": "center", "fixedWidth": 655, "fontFamily": "Burbank Small", "fontSize": "34px", "fontStyle": "bold" });
        this.add(text_2);

        // warn_icon
        const warn_icon = scene.add.image(0, -196, "prompt", "warn-icon");
        this.add(warn_icon);

        // text_1
        const text_1 = scene.add.text(-328, -80, "", {});
        text_1.text = "Oops! You used a rude or\ninappropiate word.";
        text_1.setStyle({ "align": "center", "fixedWidth": 655, "fontFamily": "Burbank Small", "fontSize": "34px", "fontStyle": "bold" });
        this.add(text_1);

        // text
        const text = scene.add.text(-328, 25, "", {});
        text.text = "If you break a Club Penguin Infinite\nrule again, you may be banned.";
        text.setStyle({ "align": "center", "fixedWidth": 655, "fontFamily": "Burbank Small", "fontSize": "34px" });
        this.add(text);

        // block (components)
        new Interactive(block);

        // error_button (components)
        const error_buttonButton = new Button(error_button);
        error_buttonButton.spriteName = "error-button";
        error_buttonButton.callback = () => this.onRulesClick();

        /* START-USER-CTR-CODE */
        /* END-USER-CTR-CODE */
    }

    /* START-USER-CODE */

    onRulesClick() {
        openRulesOverlay()
        this.close()
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
