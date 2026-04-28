import { Animation, SimpleButton, MoveTo, Zone, Button } from '@components/components'
import RoomScene from '../RoomScene'

/* START OF COMPILED CODE */

export default class AgentLobbyMulti extends RoomScene {

	constructor() {
		super("AgentLobbyMulti");

		/** @type {Phaser.GameObjects.Sprite} */
		this.dot;
		/** @type {Phaser.GameObjects.Sprite} */
		this.dot_1;
		/** @type {Phaser.GameObjects.Sprite} */
		this.dot_2;
		/** @type {Phaser.GameObjects.Sprite} */
		this.dot_3;
		/** @type {Phaser.GameObjects.Sprite} */
		this.dot_4;
		/** @type {Phaser.GameObjects.Sprite} */
		this.dot_5;
		/** @type {Phaser.GameObjects.Sprite} */
		this.dot_6;
		/** @type {Phaser.GameObjects.Sprite} */
		this.dot_7;
		/** @type {Phaser.GameObjects.Sprite} */
		this.dot_8;
		/** @type {Phaser.GameObjects.Sprite} */
		this.dot_9;
		/** @type {Phaser.GameObjects.Sprite} */
		this.dot_10;
		/** @type {Phaser.GameObjects.Sprite} */
		this.dot_11;
		/** @type {Phaser.GameObjects.Sprite} */
		this.dot_12;
		/** @type {Phaser.GameObjects.Sprite} */
		this.dot_13;
		/** @type {Phaser.GameObjects.Sprite} */
		this.phone3_middle;
		/** @type {Phaser.GameObjects.Sprite} */
		this.phone3_middle_overlay;
		/** @type {Phaser.GameObjects.Sprite} */
		this.phone3_top;
		/** @type {Phaser.GameObjects.Sprite} */
		this.wall;
		/** @type {Phaser.GameObjects.Sprite} */
		this.phone1;
		/** @type {Phaser.GameObjects.Text} */
		this.phone_text;
		/** @type {Phaser.GameObjects.Image} */
		this.phone1_overlay;
		/** @type {Phaser.GameObjects.Sprite} */
		this.phone2;
		/** @type {Phaser.GameObjects.Sprite} */
		this.phone;
		/** @type {Phaser.GameObjects.Sprite} */
		this.phone_overlay;
		/** @type {Phaser.GameObjects.Image} */
		this.hourHand;
		/** @type {Phaser.GameObjects.Image} */
		this.minuteHand;
		/** @type {Phaser.GameObjects.Sprite} */
		this.tv;
		/** @type {Phaser.GameObjects.Polygon} */
		this.phone_hit;
		/** @type {Phaser.GameObjects.Polygon} */
		this.epf_hit;
		/** @type {Array<Phaser.GameObjects.Container|Phaser.GameObjects.Image>} */
		this.sort;


		/* START-USER-CTR-CODE */
		this.roomTriggers = {
            'village': () => this.triggerRoom(200, 1140, 610),
			'phone': () => !this.isEPFAgent ? this.phoneTrigger() : null,
			'agentcom': () => this.isEPFAgent ? this.triggerRoom(323, 1260, 380) : null
        }

		this.tvClick = 0;

		this.phoneState = 'idle';
		this.phonePendingClose = false;

		this.EPFisOpening = false;
		this.EPFisFirstOpening = false;
		this.EPFisFirstOpeningDone = false;
		this.EPFisClosing = false;
		this.EPFisHovering = false;
		/* END-USER-CTR-CODE */
	}

	/** @returns {void} */
	_preload() {

		this.load.pack("agentlobbymulti-pack", "assets/media/rooms/agentlobbymulti/agentlobbymulti-pack.json");
	}

