import RoomScene from '../RoomScene';
import { Animation, SimpleButton, Button, ShowHint, MoveTo } from '@components/components';

/* START OF COMPILED CODE */

export default class Beacon extends RoomScene {

	constructor() {
		super("Beacon");

		/** @type {Phaser.GameObjects.Image} */
		this.bg;
		/** @type {Phaser.GameObjects.Image} */
		this.light_on;
		/** @type {Phaser.GameObjects.Sprite} */
		this.light_off;
		/** @type {Phaser.GameObjects.Image} */
		this.light_front;
		/** @type {Phaser.GameObjects.Sprite} */
		this.switch_light;
		/** @type {Phaser.GameObjects.Image} */
		this.light_front_on;
		/** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Container>} */
		this.sort;


		/* START-USER-CTR-CODE */

		this.roomTriggers = {
            'light': () => this.triggerRoom(410, 1360, 730),
            'telescope': () => this.openTelescope(),
            'jetpack': () => this.triggerGame(906)
        }

		this.switchMode = 'on';
		this.music = "584"

		/* END-USER-CTR-CODE */
	}

	/** @returns {void} */
	_preload() {

		this.load.pack("beacon-pack", "assets/media/rooms/beacon/beacon-pack.json");
	}

	/** @returns {void} */
	_create() {

		// bg
		const bg = this.add.image(731, 450, "beacon", "bg");

		// fence
		const fence = this.add.image(170.65515078920563, 562.7136840820312, "beacon", "fence");
		fence.setOrigin(0.4489941027028169, 0.33021956598163776);

		// jetpack
		const jetpack = this.add.image(1322, 570.5, "beacon", "jetpack");

		// light
		const light = this.add.container(709.4080313472564, 533.380897754706);

		// light_on
		const light_on = this.add.image(-11.408063346455947, -155.38087123692003, "beacon", "light_on");
		light.add(light_on);

		// light_off
		const light_off = this.add.sprite(-13.408063346455947, -122.38087123692003, "beacon", "light_off/light_off0001");
		light_off.visible = false;
		light.add(light_off);

		// light_front
		const light_front = this.add.image(-11.408063346455947, -146.38087123692003, "beacon", "light_front");
		light_front.visible = false;
		light.add(light_front);

		// switch_light
		const switch_light = this.add.sprite(-233.40806334645595, -44.38087123692003, "beacon", "switch/switch0001");
		light.add(switch_light);

		// light_front_on
		const light_front_on = this.add.image(-10.408063346455947, -108.38087123692003, "beacon", "light_front_on");
		light.add(light_front_on);

		// light_front_top
		const light_front_top = this.add.image(7.591936653544053, -436.38087123692003, "beacon", "light_front_top");
		light.add(light_front_top);

		// telescope
		const telescope = this.add.image(249, 295, "beacon", "telescope");

		// fg
		const fg = this.add.image(40.623130798339844, 870.3776509727397, "beacon", "fg");
		fg.setOrigin(0.015647292313353846, 0.8180850492548262);

		// lists
		const sort = [fg, fence, light];

		// jetpack (components)
		const jetpackButton = new Button(jetpack);
		jetpackButton.spriteName = "jetpack";
		jetpackButton.activeFrame = false;
		const jetpackShowHint = new ShowHint(jetpack);
		jetpackShowHint.text = "jetpack_hint";
		const jetpackMoveTo = new MoveTo(jetpack);
		jetpackMoveTo.x = 1300;
		jetpackMoveTo.y = 620;

		// light_off (components)
		const light_offAnimation = new Animation(light_off);
		light_offAnimation.key = "light_off/light_off";
		light_offAnimation.end = 25;
		light_offAnimation.repeat = 0;
		light_offAnimation.autoPlay = false;

		// switch_light (components)
		const switch_lightSimpleButton = new SimpleButton(switch_light);
		switch_lightSimpleButton.callback = () => this.changeSwitch();
		switch_lightSimpleButton.pixelPerfect = true;

		// telescope (components)
		const telescopeSimpleButton = new SimpleButton(telescope);
		telescopeSimpleButton.callback = () => this.openTelescope();
		telescopeSimpleButton.pixelPerfect = true;

		this.bg = bg;
		this.light_on = light_on;
		this.light_off = light_off;
		this.light_front = light_front;
		this.switch_light = switch_light;
		this.light_front_on = light_front_on;
		this.sort = sort;

		this.events.emit("scene-awake");
	}


	/* START-USER-CODE */

	openTelescope() {
		this.interface.loadWidget("Telescope")
	}

	changeSwitch() {
		const on = this.switchMode !== 'on'

		this.switchMode = on ? 'on' : 'off'
		this.switch_light.play(on ? 'switch_on' : 'switch_off')

		this.light_on.setFrame(on ? 'light_on' : 'light_bottom_off')
		this.light_front_on.setFrame(on ? 'light_front_on' : 'light_front_off')
		this.bg.setFrame(on ? 'bg' : 'bg_off')

		this.light_off.visible = !on
		this.light_front.visible = !on
		on ? this.light_off.__Animation.stop() : this.light_off.__Animation.play()
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */
