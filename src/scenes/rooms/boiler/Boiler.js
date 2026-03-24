import RoomScene from '../RoomScene';
import { Animation, Button, SimpleButton, MoveTo, ShowHint, Zone } from '@components/components'

/* START OF COMPILED CODE */

export default class Boiler extends RoomScene {

	constructor() {
		super("Boiler");

		/** @type {Phaser.GameObjects.Sprite} */
		this.cab;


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

		// bg
		this.add.image(759, 477, "boiler", "bg");

		// cave
		const cave = this.add.image(590, 364, "boiler", "cave");

		// smoke
		const smoke = this.add.sprite(261, 195, "boiler", "smoke0001");

		// drawers
		const drawers = this.add.container(823.5, 392);

		// cab5
		const cab5 = this.add.image(116, 149.5, "boiler", "cab0001");
		drawers.add(cab5);

		// cab4
		const cab4 = this.add.image(0, 149.5, "boiler", "cab0001");
		drawers.add(cab4);

		// cab3
		const cab3 = this.add.image(119.5, 75, "boiler", "cab0001");
		drawers.add(cab3);

		// cab2
		const cab2 = this.add.image(3, 74.5, "boiler", "cab0001");
		drawers.add(cab2);

		// cab1
		const cab1 = this.add.image(122, 0, "boiler", "cab0001");
		drawers.add(cab1);

		// cab
		const cab = this.add.sprite(6, 0, "boiler", "cab0001");
		drawers.add(cab);

		// archives
		const archives = this.add.image(1428, 854, "boiler", "archives");

		// dance
		const dance = this.add.rectangle(1022, 268, 118, 536);
		dance.isFilled = true;
		dance.fillColor = 65280;
		dance.fillAlpha = 0.5;

		// cave (components)
		const caveButton = new Button(cave);
		caveButton.spriteName = "cave";
		caveButton.activeFrame = false;
		caveButton.pixelPerfect = true;
		const caveMoveTo = new MoveTo(cave);
		caveMoveTo.x = 600;
		caveMoveTo.y = 554;

		// smoke (components)
		const smokeAnimation = new Animation(smoke);
		smokeAnimation.key = "smoke";
		smokeAnimation.end = 5;

		// cab (components)
		const cabSimpleButton = new SimpleButton(cab);
		cabSimpleButton.hoverCallback = () => this.onCabOver();
		cabSimpleButton.hoverOutCallback = () => this.onCabOut();
		cabSimpleButton.pixelPerfect = true;
		const cabShowHint = new ShowHint(cab);
		cabShowHint.text = "archives_hint";
		const cabMoveTo = new MoveTo(cab);
		cabMoveTo.x = 824;
		cabMoveTo.y = 604;

		// archives (components)
		const archivesButton = new Button(archives);
		archivesButton.spriteName = "archives";
		archivesButton.activeFrame = false;
		archivesButton.pixelPerfect = true;

		// dance (components)
		const danceZone = new Zone(dance);
		danceZone.callback = () => this.world.client.sendMove(1042, 560);

		this.cab = cab;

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