	/** @returns {void} */
	_create() {

		// phone3_back
		this.add.image(760.5, 171.5, "agentlobbymulti", "phone3_back");

		// dots
		const dots = this.add.container(610, 147);

		// dot
		const dot = this.add.sprite(0, 4, "agentlobbymulti", "dot/dot0001");
		dots.add(dot);

		// dot_1
		const dot_1 = this.add.sprite(25, 9, "agentlobbymulti", "dot/dot0001");
		dots.add(dot_1);

		// dot_2
		const dot_2 = this.add.sprite(50, 12, "agentlobbymulti", "dot/dot0001");
		dots.add(dot_2);

		// dot_3
		const dot_3 = this.add.sprite(75, 14, "agentlobbymulti", "dot/dot0001");
		dots.add(dot_3);

		// dot_4
		const dot_4 = this.add.sprite(100, 16, "agentlobbymulti", "dot/dot0001");
		dots.add(dot_4);

		// dot_5
		const dot_5 = this.add.sprite(125, 17, "agentlobbymulti", "dot/dot0001");
		dots.add(dot_5);

		// dot_6
		const dot_6 = this.add.sprite(150, 18, "agentlobbymulti", "dot/dot0001");
		dots.add(dot_6);

		// dot_7
		const dot_7 = this.add.sprite(175, 17, "agentlobbymulti", "dot/dot0001");
		dots.add(dot_7);

		// dot_8
		const dot_8 = this.add.sprite(200, 16, "agentlobbymulti", "dot/dot0001");
		dots.add(dot_8);

		// dot_9
		const dot_9 = this.add.sprite(225, 14, "agentlobbymulti", "dot/dot0001");
		dots.add(dot_9);

		// dot_10
		const dot_10 = this.add.sprite(250, 12, "agentlobbymulti", "dot/dot0001");
		dots.add(dot_10);

		// dot_11
		const dot_11 = this.add.sprite(275, 9, "agentlobbymulti", "dot/dot0001");
		dots.add(dot_11);

		// dot_12
		const dot_12 = this.add.sprite(300, 4, "agentlobbymulti", "dot/dot0001");
		dots.add(dot_12);

		// dot_13
		const dot_13 = this.add.sprite(325, -1, "agentlobbymulti", "dot/dot0001");
		dots.add(dot_13);

		// water
		const water = this.add.sprite(760, 166, "agentlobbymulti", "water/water0001");

		// phone3_middle
		const phone3_middle = this.add.sprite(761, 174, "agentlobbymulti", "phone3_middle/phone3_middle0001");

		// phone3_middle_overlay
		const phone3_middle_overlay = this.add.sprite(761, 174, "agentlobbymulti", "phone3_middle_overlay/phone3_middle_overlay0001");

		// phone3_top
		const phone3_top = this.add.sprite(760.5, 105.8, "agentlobbymulti", "phone3_top/phone3_top0001");

		// wall
		const wall = this.add.sprite(1083, 100, "agentlobbymulti", "wall/wall0001");

		// bg
		this.add.image(755, 480, "agentlobbymulti", "bg");

		// phone1
		const phone1 = this.add.sprite(1076, 273, "agentlobbymulti", "phone1/phone10001");

		// phone_text
		const phone_text = this.add.text(1054, 165, "", {});
		phone_text.text = "PHONE";
		phone_text.setStyle({ "color": "#585A3F", "fontFamily": "Burbank Big Regular", "fontSize": "26px", "fontStyle": "bold" });

		// phone1_overlay
		const phone1_overlay = this.add.image(1076, 273, "agentlobbymulti", "phone1/phone10001");
		phone1_overlay.visible = false;
		phone1_overlay.alpha = 0.15;
		phone1_overlay.alphaTopLeft = 0.15;
		phone1_overlay.alphaTopRight = 0.15;
		phone1_overlay.alphaBottomLeft = 0.15;
		phone1_overlay.alphaBottomRight = 0.15;
		phone1_overlay.tintFill = true;
		phone1_overlay.tintTopLeft = 16777190;
		phone1_overlay.tintTopRight = 16777190;
		phone1_overlay.tintBottomLeft = 16777190;
		phone1_overlay.tintBottomRight = 16777190;

		// phone2
		const phone2 = this.add.sprite(761.5, 270, "agentlobbymulti", "phone2/phone20001");

		// phone
		const phone = this.add.sprite(1121, 267, "agentlobbymulti", "phone/phone0001");

		// phone_overlay
		const phone_overlay = this.add.sprite(1121, 267, "agentlobbymulti", "phone/phone0001");
		phone_overlay.visible = false;
		phone_overlay.alpha = 0.15;
		phone_overlay.alphaTopLeft = 0.15;
		phone_overlay.alphaTopRight = 0.15;
		phone_overlay.alphaBottomLeft = 0.15;
		phone_overlay.alphaBottomRight = 0.15;
		phone_overlay.tintFill = true;
		phone_overlay.tintTopLeft = 16777190;
		phone_overlay.tintTopRight = 16777190;
		phone_overlay.tintBottomLeft = 16777190;
		phone_overlay.tintBottomRight = 16777190;

		// stairs
		const stairs = this.add.container(260.518310546875, 400.66873419639984);

		// exit
		const exit = this.add.image(-152.51829648818148, -72.66871429177473, "agentlobbymulti", "exit");
		stairs.add(exit);

		// exit_front
		const exit_front = this.add.image(5.981703511818523, -40.668714291774734, "agentlobbymulti", "exit_front");
		stairs.add(exit_front);

		// fish
		const fish = this.add.container(487.6095305743785, 714.2042846679688);

		// fish_back
		const fish_back = this.add.image(-2.109530574378482, -59.20425841500776, "agentlobbymulti", "fish_back");
		fish.add(fish_back);

		// fish_anim
		const fish_anim = this.add.sprite(-1.109530574378482, -86.20425841500776, "agentlobbymulti", "fish/fish0001");
		fish.add(fish_anim);

		// fish_front
		const fish_front = this.add.image(-7.609530574378482, -103.20425841500776, "agentlobbymulti", "fish_front");
		fish.add(fish_front);

		// table
		const table = this.add.image(260, 667.2177804699862, "agentlobbymulti", "table");
		table.setOrigin(0.5, 0.30276676397565266);

		// fence
		const fence = this.add.image(145.5, 555.7936409692933, "agentlobbymulti", "fence");
		fence.setOrigin(0.5, 0.8612387544967752);

		// plant
		const plant = this.add.image(158, 612.2258264356726, "agentlobbymulti", "plant");
		plant.setOrigin(0.5, 0.8633485630619213);

		// coffee
		const coffee = this.add.image(10.5, 632.57276854743, "agentlobbymulti", "coffee");
		coffee.setOrigin(0.5, 0.6865613293732444);

		// seat
		const seat = this.add.image(1379.5, 447.12048062379006, "agentlobbymulti", "seat");
		seat.setOrigin(0.5, 0.5489186773764793);

		// seat_top
		const seat_top = this.add.image(1436, 511.18954803153724, "agentlobbymulti", "seat_top");
		seat_top.setOrigin(0.5, 0.9197840503958925);

		// desk1
		const desk1 = this.add.image(1172.5, 489.82055166010326, "agentlobbymulti", "desk1");
		desk1.setOrigin(0.5, 0.5768560444461966);

		// desk1_top
		const desk1_top = this.add.image(1345, 556.5, "agentlobbymulti", "desk1_top");

		// seat8_top
		const seat8_top = this.add.image(1161.5, 572.9527222830113, "agentlobbymulti", "seat8_top");
		seat8_top.setOrigin(0.5, 0.0902948014296469);

		// seat8
		const seat8 = this.add.image(1125, 607.833334452406, "agentlobbymulti", "seat8");
		seat8.setOrigin(0.5, 0.5523416311516701);

		// seat1
		const seat1 = this.add.image(611.5, 356.7908108880471, "agentlobbymulti", "seat1");
		seat1.setOrigin(0.5, 0.4484238701786839);

		// seat2
		const seat2 = this.add.image(767.5, 370.4019468753411, "agentlobbymulti", "seat2");
		seat2.setOrigin(0.5, 0.4553584268479515);

		// desk
		const desk = this.add.image(515.5, 389.3242763306175, "agentlobbymulti", "desk");
		desk.setOrigin(0.5, 0.5493682662031298);

		// desk_top
		const desk_top = this.add.image(736, 458.1626358394139, "agentlobbymulti", "desk_top");
		desk_top.setOrigin(0.5, 0.651250933667943);

		// seat3
		const seat3 = this.add.image(682, 687.559059666942, "agentlobbymulti", "seat3");
		seat3.setOrigin(0.5, 0.3550287573085678);

		// seat4
		const seat4 = this.add.image(752, 756.5, "agentlobbymulti", "seat4");

		// seat5
		const seat5 = this.add.image(853.5, 689.0979912709336, "agentlobbymulti", "seat5");
		seat5.setOrigin(0.5, 0.35940554020727417);

		// seat7
		const seat7 = this.add.image(1190.5, 697.2063561769298, "agentlobbymulti", "seat7");
		seat7.setOrigin(0.5, 0.36060814209105513);

		// seat6
		const seat6 = this.add.image(1118, 734.8198886848644, "agentlobbymulti", "seat6");
		seat6.setOrigin(0.5, 0.4222892128185289);

		// workers
		const workers = this.add.container(762.1880058613922, 729.246290888335);

		// workers_back
		const workers_back = this.add.image(137.8119558838813, -21.746301014917435, "agentlobbymulti", "workers");
		workers.add(workers_back);

		// eyes
		const eyes = this.add.sprite(647.8119558838813, -67.24630101491744, "agentlobbymulti", "puffle/eyes0001");
		workers.add(eyes);

		// puffle_clock
		const puffle_clock = this.add.image(627.8119558838813, -28.246301014917435, "agentlobbymulti", "puffle/clock");
		workers.add(puffle_clock);

		// hourHand
		const hourHand = this.add.image(627.8119558838813, -29.246301014917435, "agentlobbymulti", "puffle/hourHand0001");
		workers.add(hourHand);

		// minuteHand
		const minuteHand = this.add.image(627.5, -29.5, "agentlobbymulti", "puffle/minuteHand0001");
		workers.add(minuteHand);

		// clock_point
		const clock_point = this.add.image(627.8119558838813, -29.246301014917435, "agentlobbymulti", "puffle/clock_point");
		workers.add(clock_point);

		// foreground
		const foreground = this.add.container(1648.4980364225573, 982.498035377313);

		// fg
		const fg = this.add.image(-885.4980391969136, -502.49802542892087, "agentlobbymulti", "fg");
		foreground.add(fg);

		// tv
		const tv = this.add.sprite(-1180.9980391969136, -852.4980254289209, "agentlobbymulti", "tv/tv-island");
		foreground.add(tv);

		// tv_front
		const tv_front = this.add.image(-1169.4980391969136, -894.4980254289209, "agentlobbymulti", "tv/tv-front");
		foreground.add(tv_front);

		// seats_hit
		const seats_hit = this.add.container(604, 385);

		// seat_hitbox
		const seat_hitbox = this.add.ellipse(66, 327, 90, 60);
		seat_hitbox.isFilled = true;
		seat_hitbox.fillColor = 1690752;
		seat_hitbox.fillAlpha = 0.5;
		seats_hit.add(seat_hitbox);

		// seat_hitbox_1
		const seat_hitbox_1 = this.add.ellipse(150, 389, 90, 60);
		seat_hitbox_1.isFilled = true;
		seat_hitbox_1.fillColor = 1690752;
		seat_hitbox_1.fillAlpha = 0.5;
		seats_hit.add(seat_hitbox_1);

		// seat_hitbox_2
		const seat_hitbox_2 = this.add.ellipse(257, 333, 90, 60);
		seat_hitbox_2.isFilled = true;
		seat_hitbox_2.fillColor = 1690752;
		seat_hitbox_2.fillAlpha = 0.5;
		seats_hit.add(seat_hitbox_2);

		// seat_hitbox_3
		const seat_hitbox_3 = this.add.ellipse(512, 375, 90, 60);
		seat_hitbox_3.isFilled = true;
		seat_hitbox_3.fillColor = 1690752;
		seat_hitbox_3.fillAlpha = 0.5;
		seats_hit.add(seat_hitbox_3);

		// seat_hitbox_4
		const seat_hitbox_4 = this.add.ellipse(602, 337, 90, 60);
		seat_hitbox_4.isFilled = true;
		seat_hitbox_4.fillColor = 1690752;
		seat_hitbox_4.fillAlpha = 0.5;
		seats_hit.add(seat_hitbox_4);

		// seat_hitbox_5
		const seat_hitbox_5 = this.add.ellipse(552, 212, 100, 60);
		seat_hitbox_5.isFilled = true;
		seat_hitbox_5.fillColor = 1690752;
		seat_hitbox_5.fillAlpha = 0.5;
		seats_hit.add(seat_hitbox_5);

		// seat_hitbox_6
		const seat_hitbox_6 = this.add.ellipse(510, 127, 100, 60);
		seat_hitbox_6.isFilled = true;
		seat_hitbox_6.fillColor = 1690752;
		seat_hitbox_6.fillAlpha = 0.5;
		seats_hit.add(seat_hitbox_6);

		// seat_hitbox_7
		const seat_hitbox_7 = this.add.ellipse(0, 0, 80, 60);
		seat_hitbox_7.isFilled = true;
		seat_hitbox_7.fillColor = 1690752;
		seat_hitbox_7.fillAlpha = 0.5;
		seats_hit.add(seat_hitbox_7);

		// seat_hitbox_8
		const seat_hitbox_8 = this.add.ellipse(160, 13, 80, 60);
		seat_hitbox_8.isFilled = true;
		seat_hitbox_8.fillColor = 1690752;
		seat_hitbox_8.fillAlpha = 0.5;
		seats_hit.add(seat_hitbox_8);

		// seat_hitbox_9
		const seat_hitbox_9 = this.add.ellipse(754, 98, 120, 60);
		seat_hitbox_9.isFilled = true;
		seat_hitbox_9.fillColor = 1690752;
		seat_hitbox_9.fillAlpha = 0.5;
		seats_hit.add(seat_hitbox_9);

		// phone_hit
		const phone_hit = this.add.polygon(1088, 401, "9.727104101992154 195.33573308679564 -12.494299542670433 159.06641223963516 -5.147681751012101 21.796650473290356 -5.161925614922609 -93.92172289441586 32.371608921987814 -94.28926708098825 32.85557790465731 -100.73875136818904 40.51434049570838 -108.39751395923989 48.17310308675923 -126.13359574904203 97.20036499820594 -127.10781854446425 106.62155443951605 -124.5212246772418 109.04011104721639 -119.28101869389118 111.05557488696644 -107.18823565538978 117.14630445194592 -102.97254549808721 118.31124471006746 -98.72328752843876 119.30452676960948 -93.08069320879557 135.31134229228127 -92.72098948918497 170.371997556295 -77.02415499964118 169.23027804754662 -40.48578406904642 165.99559840678813 -39.98771149533911 165.20915963361568 15.377307694390652 162.55041280963843 79.40315685959376 159.46851557975089 141.53159321938563 154.99244232311958 188.81810649268678");
		phone_hit.isFilled = true;
		phone_hit.fillColor = 1690752;
		phone_hit.fillAlpha = 0.5;

		// epf_hit
		const epf_hit = this.add.polygon(843, 156, "-75.0167648458102 241.85580252508583 -84.01360953008779 6.565492274096613 352.66874286825896 9.511213103591857 345.596474617194 242.52491422891944");
		epf_hit.isFilled = true;
		epf_hit.fillColor = 1690752;
		epf_hit.fillAlpha = 0.5;

		// lists
		const sort = [foreground, stairs, fish, table, fence, plant, coffee, seat, seat_top, desk1, desk1_top, workers, seat1, seat2, desk, desk_top, seat3, seat4, seat5, seat7, seat6, seat8_top, seat8];

		// water (components)
		const waterAnimation = new Animation(water);
		waterAnimation.key = "water/water";
		waterAnimation.end = 6;

		// phone3_middle (components)
		const phone3_middleAnimation = new Animation(phone3_middle);
		phone3_middleAnimation.key = "phone3_middle/phone3_middle";
		phone3_middleAnimation.start = 11;
		phone3_middleAnimation.end = 75;
		phone3_middleAnimation.repeat = 0;
		phone3_middleAnimation.autoPlay = false;

		// phone3_middle_overlay (components)
		const phone3_middle_overlayAnimation = new Animation(phone3_middle_overlay);
		phone3_middle_overlayAnimation.key = "phone3_middle_overlay/phone3_middle_overlay";
		phone3_middle_overlayAnimation.start = 11;
		phone3_middle_overlayAnimation.end = 75;
		phone3_middle_overlayAnimation.repeat = 0;
		phone3_middle_overlayAnimation.autoPlay = false;

		// phone3_top (components)
		const phone3_topAnimation = new Animation(phone3_top);
		phone3_topAnimation.key = "phone3_top/phone3_top";
		phone3_topAnimation.start = 11;
		phone3_topAnimation.end = 75;
		phone3_topAnimation.repeat = 0;
		phone3_topAnimation.autoPlay = false;

		// phone2 (components)
		const phone2Animation = new Animation(phone2);
		phone2Animation.key = "phone2/phone2";
		phone2Animation.start = 11;
		phone2Animation.end = 75;
		phone2Animation.repeat = 0;
		phone2Animation.autoPlay = false;

		// phone (components)
		const phoneAnimation = new Animation(phone);
		phoneAnimation.key = "phone/phone";
		phoneAnimation.start = 11;
		phoneAnimation.end = 45;
		phoneAnimation.repeat = 0;
		phoneAnimation.autoPlay = false;

		// phone_overlay (components)
		const phone_overlayAnimation = new Animation(phone_overlay);
		phone_overlayAnimation.key = "phone/phone";
		phone_overlayAnimation.start = 11;
		phone_overlayAnimation.end = 45;
		phone_overlayAnimation.repeat = 0;
		phone_overlayAnimation.autoPlay = false;

		// exit (components)
		const exitButton = new Button(exit);
		exitButton.spriteName = "exit";
		exitButton.activeFrame = false;
		exitButton.pixelPerfect = true;
		const exitMoveTo = new MoveTo(exit);
		exitMoveTo.x = 160;
		exitMoveTo.y = 460;

		// fish_anim (components)
		const fish_animAnimation = new Animation(fish_anim);
		fish_animAnimation.key = "fish/fish";
		fish_animAnimation.end = 361;

		// eyes (components)
		const eyesAnimation = new Animation(eyes);
		eyesAnimation.key = "puffle/eyes";
		eyesAnimation.end = 25;

		// tv (components)
		const tvSimpleButton = new SimpleButton(tv);
		tvSimpleButton.callback = () => this.changeTv();
		tvSimpleButton.pixelPerfect = true;
		tvSimpleButton.useHandCursor = false;

		// seat_hitbox (components)
		const seat_hitboxZone = new Zone(seat_hitbox);
		seat_hitboxZone.callback = () => this.world.client.sendMove(670, 716);
		seat_hitboxZone.useHandCursor = false;

		// seat_hitbox_1 (components)
		const seat_hitbox_1Zone = new Zone(seat_hitbox_1);
		seat_hitbox_1Zone.callback = () => this.world.client.sendMove(754, 772);
		seat_hitbox_1Zone.useHandCursor = false;

		// seat_hitbox_2 (components)
		const seat_hitbox_2Zone = new Zone(seat_hitbox_2);
		seat_hitbox_2Zone.callback = () => this.world.client.sendMove(862, 720);
		seat_hitbox_2Zone.useHandCursor = false;

		// seat_hitbox_3 (components)
		const seat_hitbox_3Zone = new Zone(seat_hitbox_3);
		seat_hitbox_3Zone.callback = () => this.world.client.sendMove(1120, 760);
		seat_hitbox_3Zone.useHandCursor = false;

		// seat_hitbox_4 (components)
		const seat_hitbox_4Zone = new Zone(seat_hitbox_4);
		seat_hitbox_4Zone.callback = () => this.world.client.sendMove(1206, 722);
		seat_hitbox_4Zone.useHandCursor = false;

		// seat_hitbox_5 (components)
		const seat_hitbox_5Zone = new Zone(seat_hitbox_5);
		seat_hitbox_5Zone.callback = () => this.world.client.sendMove(1154, 592);
		seat_hitbox_5Zone.useHandCursor = false;

		// seat_hitbox_6 (components)
		const seat_hitbox_6Zone = new Zone(seat_hitbox_6);
		seat_hitbox_6Zone.callback = () => this.world.client.sendMove(1112, 504);
		seat_hitbox_6Zone.useHandCursor = false;

		// seat_hitbox_7 (components)
		const seat_hitbox_7Zone = new Zone(seat_hitbox_7);
		seat_hitbox_7Zone.callback = () => this.world.client.sendMove(604, 380);
		seat_hitbox_7Zone.useHandCursor = false;

		// seat_hitbox_8 (components)
		const seat_hitbox_8Zone = new Zone(seat_hitbox_8);
		seat_hitbox_8Zone.callback = () => this.world.client.sendMove(766, 396);
		seat_hitbox_8Zone.useHandCursor = false;

		// seat_hitbox_9 (components)
		const seat_hitbox_9Zone = new Zone(seat_hitbox_9);
		seat_hitbox_9Zone.callback = () => this.world.client.sendMove(1376, 480);
		seat_hitbox_9Zone.useHandCursor = false;

		// phone_hit (components)
		const phone_hitZone = new Zone(phone_hit);
		phone_hitZone.hoverCallback = () => this.onPhoneOver();
		phone_hitZone.hoverOutCallback = () => this.onPhoneOut();
		phone_hitZone.isPolygon = true;
		const phone_hitMoveTo = new MoveTo(phone_hit);
		phone_hitMoveTo.x = 1080;
		phone_hitMoveTo.y = 410;

		// epf_hit (components)
		const epf_hitZone = new Zone(epf_hit);
		epf_hitZone.hoverCallback = () => this.onEPFOver();
		epf_hitZone.hoverOutCallback = () => this.onEPFOut();
		epf_hitZone.isPolygon = true;
		const epf_hitMoveTo = new MoveTo(epf_hit);
		epf_hitMoveTo.x = 760;
		epf_hitMoveTo.y = 340;

		this.dot = dot;
		this.dot_1 = dot_1;
		this.dot_2 = dot_2;
		this.dot_3 = dot_3;
		this.dot_4 = dot_4;
		this.dot_5 = dot_5;
		this.dot_6 = dot_6;
		this.dot_7 = dot_7;
		this.dot_8 = dot_8;
		this.dot_9 = dot_9;
		this.dot_10 = dot_10;
		this.dot_11 = dot_11;
		this.dot_12 = dot_12;
		this.dot_13 = dot_13;
		this.phone3_middle = phone3_middle;
		this.phone3_middle_overlay = phone3_middle_overlay;
		this.phone3_top = phone3_top;
		this.wall = wall;
		this.phone1 = phone1;
		this.phone_text = phone_text;
		this.phone1_overlay = phone1_overlay;
		this.phone2 = phone2;
		this.phone = phone;
		this.phone_overlay = phone_overlay;
		this.hourHand = hourHand;
		this.minuteHand = minuteHand;
		this.tv = tv;
		this.phone_hit = phone_hit;
		this.epf_hit = epf_hit;
		this.sort = sort;

		this.events.emit("scene-awake");
	}


