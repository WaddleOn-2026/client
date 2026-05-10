/* START OF COMPILED CODE */

import BaseDynamicWidget from "../../../base/BaseDynamicWidget";
import Interactive from "../../../components/Interactive";
import BuyButton from "../../prompts/buttons/BuyButton";
import SimpleButton from "../../../components/SimpleButton";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class MtnCatalog extends BaseDynamicWidget {

    constructor(scene, x, y) {
        super(scene, x ?? 760, y ?? 480);

        // rectangle
        const rectangle = scene.add.rectangle(0, 0, 1520, 960);
        rectangle.isFilled = true;
        rectangle.fillAlpha = 0.4;
        this.add(rectangle);

        // mtn
        const mtn = scene.add.image(0, 0, "mtncatalog", "mtn");
        this.add(mtn);

        // buyButton
        const buyButton = new BuyButton(scene, 198, 63);
        buyButton.scaleX = 0.79;
        buyButton.scaleY = 0.79;
        this.add(buyButton);

        // buyButton_1
        const buyButton_1 = new BuyButton(scene, -123, 126);
        buyButton_1.scaleX = 0.79;
        buyButton_1.scaleY = 0.79;
        this.add(buyButton_1);

        // buyButton_2
        const buyButton_2 = new BuyButton(scene, 53, 303);
        buyButton_2.scaleX = 0.79;
        buyButton_2.scaleY = 0.79;
        this.add(buyButton_2);

        // close
        const close = scene.add.image(335, -460, "mtncatalog", "close");
        this.add(close);

        // coins_txt
        const coins_txt = scene.add.text(-159, 418, "", {});
        coins_txt.text = "Your Coins: 0000000";
        coins_txt.setStyle({ "align": "center", "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "30px", "fontStyle": "bold" });
        this.add(coins_txt);

        // rectangle (components)
        new Interactive(rectangle);

        // buyButton (prefab fields)
        buyButton._itemId = 5021;

        // buyButton_1 (prefab fields)
        buyButton_1._itemId = 5047;

        // buyButton_2 (prefab fields)
        buyButton_2._itemId = 5046;

        // close (components)
        const closeSimpleButton = new SimpleButton(close);
        closeSimpleButton.callback = () => this.close();
        closeSimpleButton.pixelPerfect = true;

        /* START-USER-CTR-CODE */

        coins_txt.text = `Your Coins: ${this.world.client.coins}`

        /* END-USER-CTR-CODE */
    }

    /* START-USER-CODE */
    /* END-USER-CODE */
}

/* END OF COMPILED CODE */