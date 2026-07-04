import { Animation, Button, SimpleButton, Zone, MoveTo, ShowHint } from '@components/components'
import RoomScene from '../RoomScene'

/* START OF COMPILED CODE */

export default class Pizza extends RoomScene {

	constructor() {
		super("Pizza");

		/** @type {Phaser.GameObjects.Sprite} */
		this.care;
		/** @type {Phaser.GameObjects.Sprite} */
		this.care_overlay;
		/** @type {Phaser.GameObjects.Sprite} */
		this.spout;
		/** @type {Phaser.GameObjects.Sprite} */
		this.spout_overlay;
		/** @type {Phaser.GameObjects.Sprite} */
		this.flying_pizza;
		/** @type {Phaser.GameObjects.Sprite} */
		this.register;
		/** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Container>} */
		this.sort;


		/* START-USER-CTR-CODE */

        this.roomTriggers = {
            'plaza': () => this.triggerRoom(300, 1270, 600),
            'pizzatron': () => this.triggerGame(910),
            'care': () => this.interface.prompt.showWindow('Feature under development.', 'single')
        }

		this.music = 'Charlie_s_Here'

        /* END-USER-CTR-CODE */
	}

	/** @returns {void} */
	_preload() {

		this.load.pack("pizza-pack", "assets/media/rooms/pizza/pizza-pack.json");
	}

