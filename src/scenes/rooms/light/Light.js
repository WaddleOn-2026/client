import { Animation, Button, SimpleButton, Zone, MoveTo } from '@components/components';
import RoomScene from '../RoomScene'

/* START OF COMPILED CODE */

export default class Light extends RoomScene {

	constructor() {
		super("Light");

		/** @type {Phaser.GameObjects.Sprite} */
		this.drums;
		/** @type {Phaser.GameObjects.Rectangle} */
		this.drumsZone;
		/** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Sprite|Phaser.GameObjects.Container>} */
		this.sort;


		/* START-USER-CTR-CODE */

		this.roomTriggers = {
            'beach': () => this.triggerRoom(400, 550, 490),
            'beacon': () => this.triggerRoom(411, 350, 810),
        }

        /* END-USER-CTR-CODE */
	}

	/** @returns {void} */
	_preload() {

		this.load.pack("light-pack", "assets/media/rooms/light/light-pack.json");
	}

	/** @returns {void} */
	_create() {

		// bg
		this.add.image(758, 481, "light", "bg");

		// box
		const box = this.add.sprite(123.5, 300, "light", "box0001");

		// box1
		const box1 = this.add.sprite(348, 335, "light", "box10001");

		// box2
		const box2 = this.add.container(622.3649761023644, 478.4537658691406);

		// box2_support
		const box2_support = this.add.image(2.635034133201316, -99.45377069622106, "light", "box2_support");
		box2.add(box2_support);

		// box2_an
		const box2_an = this.add.sprite(7.635034133201316, -173.45377069622106, "light", "box20001");
		box2.add(box2_an);

		// box3
		const box3 = this.add.sprite(74.1553468455786, 904.9248304615503, "light", "box30001");
		box3.setOrigin(0.9576474609932991, 0.6722071179374458);

		// wire
		this.add.image(339, 665, "light", "wire");

		// piano
		const piano = this.add.image(311, 671.1555115640946, "light", "piano");
		piano.setOrigin(0, 0.4188121362835075);

		// microphone
		const microphone = this.add.image(291.5, 633.8498508300862, "light", "microphone");
		microphone.setOrigin(0, 0.7618261941894926);

		// seat
		const seat = this.add.image(708, 642.2379880318193, "light", "seat");
		seat.setOrigin(0, 0.3594091464300802);

		// seat1
		const seat1 = this.add.image(901, 655.2503144560077, "light", "seat");
		seat1.setOrigin(0, 0.35952701601168624);

		// seat2
		const seat2 = this.add.image(931, 739.4526928681523, "light", "seat");
		seat2.setOrigin(0, 0.36145421779192694);

		// seat3
		this.add.image(713, 757, "light", "seat1");

		// seat3_top
		const seat3_top = this.add.image(680, 764.6517421362065, "light", "seat1_top");
		seat3_top.setOrigin(0, 0.5259976432523972);

		// seat4
		this.add.image(918, 856, "light", "seat1");

		// seat4_top
		const seat4_top = this.add.image(885, 862.7289516485661, "light", "seat1_top");
		seat4_top.setOrigin(0, 0.5267544279271184);

		// seat5
		this.add.image(623, 835, "light", "seat2");

		// seat5_top
		const seat5_top = this.add.image(579.5, 850.51513671875, "light", "seat2_top");
		seat5_top.setOrigin(0, 0.6331663031171794);

		// door
		const door = this.add.image(448.5, 395, "light", "door");

		// fence
		const fence = this.add.image(1288.2816174279087, 587.4937048601076, "light", "fence");
		fence.setOrigin(0.9843752760955354, 0.9251323408228406);

		// instruments
		const instruments = this.add.image(1176, 537, "light", "instruments");

		// top
		const top = this.add.sprite(316.5, 61, "light", "top/top0001");

		// lighthouse
		this.add.image(951, 46, "light", "lighthouse");

		// drums
		const drums = this.add.sprite(177.5, 508.7514736197, "light", "drums/drums0001");
		drums.setOrigin(0.5, 0.6761475274219696);

		// drumsZone
		const drumsZone = this.add.rectangle(172, 486, 116, 122);
		drumsZone.fillColor = 1690752;
		drumsZone.fillAlpha = 0.5;

		// catalog
		const catalog = this.add.image(1491, 948, "light", "catalog");
		catalog.setOrigin(1, 1);

		// lists
		const sort = [catalog, drums, piano, microphone, box3, fence, box2, seat2, seat1, seat, seat3_top, seat4_top, seat5_top];

		// box (components)
		const boxAnimation = new Animation(box);
		boxAnimation.key = "box";
		boxAnimation.end = 10;

		// box1 (components)
		const box1Animation = new Animation(box1);
		box1Animation.key = "box1";
		box1Animation.end = 10;

		// box2_an (components)
		const box2_anAnimation = new Animation(box2_an);
		box2_anAnimation.key = "box2";
		box2_anAnimation.end = 10;

		// box3 (components)
		const box3Animation = new Animation(box3);
		box3Animation.key = "box3";
		box3Animation.end = 10;

		// door (components)
		const doorButton = new Button(door);
		doorButton.spriteName = "door";
		doorButton.activeFrame = false;
		doorButton.pixelPerfect = true;
		const doorMoveTo = new MoveTo(door);
		doorMoveTo.x = 470;
		doorMoveTo.y = 494;

		// instruments (components)
		const instrumentsButton = new Button(instruments);
		instrumentsButton.spriteName = "instruments";
		instrumentsButton.callback = () => this.openMusicCatalog();
		instrumentsButton.activeFrame = false;
		instrumentsButton.pixelPerfect = true;

		// top (components)
		const topAnimation = new Animation(top);
		topAnimation.key = "top/top";
		topAnimation.end = 26;
		topAnimation.repeat = 0;
		topAnimation.autoPlay = false;
		topAnimation.onHover = true;
		topAnimation.stopOnOut = false;
		const topSimpleButton = new SimpleButton(top);
		topSimpleButton.callback = () => this.triggerRoom(411, 350, 810);
		topSimpleButton.pixelPerfect = true;

		// drums (components)
		const drumsAnimation = new Animation(drums);
		drumsAnimation.key = "drums/drums";
		drumsAnimation.end = 62;
		drumsAnimation.autoPlay = false;

		// drumsZone (components)
		const drumsZoneZone = new Zone(drumsZone);
		drumsZoneZone.callback = () => this.world.client.sendMove(174, 450);
		drumsZoneZone.useHandCursor = false;

		// catalog (components)
		const catalogButton = new Button(catalog);
		catalogButton.spriteName = "catalog";
		catalogButton.callback = () => this.openMusicCatalog();
		catalogButton.activeFrame = false;
		catalogButton.pixelPerfect = true;

		this.drums = drums;
		this.drumsZone = drumsZone;
		this.sort = sort;

		this.events.emit("scene-awake");
	}


