import RoomScene from '../RoomScene'
import { Button, MoveTo, ShowHint, SimpleButton, Animation } from '@components/components'


/* START OF COMPILED CODE */

export default class Lounge extends RoomScene {

    constructor() {
        super("Lounge");

        /** @type {Phaser.GameObjects.Sprite} */
        this.targetRed8;
        /** @type {Phaser.GameObjects.Sprite} */
        this.targetBlue8;
        /** @type {Phaser.GameObjects.Sprite} */
        this.targetRed7;
        /** @type {Phaser.GameObjects.Sprite} */
        this.targetBlue7;
        /** @type {Phaser.GameObjects.Sprite} */
        this.targetRed6;
        /** @type {Phaser.GameObjects.Sprite} */
        this.targetBlue6;
        /** @type {Phaser.GameObjects.Sprite} */
        this.targetRed5;
        /** @type {Phaser.GameObjects.Sprite} */
        this.targetBlue5;
        /** @type {Phaser.GameObjects.Sprite} */
        this.targetRed4;
        /** @type {Phaser.GameObjects.Sprite} */
        this.targetBlue4;
        /** @type {Phaser.GameObjects.Sprite} */
        this.targetRed3;
        /** @type {Phaser.GameObjects.Sprite} */
        this.targetBlue3;
        /** @type {Phaser.GameObjects.Sprite} */
        this.targetRed2;
        /** @type {Phaser.GameObjects.Sprite} */
        this.targetBlue2;
        /** @type {Phaser.GameObjects.Sprite} */
        this.targetRed1;
        /** @type {Phaser.GameObjects.Sprite} */
        this.targetBlue1;
        /** @type {Phaser.GameObjects.Sprite} */
        this.targetRed10;
        /** @type {Phaser.GameObjects.Sprite} */
        this.targetBlue10;
        /** @type {Phaser.GameObjects.Sprite} */
        this.targetRed9;
        /** @type {Phaser.GameObjects.Sprite} */
        this.targetBlue9;
        /** @type {Phaser.GameObjects.Sprite} */
        this.monsterRed;
        /** @type {Phaser.GameObjects.Sprite} */
        this.monsterBlue;
        /** @type {Phaser.GameObjects.Text} */
        this.red_points;
        /** @type {Phaser.GameObjects.Text} */
        this.blue_points;
        /** @type {Phaser.GameObjects.Sprite} */
        this.bits_screen;
        /** @type {Phaser.GameObjects.Sprite} */
        this.thin_screen;
        /** @type {Phaser.GameObjects.Sprite} */
        this.astro_screen;
        /** @type {Phaser.GameObjects.Sprite} */
        this.screen;
        /** @type {Phaser.GameObjects.Text} */
        this.screen_time;
        /** @type {Phaser.GameObjects.Polygon} */
        this.target_snowballs;
        /** @type {Array<Phaser.GameObjects.Container|Phaser.GameObjects.Image>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'dance': () => this.triggerRoom(120, 1200, 792),
            'ice': () => this.triggerGame(909),
            'astro': () => this.triggerGame(900),
            'bits': () => this.triggerGame(956)
        }

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("lounge-pack", "assets/media/rooms/lounge/lounge-pack.json");
    }

    /** @returns {void} */
    _create() {

        // dance
        const dance = this.add.sprite(762, 808, "lounge", "dance/dance0001");

        // penguin
        const penguin = this.add.sprite(672, 791, "lounge", "penguin/penguin0001");

        // penguin1
        const penguin1 = this.add.sprite(752, 776, "lounge", "penguin/penguin10001");

        // penguin2
        const penguin2 = this.add.sprite(714, 834, "lounge", "penguin/penguin20001");

        // penguin3
        const penguin3 = this.add.sprite(795, 802, "lounge", "penguin/penguin30001");

        // penguin4
        const penguin4 = this.add.sprite(825, 850, "lounge", "penguin/penguin40001");

        // penguin5
        const penguin5 = this.add.sprite(839, 781, "lounge", "penguin/penguin50001");

        // bg
        this.add.image(763, 482, "lounge", "bg");

        // machine
        const machine = this.add.container(561, 16);

        // machine_bg3
        const machine_bg3 = this.add.image(207, 216, "lounge", "machine_bg3");
        machine.add(machine_bg3);

        // targetRed8
        const targetRed8 = this.add.sprite(343, 23, "lounge", "target_red/target_red0001");
        machine.add(targetRed8);

        // targetBlue8
        const targetBlue8 = this.add.sprite(334, 19, "lounge", "target_blue/target_blue0001");
        machine.add(targetBlue8);

        // targetRed7
        const targetRed7 = this.add.sprite(233, 49, "lounge", "target_red/target_red0001");
        machine.add(targetRed7);

        // targetBlue7
        const targetBlue7 = this.add.sprite(233, 49, "lounge", "target_blue/target_blue0001");
        machine.add(targetBlue7);

        // targetRed6
        const targetRed6 = this.add.sprite(178, 49, "lounge", "target_red/target_red0001");
        machine.add(targetRed6);

        // targetBlue6
        const targetBlue6 = this.add.sprite(178, 49, "lounge", "target_blue/target_blue0001");
        machine.add(targetBlue6);

        // targetRed5
        const targetRed5 = this.add.sprite(70, 22, "lounge", "target_red/target_red0001");
        machine.add(targetRed5);

        // targetBlue5
        const targetBlue5 = this.add.sprite(70, 22, "lounge", "target_blue/target_blue0001");
        machine.add(targetBlue5);

        // machine_bg2
        const machine_bg2 = this.add.image(207.5, 224, "lounge", "machine_bg2");
        machine.add(machine_bg2);

        // targetRed4
        const targetRed4 = this.add.sprite(350, 1, "lounge", "target_big_red/target_big_red0001");
        machine.add(targetRed4);

        // targetBlue4
        const targetBlue4 = this.add.sprite(350, 1, "lounge", "target_big_blue/target_big_blue0001");
        machine.add(targetBlue4);

        // targetRed3
        const targetRed3 = this.add.sprite(254, 1, "lounge", "target_big_red/target_big_red0001");
        machine.add(targetRed3);

        // targetBlue3
        const targetBlue3 = this.add.sprite(254, 1, "lounge", "target_big_blue/target_big_blue0001");
        machine.add(targetBlue3);

        // targetRed2
        const targetRed2 = this.add.sprite(156, 1, "lounge", "target_big_red/target_big_red0001");
        machine.add(targetRed2);

        // targetBlue2
        const targetBlue2 = this.add.sprite(156, 1, "lounge", "target_big_blue/target_big_blue0001");
        machine.add(targetBlue2);

        // targetRed1
        const targetRed1 = this.add.sprite(64, 0, "lounge", "target_big_red/target_big_red0001");
        machine.add(targetRed1);

        // targetBlue1
        const targetBlue1 = this.add.sprite(64, 0, "lounge", "target_big_blue/target_big_blue0001");
        machine.add(targetBlue1);

        // machine_bg1
        const machine_bg1 = this.add.image(211, 256, "lounge", "machine_bg1");
        machine.add(machine_bg1);

        // targetRed10
        const targetRed10 = this.add.sprite(367, 138, "lounge", "target_red/target_red0001");
        machine.add(targetRed10);

        // targetBlue10
        const targetBlue10 = this.add.sprite(367, 138, "lounge", "target_blue/target_blue0001");
        machine.add(targetBlue10);

        // targetRed9
        const targetRed9 = this.add.sprite(37, 138, "lounge", "target_red/target_red0001");
        machine.add(targetRed9);

        // targetBlue9
        const targetBlue9 = this.add.sprite(37, 138, "lounge", "target_blue/target_blue0001");
        machine.add(targetBlue9);

        // monsterRed
        const monsterRed = this.add.sprite(206, 185, "lounge", "monster_red/monster_red0001");
        machine.add(monsterRed);

        // monsterBlue
        const monsterBlue = this.add.sprite(206, 185, "lounge", "monster_blue/monster_blue0001");
        machine.add(monsterBlue);

        // machine_bg
        const machine_bg = this.add.image(198, 275, "lounge", "machine_bg");
        machine.add(machine_bg);

        // machine_bottom
        const machine_bottom = this.add.image(307, 431, "lounge", "machine_bottom");
        machine.add(machine_bottom);

        // machine_bottom1
        const machine_bottom1 = this.add.image(107, 431, "lounge", "machine_bottom1");
        machine.add(machine_bottom1);

        // machine_line
        const machine_line = this.add.image(207, 382.5, "lounge", "machine_line");
        machine.add(machine_line);

        // machine_top
        const machine_top = this.add.image(330, 247, "lounge", "machine_top");
        machine.add(machine_top);

        // machine_top1
        const machine_top1 = this.add.image(85, 247, "lounge", "machine_top1");
        machine.add(machine_top1);

        // red_sign
        const red_sign = this.add.image(23, 338, "lounge", "red-sign");
        machine.add(red_sign);

        // blue_sign
        const blue_sign = this.add.image(391, 338, "lounge", "blue-sign");
        machine.add(blue_sign);

        // red_points
        const red_points = this.add.text(-7, 313, "", {});
        red_points.text = "00";
        red_points.setStyle({ "align": "center", "fixedWidth": 60, "fontFamily": "CPLCD", "fontSize": "45px" });
        machine.add(red_points);

        // blue_points
        const blue_points = this.add.text(361, 313, "", {});
        blue_points.text = "00";
        blue_points.setStyle({ "align": "center", "fixedWidth": 60, "fontFamily": "CPLCD", "fontSize": "45px" });
        machine.add(blue_points);

        // hit_sign
        const hit_sign = this.add.image(206, 333, "lounge", "hit-sign");
        machine.add(hit_sign);

        // mini_light
        const mini_light = this.add.sprite(31, 109, "lounge", "mini_light0001");
        machine.add(mini_light);

        // mini_light1
        const mini_light1 = this.add.sprite(43, 109, "lounge", "mini_light10001");
        machine.add(mini_light1);

        // mini_light2
        const mini_light2 = this.add.sprite(56, 109, "lounge", "mini_light0001");
        machine.add(mini_light2);

        // mini_light3
        const mini_light3 = this.add.sprite(358, 109, "lounge", "mini_light0001");
        mini_light3.scaleX = -1;
        machine.add(mini_light3);

        // mini_light4
        const mini_light4 = this.add.sprite(370, 109, "lounge", "mini_light10001");
        mini_light4.scaleX = -1;
        machine.add(mini_light4);

        // mini_light5
        const mini_light5 = this.add.sprite(382, 109, "lounge", "mini_light0001");
        mini_light5.scaleX = -1;
        machine.add(mini_light5);

        // box
        const box = this.add.sprite(314, 62, "lounge", "box0001");
        box.scaleX = -1;

        // box1
        const box1 = this.add.sprite(310.5, 105, "lounge", "box10001");
        box1.scaleX = -1;

        // box2
        const box2 = this.add.sprite(1224, 62, "lounge", "box0001");

        // box3
        const box3 = this.add.sprite(1227, 105, "lounge", "box10001");

        // chair1
        const chair1 = this.add.image(155, 753.1010234886205, "lounge", "chair1");
        chair1.setOrigin(0.5, 0.4220554903833919);

        // chair
        const chair = this.add.image(343.3885498046875, 702.8279936077566, "lounge", "chair");
        chair.setOrigin(0.5820951581132148, 0.46021542337590343);

        // chair3
        const chair3 = this.add.image(412.1747741699219, 831.4008479039999, "lounge", "chair3");
        chair3.setOrigin(0.5908196257943268, 0.17632704792096898);

        // chair2
        const chair2 = this.add.image(199.2583465576172, 859.901004060011, "lounge", "chair2");
        chair2.setOrigin(0.5155350816282638, 0.20695814181301841);

        // table
        const table = this.add.image(273, 856.5892129373257, "lounge", "table");
        table.setOrigin(0.5, 0.9487149962173205);

        // chair2_top
        const chair2_top = this.add.image(172.45449829101562, 910.2748843538551, "lounge", "chair2_top");
        chair2_top.setOrigin(0.49282224147399417, 0.6969895951026059);

        // chair3_top
        const chair3_top = this.add.image(429.3599853515625, 894.8667395949697, "lounge", "chair3_top");
        chair3_top.setOrigin(0.38249981253091886, 0.8454073752371931);

        // broken_machine
        const broken_machine = this.add.image(359.7135925292969, 383.00120462744303, "lounge", "broken_machine");
        broken_machine.setOrigin(0.46732547759500925, 0.785227493101312);

        // bits
        const bits = this.add.container(236.67952956275744, 408.7323892176811);

        // bits_screen
        const bits_screen = this.add.sprite(-16.679528159739164, -18.732393164014752, "lounge", "bits_screen0001");
        bits.add(bits_screen);

        // bits_machine
        const bits_machine = this.add.image(1.3204718402608364, -4.732393164014752, "lounge", "bits_machine");
        bits.add(bits_machine);

        // drink
        const drink = this.add.image(58.27537241543093, 608.6290283203125, "lounge", "drink");
        drink.setOrigin(0.2763108487160499, 0.7496007301471367);

        // trash
        const trash = this.add.image(25.704949557274198, 674.0959016444101, "lounge", "trash");
        trash.setOrigin(0.4416146085734492, 0.6807166877488475);

        // chair8
        const chair8 = this.add.image(313.5, 474.41911618994516, "lounge", "chair8");
        chair8.setOrigin(0.5, 0.0320782463659058);

        // thin
        const thin = this.add.container(1179.5, 306.98270560054243);

        // thin_screen
        const thin_screen = this.add.sprite(22, -39.98270560054243, "lounge", "thin_screen0001");
        thin.add(thin_screen);

        // thin_machine
        const thin_machine = this.add.image(0, -8.982705600542431, "lounge", "thin_machine");
        thin.add(thin_machine);

        // astro
        const astro = this.add.container(1264.5, 387.94661549888446);

        // astro_screen
        const astro_screen = this.add.sprite(8.5, -9.446629232151054, "lounge", "astro_screen0001");
        astro.add(astro_screen);

        // astro_machine
        const astro_machine = this.add.image(0, 16.053370767848946, "lounge", "astro_machine");
        astro.add(astro_machine);

        // chair10
        const chair10 = this.add.image(1190, 450.61930234872943, "lounge", "chair10");
        chair10.setOrigin(0.5, 0.05625604317583441);

        // fence
        const fence = this.add.image(1402, 629.6472100483757, "lounge", "fence");
        fence.setOrigin(0.5, 0.24844239242917468);

        // chair9
        const chair9 = this.add.image(1101.5, 366.39722406815105, "lounge", "chair9");
        chair9.setOrigin(0.5, 0.05381543422471883);

        // chair6
        const chair6 = this.add.image(1113.68212890625, 833.5576625184935, "lounge", "chair6");
        chair6.setOrigin(0.4073680696793659, 0.17839063520448026);

        // chair6_top
        const chair6_top = this.add.image(1096.56201171875, 896.2595433898006, "lounge", "chair6_top");
        chair6_top.setOrigin(0.6158738938037374, 0.8406266694493186);

        // chair5
        const chair5 = this.add.image(1363, 758.6466608608728, "lounge", "chair5");
        chair5.setOrigin(0.5, 0.4184776445738013);

        // chair4
        const chair4 = this.add.image(1177.3899066939803, 712.4266310369024, "lounge", "chair4");
        chair4.setOrigin(0.3987774147609748, 0.4532818837358351);

        // table1
        const table1 = this.add.image(1249.9196891791348, 854.3191471096513, "lounge", "table1");
        table1.setOrigin(0.4948555303832963, 0.8894946479918098);

        // chair7
        const chair7 = this.add.image(1325.1145119939722, 854.22412109375, "lounge", "chair7");
        chair7.setOrigin(0.4890680493082988, 0.2253347388710362);

        // chair7_top
        const chair7_top = this.add.image(1352.02978515625, 903.2511143236659, "lounge", "chair7_top");
        chair7_top.setOrigin(0.5135489097341525, 0.6875102199010618);

        // machine_fence
        const machine_fence = this.add.image(501.8491516113281, 471.3172112183505, "lounge", "machine_fence");
        machine_fence.setOrigin(-0.19210067070628686, 0.8568285330957425);

        // foreground
        const foreground = this.add.container(468, 48);

        // screen_back
        const screen_back = this.add.image(301, 30, "lounge", "screen_back");
        foreground.add(screen_back);

        // screen
        const screen = this.add.sprite(301, 33, "lounge", "screen/pregame0001");
        foreground.add(screen);

        // screen_time
        const screen_time = this.add.text(151, -8, "", {});
        screen_time.visible = false;
        screen_time.text = "00:00";
        screen_time.setStyle({ "align": "center", "fixedWidth": 300, "fontFamily": "CPLCD", "fontSize": "75px" });
        foreground.add(screen_time);

        // screen_top
        const screen_top = this.add.image(301, 11, "lounge", "screen_top");
        foreground.add(screen_top);

        // fg1
        const fg1 = this.add.image(604, 1, "lounge", "fg1");
        foreground.add(fg1);

        // fg
        const fg = this.add.image(0, 0, "lounge", "fg");
        foreground.add(fg);

        // target_snowballs
        const target_snowballs = this.add.polygon(893, 289, "-120.61884888010317 227.20474960357353 -125.20428393346685 163.95807436745167 -121.96969038618295 116.27217767519521 -80.38772318322998 -18.584185732530344 288.14949700704375 -17.976267623640638 330.45831182732223 85.36465204132521 334.16019430333563 139.23205386035573 331.14772786643397 227.2411427240988");
        target_snowballs.fillColor = 0;
        target_snowballs.fillAlpha = 0.2;

        // lists
        const sort = [foreground, fence, chair1, chair, chair3, chair2, table, chair2_top, chair3_top, broken_machine, bits, drink, trash, chair8, thin, astro, chair10, chair9, chair6, chair6_top, chair5, chair4, table1, chair7, chair7_top, machine_fence];

        // dance (components)
        const danceAnimation = new Animation(dance);
        danceAnimation.key = "dance/dance";
        danceAnimation.end = 60;

        // penguin (components)
        const penguinAnimation = new Animation(penguin);
        penguinAnimation.key = "penguin/penguin";
        penguinAnimation.end = 194;

        // penguin1 (components)
        const penguin1Animation = new Animation(penguin1);
        penguin1Animation.key = "penguin/penguin1";
        penguin1Animation.end = 194;

        // penguin2 (components)
        const penguin2Animation = new Animation(penguin2);
        penguin2Animation.key = "penguin/penguin2";
        penguin2Animation.end = 194;

        // penguin3 (components)
        const penguin3Animation = new Animation(penguin3);
        penguin3Animation.key = "penguin/penguin3";
        penguin3Animation.end = 194;

        // penguin4 (components)
        const penguin4Animation = new Animation(penguin4);
        penguin4Animation.key = "penguin/penguin4";
        penguin4Animation.end = 194;

        // penguin5 (components)
        const penguin5Animation = new Animation(penguin5);
        penguin5Animation.key = "penguin/penguin5";
        penguin5Animation.end = 194;

        // mini_light (components)
        const mini_lightAnimation = new Animation(mini_light);
        mini_lightAnimation.key = "mini_light";
        mini_lightAnimation.end = 11;

        // mini_light1 (components)
        const mini_light1Animation = new Animation(mini_light1);
        mini_light1Animation.key = "mini_light1";
        mini_light1Animation.end = 11;

        // mini_light2 (components)
        const mini_light2Animation = new Animation(mini_light2);
        mini_light2Animation.key = "mini_light";
        mini_light2Animation.end = 11;

        // mini_light3 (components)
        const mini_light3Animation = new Animation(mini_light3);
        mini_light3Animation.key = "mini_light";
        mini_light3Animation.end = 11;

        // mini_light4 (components)
        const mini_light4Animation = new Animation(mini_light4);
        mini_light4Animation.key = "mini_light1";
        mini_light4Animation.end = 11;

        // mini_light5 (components)
        const mini_light5Animation = new Animation(mini_light5);
        mini_light5Animation.key = "mini_light";
        mini_light5Animation.end = 11;

        // box (components)
        const boxAnimation = new Animation(box);
        boxAnimation.key = "box";
        boxAnimation.end = 10;

        // box1 (components)
        const box1Animation = new Animation(box1);
        box1Animation.key = "box1";
        box1Animation.end = 10;

        // box2 (components)
        const box2Animation = new Animation(box2);
        box2Animation.key = "box";
        box2Animation.end = 10;

        // box3 (components)
        const box3Animation = new Animation(box3);
        box3Animation.key = "box1";
        box3Animation.end = 10;

        // bits_screen (components)
        const bits_screenAnimation = new Animation(bits_screen);
        bits_screenAnimation.key = "bits_screen";
        bits_screenAnimation.end = 17;
        const bits_screenSimpleButton = new SimpleButton(bits_screen);
        bits_screenSimpleButton.hoverCallback = () => this.onGameMachineOver(this.bits_screen, "bits_screen");
        bits_screenSimpleButton.hoverOutCallback = () => this.bits_screen.__Animation.play();
        bits_screenSimpleButton.pixelPerfect = true;
        const bits_screenShowHint = new ShowHint(bits_screen);
        bits_screenShowHint.text = "bitsandbolts_hint";
        const bits_screenMoveTo = new MoveTo(bits_screen);
        bits_screenMoveTo.x = 320;
        bits_screenMoveTo.y = 490;

        // thin_screen (components)
        const thin_screenAnimation = new Animation(thin_screen);
        thin_screenAnimation.key = "thin_screen";
        thin_screenAnimation.end = 15;
        const thin_screenSimpleButton = new SimpleButton(thin_screen);
        thin_screenSimpleButton.hoverCallback = () => this.onGameMachineOver(this.thin_screen, "thin_screen");
        thin_screenSimpleButton.hoverOutCallback = () => this.thin_screen.__Animation.play();
        thin_screenSimpleButton.pixelPerfect = true;
        const thin_screenShowHint = new ShowHint(thin_screen);
        thin_screenShowHint.text = "thinice_hint";
        const thin_screenMoveTo = new MoveTo(thin_screen);
        thin_screenMoveTo.x = 1100;
        thin_screenMoveTo.y = 380;

        // astro_screen (components)
        const astro_screenAnimation = new Animation(astro_screen);
        astro_screenAnimation.key = "astro_screen";
        astro_screenAnimation.end = 18;
        const astro_screenShowHint = new ShowHint(astro_screen);
        astro_screenShowHint.text = "astro_hint";
        const astro_screenSimpleButton = new SimpleButton(astro_screen);
        astro_screenSimpleButton.hoverCallback = () => this.onGameMachineOver(this.astro_screen, "astro_screen");
        astro_screenSimpleButton.hoverOutCallback = () => this.astro_screen.__Animation.play();
        astro_screenSimpleButton.pixelPerfect = true;
        const astro_screenMoveTo = new MoveTo(astro_screen);
        astro_screenMoveTo.x = 1190;
        astro_screenMoveTo.y = 460;

        this.targetRed8 = targetRed8;
        this.targetBlue8 = targetBlue8;
        this.targetRed7 = targetRed7;
        this.targetBlue7 = targetBlue7;
        this.targetRed6 = targetRed6;
        this.targetBlue6 = targetBlue6;
        this.targetRed5 = targetRed5;
        this.targetBlue5 = targetBlue5;
        this.targetRed4 = targetRed4;
        this.targetBlue4 = targetBlue4;
        this.targetRed3 = targetRed3;
        this.targetBlue3 = targetBlue3;
        this.targetRed2 = targetRed2;
        this.targetBlue2 = targetBlue2;
        this.targetRed1 = targetRed1;
        this.targetBlue1 = targetBlue1;
        this.targetRed10 = targetRed10;
        this.targetBlue10 = targetBlue10;
        this.targetRed9 = targetRed9;
        this.targetBlue9 = targetBlue9;
        this.monsterRed = monsterRed;
        this.monsterBlue = monsterBlue;
        this.red_points = red_points;
        this.blue_points = blue_points;
        this.bits_screen = bits_screen;
        this.thin_screen = thin_screen;
        this.astro_screen = astro_screen;
        this.screen = screen;
        this.screen_time = screen_time;
        this.target_snowballs = target_snowballs;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    create() {
        super.create()

        this.PRE_GAME_STATE = 'pre'
        this.PLAY_GAME_STATE = 'play'
        this.POST_GAME_STATE = 'post'

        this.GAME_START_SECOND = 15
        this.GAME_STOP_SECOND = 45
        this.GAME_PLAY_MINUTE_DURATION = 1
        this.GAME_PLAY_SECOND_DURATION = 30
        this.GAME_PLAY_TOTAL_DURATION = 90

        this.TARGETS_DURATION = 4
        this.TARGET_DOWN_TO_PARK_MS = 120

        this._team1Score = 0
        this._team2Score = 0
        this._gameState = this.PRE_GAME_STATE
        this._gameProgress = this.GAME_PLAY_TOTAL_DURATION
        this._currentGameMinute = this.GAME_PLAY_MINUTE_DURATION
        this._currentGameSecond = this.GAME_PLAY_SECOND_DURATION

        this._targetsTeam1 = [this.targetRed1, this.targetRed2, this.targetRed3, this.targetRed4, this.targetRed5, this.targetRed6, this.targetRed7, this.targetRed8, this.targetRed9,this.targetRed10, this.monsterRed]
        this._targetsTeam2 = [this.targetBlue1, this.targetBlue2, this.targetBlue3, this.targetBlue4, this.targetBlue5, this.targetBlue6, this.targetBlue7, this.targetBlue8, this.targetBlue9, this.targetBlue10, this.monsterBlue]
        this._targetsLength = this._targetsTeam1.length
        this._targetsUp = new Array(this._targetsLength).fill(null)

        this._targetsTeam1.forEach((target, i) => {
            target._tgColor = 'red'
            target._tgType = this.getTargetTypeByIndex(i)
        })

        this._targetsTeam2.forEach((target, i) => {
            target._tgColor = 'blue'
            target._tgType = this.getTargetTypeByIndex(i)
        })

        this._now = this.world.getWorldTime()
        this._currentMinute = this._now.getMinutes()
        this._currentSecond = this._now.getSeconds()
        this.setInitialStateFromClock()

        this.time.addEvent({
            delay: 1000,
            callback: () => this.updateTime(),
            loop: true
        })
    }

    updateTime() {
        this._now = this.world.getWorldTime()
        this._currentMinute = this._now.getMinutes()
        this._currentSecond = this._now.getSeconds()

        this.targetGameCheckState(this._currentMinute, this._currentSecond)
    }

    onSnowballComplete(ball, x, y) {
        const localPoint = this.target_snowballs.getLocalPoint(x, y)
        if (Phaser.Geom.Polygon.Contains(this.target_snowballs.geom, localPoint.x, localPoint.y)) {
            this.interface.main.snowballFactory.destroy(ball)
        }

        for (let i = 0; i < this._targetsLength; i++) {
            const target = this._targetsUp[i]
            if (!target || target._isResolvingHit) continue

            const hitBounds = target.hit?.getBounds ? target.hit.getBounds() : target.getBounds()
            const currentAnim = target.anims?.currentAnim?.key
            if (!hitBounds.contains(x, y) || !currentAnim?.endsWith('_up') || target._tgState !== 'up') continue

            if (target.anims.isPlaying) target.anims.stop()
            this.clearPendingTargetState(target)

            target._isResolvingHit = true
            this.awardPoint(target)
            this.playTargetState(target, 'hit')
            this._targetsUp[i] = null

            return true
        }
        return false
    }

    activateNextTarget() {
        const upIndex = this._gameProgress % this._targetsLength
        const downIndex = (this._gameProgress + this.TARGETS_DURATION) % this._targetsLength
        const upTarget = this._currentSecond % 2 === 0 ? this._targetsTeam1[upIndex] : this._targetsTeam2[upIndex]
        if (upTarget._isResolvingHit) return

        const oldTarget = this._targetsUp[upIndex]
        if (oldTarget && oldTarget !== upTarget) {
            if (!oldTarget._isResolvingHit) this.playTargetState(oldTarget, 'down')
            this._targetsUp[upIndex] = null
        }

        this._targetsUp[upIndex] = upTarget
        this.playTargetState(upTarget, 'up')

        const downTarget = this._targetsUp[downIndex]
        if (downTarget) {
            if (!downTarget._isResolvingHit) this.playTargetState(downTarget, 'down')
            this._targetsUp[downIndex] = null
        }
    }

    playTargetState(target, state) {
        this.clearPendingTargetState(target)

        if (target._isResolvingHit && state !== 'hit' && state !== 'park') return null
        target._tgState = state

        if (state === 'park') {
            target._isResolvingHit = false
            target.anims.stop()
            target.setFrame(this.getParkFrameName(target))
            return null
        }

        const animKey = `${target._tgType}_${target._tgColor}_${state}`
        target.play(animKey, false)

        if (state === 'hit') {
            const onHitComplete = () => this.playTargetState(target, 'park')
            target.once(`animationcomplete-${animKey}`, onHitComplete)
            target._pendingStateEvent = `animationcomplete-${animKey}`
            target._pendingStateHandler = onHitComplete
        }

        if (state === 'down') target._pendingDownTimer = this.time.delayedCall(this.TARGET_DOWN_TO_PARK_MS, () => this.playTargetState(target, 'park'))
        return animKey
    }

    clearPendingTargetState(target) {
        if (target._pendingDownTimer) {
            target._pendingDownTimer.remove(false)
            target._pendingDownTimer = null
        }

        if (target._pendingStateEvent && target._pendingStateHandler) {
            target.off(target._pendingStateEvent, target._pendingStateHandler)
            target._pendingStateEvent = null
            target._pendingStateHandler = null
        }
    }

    getParkFrameName(target) {
        const prefix = target._tgType === 'monster' ? 'monster' : target._tgType === 'target_big' ? 'target_big' : 'target'
        return `${prefix}_${target._tgColor}/${prefix}_${target._tgColor}0001`
    }

    getTargetTypeByIndex(index) {
        return index === this._targetsLength - 1 ? 'monster' : index <= 3 ? 'target_big' : 'target'
    }

    setInitialStateFromClock() {
        this.settleAllTargetsToPark()

        const isOddMinute = Boolean(this._currentMinute % 2)
        if (isOddMinute && this._currentSecond < this.GAME_START_SECOND) return this.changeStateToPreGame()
        if (!isOddMinute && this._currentSecond >= this.GAME_STOP_SECOND) return this.changeStateToPostGame()

        this.changeStateToPlayGame()

        const total = isOddMinute ? this.GAME_PLAY_TOTAL_DURATION - (this._currentSecond - this.GAME_START_SECOND) : this.GAME_STOP_SECOND - this._currentSecond
        this._gameProgress = total
        this._currentGameMinute = Math.floor(total / 60)
        this._currentGameSecond = total % 60

        this.updateGameTimer()
    }

    settleAllTargetsToPark() {
        for (let i = 0; i < this._targetsLength; i++) {
            this.playTargetState(this._targetsTeam1[i], 'park')
            this.playTargetState(this._targetsTeam2[i], 'park')
            this._targetsUp[i] = null
        }
    }

    settleTargets(state) {
        for (let i = 0; i < this._targetsLength; i++) {
            const target = this._targetsUp[i]
            if (!target) continue

            target._isResolvingHit = false
            this.clearPendingTargetState(target)
            this.playTargetState(target, state)
            this._targetsUp[i] = null
        }
    }

    updateGameTimer() {
        const sec = this._currentGameSecond.toString().padStart(2, '0')
        const min = this._currentGameMinute.toString().padStart(2, '0')
        this.screen_time.text = `${min}:${sec}`
    }

    setScreenTimeVisible(state) {
        this.screen.setVisible(!state)
        this.screen_time.setVisible(state)
    }

    changeStateToPreGame() {
        this._gameState = this.PRE_GAME_STATE

        this.setScreenTimeVisible(false)
        this.screen.play('screen/pregame')

        this._team1Score = 0
        this._team2Score = 0

        this.red_points.text = '00'
        this.blue_points.text = '00'
        this.screen_time.text = '01:30'

        this.settleAllTargetsToPark()
    }

    changeStateToPlayGame() {
        this._gameState = this.PLAY_GAME_STATE

        this.setScreenTimeVisible(true)

        this._gameProgress = this.GAME_PLAY_TOTAL_DURATION
        this._currentGameMinute = this.GAME_PLAY_MINUTE_DURATION
        this._currentGameSecond = this.GAME_PLAY_SECOND_DURATION

        this.updateGameTimer()
    }

    changeStateToPostGame() {
        this._gameState = this.POST_GAME_STATE
        this.setScreenTimeVisible(false)

        if (this._team1Score === this._team2Score) {
            this.screen.play('screen/postgametie')
        } else if (this._team1Score > this._team2Score) {
            this.screen.play('screen/postgame1')
        } else {
            this.screen.play('screen/postgame2')
        }

        this.settleTargets('down')
    }

    targetGameCheckState(minute, second) {
        if (this._gameState === this.PLAY_GAME_STATE) {
            if (!(minute % 2)) this.playGameCheck(second)
            if (this._gameState !== this.PLAY_GAME_STATE) return

            return this.updatePlayGame()
        }

        if (this._gameState === this.POST_GAME_STATE) return this.postGameCheck(second)
        this.preGameCheck(second)
    }

    preGameCheck(second) {
        if (second >= this.GAME_START_SECOND) return this.changeStateToPlayGame()
    }

    playGameCheck(second) {
        if (second >= this.GAME_STOP_SECOND) return this.changeStateToPostGame()
    }

    postGameCheck(second) {
        if (second <= this.GAME_STOP_SECOND) return this.changeStateToPreGame()
    }

    updatePlayGame() {
        if (this._gameState !== this.PLAY_GAME_STATE) return

        this.activateNextTarget()
        this._gameProgress -= 1
        this._currentGameSecond -= 1

        if (this._currentGameSecond < 0) {
            this._currentGameSecond = 59
            this._currentGameMinute = 0
        }

        this.updateGameTimer()
    }

    awardPoint(target) {
        if (this._targetsTeam1.includes(target)) {
            this._team1Score += 1
            this.red_points.text = this._team1Score.toString().padStart(2, '0')
            return
        }

        if (this._targetsTeam2.includes(target)) {
            this._team2Score += 1
            this.blue_points.text = this._team2Score.toString().padStart(2, '0')
        }
    }

    onGameMachineOver(screen, frame) {
        screen.__Animation.stop()
        screen.setFrame(frame + '-hover')
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
