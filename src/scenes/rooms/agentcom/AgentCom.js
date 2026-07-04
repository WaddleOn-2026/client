import { Animation, Button, ShowHint, Zone, MoveTo } from "@components/components";
import RoomScene from "../RoomScene";

/* START OF COMPILED CODE */

export default class AgentCom extends RoomScene {

    constructor() {
        super("AgentCom");

        /** @type {Phaser.GameObjects.Sprite} */
        this.drop2;
        /** @type {Phaser.GameObjects.Sprite} */
        this.dropC;
        /** @type {Phaser.GameObjects.Sprite} */
        this.dropD;
        /** @type {Phaser.GameObjects.Sprite} */
        this.drop3;
        /** @type {Phaser.GameObjects.Sprite} */
        this.dropE;
        /** @type {Phaser.GameObjects.Sprite} */
        this.dropF;
        /** @type {Phaser.GameObjects.Sprite} */
        this.drop4;
        /** @type {Phaser.GameObjects.Sprite} */
        this.dropG;
        /** @type {Phaser.GameObjects.Sprite} */
        this.drop5;
        /** @type {Phaser.GameObjects.Sprite} */
        this.drop1;
        /** @type {Phaser.GameObjects.Sprite} */
        this.dropA;
        /** @type {Phaser.GameObjects.Sprite} */
        this.dropB;
        /** @type {Phaser.GameObjects.Sprite} */
        this.boxH;
        /** @type {Phaser.GameObjects.Sprite} */
        this.boxG;
        /** @type {Phaser.GameObjects.Sprite} */
        this.boxF;
        /** @type {Phaser.GameObjects.Sprite} */
        this.boxE;
        /** @type {Phaser.GameObjects.Sprite} */
        this.boxD;
        /** @type {Phaser.GameObjects.Sprite} */
        this.boxC;
        /** @type {Phaser.GameObjects.Sprite} */
        this.boxB;
        /** @type {Phaser.GameObjects.Sprite} */
        this.boxA;
        /** @type {Phaser.GameObjects.Sprite} */
        this.bar1;
        /** @type {Phaser.GameObjects.Sprite} */
        this.bar2;
        /** @type {Phaser.GameObjects.Sprite} */
        this.bar3;
        /** @type {Phaser.GameObjects.Sprite} */
        this.bar4;
        /** @type {Phaser.GameObjects.Sprite} */
        this.bar5;
        /** @type {Phaser.GameObjects.Sprite} */
        this.bar6;
        /** @type {Phaser.GameObjects.Sprite} */
        this.bar7;
        /** @type {Phaser.GameObjects.Sprite} */
        this.bar8;
        /** @type {Phaser.GameObjects.Sprite} */
        this.bar9;
        /** @type {Phaser.GameObjects.Sprite} */
        this.curveB4;
        /** @type {Phaser.GameObjects.Sprite} */
        this.curveB3;
        /** @type {Phaser.GameObjects.Sprite} */
        this.curveB2;
        /** @type {Phaser.GameObjects.Sprite} */
        this.curveB1;
        /** @type {Phaser.GameObjects.Sprite} */
        this.curveA4;
        /** @type {Phaser.GameObjects.Sprite} */
        this.curveA3;
        /** @type {Phaser.GameObjects.Sprite} */
        this.curveA2;
        /** @type {Phaser.GameObjects.Sprite} */
        this.curveA1;
        /** @type {Phaser.GameObjects.Sprite} */
        this.markJ;
        /** @type {Phaser.GameObjects.Sprite} */
        this.markI;
        /** @type {Phaser.GameObjects.Sprite} */
        this.markH;
        /** @type {Phaser.GameObjects.Sprite} */
        this.markG;
        /** @type {Phaser.GameObjects.Sprite} */
        this.markF;
        /** @type {Phaser.GameObjects.Sprite} */
        this.markE;
        /** @type {Phaser.GameObjects.Sprite} */
        this.markD;
        /** @type {Phaser.GameObjects.Sprite} */
        this.markC;
        /** @type {Phaser.GameObjects.Sprite} */
        this.markB;
        /** @type {Phaser.GameObjects.Sprite} */
        this.markA;
        /** @type {Phaser.GameObjects.Sprite} */
        this.spy_drills;
        /** @type {Phaser.GameObjects.Sprite} */
        this.sys_def;
        /** @type {Phaser.GameObjects.Sprite} */
        this.spy_drills_markA;
        /** @type {Phaser.GameObjects.Sprite} */
        this.spy_drills_markB;
        /** @type {Phaser.GameObjects.Sprite} */
        this.spy_drills_markC;
        /** @type {Phaser.GameObjects.Sprite} */
        this.spy_drills_markD;
        /** @type {Phaser.GameObjects.Sprite} */
        this.spy_drills_markE;
        /** @type {Phaser.GameObjects.Sprite} */
        this.spy_drills_markF;
        /** @type {Phaser.GameObjects.Sprite} */
        this.spy_drills_bar3;
        /** @type {Phaser.GameObjects.Sprite} */
        this.spy_drills_bar4;
        /** @type {Phaser.GameObjects.Sprite} */
        this.spy_drills_bar5;
        /** @type {Phaser.GameObjects.Sprite} */
        this.spy_drills_bar6;
        /** @type {Phaser.GameObjects.Sprite} */
        this.exit;
        /** @type {Phaser.GameObjects.Sprite} */
        this.missions;
        /** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Container|Phaser.GameObjects.Sprite>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'agentlobbyroom': () => this.triggerRoom(212, 980, 490),
            'missions': () => this.interface.prompt.showWindow('Feature under development.', 'single'),
            'defender': () => this.interface.prompt.showWindow('Feature under development.', 'single'),
            'system': () => this.interface.prompt.showWindow('Feature under development.', 'single'),
        }

        this.music = 'Command_Room_Revisited'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("agentcom-pack", "assets/media/rooms/agentcom/agentcom-pack.json");
    }

    /** @returns {void} */
    _create() {

        // bg_back
        this.add.image(747, 477, "agentcom", "bg_back");

        // epf_badge
        this.add.image(1134, 169.5, "agentcom", "epf_badge");

        // drop2
        const drop2 = this.add.sprite(1422, 72, "agentcom", "drop/drop10001");

        // dropC
        const dropC = this.add.sprite(1418, 77, "agentcom", "drop/drop20001");

        // dropD
        const dropD = this.add.sprite(1427, 77, "agentcom", "drop/drop20001");

        // drop3
        const drop3 = this.add.sprite(1431, 72, "agentcom", "drop/drop10001");

        // dropE
        const dropE = this.add.sprite(1437, 77, "agentcom", "drop/drop20001");

        // dropF
        const dropF = this.add.sprite(1447, 77, "agentcom", "drop/drop20001");

        // drop4
        const drop4 = this.add.sprite(1442, 72, "agentcom", "drop/drop10001");

        // dropG
        const dropG = this.add.sprite(1456, 77, "agentcom", "drop/drop20001");

        // drop5
        const drop5 = this.add.sprite(1451, 72, "agentcom", "drop/drop10001");

        // drop1
        const drop1 = this.add.sprite(1216, 72, "agentcom", "drop/drop10001");

        // dropA
        const dropA = this.add.sprite(1212, 77, "agentcom", "drop/drop20001");

        // dropB
        const dropB = this.add.sprite(1221, 77, "agentcom", "drop/drop20001");

        // water
        const water = this.add.container(1081, 22);

        // water12
        const water12 = this.add.sprite(425, 6, "agentcom", "water/water120001");
        water.add(water12);

        // water9
        const water9 = this.add.sprite(94, 0, "agentcom", "water/water90001");
        water.add(water9);

        // water5
        const water5 = this.add.sprite(411, 307, "agentcom", "water/water50001");
        water.add(water5);

        // water10
        const water10 = this.add.sprite(143, 14, "agentcom", "water/water100001");
        water.add(water10);

        // water11
        const water11 = this.add.sprite(355, 22, "agentcom", "water/water110001");
        water.add(water11);

        // epf_water
        const epf_water = this.add.sprite(98.5, 135, "agentcom", "epf_water/epf_water0001");
        water.add(epf_water);

        // water6
        const water6 = this.add.sprite(411, 357, "agentcom", "water/water60001");
        water.add(water6);

        // water4
        const water4 = this.add.sprite(359, 189, "agentcom", "water/water40001");
        water.add(water4);

        // water1
        const water1 = this.add.sprite(116, 184, "agentcom", "water/water10001");
        water.add(water1);

        // water2
        const water2 = this.add.sprite(0, 221, "agentcom", "water/water20001");
        water.add(water2);

        // screen_box
        const screen_box = this.add.container(902, 140);

        // screen_box_back
        const screen_box_back = this.add.image(0, 0, "agentcom", "screen_box_back");
        screen_box.add(screen_box_back);

        // boxH
        const boxH = this.add.sprite(0, 0, "agentcom", "screen_box/screen_box0001");
        screen_box.add(boxH);

        // boxG
        const boxG = this.add.sprite(0, 0, "agentcom", "screen_box/screen_box0001");
        screen_box.add(boxG);

        // boxF
        const boxF = this.add.sprite(0, 0, "agentcom", "screen_box/screen_box0001");
        screen_box.add(boxF);

        // boxE
        const boxE = this.add.sprite(0, 0, "agentcom", "screen_box/screen_box0001");
        screen_box.add(boxE);

        // boxD
        const boxD = this.add.sprite(0, 0, "agentcom", "screen_box/screen_box0001");
        screen_box.add(boxD);

        // boxC
        const boxC = this.add.sprite(0, 0, "agentcom", "screen_box/screen_box0001");
        screen_box.add(boxC);

        // boxB
        const boxB = this.add.sprite(0, 0, "agentcom", "screen_box/screen_box0001");
        screen_box.add(boxB);

        // boxA
        const boxA = this.add.sprite(0, 0, "agentcom", "screen_box/screen_box0001");
        screen_box.add(boxA);

        // screen_box1
        const screen_box1 = this.add.container(595, 144);

        // screen_box1_back
        const screen_box1_back = this.add.image(39, 1, "agentcom", "screen_box1_back");
        screen_box1.add(screen_box1_back);

        // bar1
        const bar1 = this.add.sprite(0, 0, "agentcom", "screen_box1/screen_box10001");
        screen_box1.add(bar1);

        // bar2
        const bar2 = this.add.sprite(10, 0, "agentcom", "screen_box1/screen_box10001");
        screen_box1.add(bar2);

        // bar3
        const bar3 = this.add.sprite(20, 0, "agentcom", "screen_box1/screen_box10001");
        screen_box1.add(bar3);

        // bar4
        const bar4 = this.add.sprite(30, 0, "agentcom", "screen_box1/screen_box10001");
        screen_box1.add(bar4);

        // bar5
        const bar5 = this.add.sprite(40, 0, "agentcom", "screen_box1/screen_box10001");
        screen_box1.add(bar5);

        // bar6
        const bar6 = this.add.sprite(50, 0, "agentcom", "screen_box1/screen_box10001");
        screen_box1.add(bar6);

        // bar7
        const bar7 = this.add.sprite(60, 0, "agentcom", "screen_box1/screen_box10001");
        screen_box1.add(bar7);

        // bar8
        const bar8 = this.add.sprite(70, 0, "agentcom", "screen_box1/screen_box10001");
        screen_box1.add(bar8);

        // bar9
        const bar9 = this.add.sprite(80, 0, "agentcom", "screen_box1/screen_box10001");
        screen_box1.add(bar9);

        // screen_curves
        const screen_curves = this.add.container(640, 205);

        // screen_curves_back
        const screen_curves_back = this.add.image(1, 4, "agentcom", "screen_curves_back");
        screen_curves.add(screen_curves_back);

        // curveB4
        const curveB4 = this.add.sprite(0, 6, "agentcom", "screen_curves/screen_curves70001");
        screen_curves.add(curveB4);

        // curveB3
        const curveB3 = this.add.sprite(0, 0, "agentcom", "screen_curves/screen_curves60001");
        screen_curves.add(curveB3);

        // curveB2
        const curveB2 = this.add.sprite(0, 6, "agentcom", "screen_curves/screen_curves50001");
        screen_curves.add(curveB2);

        // curveB1
        const curveB1 = this.add.sprite(0, 0, "agentcom", "screen_curves/screen_curves40001");
        screen_curves.add(curveB1);

        // curveA4
        const curveA4 = this.add.sprite(0, 6, "agentcom", "screen_curves/screen_curves30001");
        screen_curves.add(curveA4);

        // curveA3
        const curveA3 = this.add.sprite(0, 0, "agentcom", "screen_curves/screen_curves20001");
        screen_curves.add(curveA3);

        // curveA2
        const curveA2 = this.add.sprite(0, 6, "agentcom", "screen_curves/screen_curves10001");
        screen_curves.add(curveA2);

        // curveA1
        const curveA1 = this.add.sprite(0, 0, "agentcom", "screen_curves/screen_curves0001");
        screen_curves.add(curveA1);

        // screen_mark
        const screen_mark = this.add.container(638, 177);

        // screen_mark_back
        const screen_mark_back = this.add.image(0, 0, "agentcom", "screen_mark_back");
        screen_mark.add(screen_mark_back);

        // markJ
        const markJ = this.add.sprite(1, -1, "agentcom", "screen_mark/screen_mark90001");
        screen_mark.add(markJ);

        // markI
        const markI = this.add.sprite(1, -1, "agentcom", "screen_mark/screen_mark80001");
        screen_mark.add(markI);

        // markH
        const markH = this.add.sprite(1, -1, "agentcom", "screen_mark/screen_mark70001");
        screen_mark.add(markH);

        // markG
        const markG = this.add.sprite(1, -1, "agentcom", "screen_mark/screen_mark60001");
        screen_mark.add(markG);

        // markF
        const markF = this.add.sprite(1, -1, "agentcom", "screen_mark/screen_mark50001");
        screen_mark.add(markF);

        // markE
        const markE = this.add.sprite(1, -1, "agentcom", "screen_mark/screen_mark40001");
        screen_mark.add(markE);

        // markD
        const markD = this.add.sprite(1, -1, "agentcom", "screen_mark/screen_mark30001");
        screen_mark.add(markD);

        // markC
        const markC = this.add.sprite(1, -1, "agentcom", "screen_mark/screen_mark20001");
        screen_mark.add(markC);

        // markB
        const markB = this.add.sprite(1, -1, "agentcom", "screen_mark/screen_mark10001");
        screen_mark.add(markB);

        // markA
        const markA = this.add.sprite(1, -1, "agentcom", "screen_mark/screen_mark0001");
        screen_mark.add(markA);

        // screen
        this.add.image(760, 190, "agentcom", "screen");

        // spy_drills_location
        const spy_drills_location = this.add.sprite(162.5, 119, "agentcom", "spy_drills_location/spy_drills_location0001");

        // spy_drills_screen
        this.add.image(102, 214, "agentcom", "spy_drills_screen");

        // spy_drills
        const spy_drills = this.add.sprite(97, 15, "agentcom", "spy_drills/spy_drills0001");
        spy_drills.visible = false;

        // sys_def_back
        this.add.image(438, 100, "agentcom", "sys_def_back");

        // sys_def_lines_back
        const sys_def_lines_back = this.add.sprite(438, 99, "agentcom", "sys_def_lines/sys_def_lines_back0001");

        // sys_def_lines
        const sys_def_lines = this.add.sprite(438, 100, "agentcom", "sys_def_lines/sys_def_lines0001");

        // sys_def_screen
        this.add.image(350, 139, "agentcom", "sys_def_screen");

        // sys_def
        const sys_def = this.add.sprite(350.5, -62, "agentcom", "sys_def/sys_def0001");
        sys_def.visible = false;

        // bg_front
        this.add.image(722.5, 470, "agentcom", "bg_front");

        // sys_def_bar_back
        this.add.image(343, 32, "agentcom", "sys_def_bar_back");

        // sys_def_bar
        const sys_def_bar = this.add.sprite(317, 32, "agentcom", "sys_def_bar/sys_def_bar0001");

        // spy_tv
        this.add.image(58, 60.5, "agentcom", "spy_tv");

        // spy_drills_marks
        const spy_drills_marks = this.add.container(136, 36);

        // spy_drills_markA
        const spy_drills_markA = this.add.sprite(0, 1, "agentcom", "spy_drills_mark/spy_drills_mark0001");
        spy_drills_marks.add(spy_drills_markA);

        // spy_drills_markB
        const spy_drills_markB = this.add.sprite(2, 0, "agentcom", "spy_drills_mark/spy_drills_mark10001");
        spy_drills_marks.add(spy_drills_markB);

        // spy_drills_markC
        const spy_drills_markC = this.add.sprite(0, 1, "agentcom", "spy_drills_mark/spy_drills_mark20001");
        spy_drills_marks.add(spy_drills_markC);

        // spy_drills_markD
        const spy_drills_markD = this.add.sprite(2, 0, "agentcom", "spy_drills_mark/spy_drills_mark30001");
        spy_drills_marks.add(spy_drills_markD);

        // spy_drills_markE
        const spy_drills_markE = this.add.sprite(2, 1, "agentcom", "spy_drills_mark/spy_drills_mark40001");
        spy_drills_marks.add(spy_drills_markE);

        // spy_drills_markF
        const spy_drills_markF = this.add.sprite(2, 0, "agentcom", "spy_drills_mark/spy_drills_mark50001");
        spy_drills_marks.add(spy_drills_markF);

        // spy_drills_bars
        const spy_drills_bars = this.add.container(-1, 32);

        // spy_drills_bar3
        const spy_drills_bar3 = this.add.sprite(0, 16, "agentcom", "spy_drills_stats/spy_drills_stats20001");
        spy_drills_bars.add(spy_drills_bar3);

        // spy_drills_bar4
        const spy_drills_bar4 = this.add.sprite(19, 11, "agentcom", "spy_drills_stats/spy_drills_stats30001");
        spy_drills_bars.add(spy_drills_bar4);

        // spy_drills_bar5
        const spy_drills_bar5 = this.add.sprite(38, 5, "agentcom", "spy_drills_stats/spy_drills_stats40001");
        spy_drills_bars.add(spy_drills_bar5);

        // spy_drills_bar6
        const spy_drills_bar6 = this.add.sprite(56, 0, "agentcom", "spy_drills_stats/spy_drills_stats50001");
        spy_drills_bars.add(spy_drills_bar6);

        // exit
        const exit = this.add.sprite(1307, 207, "agentcom", "exit/exit0001");

        // tvs
        this.add.image(765, 148, "agentcom", "tvs");

        // prison_inside
        const prison_inside = this.add.image(220.92660522460938, 540.4030960885175, "agentcom", "prison_inside");
        prison_inside.setOrigin(0.47423487203965126, 0.15611881822616994);

        // stairs
        const stairs = this.add.image(341.63363663255853, 360.643035678073, "agentcom", "stairs");
        stairs.setOrigin(0.22324369450935422, 0.6549701487362657);

        // stairs1
        const stairs1 = this.add.image(1161.3092051515307, 359.1462444342475, "agentcom", "stairs1");
        stairs1.setOrigin(0.7234800001472234, 0.5946505214178385);

        // seat3
        const seat3 = this.add.image(601.694091796875, 324.308407191924, "agentcom", "seat3");
        seat3.setOrigin(0.4877951643917976, 0.3805563344441174);

        // seat2
        const seat2 = this.add.image(578.33154296875, 395.4124929741371, "agentcom", "seat2");
        seat2.setOrigin(0.4985603874120105, 0.4130395651122931);

        // seat1
        const seat1 = this.add.image(550.4259981825202, 470.07336094833926, "agentcom", "seat1");
        seat1.setOrigin(0.4920442340792887, 0.4120637324073294);

        // seat6
        const seat6 = this.add.image(920.7550659179688, 324.2578627794518, "agentcom", "seat6");
        seat6.setOrigin(0.5164020234886406, 0.38014521372690663);

        // seat5
        const seat5 = this.add.image(942.4999748727935, 396.185791015625, "agentcom", "seat5");
        seat5.setOrigin(0.5, 0.41860273369881723);

        // seat4
        const seat4 = this.add.image(970.3508130596105, 471.0886865769344, "agentcom", "seat4");
        seat4.setOrigin(0.5063022819985497, 0.4189706600186502);

        // table1
        const table1 = this.add.image(760.5, 520.6723411308544, "agentcom", "table1");
        table1.setOrigin(0.5, 0.8630458624546921);

        // missions
        const missions = this.add.sprite(1402.3465576171875, 601.1836561170611, "agentcom", "missions");
        missions.setOrigin(0.6301980681002164, 0.6541064543818049);

        // prison_back
        const prison_back = this.add.image(756.9146118164062, 653.2001953125, "agentcom", "prison_back");
        prison_back.setOrigin(0.8010505367442491, 0.6288512906323267);

        // string
        const string = this.add.image(31.305369328342405, 637.4708039031004, "agentcom", "string");
        string.setOrigin(0.5725205182412447, 0.1714070311413942);

        // string1
        const string1 = this.add.image(167.60414166387807, 576.7509001003896, "agentcom", "string1");
        string1.setOrigin(0.4883571077611196, 0.7095720602998467);

        // seat
        const seat = this.add.image(194.5989608019013, 824.4077605704082, "agentcom", "seat");
        seat.setOrigin(0.5819725593885026, 0.3893852639781032);

        // table
        const table = this.add.container(278.7567770929936, 781.1177368164062);
        table.name = "table";

        // tv_game
        const tv_game = this.add.sprite(-28.756779586683876, -28.11774004031315, "agentcom", "tv_game/tv_game0001");
        table.add(tv_game);

        // tv_game_top
        const tv_game_top = this.add.image(3.7432204133161235, -1.1177400403131514, "agentcom", "table");
        table.add(tv_game_top);

        // table_top
        const table_top = this.add.image(280.5298351920542, 860.1866259895864, "agentcom", "table_top");
        table_top.setOrigin(0.515865548393716, 0.3063173208494262);

        // pc
        const pc = this.add.image(1201.4423829386935, 730.4686646391168, "agentcom", "pc");
        pc.setOrigin(0.816412095953769, 0.7480327671268444);

        // monitor
        const monitor = this.add.image(1049.6995132854597, 741.3271283842122, "agentcom", "monitor");
        monitor.setOrigin(0.5266040161634854, 0.6624276214690259);

        // shoes
        const shoes = this.add.image(1500.5104162822283, 701.7229038505694, "agentcom", "shoes");
        shoes.setOrigin(0.14845461854687117, 0.49397595067896116);

        // shoe
        const shoe = this.add.image(1454, 710.0304127630329, "agentcom", "shoe");
        shoe.setOrigin(0.5, 0.10698220494039175);

        // shoe1
        const shoe1 = this.add.image(1459, 728.7846732759135, "agentcom", "shoe1");
        shoe1.setOrigin(0.5, 0.14679773319806422);

        // clothes
        const clothes = this.add.image(1409.475253685555, 782.4413836106717, "agentcom", "clothes");
        clothes.setOrigin(0.6218372908951129, 0.11368079666890375);

        // light9
        const light9 = this.add.image(456, 736.4932250976562, "agentcom", "light9");
        light9.setOrigin(0.5, 0.8548964854441775);

        // light8
        const light8 = this.add.image(411, 714.6390380859375, "agentcom", "light8");
        light8.setOrigin(0.5, 0.8592714653267757);

        // light7
        const light7 = this.add.image(366, 693.00048828125, "agentcom", "light7");
        light7.setOrigin(0.5, 0.8636394673478284);

        // light6
        const light6 = this.add.image(319, 670.2410888671875, "agentcom", "light6");
        light6.setOrigin(0.5, 0.8551286768561057);

        // light5
        const light5 = this.add.image(274.9443664550781, 648.1939086914062, "agentcom", "light5");
        light5.setOrigin(0.5858509164739665, 0.8631530996121359);

        // light4
        const light4 = this.add.image(228, 625.9178466796875, "agentcom", "light4");
        light4.setOrigin(0.5, 0.8597381704809229);

        // light3
        const light3 = this.add.image(179.8220672607422, 645.1325073242188, "agentcom", "light3");
        light3.setOrigin(0.40938935358917006, 0.8605640722421233);

        // light2
        const light2 = this.add.image(134.5490264892578, 664.8828125, "agentcom", "light2");
        light2.setOrigin(0.47494532747263285, 0.8602535753934952);

        // light1
        const light1 = this.add.image(87.50312805175781, 684.884033203125, "agentcom", "light1");
        light1.setOrigin(0.5228691967379206, 0.8556554389242109);

        // light
        const light = this.add.image(41.201812744140625, 707.3931884765625, "agentcom", "light");
        light.setOrigin(0.5280730200695885, 0.8638146788047707);

        // prison
        const prison = this.add.image(10.202804104209378, 726.0216313033121, "agentcom", "prison");
        prison.setOrigin(0.35401099247864537, 0.8716946762590838);

        // prison_top
        const prison_top = this.add.image(494.1395263671875, 764.1290777300019, "agentcom", "prison_top");
        prison_top.setOrigin(0.7840337110263954, 0.9026571199762798);

        // fg
        const fg = this.add.image(1631, 982, "agentcom", "fg");
        fg.setOrigin(1, 1);

        // interface_catalogs
        const interface_catalogs = this.add.container(1631.4375517175001, 982.9085027145858);

        // epf_catalog
        const epf_catalog = this.add.image(-211.43756062073453, -219.90850639382836, "agentcom", "epf_catalog");
        interface_catalogs.add(epf_catalog);

        // epf_handbook
        const epf_handbook = this.add.image(-225.93756062073453, -108.90850639382836, "agentcom", "epf_handbook");
        interface_catalogs.add(epf_handbook);

        // spy_hit
        const spy_hit = this.add.polygon(128, 212.4440029074197, "7.409313685286108 207.529616591227 -30.185836249097704 13.76890637942742 161.84167678580891 -79.00777357075181 172.702617170059 70.17275984663362");
        spy_hit.setOrigin(0.5, 0.21537397947794207);
        spy_hit.isFilled = true;
        spy_hit.fillColor = 1690752;
        spy_hit.fillAlpha = 0.5;

        // system_hit
        const system_hit = this.add.rectangle(348, 140, 265, 150);
        system_hit.isFilled = true;
        system_hit.fillColor = 1690752;
        system_hit.fillAlpha = 0.5;

        // missions_hit
        const missions_hit = this.add.polygon(1289.7051835831096, 478.13600450348287, "26.805855161496538 197.36043940155622 27.781571949634326 16.205872853550318 65.83452668700784 -5.279413429365206 225.41987844810757 41.57450934513264 225.10332344062152 326.83104450239637 162.73378516334736 371.57043171058365 -18.524476705637966 275.4177824525787");
        missions_hit.name = "missions_hit";
        missions_hit.setOrigin(-0.08330850216726401, 0.3676820592084909);
        missions_hit.isFilled = true;
        missions_hit.fillColor = 1690752;
        missions_hit.fillAlpha = 0.5;

        // exit_hit
        const exit_hit = this.add.polygon(1323, 214, "-24.99466385405111 173.74095479159226 20.448110678981834 -2.199971126344849 130.04910903827738 6.35033911557764 147.24690533177142 198.15740144108352 53.466313214243996 186.81582700579816");
        exit_hit.isFilled = true;
        exit_hit.fillColor = 1690752;
        exit_hit.fillAlpha = 0.5;

        // seats
        const seats = this.add.container(65, 342);

        // seatMeeting05
        const seatMeeting05 = this.add.ellipse(506, 147, 80, 60);
        seatMeeting05.isFilled = true;
        seatMeeting05.fillColor = 1690752;
        seatMeeting05.fillAlpha = 0.5;
        seats.add(seatMeeting05);

        // seatMeeting03
        const seatMeeting03 = this.add.ellipse(528, 73, 80, 60);
        seatMeeting03.isFilled = true;
        seatMeeting03.fillColor = 1690752;
        seatMeeting03.fillAlpha = 0.5;
        seats.add(seatMeeting03);

        // seatMeeting01
        const seatMeeting01 = this.add.ellipse(549, 0, 80, 60);
        seatMeeting01.isFilled = true;
        seatMeeting01.fillColor = 1690752;
        seatMeeting01.fillAlpha = 0.5;
        seats.add(seatMeeting01);

        // seatMeeting06
        const seatMeeting06 = this.add.ellipse(883, 147, 80, 60);
        seatMeeting06.isFilled = true;
        seatMeeting06.fillColor = 1690752;
        seatMeeting06.fillAlpha = 0.5;
        seats.add(seatMeeting06);

        // seatMeeting04
        const seatMeeting04 = this.add.ellipse(864, 73, 80, 60);
        seatMeeting04.isFilled = true;
        seatMeeting04.fillColor = 1690752;
        seatMeeting04.fillAlpha = 0.5;
        seats.add(seatMeeting04);

        // seatMeeting02
        const seatMeeting02 = this.add.ellipse(843, 1, 80, 60);
        seatMeeting02.isFilled = true;
        seatMeeting02.fillColor = 1690752;
        seatMeeting02.fillAlpha = 0.5;
        seats.add(seatMeeting02);

        // seatPrison02
        const seatPrison02 = this.add.ellipse(129, 231, 80, 60);
        seatPrison02.isFilled = true;
        seatPrison02.fillColor = 1690752;
        seatPrison02.fillAlpha = 0.5;
        seats.add(seatPrison02);

        // seatPrison01
        const seatPrison01 = this.add.ellipse(0, 283, 80, 60);
        seatPrison01.isFilled = true;
        seatPrison01.fillColor = 1690752;
        seatPrison01.fillAlpha = 0.5;
        seats.add(seatPrison01);

        // seatSecurity
        const seatSecurity = this.add.ellipse(135, 507, 80, 60);
        seatSecurity.isFilled = true;
        seatSecurity.fillColor = 1690752;
        seatSecurity.fillAlpha = 0.5;
        seats.add(seatSecurity);

        // lists
        const sort = [fg, interface_catalogs, prison_top, prison, light1, light2, light3, light4, light5, light6, light7, light8, light9, light, clothes, shoe1, shoe, shoes, monitor, pc, table_top, table, seat, string1, string, prison_back, missions, table1, seat4, seat5, seat6, seat1, seat2, seat3, stairs1, stairs, prison_inside];

        // water12 (components)
        const water12Animation = new Animation(water12);
        water12Animation.key = "water/water12";
        water12Animation.end = 6;

        // water9 (components)
        const water9Animation = new Animation(water9);
        water9Animation.key = "water/water9";
        water9Animation.end = 6;

        // water5 (components)
        const water5Animation = new Animation(water5);
        water5Animation.key = "water/water5";
        water5Animation.end = 6;

        // water10 (components)
        const water10Animation = new Animation(water10);
        water10Animation.key = "water/water10";
        water10Animation.end = 6;

        // water11 (components)
        const water11Animation = new Animation(water11);
        water11Animation.key = "water/water11";
        water11Animation.end = 6;

        // epf_water (components)
        const epf_waterAnimation = new Animation(epf_water);
        epf_waterAnimation.key = "epf_water/epf_water";
        epf_waterAnimation.end = 7;

        // water6 (components)
        const water6Animation = new Animation(water6);
        water6Animation.key = "water/water6";
        water6Animation.end = 6;

        // water4 (components)
        const water4Animation = new Animation(water4);
        water4Animation.key = "water/water4";
        water4Animation.end = 6;

        // water1 (components)
        const water1Animation = new Animation(water1);
        water1Animation.key = "water/water1";
        water1Animation.end = 6;

        // water2 (components)
        const water2Animation = new Animation(water2);
        water2Animation.key = "water/water2";
        water2Animation.end = 6;

        // spy_drills_location (components)
        const spy_drills_locationAnimation = new Animation(spy_drills_location);
        spy_drills_locationAnimation.key = "spy_drills_location/spy_drills_location";
        spy_drills_locationAnimation.end = 401;

        // sys_def_lines_back (components)
        const sys_def_lines_backAnimation = new Animation(sys_def_lines_back);
        sys_def_lines_backAnimation.key = "sys_def_lines/sys_def_lines_back";
        sys_def_lines_backAnimation.end = 21;

        // sys_def_lines (components)
        const sys_def_linesAnimation = new Animation(sys_def_lines);
        sys_def_linesAnimation.key = "sys_def_lines/sys_def_lines";
        sys_def_linesAnimation.end = 321;

        // sys_def_bar (components)
        const sys_def_barAnimation = new Animation(sys_def_bar);
        sys_def_barAnimation.key = "sys_def_bar/sys_def_bar";
        sys_def_barAnimation.end = 85;

        // tv_game (components)
        const tv_gameAnimation = new Animation(tv_game);
        tv_gameAnimation.key = "tv_game/tv_game";
        tv_gameAnimation.end = 121;

        // epf_catalog (components)
        const epf_catalogButton = new Button(epf_catalog);
        epf_catalogButton.spriteName = "epf_catalog";

        // epf_handbook (components)
        const epf_handbookButton = new Button(epf_handbook);
        epf_handbookButton.spriteName = "epf_handbook";
        epf_handbookButton.activeFrame = false;

        // spy_hit (components)
        const spy_hitZone = new Zone(spy_hit);
        spy_hitZone.hoverCallback = () => this.onSpyOver();
        spy_hitZone.hoverOutCallback = () => this.onSpyOut();
        spy_hitZone.isPolygon = true;
        const spy_hitMoveTo = new MoveTo(spy_hit);
        spy_hitMoveTo.x = 180;
        spy_hitMoveTo.y = 360;
        const spy_hitShowHint = new ShowHint(spy_hit);
        spy_hitShowHint.text = "Spy Drills";

        // system_hit (components)
        const system_hitZone = new Zone(system_hit);
        system_hitZone.hoverCallback = () => this.onSystemOver();
        system_hitZone.hoverOutCallback = () => this.onSystemOut();
        const system_hitMoveTo = new MoveTo(system_hit);
        system_hitMoveTo.x = 360;
        system_hitMoveTo.y = 300;
        const system_hitShowHint = new ShowHint(system_hit);
        system_hitShowHint.text = "System Defender";

        // missions_hit (components)
        const missions_hitZone = new Zone(missions_hit);
        missions_hitZone.hoverCallback = () => this.onMissionOver();
        missions_hitZone.hoverOutCallback = () => this.onMissionOut();
        missions_hitZone.isPolygon = true;
        const missions_hitMoveTo = new MoveTo(missions_hit);
        missions_hitMoveTo.x = 1350;
        missions_hitMoveTo.y = 640;
        const missions_hitShowHint = new ShowHint(missions_hit);
        missions_hitShowHint.text = "PSA Missions";

        // exit_hit (components)
        const exit_hitZone = new Zone(exit_hit);
        exit_hitZone.hoverCallback = () => this.onExitOver();
        exit_hitZone.hoverOutCallback = () => this.onExitOut();
        exit_hitZone.isPolygon = true;
        const exit_hitMoveTo = new MoveTo(exit_hit);
        exit_hitMoveTo.x = 1300;
        exit_hitMoveTo.y = 300;

        // seatMeeting05 (components)
        const seatMeeting05Zone = new Zone(seatMeeting05);
        seatMeeting05Zone.callback = () => this.world.client.sendMove(570, 490);
        seatMeeting05Zone.useHandCursor = false;

        // seatMeeting03 (components)
        const seatMeeting03Zone = new Zone(seatMeeting03);
        seatMeeting03Zone.callback = () => this.world.client.sendMove(592, 414);
        seatMeeting03Zone.useHandCursor = false;

        // seatMeeting01 (components)
        const seatMeeting01Zone = new Zone(seatMeeting01);
        seatMeeting01Zone.callback = () => this.world.client.sendMove(614, 342);
        seatMeeting01Zone.useHandCursor = false;

        // seatMeeting06 (components)
        const seatMeeting06Zone = new Zone(seatMeeting06);
        seatMeeting06Zone.callback = () => this.world.client.sendMove(952, 490);
        seatMeeting06Zone.useHandCursor = false;

        // seatMeeting04 (components)
        const seatMeeting04Zone = new Zone(seatMeeting04);
        seatMeeting04Zone.callback = () => this.world.client.sendMove(930, 414);
        seatMeeting04Zone.useHandCursor = false;

        // seatMeeting02 (components)
        const seatMeeting02Zone = new Zone(seatMeeting02);
        seatMeeting02Zone.callback = () => this.world.client.sendMove(908, 342);
        seatMeeting02Zone.useHandCursor = false;

        // seatPrison02 (components)
        const seatPrison02Zone = new Zone(seatPrison02);
        seatPrison02Zone.callback = () => this.world.client.sendMove(196, 572);
        seatPrison02Zone.useHandCursor = false;

        // seatPrison01 (components)
        const seatPrison01Zone = new Zone(seatPrison01);
        seatPrison01Zone.callback = () => this.world.client.sendMove(60, 632);
        seatPrison01Zone.useHandCursor = false;

        // seatSecurity (components)
        const seatSecurityZone = new Zone(seatSecurity);
        seatSecurityZone.callback = () => this.world.client.sendMove(196, 846);
        seatSecurityZone.useHandCursor = false;

        this.drop2 = drop2;
        this.dropC = dropC;
        this.dropD = dropD;
        this.drop3 = drop3;
        this.dropE = dropE;
        this.dropF = dropF;
        this.drop4 = drop4;
        this.dropG = dropG;
        this.drop5 = drop5;
        this.drop1 = drop1;
        this.dropA = dropA;
        this.dropB = dropB;
        this.boxH = boxH;
        this.boxG = boxG;
        this.boxF = boxF;
        this.boxE = boxE;
        this.boxD = boxD;
        this.boxC = boxC;
        this.boxB = boxB;
        this.boxA = boxA;
        this.bar1 = bar1;
        this.bar2 = bar2;
        this.bar3 = bar3;
        this.bar4 = bar4;
        this.bar5 = bar5;
        this.bar6 = bar6;
        this.bar7 = bar7;
        this.bar8 = bar8;
        this.bar9 = bar9;
        this.curveB4 = curveB4;
        this.curveB3 = curveB3;
        this.curveB2 = curveB2;
        this.curveB1 = curveB1;
        this.curveA4 = curveA4;
        this.curveA3 = curveA3;
        this.curveA2 = curveA2;
        this.curveA1 = curveA1;
        this.markJ = markJ;
        this.markI = markI;
        this.markH = markH;
        this.markG = markG;
        this.markF = markF;
        this.markE = markE;
        this.markD = markD;
        this.markC = markC;
        this.markB = markB;
        this.markA = markA;
        this.spy_drills = spy_drills;
        this.sys_def = sys_def;
        this.spy_drills_markA = spy_drills_markA;
        this.spy_drills_markB = spy_drills_markB;
        this.spy_drills_markC = spy_drills_markC;
        this.spy_drills_markD = spy_drills_markD;
        this.spy_drills_markE = spy_drills_markE;
        this.spy_drills_markF = spy_drills_markF;
        this.spy_drills_bar3 = spy_drills_bar3;
        this.spy_drills_bar4 = spy_drills_bar4;
        this.spy_drills_bar5 = spy_drills_bar5;
        this.spy_drills_bar6 = spy_drills_bar6;
        this.exit = exit;
        this.missions = missions;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    create() {
        super.create()

        this.dropA.play({ key: "drop1", startFrame: 1 });
        this.dropB.play({ key: "drop1", startFrame: 29 });
        this.dropC.play({ key: "drop1", startFrame: 15 });
        this.dropD.play({ key: "drop1", startFrame: 36 });
        this.dropE.play({ key: "drop1", startFrame: 8 });
        this.dropF.play({ key: "drop1", startFrame: 22 });
        this.dropG.play({ key: "drop1", startFrame: 3 });
        this.drop1.play({ key: "drop", startFrame: 25 });
        this.drop2.play({ key: "drop", startFrame: 9 });
        this.drop3.play({ key: "drop", startFrame: 1 });
        this.drop4.play({ key: "drop", startFrame: 33 });
        this.drop5.play({ key: "drop", startFrame: 17 });

        this.boxA.play({ key: "screen_box", startFrame: 1 });
        this.boxB.play({ key: "screen_box", startFrame: 15 });
        this.boxC.play({ key: "screen_box", startFrame: 29 });
        this.boxD.play({ key: "screen_box", startFrame: 43 });
        this.boxE.play({ key: "screen_box", startFrame: 57 });
        this.boxF.play({ key: "screen_box", startFrame: 71 });
        this.boxG.play({ key: "screen_box", startFrame: 85 });
        this.boxH.play({ key: "screen_box", startFrame: 99 });

        this.bar1.play({ key: "screen_box1", startFrame: 1 });
        this.bar2.play({ key: "screen_box1", startFrame: 4 });
        this.bar3.play({ key: "screen_box1", startFrame: 9 });
        this.bar4.play({ key: "screen_box1", startFrame: 14 });
        this.bar5.play({ key: "screen_box1", startFrame: 6 });
        this.bar6.play({ key: "screen_box1", startFrame: 15 });
        this.bar7.play({ key: "screen_box1", startFrame: 10 });
        this.bar8.play({ key: "screen_box1", startFrame: 2 });
        this.bar9.play({ key: "screen_box1", startFrame: 7 });

        this.curveA1.play({ key: "screen_curves", startFrame: 1 });
        this.curveA2.play({ key: "screen_curves1", startFrame: 17 });
        this.curveA3.play({ key: "screen_curves", startFrame: 33 });
        this.curveA4.play({ key: "screen_curves1", startFrame: 49 });
        this.curveB1.play({ key: "screen_curves2", startFrame: 1 });
        this.curveB2.play({ key: "screen_curves3", startFrame: 33 });
        this.curveB3.play({ key: "screen_curves2", startFrame: 65 });
        this.curveB4.play({ key: "screen_curves3", startFrame: 97 });

        this.markA.play({ key: "screen_mark", startFrame: 1 });
        this.markB.play({ key: "screen_mark1", startFrame: 11 });
        this.markC.play({ key: "screen_mark2", startFrame: 21 });
        this.markD.play({ key: "screen_mark3", startFrame: 31 });
        this.markE.play({ key: "screen_mark4", startFrame: 41 });
        this.markF.play({ key: "screen_mark5", startFrame: 51 });
        this.markG.play({ key: "screen_mark6", startFrame: 61 });
        this.markH.play({ key: "screen_mark7", startFrame: 73 });
        this.markI.play({ key: "screen_mark8", startFrame: 81 });
        this.markJ.play({ key: "screen_mark9", startFrame: 91 });

        this.spy_drills_bar3.play({ key: "spy_drills_bar3", startFrame: 21 });
        this.spy_drills_bar4.play({ key: "spy_drills_bar4", startFrame: 5 });
        this.spy_drills_bar5.play({ key: "spy_drills_bar5", startFrame: 17 });
        this.spy_drills_bar6.play({ key: "spy_drills_bar6", startFrame: 13 });

        this.spy_drills_markA.play({ key: "spy_drills_mark", startFrame: 1 });
        this.spy_drills_markB.play({ key: "spy_drills_mark1", startFrame: 13 });
        this.spy_drills_markC.play({ key: "spy_drills_mark2", startFrame: 25 });
        this.spy_drills_markD.play({ key: "spy_drills_mark3", startFrame: 37 });
        this.spy_drills_markE.play({ key: "spy_drills_mark4", startFrame: 49 });
        this.spy_drills_markF.play({ key: "spy_drills_mark5", startFrame: 61 });
    }

    onExitOver() {
        this.exit.play('exit_over')
    }

    onExitOut() {
        this.exit.play('exit_out')
    }

    onSpyOver() {
        this.spy_drills.visible = true
        this.spy_drills.play('spy_drills_over')
    }

    onSpyOut() {
        this.spy_drills.play('spy_drills_out')
        this.spy_drills.once('animationcomplete', () => {
            this.spy_drills.visible = false
        })
    }

    onSystemOver() {
        this.sys_def.visible = true
        this.sys_def.play('sys_def_over')
    }

    onSystemOut() {
        this.sys_def.play('sys_def_out')
        this.sys_def.once('animationcomplete', () => {
            this.sys_def.visible = false
        })
    }

    onMissionOver() {
        this.missions.stop()
        this.missions.setFrame('missions-hover')
    }

    onMissionOut() {
        this.missions.play('missions_out')
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
