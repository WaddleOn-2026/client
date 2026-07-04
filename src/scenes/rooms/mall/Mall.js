
// You can write more code here

/* START OF COMPILED CODE */

import RoomScene from "../RoomScene.js";
import Button from "../../components/Button.js";
import MoveTo from "../../components/MoveTo.js";
import Zone from "../../components/Zone.js";
import Animation from "../../components/Animation.js";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Mall extends RoomScene {

    constructor() {
        super("Mall");

        /** @type {Phaser.GameObjects.Sprite} */
        this.symbol_3;
        /** @type {Phaser.GameObjects.Sprite} */
        this.symbol_4;
        /** @type {Phaser.GameObjects.Sprite} */
        this.symbol_5;
        /** @type {Phaser.GameObjects.Sprite} */
        this.symbol_6;
        /** @type {Phaser.GameObjects.Sprite} */
        this.symbol_7;
        /** @type {Phaser.GameObjects.Sprite} */
        this.symbol_1040001;
        /** @type {Phaser.GameObjects.Sprite} */
        this.symbol_1010001;
        /** @type {Phaser.GameObjects.Sprite} */
        this.symbol101;
        /** @type {Phaser.GameObjects.Sprite} */
        this.symbol_1;
        /** @type {Phaser.GameObjects.Sprite} */
        this.symbol_1000001;
        /** @type {Phaser.GameObjects.Sprite} */
        this.costume_trunk;
        /** @type {Phaser.GameObjects.Sprite} */
        this.blueLight;
        /** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Sprite|Phaser.GameObjects.Container>} */
        this.sort;


        /* START-USER-CTR-CODE */
        
        this.roomTriggers = {
            'plaza': () => this.triggerRoom(300, 936, 510),
            'escalator1': () => this.conveyor(),
            'escalator2': null,
            'costume': null
        }

        this.music = 'Designer_Look'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("mall-pack", "assets/media/rooms/mall/mall-pack.json");
    }

    /** @returns {void} */
    _create() {

        // symbol_94
        const symbol_94 = this.add.image(6.969056687484624, 2.6553120441600235, "mall", "Symbol_94");
        symbol_94.setOrigin(0.0762921730394168, 0.02970475898362187);

        // stairsRight
        const stairsRight = this.add.container(1023, 528);

        // symbol_2
        const symbol_2 = this.add.image(-39.172458645252505, -6.710299988288398, "mall", "Symbol_114");
        stairsRight.add(symbol_2);

        // symbol_3
        const symbol_3 = this.add.sprite(-94.72245108109985, -134.9446079150713, "mall", "Symbol_1040001");
        stairsRight.add(symbol_3);

        // symbol_4
        const symbol_4 = this.add.sprite(-100.72245108109985, -65.94460791507129, "mall", "Symbol_1010001");
        symbol_4.setOrigin(0.4597058345175279, 0.7600919342046158);
        stairsRight.add(symbol_4);

        // symbol_5
        const symbol_5 = this.add.sprite(-82.72245108109985, 4.055392084928712, "mall", "Symbol_1010001");
        symbol_5.setOrigin(0.475055992796565, 0.765399932861853);
        stairsRight.add(symbol_5);

        // symbol_6
        const symbol_6 = this.add.sprite(-72.27754891890015, 73.05539208492871, "mall", "Symbol_1010001");
        symbol_6.setOrigin(0.43859936688385215, 0.7627459335332339);
        stairsRight.add(symbol_6);

        // symbol_7
        const symbol_7 = this.add.sprite(-56.27754891890015, 141.0553920849287, "mall", "Symbol_1000001");
        symbol_7.setOrigin(0.44939722304844676, 0.8736552579373157);
        stairsRight.add(symbol_7);

        // symbol_8
        const symbol_8 = this.add.image(-135.8275413547475, -5.710299988288398, "mall", "Symbol_106");
        stairsRight.add(symbol_8);

        // symbol_126
        const symbol_126 = this.add.image(1440, 670, "mall", "Symbol_126");

        // symbol_159
        const symbol_159 = this.add.image(1494, 729, "mall", "Symbol_159");

        // symbol_286
        const symbol_286 = this.add.image(1559.3234542829202, 880.5012771903554, "mall", "Symbol_286");
        symbol_286.setOrigin(0.4668330090987251, 0.7468983763675633);

        // symbol_110
        const symbol_110 = this.add.sprite(203.20650226947066, 506.502431980231, "mall", "Symbol_110");
        symbol_110.setOrigin(0.387662382832323, 0.16602512492277732);

        // stairsLeft
        const stairsLeft = this.add.container(569.1723853446814, 531.7103549853838);

        // symbol_114
        const symbol_114 = this.add.image(-39.172458645252505, -6.710299988288398, "mall", "Symbol_114");
        symbol_114.flipX = true;
        stairsLeft.add(symbol_114);

        // symbol_1040001
        const symbol_1040001 = this.add.sprite(22.722451081099848, -134.9446079150713, "mall", "Symbol_1040001");
        symbol_1040001.flipX = true;
        stairsLeft.add(symbol_1040001);

        // symbol_1010001
        const symbol_1010001 = this.add.sprite(16.722451081099848, -65.94460791507129, "mall", "Symbol_1010001");
        symbol_1010001.setOrigin(0.4597058345175279, 0.7600919342046158);
        symbol_1010001.flipX = true;
        stairsLeft.add(symbol_1010001);

        // symbol101
        const symbol101 = this.add.sprite(3.722451081099848, 4.055392084928712, "mall", "Symbol_1010001");
        symbol101.setOrigin(0.475055992796565, 0.765399932861853);
        symbol101.flipX = true;
        stairsLeft.add(symbol101);

        // symbol_1
        const symbol_1 = this.add.sprite(-16.277548918900152, 73.05539208492871, "mall", "Symbol_1010001");
        symbol_1.setOrigin(0.43859936688385215, 0.7627459335332339);
        symbol_1.flipX = true;
        stairsLeft.add(symbol_1);

        // symbol_1000001
        const symbol_1000001 = this.add.sprite(-30.277548918900152, 141.0553920849287, "mall", "Symbol_1000001");
        symbol_1000001.setOrigin(0.44939722304844676, 0.8736552579373157);
        symbol_1000001.flipX = true;
        stairsLeft.add(symbol_1000001);

        // symbol_106
        const symbol_106 = this.add.image(59.827541354747495, -5.710299988288398, "mall", "Symbol_106");
        symbol_106.flipX = true;
        stairsLeft.add(symbol_106);

        // symbol_237
        const symbol_237 = this.add.image(6, 723, "mall", "Symbol_237");

        // symbol_249
        const symbol_249 = this.add.image(1214.2059643637813, 628.4566583314297, "mall", "Symbol_249");
        symbol_249.setOrigin(0.49291039610519, 0.4112548406579074);

        // symbol_180
        const symbol_180 = this.add.image(1430.7058283390616, 588.4119485097643, "mall", "Symbol_180");
        symbol_180.setOrigin(0.4977547788555564, 0.6364053193841758);

        // symbol_254
        const symbol_254 = this.add.image(1301.2936940152174, 653.1767108570409, "mall", "Symbol_254");
        symbol_254.setOrigin(0.35402736307568444, 0.6861724011103953);

        // symbol_210
        const symbol_210 = this.add.image(1123.1086504513203, 649.1834480601017, "mall", "Symbol_210");
        symbol_210.setOrigin(0.4561924792204901, 0.8893714955793227);

        // symbol_242
        const symbol_242 = this.add.image(-26.203720871235703, 856.2501292598362, "mall", "Symbol_242");
        symbol_242.setOrigin(0.8816356594063691, 0.6406253847018933);

        // symbol_247
        const symbol_247 = this.add.image(136.2202702726092, 758.738108022503, "mall", "Symbol_247");
        symbol_247.setOrigin(0.4634246088501212, 0.8839173887641621);

        // symbol_209
        const symbol_209 = this.add.image(393.6167892551786, 654.0038056148298, "mall", "Symbol_209");
        symbol_209.setOrigin(0.5093452917451305, 0.8886936060936975);

        // symbol_203
        const symbol_203 = this.add.image(48.31212682788407, 311.9981677403906, "mall", "Symbol_203");
        symbol_203.setOrigin(0.7028610392932395, 0.6867358817473034);

        // symbol_178
        const symbol_178 = this.add.image(435, 277, "mall", "Symbol_178");
        symbol_178.setOrigin(0.425682430361755, 0.8269016185503753);

        // symbol_258
        const symbol_258 = this.add.image(250.8060055639475, 319.99361867593825, "mall", "Symbol_258");
        symbol_258.setOrigin(0.4481392327284879, 0.875775852535491);

        // symbol_260
        const symbol_260 = this.add.image(55.6724571371289, 453.8662046047657, "mall", "Symbol_260");
        symbol_260.setOrigin(0.6666898346020316, 0.9193454958541678);

        // symbol_284
        const symbol_284 = this.add.image(1038.801148746268, 278.9212218161158, "mall", "Symbol_284");
        symbol_284.setOrigin(0.40422944371826597, 0.8387176755906702);

        // symbol_285
        const symbol_285 = this.add.image(1212.5424327657854, 305.78339827826215, "mall", "Symbol_285");
        symbol_285.setOrigin(0.4016562993304031, 0.8883392159454496);

        // symbol_397
        const symbol_397 = this.add.image(1597.3758430102182, 1014.3049831108394, "mall", "Symbol_397");
        symbol_397.setOrigin(0.9860149820765216, 1.0401753278820451);

        // symbol_267
        const symbol_267 = this.add.image(758.6043219640334, 300.7689932511332, "mall", "Symbol_267");
        symbol_267.setOrigin(0.49824143095125945, 0.8501151106129287);

        // symbol_197
        const symbol_197 = this.add.image(1367.6011962890625, 304.78271970824136, "mall", "Symbol_197");
        symbol_197.setOrigin(0.47639681402787126, 0.6530222134712538);

        // costume_trunk
        const costume_trunk = this.add.sprite(1287.640945265536, 314.5720644393127, "mall", "Symbol_2990001");
        costume_trunk.name = "costume_trunk";
        costume_trunk.setOrigin(0.32845711166271163, 0.5377856565232456);

        // symbol_3490004
        const symbol_3490004 = this.add.image(1263, 202, "mall", "Symbol_3490004");
        symbol_3490004.alpha = 0;
        symbol_3490004.alphaTopLeft = 0;
        symbol_3490004.alphaTopRight = 0;
        symbol_3490004.alphaBottomLeft = 0;
        symbol_3490004.alphaBottomRight = 0;

        // blueLight
        const blueLight = this.add.sprite(1297.2824798129943, 309.4025241215393, "mall", "Symbol_3270001");
        blueLight.setOrigin(0.29754664489218874, 0.9534128971278988);

        // symbol_207
        const symbol_207 = this.add.image(1576.0445629922144, 437.5086036781988, "mall", "Symbol_207");
        symbol_207.setOrigin(0.5454465134433731, 0.9352997989106447);

        // symbol_345
        const symbol_345 = this.add.image(1473.918357958005, 407.6670227050781, "mall", "Symbol_345");
        symbol_345.setOrigin(0.35641439462984537, 0.7553533701713413);

        // water
        const water = this.add.container(759, 538.4235620273719);

        // symbol_213
        const symbol_213 = this.add.image(-117.17802160441715, -130.91639881903035, "mall", "Symbol_213");
        symbol_213.setOrigin(-0.0007607760872527943, 0.0017018868361109321);
        water.add(symbol_213);

        // symbol_2280001
        const symbol_2280001 = this.add.sprite(-7, 16, "mall", "Symbol_2280001");
        symbol_2280001.scaleX = 0.7;
        water.add(symbol_2280001);

        // symbol_243
        const symbol_243 = this.add.image(1406.0381790819777, 744.7087609727809, "mall", "Symbol_243");
        symbol_243.setOrigin(0.47197398688539516, 0.19378985671080717);

        // symbol_245
        const symbol_245 = this.add.image(1399.4058275748787, 793.6779495897902, "mall", "Symbol_245");
        symbol_245.setOrigin(0.7351890574237235, 0.8177162807488921);

        // symbol_4120001
        const symbol_4120001 = this.add.sprite(1601.6170355554166, 1030.9129819435036, "mall", "Symbol_4120001");
        symbol_4120001.setOrigin(1.6553748365992542, 1.7514174018039423);

        // symbol_188
        const symbol_188 = this.add.image(1172.2062312236403, 765.6173757149463, "mall", "Symbol_188");
        symbol_188.setOrigin(0.5854815752462533, 0.45052229236392494);

        // symbol_191
        const symbol_191 = this.add.image(1252, 798.423583984375, "mall", "Symbol_191");

        // symbol_192
        const symbol_192 = this.add.image(1206.0345084052205, 843.6965951973474, "mall", "Symbol_192");
        symbol_192.setOrigin(0.393793317527452, 0.16711338329499614);

        // symbol_195
        const symbol_195 = this.add.image(1228.286213553331, 895.4723679026948, "mall", "Symbol_195");
        symbol_195.setOrigin(0.8702275198867048, 0.8007383100625737);

        // symbol_231
        const symbol_231 = this.add.image(1327.2778354915818, 838.4420717047215, "mall", "Symbol_231");
        symbol_231.setOrigin(0.5896834983415828, 0.1895571211252936);

        // symbol_233
        const symbol_233 = this.add.image(1323.0639322177651, 892.2866912890507, "mall", "Symbol_233");
        symbol_233.setOrigin(0.2102533130502748, 0.8265399170385784);

        // symbol_182
        const symbol_182 = this.add.image(925.2988976216095, 765.9381713867188, "mall", "Symbol_182");
        symbol_182.setOrigin(0.5730224334409494, 0.44885432842439626);

        // symbol_185
        const symbol_185 = this.add.image(998, 802, "mall", "Symbol_185");

        // symbol_187
        const symbol_187 = this.add.image(1031.9898463896689, 842.9077292836149, "mall", "Symbol_187");
        symbol_187.setOrigin(0.40653128519558474, 0.15533924303902855);

        // symbol_194
        const symbol_194 = this.add.image(1074.9169921875, 894.0406137632662, "mall", "Symbol_194");
        symbol_194.setOrigin(0.8368590798667881, 0.7861287187890275);

        // lists
        const sort = [symbol_94, symbol_260, symbol_203, symbol_258, symbol_178, symbol_397, symbol_267, symbol_284, symbol_285, costume_trunk, symbol_3490004, blueLight, symbol_197, symbol_207, symbol_345, symbol_110, symbol_247, symbol_209, symbol_237, symbol_242, stairsLeft, symbol_1010001, symbol_1040001, symbol_106, symbol_114, symbol101, symbol_1, symbol_1000001, water, symbol_213, symbol_2280001, symbol_210, symbol_249, symbol_254, symbol_180, symbol_159, symbol_126, symbol_243, symbol_245, symbol_286, symbol_4120001, symbol_191, symbol_192, symbol_195, symbol_188, symbol_231, symbol_233, symbol_185, symbol_187, symbol_194, symbol_182, stairsRight, symbol_8, symbol_2, symbol_7, symbol_6, symbol_5, symbol_4, symbol_3];

        // symbol_110 (components)
        const symbol_110Button = new Button(symbol_110);
        symbol_110Button.spriteName = "Symbol_110";
        symbol_110Button.activeFrame = false;
        symbol_110Button.pixelPerfect = true;
        const symbol_110MoveTo = new MoveTo(symbol_110);
        symbol_110MoveTo.x = 238;
        symbol_110MoveTo.y = 692;

        // symbol_3490004 (components)
        const symbol_3490004Zone = new Zone(symbol_3490004);
        symbol_3490004Zone.hoverCallback = () => this.costumes(1);
        symbol_3490004Zone.hoverOutCallback = () => this.costumes(0);

        // symbol_2280001 (components)
        const symbol_2280001Animation = new Animation(symbol_2280001);
        symbol_2280001Animation.key = "Symbol_228";
        symbol_2280001Animation.end = 14;

        // symbol_4120001 (components)
        const symbol_4120001Button = new Button(symbol_4120001);
        symbol_4120001Button.spriteName = "Symbol_4120001";
        symbol_4120001Button.activeFrame = false;
        symbol_4120001Button.pixelPerfect = true;

        this.symbol_3 = symbol_3;
        this.symbol_4 = symbol_4;
        this.symbol_5 = symbol_5;
        this.symbol_6 = symbol_6;
        this.symbol_7 = symbol_7;
        this.symbol_1040001 = symbol_1040001;
        this.symbol_1010001 = symbol_1010001;
        this.symbol101 = symbol101;
        this.symbol_1 = symbol_1;
        this.symbol_1000001 = symbol_1000001;
        this.costume_trunk = costume_trunk;
        this.blueLight = blueLight;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    create(){
        super.create()
        this.symbol_1040001.anims.play('stairs1')
        this.symbol_1010001.anims.play('stairs2')
        this.symbol101.anims.play('stairs2')
        this.symbol_1.anims.play('stairs2')
        this.symbol_1000001.anims.play('stairs3')
        this.symbol_3.anims.playReverse('stairs1')
        this.symbol_4.anims.playReverse('stairs2')
        this.symbol_5.anims.playReverse('stairs2')
        this.symbol_6.anims.playReverse('stairs2')
        this.symbol_7.anims.playReverse('stairs3')
    }

    costumes(hover){
        switch(hover){
            case 1:
                this.costume_trunk.setFrame('Symbol_2990001-hover')
                this.blueLight.setFrame('Symbol_3270001-hover')
                break
            case 0:
                this.costume_trunk.setFrame('Symbol_2990001')
                this.blueLight.setFrame('Symbol_3270001')
                break
        }
    }

    conveyor(){
        //TO-DO
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