	/* START-USER-CODE */

	get isEPFAgent() {
		return this.world.client.agentStatus
	}

	create() {
		super.create();

		this.time.addEvent({
			delay: 1000,
			callback: () => this.updateTime(),
			loop: true,
			startAt: 1000
		});

		if (!this.isEPFAgent) {
			this.phone1.play('phoneOn');
			this.wall.play('phoneWall');
			this.epf_hit.visible = false;
		} else {
			this.phone_hit.visible = false;
		}

		this.events.on('update', this.onUpdateLockPhone, this);
		this.animateDots();
	}

	phoneTrigger() {
		this.wall.stop();
		this.phone1.stop();
		this.wall.setFrame("wall/wall0001");
		this.phone1.setFrame("phone1/phone10001");
		this.pinPhoneToOpenFrame();
		this.interface.loadWidget('EPFRecruitment');
	}

	onEPFRecruitmentDeclined() {
		this.wall.play('phoneWall');
		this.phone1.play('phoneOn');
		this.startClosing('screenClosing');
	}

	onEPFRecruitmentAccepted() {
		this.wall.stop();
		this.phone1.stop();
		this.phone_hit.visible = false;
		this.epf_hit.visible = true;
		this.phone1_overlay.visible = false;
		this.startClosing('screenClosing');
		this.EPFisFirstOpening = true;
		this.EPFisOpening = true;

		this.phone2.play('bushOpeningFirstTime');
		this.phone3_top.play('secretOpeningFirstTime');
		this.phone3_middle_overlay.play('secretOpeningFirstTime2');
		this.phone3_middle.play('secretOpeningFirstTime1');

		this.phone2.once('animationcomplete', () => {
			this.EPFisFirstOpening = false;
			this.EPFisFirstOpeningDone = true;
			this.EPFisOpening = false;
			this.setOpenFrame();
			this.phone3_middle_overlay.visible = true;
		})
	}