	/** @returns {void} */
	_create() {

		// bg
		this.add.image(684.5, 480, "pizza", "bg");

		// care
		const care = this.add.sprite(1122, 235.5, "pizza", "care/care0001");

		// care_overlay
		const care_overlay = this.add.sprite(1122, 235.5, "pizza", "care/care0001");
		care_overlay.visible = false;
		care_overlay.alpha = 0.15;
		care_overlay.alphaTopLeft = 0.15;
		care_overlay.alphaTopRight = 0.15;
		care_overlay.alphaBottomLeft = 0.15;
		care_overlay.alphaBottomRight = 0.15;
		care_overlay.tintFill = true;
		care_overlay.tintTopLeft = 16777190;
		care_overlay.tintTopRight = 16777190;
		care_overlay.tintBottomLeft = 16777190;
		care_overlay.tintBottomRight = 16777190;

		// spout
		const spout = this.add.sprite(1191.5, 380.5, "pizza", "spout/spout0001");

		// spout_overlay
		const spout_overlay = this.add.sprite(1191.5, 380.5, "pizza", "spout/spout0001");
		spout_overlay.visible = false;
		spout_overlay.alpha = 0.15;
		spout_overlay.alphaTopLeft = 0.15;
		spout_overlay.alphaTopRight = 0.15;
		spout_overlay.alphaBottomLeft = 0.15;
		spout_overlay.alphaBottomRight = 0.15;
		spout_overlay.tintFill = true;
		spout_overlay.tintTopLeft = 16777190;
		spout_overlay.tintTopRight = 16777190;
		spout_overlay.tintBottomLeft = 16777190;
		spout_overlay.tintBottomRight = 16777190;

		// flying_pizza
		const flying_pizza = this.add.sprite(1276, 201, "pizza", "flying_pizza/flying_pizza0001");

		// care_hit
		const care_hit = this.add.polygon(1122, 336, "-15.781753507584938 225.68602531231522 -6.024861374029513 -43.199281301068226 27.602737202399567 -102.95834171620282 262.8373232086831 -103.96059413407369 325.8198033127859 -57.32541798523607 333.5387107527674 210.90534702349748 242.07592547134914 280.75326833298993 12.181641786335717 256.4454081225039");
		care_hit.isFilled = true;
		care_hit.fillColor = 1690752;
		care_hit.fillAlpha = 0.5;

		// plaza
		const plaza = this.add.image(758.5, 182.5, "pizza", "plaza");

		// pizzatron
		const pizzatron = this.add.image(335, 223, "pizza", "pizzatron");

		// kitchen_sign
		this.add.image(319, 92.5, "pizza", "kitchen_sign");

		// bg_top
		this.add.image(780, 315.5, "pizza", "bg_top");

		// counter
		const counter = this.add.image(536.736328125, 342.39326086626767, "pizza", "counter");
		counter.setOrigin(0.4744103799339154, 0.7747132674262517);

		// fence
		const fence = this.add.image(935.5928955078125, 343.0638699160457, "pizza", "fence");
		fence.setOrigin(1.0023819327928043, 0.8486652197981803);

		// seat3
		const seat3 = this.add.image(901.172119140625, 590.9996948242188, "pizza", "seat3");
		seat3.setOrigin(0.49693571452814495, 0.43864849302209724);

		// seat4
		const seat4 = this.add.image(1025, 478.09355048985185, "pizza", "seat4");
		seat4.setOrigin(0.5, 0.4456923811351899);

		// table2
		const table2 = this.add.image(1039, 630.2025460373151, "pizza", "table2");
		table2.setOrigin(0.5, 0.7511776817298954);

		// seat1
		const seat1 = this.add.image(669, 457.08709927980306, "pizza", "seat1");
		seat1.setOrigin(0.5, 0.43580650799508946);

		// seat2
		const seat2 = this.add.image(813.29345703125, 419.7937276738901, "pizza", "seat2");
		seat2.setOrigin(0.49793483533265087, 0.44290427096152396);

		// table1
		const table1 = this.add.image(757, 572.0905441920972, "pizza", "table1");
		table1.setOrigin(0.5, 0.7667868081503476);

		// microphone
		const microphone = this.add.image(1313.5, 546, "pizza", "microphone");

		// piano
		const piano = this.add.image(1373, 428.07596112969276, "pizza", "piano");
		piano.setOrigin(0.5, 0.8525747032193288);

		// seat5
		const seat5 = this.add.image(1278, 441.2780203492165, "pizza", "seat5");
		seat5.setOrigin(0.5, 0.09704060698740856);

		// cable
		const cable = this.add.image(1459.2607421875, 562.9763025966669, "pizza", "cable");
		cable.setOrigin(0.5266776092290097, 0.3608600010358137);

		// piano_top
		const piano_top = this.add.image(1356.5, 589.0844116210938, "pizza", "piano_top");
		piano_top.setOrigin(0.5, 0.8941017275077608);

		// table
		const table = this.add.container(363.8219909667969, 443.4971792214378);

		// table_asset
		const table_asset = this.add.image(0.17800626849913215, 29.50280896541858, "pizza", "table");
		table.add(table_asset);

		// register
		const register = this.add.sprite(-18.821993731500868, -104.49719103458142, "pizza", "cash/cash0001");
		table.add(register);

		// seat
		const seat = this.add.image(497, 410.01648244986114, "pizza", "seat");
		seat.setOrigin(0.5, 0.10210177135787518);

		// seat6
		const seat6 = this.add.image(500, 494.61068855888533, "pizza", "seat");
		seat6.setOrigin(0.5, 0.11757930348010708);

		// table_top
		const table_top = this.add.image(323.5, 570.3386740826743, "pizza", "table_top");
		table_top.setOrigin(0.5, 0.6368073924050502);

		// seats
		const seats = this.add.image(705.5, 791.5489931747186, "pizza", "seats");
		seats.setOrigin(0.5, 0.7288506174351177);

		// fg
		const fg = this.add.image(1595, 974, "pizza", "fg");
		fg.setOrigin(1, 1);

		// sit_hits
		const sit_hits = this.add.container(443, 322);

		// sit_hit
		const sit_hit = this.add.ellipse(54, 111, 72, 64);
		sit_hit.isFilled = true;
		sit_hit.fillColor = 1690752;
		sit_hit.fillAlpha = 0.5;
		sit_hits.add(sit_hit);

		// sit_hit_1
		const sit_hit_1 = this.add.ellipse(57, 193, 72, 64);
		sit_hit_1.isFilled = true;
		sit_hit_1.fillColor = 1690752;
		sit_hit_1.fillAlpha = 0.5;
		sit_hits.add(sit_hit_1);

		// sit_hit_2
		const sit_hit_2 = this.add.ellipse(0, 269, 72, 64);
		sit_hit_2.isFilled = true;
		sit_hit_2.fillColor = 1690752;
		sit_hit_2.fillAlpha = 0.5;
		sit_hits.add(sit_hit_2);

		// sit_hit_3
		const sit_hit_3 = this.add.ellipse(836, 143, 72, 64);
		sit_hit_3.isFilled = true;
		sit_hit_3.fillColor = 1690752;
		sit_hit_3.fillAlpha = 0.5;
		sit_hits.add(sit_hit_3);

		// sit_hit_4
		const sit_hit_4 = this.add.ellipse(230, 167, 80, 68);
		sit_hit_4.isFilled = true;
		sit_hit_4.fillColor = 1690752;
		sit_hit_4.fillAlpha = 0.5;
		sit_hits.add(sit_hit_4);

		// sit_hit_5
		const sit_hit_5 = this.add.ellipse(366, 125, 80, 68);
		sit_hit_5.isFilled = true;
		sit_hit_5.fillColor = 1690752;
		sit_hit_5.fillAlpha = 0.5;
		sit_hits.add(sit_hit_5);

		// sit_hit_6
		const sit_hit_6 = this.add.ellipse(466, 295, 80, 68);
		sit_hit_6.isFilled = true;
		sit_hit_6.fillColor = 1690752;
		sit_hit_6.fillAlpha = 0.5;
		sit_hits.add(sit_hit_6);

		// sit_hit_7
		const sit_hit_7 = this.add.ellipse(584, 189, 80, 68);
		sit_hit_7.isFilled = true;
		sit_hit_7.fillColor = 1690752;
		sit_hit_7.fillAlpha = 0.5;
		sit_hits.add(sit_hit_7);

		// sit_hit_8
		const sit_hit_8 = this.add.rectangle(57, 0, 80, 64);
		sit_hit_8.isFilled = true;
		sit_hit_8.fillColor = 1690752;
		sit_hit_8.fillAlpha = 0.5;
		sit_hits.add(sit_hit_8);

		// lists
		const sort = [fg, seats, table, seat6, seat, table_top, piano_top, cable, seat5, microphone, piano, table1, seat2, seat1, table2, seat4, seat3, fence, counter];

		// care (components)
		const careAnimation = new Animation(care);
		careAnimation.key = "care/care";
		careAnimation.end = 10;

		// care_overlay (components)
		const care_overlayAnimation = new Animation(care_overlay);
		care_overlayAnimation.key = "care/care";
		care_overlayAnimation.end = 10;

		// spout (components)
		const spoutAnimation = new Animation(spout);
		spoutAnimation.key = "spout";
		spoutAnimation.end = 11;
		spoutAnimation.repeat = 0;
		spoutAnimation.autoPlay = false;

		// spout_overlay (components)
		const spout_overlayAnimation = new Animation(spout_overlay);
		spout_overlayAnimation.key = "spout";
		spout_overlayAnimation.end = 11;
		spout_overlayAnimation.repeat = 0;
		spout_overlayAnimation.autoPlay = false;

		// flying_pizza (components)
		const flying_pizzaAnimation = new Animation(flying_pizza);
		flying_pizzaAnimation.key = "flying_pizza/flying_pizza";
		flying_pizzaAnimation.end = 61;
		flying_pizzaAnimation.repeat = 0;
		flying_pizzaAnimation.autoPlay = false;

		// care_hit (components)
		const care_hitZone = new Zone(care_hit);
		care_hitZone.hoverCallback = () => this.onMachineOver();
		care_hitZone.hoverOutCallback = () => this.onMachineOut();
		care_hitZone.isPolygon = true;
		const care_hitMoveTo = new MoveTo(care_hit);
		care_hitMoveTo.x = 976;
		care_hitMoveTo.y = 356;

		// plaza (components)
		const plazaButton = new Button(plaza);
		plazaButton.spriteName = "plaza";
		plazaButton.activeFrame = false;
		const plazaMoveTo = new MoveTo(plaza);
		plazaMoveTo.x = 760;
		plazaMoveTo.y = 310;

		// pizzatron (components)
		const pizzatronButton = new Button(pizzatron);
		pizzatronButton.spriteName = "pizzatron";
		pizzatronButton.activeFrame = false;
		const pizzatronShowHint = new ShowHint(pizzatron);
		pizzatronShowHint.text = "pizzatron_hint";
		const pizzatronMoveTo = new MoveTo(pizzatron);
		pizzatronMoveTo.x = 330;
		pizzatronMoveTo.y = 310;

		// register (components)
		const registerSimpleButton = new SimpleButton(register);
		registerSimpleButton.hoverCallback = () => this.onRegisterOver();
		registerSimpleButton.pixelPerfect = true;
		registerSimpleButton.useHandCursor = false;

		// sit_hit (components)
		const sit_hitZone = new Zone(sit_hit);
		sit_hitZone.callback = () => this.world.client.sendMove(494, 426);
		sit_hitZone.useHandCursor = false;

		// sit_hit_1 (components)
		const sit_hit_1Zone = new Zone(sit_hit_1);
		sit_hit_1Zone.callback = () => this.world.client.sendMove(498, 510);
		sit_hit_1Zone.useHandCursor = false;

		// sit_hit_2 (components)
		const sit_hit_2Zone = new Zone(sit_hit_2);
		sit_hit_2Zone.callback = () => this.world.client.sendMove(438, 586);
		sit_hit_2Zone.useHandCursor = false;

		// sit_hit_3 (components)
		const sit_hit_3Zone = new Zone(sit_hit_3);
		sit_hit_3Zone.callback = () => this.world.client.sendMove(1280, 456);
		sit_hit_3Zone.useHandCursor = false;

		// sit_hit_4 (components)
		const sit_hit_4Zone = new Zone(sit_hit_4);
		sit_hit_4Zone.callback = () => this.world.client.sendMove(670, 480);
		sit_hit_4Zone.useHandCursor = false;

		// sit_hit_5 (components)
		const sit_hit_5Zone = new Zone(sit_hit_5);
		sit_hit_5Zone.callback = () => this.world.client.sendMove(810, 444);
		sit_hit_5Zone.useHandCursor = false;

		// sit_hit_6 (components)
		const sit_hit_6Zone = new Zone(sit_hit_6);
		sit_hit_6Zone.callback = () => this.world.client.sendMove(912, 612);
		sit_hit_6Zone.useHandCursor = false;

		// sit_hit_7 (components)
		const sit_hit_7Zone = new Zone(sit_hit_7);
		sit_hit_7Zone.callback = () => this.world.client.sendMove(1028, 506);
		sit_hit_7Zone.useHandCursor = false;

		// sit_hit_8 (components)
		const sit_hit_8Zone = new Zone(sit_hit_8);
		sit_hit_8Zone.callback = () => this.world.client.sendMove(492, 312);
		sit_hit_8Zone.useHandCursor = false;

		this.care = care;
		this.care_overlay = care_overlay;
		this.spout = spout;
		this.spout_overlay = spout_overlay;
		this.flying_pizza = flying_pizza;
		this.register = register;
		this.sort = sort;

		this.events.emit("scene-awake");
	}


	/* START-USER-CODE */

    onMachineOver() {
        this.care_overlay.visible = true;
        this.spout_overlay.visible = true;
    }

    onMachineOut() {
        this.care_overlay.visible = false;
        this.spout_overlay.visible = false;
    }

    onRegisterOver() {
        const frame = parseInt(this.register.frame.name.slice(-4))

        if(frame === 18) {
            this.register.play('register_out');
        } else {
            this.register.play('register_in');
        }
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