	/* START-USER-CODE */

	create() {
		super.create()

		this.playingPlayers = {};
		this.trackKeys = ["electricGuitarTrack", "acousticGuitarTrack", "bassGuitarTrack", "tubaTrack", "tromboneTrack", "drumTrack"];
		this.drumsNoZoneItems = [10180,180,3080,3048];
		this.trackItems = [[233,338,10338,731,5036,5063,5064,5101,5161,10233,15036,15143,15165],[234,343,730,5029,5104],[729,5066,5067,15017,3014,5150,5160,15066],[293],[5014,5034,15149],[180,10180,335,10335,337,5103,340,10340,3048]];
		this.tracks = this.trackKeys.map((k) => {
			const existingTrack = this.soundManager?.sounds?.[k]
			if (existingTrack) {
				existingTrack.loop(true)
				existingTrack.volume(0)
				if (!existingTrack.playing()) existingTrack.play()
				return existingTrack
			}

			return this.soundManager?.play(k, { loop: true, volume: 0 })
		})
	}

	onDestroy() {
		if (this.trackKeys) {
			for (const key of this.trackKeys) {
				const track = this.soundManager?.sounds?.[key]
				if (track) {
					this.soundManager.remove(track)
				}
			}
		}

		this.tracks = []
		super.onDestroy()
	}

    update() {
		this.playingPlayers = {}

		for (let p of Object.values(this.penguins)) {
			if (p.frame !== 26) continue

			let items = [...new Set(Object.values(p.items.equippedFlat))]
			this.trackItems.some((instrumentItems, i) => {
				if (!instrumentItems.some(id => items.includes(id))) return false

				let track = i + 1
				const canPlayDrumsWithoutZone = this.drumsNoZoneItems.some(id => items.includes(id)) && (items.includes(340) || items.includes(10340))
				if (track === 6 && !canPlayDrumsWithoutZone && !this.drumsZone.getBounds().contains(p.x, p.y)) return false

				this.playingPlayers[p.id] = track
				this.setVolumeTrack(track, 1)

				if (track === 6 && !canPlayDrumsWithoutZone && !this.drums.anims.isPlaying) this.drums.__Animation.play()
				return true
			})
		}

		if (!this.isAnyonePlayingTrack(6)) this.drums.__Animation.stop()
		this.checkAllTracks()
	}

	setVolumeTrack(trackNumber, volume) {
		let track = this.tracks[trackNumber - 1]
		if (track) track.volume(volume)
	}

	isAnyonePlayingTrack(track) {
		return Object.values(this.playingPlayers).includes(track)
	}

	checkAllTracks(){
		let all = true
		for (let i = 1; i <= 6; i++) {
			if (!this.isAnyonePlayingTrack(i)) {
				this.setVolumeTrack(i, 0)
				all = false
			}
		}

		if (all) {
			// TODO: stamp 24
			console.log("Stamp earned: PLAY IT LOUD")
		}
	}

	openMusicCatalog() {
		this.interface.loadWidget('LightCatalog')
	}

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