	animateDots() {
		this.playFromFrame(this.dot, 24);
		this.playFromFrame(this.dot_1, 46);
		this.playFromFrame(this.dot_2, 40);
		this.playFromFrame(this.dot_3, 33);
		this.playFromFrame(this.dot_4, 11);
		this.playFromFrame(this.dot_5, 1);
		this.playFromFrame(this.dot_6, 20);
		this.playFromFrame(this.dot_7, 27);
		this.playFromFrame(this.dot_8, 37);
		this.playFromFrame(this.dot_9, 14);
		this.playFromFrame(this.dot_10, 4);
		this.playFromFrame(this.dot_11, 43);
		this.playFromFrame(this.dot_12, 17);
		this.playFromFrame(this.dot_13, 7);
	}

	playFromFrame(sprite, startFrame) {
		sprite.play('dot');
		sprite.anims.setCurrentFrame(sprite.anims.currentAnim.frames[startFrame - 1]);
	}

	updateTime() {
        const now = this.world.getWorldTime();
		let hours = now.getHours();
		let minutes = now.getMinutes();

		this.hourHand.setFrame("puffle/hourHand" + String(hours === 0 ? 24 : hours).padStart(4, "0"));
		this.minuteHand.setFrame("puffle/minuteHand" + String(minutes === 0 ? 60 : minutes).padStart(4, "0"));
    }

