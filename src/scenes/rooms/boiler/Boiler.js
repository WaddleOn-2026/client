import RoomScene from '../RoomScene';
import { Animation, Button, SimpleButton, MoveTo, ShowHint, Zone } from '@components/components'

/* START OF COMPILED CODE */

export default class Boiler extends RoomScene {

	constructor() {
		super("Boiler");

		/** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Sprite|Phaser.GameObjects.Container>} */
		this.sort;


		/* START-USER-CTR-CODE */

		this.roomTriggers = {
            'cave': () => this.triggerRoom(806, 328, 646),
            'dance': () => this.triggerRoom(120, 980, 450),
        }

		/* END-USER-CTR-CODE */
	}

	/** @returns {void} */
	_preload() {

		this.load.pack("boiler-pack", "assets/media/rooms/boiler/boiler-pack.json");
	}

	/** @returns {void} */
	_create() {

		// s_mbolo_3
		const s_mbolo_3 = this.add.image(-69.2519365242149, -3.6789086975328473, "boiler", "Símbolo 3");
		s_mbolo_3.setOrigin(0.10418759930231038, 0.05898075062014463);

		// shape_479
		this.add.image(171, 215, "boiler", "Shape 479");

		// symbol_460001
		const symbol_460001 = this.add.sprite(318.74222722369973, 89.19814430140687, "boiler", "Symbol 460001");
		symbol_460001.scaleX = 0.9;
		symbol_460001.scaleY = 0.9;
		symbol_460001.angle = 2;
		symbol_460001.setOrigin(0.36159566044926356, -0.14879926094661464);

		// container_1
		const container_1 = this.add.container(524.820103368474, 162.8620536664591);

		// s_mbolo_5
		const s_mbolo_5 = this.add.image(-36.32210726127437, 139.97743433686117, "boiler", "Símbolo 5");
		s_mbolo_5.setOrigin(0.24763322907883392, 0.8161445464601826);
		container_1.add(s_mbolo_5);

		// symbol_790001
		const symbol_790001 = this.add.sprite(61, 110, "boiler", "Symbol 790001");
		symbol_790001.scaleX = 1.3;
		symbol_790001.scaleY = 1.3;
		symbol_790001.angle = -5;
		symbol_790001.flipX = true;
		container_1.add(symbol_790001);

		// symbol_850001
		const symbol_850001 = this.add.sprite(15, 72, "boiler", "Symbol 850001");
		symbol_850001.scaleX = 1.3;
		symbol_850001.scaleY = 1.3;
		symbol_850001.flipX = true;
		container_1.add(symbol_850001);

		// symbol_707
		const symbol_707 = this.add.image(890.8999053720174, 433.51048785447034, "boiler", "Symbol 707");
		symbol_707.setOrigin(0.5734032486384832, 0.6557593193817957);

		// symbol_115
		const symbol_115 = this.add.image(999, 146, "boiler", "Symbol 115");

		// s_mbolo_4
		this.add.image(718, 705, "boiler", "Símbolo 4");

		// symbol_230
		const symbol_230 = this.add.image(977.6436912067281, 434.0008484397778, "boiler", "Symbol 230");
		symbol_230.angle = 10;
		symbol_230.setOrigin(-0.257055388442242, 0.7368257910377068);
		symbol_230.flipX = true;

		// symbol_18
		const symbol_18 = this.add.image(1475.0572137087727, 759.8747970608039, "boiler", "Symbol 18");
		symbol_18.setOrigin(0.48803745410070193, 0.7401443861444144);

		// button_470004
		const button_470004 = this.add.sprite(995.4899110557647, 440.18268522659287, "boiler", "button 470004");
		button_470004.setOrigin(0.4617789072522428, 1.0693706813928971);

		// rectangle_1
		const rectangle_1 = this.add.rectangle(993, 157, 128, 128);
		rectangle_1.scaleX = 0.9087870054101945;
		rectangle_1.scaleY = 3.8038238885690925;
		rectangle_1.visible = false;
		rectangle_1.isFilled = true;

		// s_mbolo_1
		const s_mbolo_1 = this.add.image(1523.2871280643092, 971.6938591800875, "boiler", "Símbolo 1");
		s_mbolo_1.setOrigin(0.9275387467048519, 0.8739791349454284);

		// button_630001
		const button_630001 = this.add.sprite(1659.0927529238388, 1158.1728914420266, "boiler", "button 630001");
		button_630001.setOrigin(2.771799509623321, 3.3707746863740806);

		// lists
		const sort = [s_mbolo_1, s_mbolo_3, symbol_460001, container_1, symbol_707, symbol_115, symbol_230, symbol_18, button_470004, button_630001];

		// symbol_460001 (components)
		const symbol_460001Button = new Button(symbol_460001);
		symbol_460001Button.spriteName = "Symbol 460001";
		symbol_460001Button.hoverCallback = () => this.soundManager.play('sfx_DoorBoilerOpen');
		symbol_460001Button.hoverOutCallback = () => this.soundManager.play('sfx_DoorBoilerClose');
		symbol_460001Button.activeFrame = false;
		symbol_460001Button.pixelPerfect = true;
		const symbol_460001MoveTo = new MoveTo(symbol_460001);
		symbol_460001MoveTo.x = 340;
		symbol_460001MoveTo.y = 364;

		// symbol_790001 (components)
		const symbol_790001Animation = new Animation(symbol_790001);
		symbol_790001Animation.key = "Symbol 79";
		symbol_790001Animation.end = 36;

		// symbol_850001 (components)
		const symbol_850001Animation = new Animation(symbol_850001);
		symbol_850001Animation.key = "Symbol 85";
		symbol_850001Animation.end = 10;

		// button_470004 (components)
		const button_470004Zone = new Zone(button_470004);
		button_470004Zone.callback = () => this.world.client.sendMove(1000, 379);

		// rectangle_1 (components)
		const rectangle_1MoveTo = new MoveTo(rectangle_1);
		rectangle_1MoveTo.x = 1000;

		// button_630001 (components)
		const button_630001Button = new Button(button_630001);
		button_630001Button.spriteName = "button 630001";
		button_630001Button.activeFrame = false;
		button_630001Button.pixelPerfect = true;

		this.sort = sort;

		this.events.emit("scene-awake");
	}


	/* START-USER-CODE */

	onCabOver() {
		this.cab.play('cab_open')
	}

	onCabOut() {
		this.cab.play('cab_close')
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */
