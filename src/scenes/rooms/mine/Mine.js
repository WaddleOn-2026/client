import RoomScene from '../RoomScene'
import { Animation, MoveTo, Zone, ShowHint } from '@components/components'

/* START OF COMPILED CODE */

export default class Mine extends RoomScene {

	constructor() {
		super("Mine");

		/** @type {Phaser.GameObjects.Sprite} */
		this.cart;
		/** @type {Phaser.GameObjects.Image} */
		this.rescue;
		/** @type {Phaser.GameObjects.Image} */
		this.table;
		/** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Container|Phaser.GameObjects.Sprite>} */
		this.sort;


		/* START-USER-CTR-CODE */

		this.roomTriggers = {
            'cave': () => this.triggerRoom(806, 1290, 680),
			'shack': () => this.triggerRoom(807, 940, 470),
			'cavemine': () => this.interface.prompt.showWindow('Feature under development.', 'single'), //this.triggerRoom(813, 220, 660),
            'cart': () => this.triggerGame(905),
            'rescue': () => this.triggerGame(928)
        }

		/* END-USER-CTR-CODE */
	}

	/** @returns {void} */
	_preload() {

		this.load.pack("mine-pack", "assets/media/rooms/mine/mine-pack.json");
	}

	/** @returns {void} */
	_create() {

		// bg
		this.add.image(766, 480, "mine", "bg");

		// cart
		const cart = this.add.sprite(1376.5, 322, "mine", "cart/cart0001");
		cart.visible = false;

		// cart_back
		const cart_back = this.add.image(1154.5, 381.5001240703548, "mine", "cart_back");
		cart_back.setOrigin(0.5, 0.8818187598474574);

		// cart_front
		const cart_front = this.add.image(1162, 435.6824326401675, "mine", "cart_front");
		cart_front.setOrigin(0.5, 0.5898648757199361);

		// shack_hover
		const shack_hover = this.add.image(832, 209.5, "mine", "shack-hover");
		shack_hover.visible = false;

		// shack_top
		this.add.image(790.5, 190, "mine", "shack_top");

		// rescue
		const rescue = this.add.image(491, 190, "mine", "rescue");

		// table_puffle
		const table_puffle = this.add.container(481.31028929713665, 359.3920455158509);

		// table
		const table = this.add.image(14.189710702863351, 6.607954484149104, "mine", "table");
		table_puffle.add(table);

		// puffle_back
		const puffle_back = this.add.image(-119.31028929713665, 59.607954484149104, "mine", "puffle_back");
		table_puffle.add(puffle_back);

		// puffle
		const puffle = this.add.sprite(361.5, 395, "mine", "puffle/puffle0001");

		// puffle_front
		const puffle_front = this.add.image(363, 429.9642956646957, "mine", "puffle_front");
		puffle_front.setOrigin(0.5, 0.44047638558226915);

		// cave_hover
		const cave_hover = this.add.image(148, 351.7, "mine", "cave-hover");
		cave_hover.visible = false;

		// rock6
		const rock6 = this.add.image(280, 490.1726628590908, "mine", "rock6");
		rock6.setOrigin(0.5, 0.6048728743933196);

		// kit
		const kit = this.add.image(349.5, 506.6900429766955, "mine", "kit");
		kit.setOrigin(0.5, 0.47190030382379916);

		// rock5
		const rock5 = this.add.image(396.5, 537.8915441368069, "mine", "rock5");
		rock5.setOrigin(0.5, 0.30560661801551814);

		// rock4
		const rock4 = this.add.image(436, 562.7688833126457, "mine", "rock4");
		rock4.setOrigin(0.5, 0.09614260429662422);

		// cartsurfer_front
		const cartsurfer_front = this.add.image(743.4248298738062, 515.7291870117188, "mine", "cartsurfer_front");
		cartsurfer_front.setOrigin(-0.1935159971906954, 0.8591158382834307);

		// cavemine
		const cavemine = this.add.container(801.98876953125, 607.6275634765625);

		// exit_cavemine
		const exit_cavemine = this.add.image(427.5112366531514, 52.87241442706818, "mine", "exit_cavemine");
		cavemine.add(exit_cavemine);

		// cavemine_hover
		const cavemine_hover = this.add.image(484.01123046875, 153.8, "mine", "cavemine-hover");
		cavemine_hover.visible = false;
		cavemine.add(cavemine_hover);

		// rock3
		const rock3 = this.add.image(969.3868408203125, 811.0453361581525, "mine", "rock3");
		rock3.setOrigin(0.49616761671237414, 0.22808328102082345);

		// rock
		const rock = this.add.image(329, 781.221649313606, "mine", "rock");
		rock.setOrigin(0.5, 0.12638512194262858);

		// rock1
		this.add.image(420.5, 796, "mine", "rock1");

		// rock2
		const rock2 = this.add.image(490, 835.6787797634291, "mine", "rock2");
		rock2.setOrigin(0.5, 0.35341470053971696);

		// fg_top
		const fg_top = this.add.image(324.03413125637417, 570.8735961914062, "mine", "fg_top");
		fg_top.setOrigin(0.5252429498596134, 0.8465238049233557);

		// rock7
		const rock7 = this.add.image(85, 620, "mine", "rock7");

		// fg
		const fg = this.add.image(1542.5, 992, "mine", "fg");
		fg.setOrigin(1, 1);

		// rescue_hit
		const rescue_hit = this.add.polygon(480, 224, "115.60536282988156 379.72517779346435 36.10998789670995 346.3407825814037 3.0729489634438494 311.4970305814745 2.4805733295624464 34.16096499248468 236.78030511060282 -6.398301488434981 281.0654915390328 222.79560204585508 294.81836606466015 291.6083541915781 290.52240817035977 311.44271309631074");
		rescue_hit.isFilled = true;
		rescue_hit.fillColor = 1690752;
		rescue_hit.fillAlpha = 0.5;

		// cave_hit
		const cave_hit = this.add.polygon(141, 352, "-1.242480960172017 349.3212278575993 17.409341997778824 172.9003980668757 99.48168311876485 -25.680258918186183 176.27073498740037 -24.74678646586912 222.9389254460802 142.73289338995772 221.85009993139718 313.0074778053542 93.26300492375267 385.8888842614253");
		cave_hit.isFilled = true;
		cave_hit.fillColor = 1690752;
		cave_hit.fillAlpha = 0.5;

		// shack_hit
		const shack_hit = this.add.polygon(792, 180, "40.25291105431813 232.87440790535223 52.07629826931969 32.5424547072673 297.56944289127676 33.923764358191676 308.6289199353673 233.81771047168547");
		shack_hit.isFilled = true;
		shack_hit.fillColor = 1690752;
		shack_hit.fillAlpha = 0.5;

		// cart_hit
		const cart_hit = this.add.polygon(1231.9070862489443, 317.5556842953791, "53.17884977137402 324.90152538195605 -11.243712871253052 43.15737890288466 443.64526343710475 50.284965250900626 460.3018759315402 416.4585198001188");
		cart_hit.setOrigin(0.44254435404484255, 0.852411666477234);
		cart_hit.isFilled = true;
		cart_hit.fillColor = 1690752;
		cart_hit.fillAlpha = 0.5;

		// cavemine_hit
		const cavemine_hit = this.add.polygon(1501, 717, "-184.72092690512716 285.25880061196614 119.69713663889047 80.19359679132316 358.4903303501517 35.218725713143925 294.50980576179137 456.8290956923648 105.09891091832998 458.34412344214525");
		cavemine_hit.isFilled = true;
		cavemine_hit.fillColor = 1690752;
		cavemine_hit.fillAlpha = 0.5;

		// lists
		const sort = [fg, table, table_puffle, puffle, puffle_front, rock4, rock5, kit, rock6, fg_top, rock7, rock, rock2, rock3, cart_front, cart_back, cavemine, cartsurfer_front];

		// cart (components)
		const cartAnimation = new Animation(cart);
		cartAnimation.key = "cart/cart";
		cartAnimation.end = 7;
		cartAnimation.repeat = 0;
		cartAnimation.autoPlay = false;

		// puffle (components)
		const puffleAnimation = new Animation(puffle);
		puffleAnimation.key = "puffle/puffle";
		puffleAnimation.end = 67;

		// rescue_hit (components)
		const rescue_hitZone = new Zone(rescue_hit);
		rescue_hitZone.hoverCallback = () => this.onRescueHover();
		rescue_hitZone.hoverOutCallback = () => this.onRescueOut();
		rescue_hitZone.isPolygon = true;
		const rescue_hitShowHint = new ShowHint(rescue_hit);
		rescue_hitShowHint.text = "rescue_hint";
		const rescue_hitMoveTo = new MoveTo(rescue_hit);
		rescue_hitMoveTo.x = 540;
		rescue_hitMoveTo.y = 400;

		// cave_hit (components)
		const cave_hitZone = new Zone(cave_hit);
		cave_hitZone.hoverCallback = () => this.onAssetHover(cave_hover);
		cave_hitZone.hoverOutCallback = () => this.onAssetOut(cave_hover);
		cave_hitZone.isPolygon = true;
		const cave_hitMoveTo = new MoveTo(cave_hit);
		cave_hitMoveTo.x = 190;
		cave_hitMoveTo.y = 510;

		// shack_hit (components)
		const shack_hitZone = new Zone(shack_hit);
		shack_hitZone.hoverCallback = () => this.onAssetHover(shack_hover);
		shack_hitZone.hoverOutCallback = () => this.onAssetOut(shack_hover);
		shack_hitZone.isPolygon = true;
		const shack_hitMoveTo = new MoveTo(shack_hit);
		shack_hitMoveTo.x = 790;
		shack_hitMoveTo.y = 320;

		// cart_hit (components)
		const cart_hitZone = new Zone(cart_hit);
		cart_hitZone.hoverCallback = () => this.onCartHover();
		cart_hitZone.hoverOutCallback = () => this.onCartOut();
		cart_hitZone.isPolygon = true;
		const cart_hitShowHint = new ShowHint(cart_hit);
		cart_hitShowHint.text = "cart_hint";
		const cart_hitMoveTo = new MoveTo(cart_hit);
		cart_hitMoveTo.x = 1260;
		cart_hitMoveTo.y = 460;

		// cavemine_hit (components)
		const cavemine_hitZone = new Zone(cavemine_hit);
		cavemine_hitZone.hoverCallback = () => this.onAssetHover(cavemine_hover);
		cavemine_hitZone.hoverOutCallback = () => this.onAssetOut(cavemine_hover);
		cavemine_hitZone.isPolygon = true;
		const cavemine_hitMoveTo = new MoveTo(cavemine_hit);
		cavemine_hitMoveTo.x = 1290;
		cavemine_hitMoveTo.y = 742;

		this.cart = cart;
		this.rescue = rescue;
		this.table = table;
		this.sort = sort;

		this.events.emit("scene-awake");
	}


	/* START-USER-CODE */

	onCartHover() {
		this.cart.visible = true
		this.cart.__Animation.play()
	}

	onCartOut() {
		this.cart.visible = false
		this.cart.__Animation.stop()
	}

	onRescueHover() {
		this.rescue.setFrame('rescue-hover')
		this.table.setFrame('table-hover')
	}

	onRescueOut() {
		this.rescue.setFrame('rescue')
		this.table.setFrame('table')
	}

	onAssetHover(asset) {
		asset.visible = true;
	}

	onAssetOut(asset) {
		asset.visible = false;
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */
