import BaseContainer from '@scenes/base/BaseContainer'

import { Interactive, Button, SimpleButton } from '@components/components'

/* START OF COMPILED CODE */

export default class NotEnoughCoins extends BaseContainer {

	constructor(scene, x, y) {
		super(scene, x ?? 760, y ?? 480);

		this.visible = false;

		// block
		const block = scene.add.rectangle(0, 0, 1520, 960);
		block.isFilled = true;
		block.fillColor = 0;
		block.fillAlpha = 0.2;
		this.add(block);

		// bg
		const bg = scene.add.image(-92, -2, "notenoughcoins", "bg");
		this.add(bg);

		// blue_button
		const blue_button = scene.add.image(-10, 361, "notenoughcoins", "blue_button");
		this.add(blue_button);

		// games_button
		const games_button = scene.add.image(-146.5, 180.5, "notenoughcoins", "gold_button");
		this.add(games_button);

		// puffle_button
		const puffle_button = scene.add.image(138.5, 180.5, "notenoughcoins", "gold_button");
		this.add(puffle_button);

		// title_text
		const title_text = scene.add.text(-68.5, -293, "", {});
		title_text.text = "Uh-oh!";
		title_text.setStyle({ "fontFamily": "Burbank Small", "fontSize": "44px", "fontStyle": "bold", "stroke": "#232A2C", "strokeThickness": 7, "shadow.color": "#232A2C", "shadow.blur": 6, "shadow.stroke": true, "shadow.fill": true });
		this.add(title_text);

		// description_text
		const description_text = scene.add.text(-186, -229, "", {});
		description_text.text = "You'll need more coins to get this item.";
		description_text.setStyle({ "align": "center", "fontFamily": "Burbank Small", "fontSize": "36px", "stroke": "#232A2C", "strokeThickness": 7, "shadow.color": "#232A2C", "shadow.blur": 6, "shadow.stroke": true, "shadow.fill": true });
		description_text.setLineSpacing(-7);
		description_text.setWordWrapWidth(390);
		this.add(description_text);

		// earn_text
		const earn_text = scene.add.text(-129.5, -92, "", {});
		earn_text.text = "Earn more coins by";
		earn_text.setStyle({ "fontFamily": "Burbank Small", "fontSize": "28px", "fontStyle": "bold", "stroke": "#232A2C", "strokeThickness": 7, "shadow.color": "#232A2C", "shadow.blur": 6, "shadow.stroke": true, "shadow.fill": true });
		this.add(earn_text);

		// games_text
		const games_text = scene.add.text(-226.5, -26, "", {});
		games_text.text = "Playing games";
		games_text.setStyle({ "fontFamily": "Burbank Small", "fontSize": "24px", "fontStyle": "bold", "stroke": "#4E4C2E", "strokeThickness": 5, "shadow.color": "#4E4C2E", "shadow.blur": 6, "shadow.stroke": true, "shadow.fill": true });
		this.add(games_text);

		// puffles_text
		const puffles_text = scene.add.text(27.5, -26, "", {});
		puffles_text.text = "Walking your puffle";
		puffles_text.setStyle({ "fontFamily": "Burbank Small", "fontSize": "24px", "fontStyle": "bold", "stroke": "#4E4C2E", "strokeThickness": 5, "shadow.color": "#4E4C2E", "shadow.blur": 6, "shadow.stroke": true, "shadow.fill": true });
		this.add(puffles_text);

		// games_go_text
		const games_go_text = scene.add.text(-198.5, 164.5, "", {});
		games_go_text.text = "Go There!";
		games_go_text.setStyle({ "color": "#4f2807", "fontFamily": "Burbank Small", "fontSize": "24px", "fontStyle": "bold", "stroke": "", "shadow.color": "" });
		this.add(games_go_text);

		// puffles_go_text
		const puffles_go_text = scene.add.text(86.5, 164.5, "", {});
		puffles_go_text.text = "Go There!";
		puffles_go_text.setStyle({ "color": "#4f2807", "fontFamily": "Burbank Small", "fontSize": "24px", "fontStyle": "bold", "stroke": "", "shadow.color": "" });
		this.add(puffles_go_text);

		// ok_text
		const ok_text = scene.add.text(-30, 342, "", {});
		ok_text.text = "OK";
		ok_text.setStyle({ "fontFamily": "Burbank Small", "fontSize": "28px", "fontStyle": "bold", "stroke": "#094D6A", "strokeThickness": 4, "shadow.color": "#094D6A", "shadow.blur": 7, "shadow.stroke": true, "shadow.fill": true });
		this.add(ok_text);

		// close
		const close = scene.add.image(314, -311, "notenoughcoins", "close");
		this.add(close);

		// block (components)
		new Interactive(block);

		// blue_button (components)
		const blue_buttonButton = new Button(blue_button);
		blue_buttonButton.spriteName = "blue_button";
		blue_buttonButton.callback = () => this.close();

		// games_button (components)
		const games_buttonButton = new Button(games_button);
		games_buttonButton.spriteName = "gold_button";
		games_buttonButton.callback = () => this.enterMap();

		// puffle_button (components)
		const puffle_buttonButton = new Button(puffle_button);
		puffle_buttonButton.spriteName = "gold_button";
		puffle_buttonButton.callback = () => this.enterIgloo();

		// close (components)
		const closeSimpleButton = new SimpleButton(close);
		closeSimpleButton.callback = () => this.close();

		/* START-USER-CTR-CODE */
		/* END-USER-CTR-CODE */
	}

	/* START-USER-CODE */

	show() {
		super.show()
	}

	enterMap() {
		this.world.client.mapLastSection = 'games'
		this.interface.loadWidget('Map')
		this.close()
	}

	enterIgloo() {
		if (this.world.room.id == this.world.client.id) {
            return this.close()
        }

        this.world.client.sendJoinIgloo(this.world.client.id)
		this.close()
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