	changeTv() {
		const states = [{frame: 'tv/tv-error'}, {frame: 'tv/tv-penguins'}, {anim: 'tv_fire'}, {anim: 'tv_sled'}, {frame: 'tv/tv-island'}];
		this.tvClick = (this.tvClick + 1) % states.length;
		const state = states[this.tvClick];

		this.tv.play('tv_changed');
		this.tv.once('animationcomplete-tv_changed', () => {
			if (state.frame) this.tv.setFrame(state.frame);
			if (state.anim) this.tv.play(state.anim);
		});
	}

	// epf functions

	getEPFFrameNumber() {
		return parseInt(this.phone2.frame.name.slice(-4));
	}

	isEPFOpenFrame() {
		return this.getEPFFrameNumber() === 75;
	}

	isEPFClosedFrame() {
		const frame = this.getEPFFrameNumber();
		return frame <= 11 || frame >= 210;
	}

	onEPFOver() {
		if (this.EPFisFirstOpening) {
			this.EPFisHovering = true;
			this.phone3_middle_overlay.visible = false;
			return;
		}

		this.EPFisHovering = true;
		this.phone3_middle_overlay.visible = false;
		if (this.EPFisFirstOpeningDone) {
			if (!this.EPFisClosing && !this.EPFisOpening && this.isEPFOpenFrame()) return;
		}

		if (this.EPFisClosing) {
			const frame = parseInt(this.phone3_top.frame.name.slice(-4));
			this.phone2.off('animationcomplete');

			if (frame >= 164 && frame <= 177) {
				this.EPFisClosing = false;
				this.EPFisOpening = true;
				this.phone2.off('animationcomplete');
				this.phone3_middle_overlay.visible = false;
				this.phone3_top.play('secretOpenBush');
				this.phone3_middle.play('secretOpenBush1');
				this.phone3_middle_overlay.play('secretOpenBush3');
				this.phone2.play('secretOpenBush2');

				this.phone2.once('animationcomplete', () => {
					this.EPFisOpening = false;

					if (this.EPFisHovering) {
						this.setOpenFrame();
						this.phone3_middle_overlay.visible = false;
					} else {
						this.EPFisClosing = false;
						this.EPFisOpening = false;
						this.playClosing();
					}
				});

				return;
			}

			if (frame >= 178 && frame <= 210) {
				this.EPFisClosing = false;
				this.EPFisOpening = true;
				this.phone3_middle_overlay.visible = true;
				this.phone3_top.play('secretOpenBadge');
				this.phone3_middle.play('secretOpenBadge1');
				this.phone3_middle_overlay.play('secretOpenBadge2');
				this.phone2.play('secretOpenBadge3');

				this.phone2.once('animationcomplete', () => {
					this.EPFisOpening = false;

					if (this.EPFisHovering) {
						this.setOpenFrame();
						this.phone3_middle_overlay.visible = false;
					} else {
						this.playClosing();
					}
				});

				return;
			}

			this.setOpenFrame();
			this.EPFisClosing = false;
			return;
		}

		if (this.EPFisOpening) return;

		this.phone2.off('animationcomplete');
		this.EPFisOpening = true;

		this.phone3_top.__Animation.play();
		this.phone3_middle.__Animation.play();
		this.phone3_middle_overlay.__Animation.play();
		this.phone2.__Animation.play();

		this.phone2.once('animationcomplete', () => {
			this.EPFisOpening = false;
			if (this.EPFisHovering) {
				this.setOpenFrame();
				return;
			}

			this.playClosing();
		});
	}

