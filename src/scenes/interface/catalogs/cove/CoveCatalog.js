/* START OF COMPILED CODE */

import BaseDynamicWidget from "../../../base/BaseDynamicWidget";
import Interactive from "../../../components/Interactive";
import BuyButton from "../../prompts/buttons/BuyButton";
import SimpleButton from "../../../components/SimpleButton";
import Animation from "../../../components/Animation";
import Button from "../../../components/Button";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class CoveCatalog extends BaseDynamicWidget {

	constructor(scene, x, y) {
		super(scene, x ?? 760, y ?? 480);

		/** @type {Phaser.GameObjects.Container} */
		this.secret_container;


		// rectangle_1
		const rectangle_1 = scene.add.rectangle(0, 0, 1520, 960);
		rectangle_1.isFilled = true;
		rectangle_1.fillAlpha = 0.4;
		this.add(rectangle_1);

		// cove
		const cove = scene.add.image(0, 0, "covecatalog", "cove");
		this.add(cove);

		// buyButton
		const buyButton = new BuyButton(scene, 190, 43);
		buyButton.scaleX = 0.79;
		buyButton.scaleY = 0.79;
		this.add(buyButton);

		// buyButton_1
		const buyButton_1 = new BuyButton(scene, 26, 43);
		buyButton_1.scaleX = 0.79;
		buyButton_1.scaleY = 0.79;
		this.add(buyButton_1);

		// close
		const close = scene.add.image(330, -450, "covecatalog", "close");
		this.add(close);

		// secret
		const secret = scene.add.sprite(67, -403, "covecatalog", "secret/secret0001");
		this.add(secret);

		// secret_container
		const secret_container = scene.add.container(-71, -241);
		secret_container.visible = false;
		this.add(secret_container);

		// rectangle
		const rectangle = scene.add.rectangle(71, 241, 1520, 960);
		rectangle.isFilled = true;
		rectangle.fillAlpha = 0.4;
		secret_container.add(rectangle);

		// secret_bg
		const secret_bg = scene.add.image(71, 241, "covecatalog", "secret_bg");
		secret_container.add(secret_bg);

		// buyButton_2
		const buyButton_2 = new BuyButton(scene, 0, 398);
		buyButton_2.scaleX = 0.79;
		buyButton_2.scaleY = 0.79;
		secret_container.add(buyButton_2);

		// secret_button
		const secret_button = scene.add.image(235, 0, "covecatalog", "secret-button");
		secret_container.add(secret_button);

		// coins_txt
		const coins_txt = scene.add.text(-148, 429, "", {});
		coins_txt.text = "Your Coins: 0000000";
		coins_txt.setStyle({ "align": "center", "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "30px", "fontStyle": "bold" });
		this.add(coins_txt);

		// rectangle_1 (components)
		new Interactive(rectangle_1);

		// buyButton (prefab fields)
		buyButton._itemId = 701;

		// buyButton_1 (prefab fields)
		buyButton_1._itemId = 702;

		// close (components)
		const closeSimpleButton = new SimpleButton(close);
		closeSimpleButton.callback = () => this.close();
		closeSimpleButton.pixelPerfect = true;

		// secret (components)
		const secretSimpleButton = new SimpleButton(secret);
		secretSimpleButton.callback = () => this.openSecret();
		const secretAnimation = new Animation(secret);
		secretAnimation.key = "secret/secret";
		secretAnimation.end = 50;
		secretAnimation.autoPlay = false;
		secretAnimation.onHover = true;

		// rectangle (components)
		new Interactive(rectangle);

		// secret_bg (components)
		const secret_bgSimpleButton = new SimpleButton(secret_bg);
		secret_bgSimpleButton.callback = () => this.secret_container.visible = false;
		secret_bgSimpleButton.pixelPerfect = true;

		// buyButton_2 (prefab fields)
		buyButton_2._itemId = 703;

		// secret_button (components)
		const secret_buttonButton = new Button(secret_button);
		secret_buttonButton.spriteName = "secret-button";
		secret_buttonButton.callback = () => this.secret_container.visible = false;
		secret_buttonButton.pixelPerfect = true;

		this.secret_container = secret_container;

		/* START-USER-CTR-CODE */

		coins_txt.text = `Your Coins: ${this.world.client.coins}`

		/* END-USER-CTR-CODE */
	}


	/* START-USER-CODE */

	openSecret() {
		this.soundManager.play("secret")
		this.secret_container.visible = true
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */
