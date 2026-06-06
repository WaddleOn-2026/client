/* START OF COMPILED CODE */

import RoomScene from "../RoomScene";
import Button from "../../components/Button";
import MoveTo from "../../components/MoveTo";
import Animation from "../../components/Animation";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class School extends RoomScene {

    constructor() {
        super("School");

        /** @type {Phaser.GameObjects.Sprite} */
        this.light;
        /** @type {Phaser.GameObjects.Sprite} */
        this.leftDoor;
        /** @type {Phaser.GameObjects.Sprite} */
        this.rightDoor;
        /** @type {Phaser.GameObjects.Sprite} */
        this.locker10;
        /** @type {Phaser.GameObjects.Polygon} */
        this.lightZone;
        /** @type {Phaser.GameObjects.Rectangle} */
        this.locker10Zone;
        /** @type {Phaser.GameObjects.Sprite} */
        this.locker9;
        /** @type {Phaser.GameObjects.Rectangle} */
        this.locker9Zone;
        /** @type {Phaser.GameObjects.Sprite} */
        this.locker8;
        /** @type {Phaser.GameObjects.Rectangle} */
        this.locker8Zone;
        /** @type {Phaser.GameObjects.Sprite} */
        this.locker7;
        /** @type {Phaser.GameObjects.Sprite} */
        this.locker6;
        /** @type {Phaser.GameObjects.Rectangle} */
        this.locker7Zone;
        /** @type {Phaser.GameObjects.Rectangle} */
        this.locker6Zone;
        /** @type {Phaser.GameObjects.Sprite} */
        this.locker5;
        /** @type {Phaser.GameObjects.Sprite} */
        this.locker4;
        /** @type {Phaser.GameObjects.Sprite} */
        this.locker3;
        /** @type {Phaser.GameObjects.Sprite} */
        this.locker2;
        /** @type {Phaser.GameObjects.Sprite} */
        this.locker1;
        /** @type {Phaser.GameObjects.Rectangle} */
        this.locker5Zone;
        /** @type {Phaser.GameObjects.Rectangle} */
        this.locker4Zone;
        /** @type {Phaser.GameObjects.Rectangle} */
        this.locker3Zone;
        /** @type {Phaser.GameObjects.Rectangle} */
        this.locker2Zone;
        /** @type {Phaser.GameObjects.Rectangle} */
        this.locker1Zone;
        /** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Sprite>} */
        this.sort;


        /* START-USER-CTR-CODE */
        this.roomTriggers = {
            'shack': () => this.triggerRoom(807, 500, 480),
            'rink': () => this.triggerRoom(802, 1280, 300)
        }
        this.itWasMe = [false, false, false, false, false, false, false, false, false, false]
        this.ROOM_MIDPOINT = 800
        this.BALL_UNDEFINED = 640
        this.music = '436'
        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("school-pack", "assets/media/rooms/school/school-pack.json");
    }

    /** @returns {void} */
    _create() {

        // symbol_81
        const symbol_81 = this.add.image(0, 0, "school", "Symbol_81");
        symbol_81.setOrigin(0.026023765009429024, 0.06703245264783848);

        // symbol_161
        const symbol_161 = this.add.image(902.3, 319.6, "school", "Symbol_161");
        symbol_161.setOrigin(0.45115449462728324, 0.4389431182841037);

        // light
        const light = this.add.sprite(1319, 255, "school", "Symbol_1330002");
        light.visible = false;

        // symbol_84
        const symbol_84 = this.add.image(383, 377, "school", "Symbol_84");
        symbol_84.setOrigin(0.5, 0.47981757519914386);

        // symbol_5
        const symbol_5 = this.add.image(430, 417, "school", "Symbol_86");
        symbol_5.setOrigin(0.5814988481911209, 0.0073412954923538646);

        // symbol_6
        const symbol_6 = this.add.image(403, 455, "school", "Symbol_88");
        symbol_6.setOrigin(0.5033723661320462, 0.8454881473575179);

        // symbol_86
        const symbol_86 = this.add.image(307, 415, "school", "Symbol_86");
        symbol_86.setOrigin(0.5814988481911209, 0.0073412954923538646);

        // symbol_88
        const symbol_88 = this.add.image(280.30351295188416, 452.4758858516067, "school", "Symbol_88");
        symbol_88.setOrigin(0.5033723661320462, 0.8454881473575179);

        // symbol_114
        const symbol_114 = this.add.image(322, 480, "school", "Symbol_114");
        symbol_114.setOrigin(0.5427223651074267, 0.24899963190824534);

        // symbol_7
        const symbol_7 = this.add.image(388, 535, "school", "Symbol_86");
        symbol_7.setOrigin(0.5814988481911209, 0.0073412954923538646);

        // symbol_8
        const symbol_8 = this.add.image(361, 572, "school", "Symbol_88");
        symbol_8.setOrigin(0.5033723661320462, 0.8454881473575179);

        // symbol_116
        const symbol_116 = this.add.image(243.18870910746344, 538.921951714598, "school", "Symbol_116");
        symbol_116.setOrigin(0.5451192096301168, 0.08170732738745794);

        // symbol_143
        const symbol_143 = this.add.image(1384.280246494138, 407.09036634372467, "school", "Symbol_143");
        symbol_143.setOrigin(0.6295586128059206, 2.325262119115095);

        // symbol_124
        const symbol_124 = this.add.image(1244, 276, "school", "Symbol_124");

        // symbol_129
        const symbol_129 = this.add.image(1334.5094267923428, 327.1671273809781, "school", "Symbol_129");
        symbol_129.setOrigin(0.5251396143984234, 0.5048356968572114);

        // symbol_151
        const symbol_151 = this.add.image(1376.1730777792427, 645.3139473036902, "school", "Symbol_151");
        symbol_151.setOrigin(0.8535598345716545, 0.7622607112286737);

        // leftDoor
        const leftDoor = this.add.sprite(-25, 821, "school", "Symbol_1580001");
        leftDoor.setOrigin(0.03045886985961161, 0.9595185500468524);
        leftDoor.flipX = true;

        // rightDoor
        const rightDoor = this.add.sprite(1408, 821, "school", "Symbol_1580001");
        rightDoor.setOrigin(0.03045886985961161, 0.9595185500468524);

        // symbol_212
        const symbol_212 = this.add.image(1611.9153934057952, 1000.3284469062074, "school", "Symbol_212");
        symbol_212.setOrigin(1.0054002354417249, 1.0041555729169414);

        // symbol_90
        const symbol_90 = this.add.image(696.8, 286.1, "school", "Symbol_90");
        symbol_90.setOrigin(0.37764441728704, 0.5035116284412403);

        // symbol_94
        const symbol_94 = this.add.image(638.3, 320.4, "school", "Symbol_94");
        symbol_94.setOrigin(0.37893953442645234, 0.5119565891924494);

        // symbol_98
        const symbol_98 = this.add.image(679.5, 382.8, "school", "Symbol_98");
        symbol_98.setOrigin(0.4705739453977435, 0.4541964139979014);

        // symbol_102
        const symbol_102 = this.add.image(612.9, 420.1, "school", "Symbol_102");
        symbol_102.setOrigin(0.4924010445424879, 0.06075323542919518);

        // symbol_100
        const symbol_100 = this.add.image(736, 406, "school", "Symbol_100");
        symbol_100.setOrigin(0.5176587080373031, 0.11478107949512617);

        // symbol_106
        const symbol_106 = this.add.image(754.5952294313284, 453.52434208665994, "school", "Symbol_106");
        symbol_106.setOrigin(0.6358362156715622, 0.7963527978521039);

        // symbol_104
        const symbol_104 = this.add.image(610.406494140625, 464.2359826556643, "school", "Symbol_104");
        symbol_104.setOrigin(0.49284939839514436, 0.8535744282911839);

        // symbol_111
        const symbol_111 = this.add.image(665.6, 488.1, "school", "Symbol_111");
        symbol_111.setOrigin(0.5056672551614989, 0.3797433783698266);

        // symbol_9
        const symbol_9 = this.add.image(725, 535, "school", "Symbol_102");
        symbol_9.setOrigin(0.4924010445424879, 0.06075323542919518);

        // symbol_10
        const symbol_10 = this.add.image(722, 579, "school", "Symbol_104");
        symbol_10.setOrigin(0.49284939839514436, 0.8535744282911839);

        // symbol_3
        const symbol_3 = this.add.image(602, 534, "school", "Symbol_102");
        symbol_3.setOrigin(0.4924010445424879, 0.06075323542919518);

        // symbol_4
        const symbol_4 = this.add.image(599, 578, "school", "Symbol_104");
        symbol_4.setOrigin(0.49284939839514436, 0.8535744282911839);

        // symbol_187
        const symbol_187 = this.add.image(552.8, 633.9, "school", "Symbol_187");
        symbol_187.setOrigin(0.031130543480394648, 0.8976041399714249);

        // symbol_131
        const symbol_131 = this.add.image(1100, 293, "school", "Symbol_131");
        symbol_131.setOrigin(0.7179268741495493, 0.7582198974332371);

        // symbol_120
        const symbol_120 = this.add.image(999, 377, "school", "Symbol_120");
        symbol_120.setOrigin(0.4959633882715605, 0.5);
        symbol_120.flipX = true;

        // symbol
        const symbol = this.add.image(1213, 373, "school", "Symbol_120");
        symbol.setOrigin(0.4959633882715605, 0.5);

        // symbol_1
        const symbol_1 = this.add.image(1320, 504.2, "school", "Symbol_120");
        symbol_1.setOrigin(0.4959633882715605, 0.5);

        // symbol_172
        const symbol_172 = this.add.image(1105, 397, "school", "Symbol_172");
        symbol_172.setOrigin(0.5, 0.45550227438696606);

        // symbol_174
        const symbol_174 = this.add.image(1300, 535, "school", "Symbol_174");
        symbol_174.setOrigin(0.941660738984823, 0.4419169133401327);

        // symbol_118
        const symbol_118 = this.add.image(1065.8, 554.4, "school", "Symbol_118");
        symbol_118.setOrigin(0.5040770740327236, 0.20754970699182274);

        // symbol_122
        const symbol_122 = this.add.image(1040.6860362061261, 593.8969095213417, "school", "Symbol_122");
        symbol_122.setOrigin(0.494936059374001, 0.859175180720922);

        // locker10
        const locker10 = this.add.sprite(1354, 991, "school", "Symbol_2050001");
        locker10.setOrigin(0.798925150156792, 0.7843213706636148);
        locker10.flipX = true;

        // lightZone
        const lightZone = this.add.polygon(1360, 285, "35 100 0 50 70 0 140 50 105 100");
        lightZone.scaleX = 2.09378603988365;
        lightZone.scaleY = 1.189772399880004;
        lightZone.angle = 25;
        lightZone.alpha = 0;
        lightZone.isFilled = true;

        // locker10Zone
        const locker10Zone = this.add.rectangle(1359, 866, 128, 128);
        locker10Zone.scaleX = 0.605999229713043;
        locker10Zone.scaleY = 1.3461637586819097;
        locker10Zone.angle = 169;
        locker10Zone.alpha = 0;
        locker10Zone.isFilled = true;

        // locker9
        const locker9 = this.add.sprite(1235, 991, "school", "Symbol_2050001");
        locker9.setOrigin(0.798925150156792, 0.7843213706636148);
        locker9.flipX = true;

        // locker9Zone
        const locker9Zone = this.add.rectangle(1255, 866, 128, 128);
        locker9Zone.scaleX = 0.605999229713043;
        locker9Zone.scaleY = 1.3461637586819097;
        locker9Zone.angle = 169;
        locker9Zone.alpha = 0;
        locker9Zone.isFilled = true;

        // locker8
        const locker8 = this.add.sprite(1116, 991, "school", "Symbol_2050001");
        locker8.setOrigin(0.798925150156792, 0.7843213706636148);
        locker8.flipX = true;

        // locker8Zone
        const locker8Zone = this.add.rectangle(1139, 866, 128, 128);
        locker8Zone.scaleX = 0.605999229713043;
        locker8Zone.scaleY = 1.3461637586819097;
        locker8Zone.angle = 169;
        locker8Zone.alpha = 0;
        locker8Zone.isFilled = true;

        // locker7
        const locker7 = this.add.sprite(997, 991, "school", "Symbol_2050001");
        locker7.setOrigin(0.798925150156792, 0.7843213706636148);
        locker7.flipX = true;

        // locker6
        const locker6 = this.add.sprite(878, 991, "school", "Symbol_2050001");
        locker6.setOrigin(0.798925150156792, 0.7843213706636148);
        locker6.flipX = true;

        // locker7Zone
        const locker7Zone = this.add.rectangle(1015, 866, 128, 128);
        locker7Zone.scaleX = 0.605999229713043;
        locker7Zone.scaleY = 1.3461637586819097;
        locker7Zone.angle = 169;
        locker7Zone.alpha = 0;
        locker7Zone.isFilled = true;

        // locker6Zone
        const locker6Zone = this.add.rectangle(888, 866, 128, 128);
        locker6Zone.scaleX = 0.605999229713043;
        locker6Zone.scaleY = 1.3461637586819097;
        locker6Zone.angle = 169;
        locker6Zone.alpha = 0;
        locker6Zone.isFilled = true;

        // locker5
        const locker5 = this.add.sprite(714, 991, "school", "Symbol_2050001");
        locker5.setOrigin(0.798925150156792, 0.7843213706636148);

        // locker4
        const locker4 = this.add.sprite(595, 991, "school", "Symbol_2050001");
        locker4.setOrigin(0.798925150156792, 0.7843213706636148);

        // locker3
        const locker3 = this.add.sprite(476, 991, "school", "Symbol_2050001");
        locker3.setOrigin(0.798925150156792, 0.7843213706636148);

        // locker2
        const locker2 = this.add.sprite(357, 991, "school", "Symbol_2050001");
        locker2.setOrigin(0.798925150156792, 0.7843213706636148);

        // locker1
        const locker1 = this.add.sprite(238, 991, "school", "Symbol_2050001");
        locker1.setOrigin(0.798925150156792, 0.7843213706636148);

        // locker5Zone
        const locker5Zone = this.add.rectangle(608, 864, 128, 128);
        locker5Zone.scaleX = 0.605999229713043;
        locker5Zone.scaleY = 1.3461637586819097;
        locker5Zone.angle = 11;
        locker5Zone.alpha = 0;
        locker5Zone.isFilled = true;

        // locker4Zone
        const locker4Zone = this.add.rectangle(504, 864, 128, 128);
        locker4Zone.scaleX = 0.605999229713043;
        locker4Zone.scaleY = 1.3461637586819097;
        locker4Zone.angle = 11;
        locker4Zone.alpha = 0;
        locker4Zone.isFilled = true;

        // locker3Zone
        const locker3Zone = this.add.rectangle(388, 864, 128, 128);
        locker3Zone.scaleX = 0.605999229713043;
        locker3Zone.scaleY = 1.3461637586819097;
        locker3Zone.angle = 11;
        locker3Zone.alpha = 0;
        locker3Zone.isFilled = true;

        // locker2Zone
        const locker2Zone = this.add.rectangle(264, 864, 128, 128);
        locker2Zone.scaleX = 0.605999229713043;
        locker2Zone.scaleY = 1.3461637586819097;
        locker2Zone.angle = 11;
        locker2Zone.alpha = 0;
        locker2Zone.isFilled = true;

        // locker1Zone
        const locker1Zone = this.add.rectangle(137, 864, 128, 128);
        locker1Zone.scaleX = 0.605999229713043;
        locker1Zone.scaleY = 1.3461637586819097;
        locker1Zone.angle = 11;
        locker1Zone.alpha = 0;
        locker1Zone.isFilled = true;

        // lists
        const sort = [symbol_81, symbol_212, symbol_187, symbol_129, symbol_124, symbol_131, symbol_151, symbol_161, rightDoor, symbol_172, symbol_174, symbol_120, symbol, symbol_118, symbol_122, symbol_1, leftDoor, symbol_94, symbol_90, symbol_98, symbol_102, symbol_104, symbol_111, symbol_3, symbol_4, symbol_84, symbol_86, symbol_88, symbol_114, symbol_116, symbol_5, symbol_6, symbol_7, symbol_8, symbol_100, symbol_106, symbol_9, symbol_10, locker10, locker9, locker8, locker5, locker4, locker3, locker2, locker1];

        // leftDoor (components)
        const leftDoorButton = new Button(leftDoor);
        leftDoorButton.spriteName = "Symbol_1580001";
        leftDoorButton.activeFrame = false;
        const leftDoorMoveTo = new MoveTo(leftDoor);
        leftDoorMoveTo.x = 111;
        leftDoorMoveTo.y = 724;

        // rightDoor (components)
        const rightDoorButton = new Button(rightDoor);
        rightDoorButton.spriteName = "Symbol_1580001";
        rightDoorButton.activeFrame = false;
        const rightDoorMoveTo = new MoveTo(rightDoor);
        rightDoorMoveTo.x = 1419;
        rightDoorMoveTo.y = 720;

        // locker10 (components)
        const locker10Animation = new Animation(locker10);
        locker10Animation.key = "Symbol_205";
        locker10Animation.end = 10;
        locker10Animation.repeat = 0;
        locker10Animation.autoPlay = false;
        locker10Animation.stopOnOut = false;

        // locker9 (components)
        const locker9Animation = new Animation(locker9);
        locker9Animation.key = "Symbol_205";
        locker9Animation.end = 10;
        locker9Animation.repeat = 0;
        locker9Animation.autoPlay = false;
        locker9Animation.stopOnOut = false;

        // locker8 (components)
        const locker8Animation = new Animation(locker8);
        locker8Animation.key = "Symbol_205";
        locker8Animation.end = 10;
        locker8Animation.repeat = 0;
        locker8Animation.autoPlay = false;
        locker8Animation.stopOnOut = false;

        // locker7 (components)
        const locker7Animation = new Animation(locker7);
        locker7Animation.key = "Symbol_205";
        locker7Animation.end = 10;
        locker7Animation.repeat = 0;
        locker7Animation.autoPlay = false;
        locker7Animation.stopOnOut = false;

        // locker6 (components)
        const locker6Animation = new Animation(locker6);
        locker6Animation.key = "Symbol_205";
        locker6Animation.end = 10;
        locker6Animation.repeat = 0;
        locker6Animation.autoPlay = false;
        locker6Animation.stopOnOut = false;

        // locker5 (components)
        const locker5Animation = new Animation(locker5);
        locker5Animation.key = "Symbol_205";
        locker5Animation.end = 10;
        locker5Animation.repeat = 0;
        locker5Animation.autoPlay = false;
        locker5Animation.stopOnOut = false;

        // locker4 (components)
        const locker4Animation = new Animation(locker4);
        locker4Animation.key = "Symbol_205";
        locker4Animation.end = 10;
        locker4Animation.repeat = 0;
        locker4Animation.autoPlay = false;
        locker4Animation.stopOnOut = false;

        // locker3 (components)
        const locker3Animation = new Animation(locker3);
        locker3Animation.key = "Symbol_205";
        locker3Animation.end = 10;
        locker3Animation.repeat = 0;
        locker3Animation.autoPlay = false;
        locker3Animation.stopOnOut = false;

        // locker2 (components)
        const locker2Animation = new Animation(locker2);
        locker2Animation.key = "Symbol_205";
        locker2Animation.end = 10;
        locker2Animation.repeat = 0;
        locker2Animation.autoPlay = false;
        locker2Animation.stopOnOut = false;

        // locker1 (components)
        const locker1Animation = new Animation(locker1);
        locker1Animation.key = "Symbol_205";
        locker1Animation.end = 10;
        locker1Animation.repeat = 0;
        locker1Animation.autoPlay = false;
        locker1Animation.stopOnOut = false;

        this.light = light;
        this.leftDoor = leftDoor;
        this.rightDoor = rightDoor;
        this.locker10 = locker10;
        this.lightZone = lightZone;
        this.locker10Zone = locker10Zone;
        this.locker9 = locker9;
        this.locker9Zone = locker9Zone;
        this.locker8 = locker8;
        this.locker8Zone = locker8Zone;
        this.locker7 = locker7;
        this.locker6 = locker6;
        this.locker7Zone = locker7Zone;
        this.locker6Zone = locker6Zone;
        this.locker5 = locker5;
        this.locker4 = locker4;
        this.locker3 = locker3;
        this.locker2 = locker2;
        this.locker1 = locker1;
        this.locker5Zone = locker5Zone;
        this.locker4Zone = locker4Zone;
        this.locker3Zone = locker3Zone;
        this.locker2Zone = locker2Zone;
        this.locker1Zone = locker1Zone;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */
    create(){
        super.create()
        this.rightDoor.__Button.hoverCallback = () => this.soundManager.play('sfx_DoorOpen')
        this.rightDoor.__Button.hoverOutCallback = () => this.soundManager.play('sfx_DoorClose')
        this.leftDoor.__Button.hoverCallback = () => this.soundManager.play('sfx_DoorOpen')
        this.leftDoor.__Button.hoverOutCallback = () => this.soundManager.play('sfx_DoorClose')
    }

    onSnowballStart(ball, x, y) {
        //ball.ecoVariant = this.ballOptions[Math.floor((Math.random()*this.ballOptions.length))]
        ball.play(`eco-snowball-${ball.ecoVariant}`)
    }

    update(){
        super.update()

        if(this.lightZone.getBounds().contains(this.client.penguin.x, this.client.penguin.y)){
            this.light.visible=true
        }
        else{
            this.light.visible=false
        }

        this.triggerLocker(this.locker1Zone, this.locker1, 0)
        this.triggerLocker(this.locker2Zone, this.locker2, 1)
        this.triggerLocker(this.locker3Zone, this.locker3, 2)
        this.triggerLocker(this.locker4Zone, this.locker4, 3)
        this.triggerLocker(this.locker5Zone, this.locker5, 4)
        this.triggerLocker(this.locker6Zone, this.locker6, 5)
        this.triggerLocker(this.locker7Zone, this.locker7, 6)
        this.triggerLocker(this.locker8Zone, this.locker8, 7)
        this.triggerLocker(this.locker9Zone, this.locker9, 8)
        this.triggerLocker(this.locker10Zone, this.locker10, 9)
    }

    triggerLocker(lockerZone, locker, n){
        let isSomeone = false
        let isMe = false
        for(let penguin of Object.values(this.penguins)) {
            if(lockerZone.getBounds().contains(penguin.x,penguin.y)) {
                isSomeone = true
                if(lockerZone.getBounds().contains(this.client.penguin.x, this.client.penguin.y)) {
                    isMe = true
                    this.itWasMe[n] = true
                }
            }
        }
        if(isSomeone){
           if(!locker.anims.isPlaying && locker.frame.name.slice(-4) != "0010"){
                if(this.itWasMe[n]) {
                    this.soundManager.play('sfx_LockerOpen');
                }
                this.playLocker(locker)
            } 
        }
        else{
            if(!locker.anims.isPlaying && locker.frame.name.slice(-4) == "0010"){
                if(this.itWasMe[n]) {
                    this.soundManager.play('sfx_LockerClose');
                }
                this.playReverseLocker(locker)
            }
        }

        if(isMe != this.itWasMe[n]){
            this.itWasMe[n] = false
        }
    }

    playLocker(locker){
        locker.__Animation.play()
    }

    playReverseLocker(locker){
        locker.anims.playReverse(locker.__Animation.animation)
    }

    onSnowballStart(ball, x, y, penguin) {
        if(penguin.y > this.BALL_UNDEFINED) {
            return
        }

        if(penguin.x < this.ROOM_MIDPOINT) {
            ball.setTexture('school', 'Symbol_70001')
            ball.anims.play('paper')
        }
        else{
            ball.setTexture('school', 'Symbol_100001')
            ball.anims.play('pizza')
        }
    }

    onSnowballComplete(ball, x, y) {
        if(ball.penguin.y > this.BALL_UNDEFINED) {
            return
        }
        if(ball.penguin.x < this.ROOM_MIDPOINT) {
            ball.setTexture('school', 'Symbol_20')
        }
        else{
            ball.setTexture('school', 'Symbol_180005')
        }
        ball.anims.stop()
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