	onEPFOut() {
		this.EPFisHovering = false;
		this.phone3_middle_overlay.visible = true;

		if (this.EPFisOpening) return;
		if (!this.EPFisClosing && this.isEPFClosedFrame()) return;
		this.playClosing();
	}

	setOpenFrame() {
		this.phone3_top.setFrame('phone3_top/phone3_top0075');
		this.phone3_middle.setFrame('phone3_middle/phone3_middle0075');
		this.phone3_middle_overlay.setFrame('phone3_middle_overlay/phone3_middle_overlay0075');
		this.phone2.setFrame('phone2/phone20075');
	}

	playClosing() {
		this.phone2.off('animationcomplete');

		this.EPFisClosing = true;
		this.EPFisOpening = false;

		this.phone3_top.play('secretClosingSoon');
		this.phone3_middle.play('secretClosingSoon1');
		this.phone3_middle_overlay.play('secretClosingSoon2');
		this.phone2.play('bushClosingSoon');
		this.phone2.once('animationcomplete', () => this.EPFisClosing = false);
	}

	// phone functions

	onPhoneOver() {
		if (this.isEPFRecruitmentVisible()) {
			this.pinPhoneToOpenFrame();
			return;
		}

		this.phone1_overlay.visible = true;
		this.phone_overlay.visible = true;
		this.phonePendingClose = false;

		const frame = parseInt(this.phone.frame.name.slice(-4));
		if (this.phoneState === 'closing') {
			if (frame <= 120) {
				this.clearAnimEvents();
				this.phoneState = 'open';
				this.syncFrame('phone/phone0044');

				return;
			}

			if (frame > 120 && frame <= 131) {
				this.clearAnimEvents();
				this.phoneState = 'opening';
				this.syncPlay('screenOpenExpand');
				this.phone.once('animationcomplete', (anim) => {
					if (anim.key !== 'screenOpenExpand') return;
					this.phoneState = 'open';
					this.syncFrame('phone/phone0044');
					if (this.phonePendingClose) this.startClosing();
				});

				return;
			}

			if (frame > 131) {
				this.clearAnimEvents();

				this.phone.once('animationcomplete', () => {
					this.phoneState = 'opening';
					this.syncChain('screenOpening');
					this.phone.once('animationcomplete', (anim) => {
						if (anim.key !== 'screenOpenExpand') return;
						this.phoneState = 'open';
						this.syncFrame('phone/phone0044');
						if (this.phonePendingClose) this.startClosing();
					});
				});

				return;
			}
		}

		if (this.phoneState === 'idle' || this.phoneState === 'closed') {
			this.phoneState = 'opening';
			this.clearAnimEvents();
			this.syncChain('screenOpening');
			this.phone.on('animationcomplete', (anim) => {
				if (anim.key !== 'screenOpenExpand') return;
				this.phoneState = 'open';
				this.syncFrame('phone/phone0044');
				if (this.phonePendingClose) this.startClosing();
			});

			return;
		}

		if (this.phoneState === 'open') return;
	}

