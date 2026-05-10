/* START OF COMPILED CODE */

import BaseDynamicWidget from "../../../base/BaseDynamicWidget";
import Interactive from "../../../components/Interactive";
import SimpleButton from "../../../components/SimpleButton";
import BuyButton from "../../prompts/buttons/BuyButton";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class DockCatalog extends BaseDynamicWidget {

	constructor(scene, x, y) {
		super(scene, x ?? 760, y ?? 480);

		// rectangle
		const rectangle = scene.add.rectangle(0, 0, 1520, 960);
		rectangle.isFilled = true;
		rectangle.fillAlpha = 0.4;
		this.add(rectangle);

		// dock
		const dock = scene.add.image(0, 0, "dockcatalog", "dock");
		this.add(dock);

		// coins_txt
		const coins_txt = scene.add.text(-148, 419, "", {});
		coins_txt.text = "Your Coins: 0000000";
		coins_txt.setStyle({ "align": "center", "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "30px", "fontStyle": "bold" });
		this.add(coins_txt);

		// close
		const close = scene.add.image(340, -460, "dockcatalog", "close");
		this.add(close);

		// buyButton
		const buyButton = new BuyButton(scene, 190, 24);
		buyButton.scaleX = 0.79;
		buyButton.scaleY = 0.79;
		this.add(buyButton);

		// buyButton_1
		const buyButton_1 = new BuyButton(scene, 45, 24);
		buyButton_1.scaleX = 0.79;
		buyButton_1.scaleY = 0.79;
		this.add(buyButton_1);

		// rectangle (components)
		new Interactive(rectangle);

		// close (components)
		const closeSimpleButton = new SimpleButton(close);
		closeSimpleButton.callback = () => this.close();
		closeSimpleButton.pixelPerfect = true;

		// buyButton (prefab fields)
		buyButton._itemId = 712;

		// buyButton_1 (prefab fields)
		buyButton_1._itemId = 711;

		/* START-USER-CTR-CODE */

		coins_txt.text = `Your Coins: ${this.world.client.coins}`

		/* END-USER-CTR-CODE */
	}

	/* START-USER-CODE */
	/* END-USER-CODE */
}

/* END OF COMPILED CODE */