	onPhoneOut() {
		if (this.isEPFRecruitmentVisible()) {
			this.pinPhoneToOpenFrame();
			return;
		}

		this.phone1_overlay.visible = false;
		this.phone_overlay.visible = false;
		this.phonePendingClose = true;
		if (this.phoneState === 'open') this.startClosing();
	}

	startClosing(preferredAnim = 'screenClosingSoon') {
		if (this.isEPFRecruitmentVisible()) {
			this.pinPhoneToOpenFrame();
			return;
		}

		this.phoneState = 'closing';
		this.clearAnimEvents();

		const closingAnim = this.anims.exists(preferredAnim) ? preferredAnim : 'screenClosingSoon';
		this.syncPlay(closingAnim);
		this.phone.once('animationcomplete', () => {
			this.phoneState = 'closed';
			this.phonePendingClose = false;
			this.syncFrame('phone/phone0001');
		});
	}

	syncPlay(anim) {
		this.phone.play(anim);
		this.phone_overlay.play(anim);
	}

	syncChain(anim) {
		this.phone.play(anim, true);
		this.phone_overlay.play(anim, true);
		this.phone.once('animationcomplete', (a) => {
			if (a.key !== anim) return;

			this.phone.play('screenOpenExpand', true);
			this.phone_overlay.play('screenOpenExpand', true);
			this.phone.once('animationcomplete', (a2) => {
				if (a2.key !== 'screenOpenExpand') return;
				this.phoneState = 'open';
				this.syncFrame('phone/phone0044');
				if (this.phonePendingClose) this.startClosing();
			});
		});
	}

	syncFrame(frame) {
		this.phone.setFrame(frame);
		this.phone_overlay.setFrame(frame);
	}

	clearAnimEvents() {
		this.phone.off('animationcomplete');
		this.phone_overlay.off('animationcomplete');
	}

	onUpdateLockPhone() {
		if (this.isEPFRecruitmentVisible()) {
			this.pinPhoneToOpenFrame();
		}
	}

	pinPhoneToOpenFrame() {
		this.phonePendingClose = false;
		this.phoneState = 'open';
		this.clearAnimEvents();
		this.phone.stop();
		this.phone_overlay.stop();
		this.syncFrame('phone/phone0044');
	}

	isEPFRecruitmentVisible() {
		const widget = this.interface.widgets.getWidget('EPFRecruitment');
		return !!widget?.visible;
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */
