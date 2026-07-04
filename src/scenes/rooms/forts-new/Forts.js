/* START OF COMPILED CODE */

import RoomScene from "../RoomScene";
import Animation from "../../components/Animation";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Forts extends RoomScene {

    constructor() {
        super("Forts");

        /** @type {Phaser.GameObjects.Text} */
        this.timeText;
        /** @type {Phaser.GameObjects.Text} */
        this.ampmText;
        /** @type {Phaser.GameObjects.Text} */
        this.timeText_1;
        /** @type {Phaser.GameObjects.Text} */
        this.ampmText_1;
        /** @type {Phaser.GameObjects.Text} */
        this.dayText;
        /** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Text|Phaser.GameObjects.Container>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'town': () => this.triggerRoom(100, 1240, 660),
            'rink': () => this.triggerRoom(802, 780, 340),
            'plaza': () => this.triggerRoom(300, 340, 660)
        }

        this.music = 'Party_In_My_Iggy_Instrumental'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("forts-pack", "assets/media/rooms/forts-new/forts-pack.json");
    }

    /** @returns {void} */
    _create() {

        // bg
        const bg = this.add.image(710.6714649926494, 28.189838434750186, "Symbol 101");
        bg.setOrigin(0.3152996387627783, 0.026975921947129364);

        // symbol_176
        const symbol_176 = this.add.image(893.4385245717268, 320.7674255371094, "forts-new", "Symbol 176");
        symbol_176.setOrigin(0.5194672309921834, 0.5320967982061204);
        symbol_176.flipX = true;

        // symbol_150
        const symbol_150 = this.add.image(1392.0592041015625, 445.58553471070996, "forts-new", "Symbol 150");
        symbol_150.setOrigin(0.5127615682209273, 0.38933625169614455);

        // symbol_116
        const symbol_116 = this.add.image(2267.887727253917, 754.890364020089, "forts-new", "Symbol 116");
        symbol_116.setOrigin(0.47221437333727767, 0.8761899731842556);

        // symbol_181
        const symbol_181 = this.add.image(1703, 818, "forts-new", "Symbol 181");

        // symbol_102
        const symbol_102 = this.add.image(1757.7008767350133, 189.23753426448397, "forts-new", "Symbol 102");
        symbol_102.scaleX = 0.4;
        symbol_102.scaleY = 0.4;
        symbol_102.setOrigin(0.8324112659277447, 0.6261958214048358);

        // symbol_115
        const symbol_115 = this.add.image(1934.774102505144, 222.69501916050442, "forts-new", "Symbol 106");
        symbol_115.setOrigin(0.5145368922617054, 0.5086130855612904);

        // flag_top
        const flag_top = this.add.container(711.3633388198256, 785.3470965376018);

        // symbol_121
        const symbol_121 = this.add.image(-4.36330727260372, -31.347141140213353, "forts-new", "Symbol 121");
        flag_top.add(symbol_121);

        // symbol_1410001
        const symbol_1410001 = this.add.sprite(-48.36330251423431, -205.3471384968974, "forts-new", "Symbol 1410001");
        flag_top.add(symbol_1410001);

        // symbol_144
        const symbol_144 = this.add.image(994.1207382802664, 822.6687174451846, "forts-new", "Symbol 144");
        symbol_144.setOrigin(0.5102655864482448, 0.5362707842894753);

        // symbol_107
        const symbol_107 = this.add.image(1962.4457533828709, 265.8386851153683, "forts-new", "Symbol 107");
        symbol_107.scaleX = 1.1;
        symbol_107.scaleY = 1.1;
        symbol_107.angle = 4;
        symbol_107.setOrigin(0.033350175102966735, 1.4601519746097555);

        // symbol_114
        const symbol_114 = this.add.image(1837.0071229240489, 363.3708083757016, "forts-new", "Symbol 114");
        symbol_114.scaleX = 0.45;
        symbol_114.scaleY = 0.45;
        symbol_114.setOrigin(0.4811590988024222, 11.181649106227738);

        // timeText
        const timeText = this.add.text(1825, 370, "", {});
        timeText.scaleX = 0.65;
        timeText.setOrigin(0.3929519485497417, 2.4880351682983695);
        timeText.setStyle({ "align": "center", "color": "#DBEDF0", "fixedWidth": 200, "fontFamily": "CPLCD", "fontSize": "85px" });

        // ampmText
        const ampmText = this.add.text(1900.0537920506454, 431.8655772790593, "", {});
        ampmText.angle = -1;
        ampmText.setOrigin(0.21075047763553353, 7.132116777736319);
        ampmText.setStyle({ "align": "center", "color": "#DBEDF0", "fixedWidth": 50, "fontFamily": "CPLCD", "fontSize": "36px" });

        // symbol
        const symbol = this.add.image(893.4385245717268, 320.7674255371094, "forts-new", "Symbol 176");
        symbol.setOrigin(0.5194672309921834, 0.5320967982061204);
        symbol.flipX = true;

        // symbol_146
        const symbol_146 = this.add.image(1108, 810, "forts-new", "Symbol 146");

        // timeText_1
        const timeText_1 = this.add.text(1825, 370, "", {});
        timeText_1.scaleX = 0.65;
        timeText_1.setOrigin(0.3929519485497417, 2.4880351682983695);
        timeText_1.setStyle({ "align": "center", "color": "#DBEDF0", "fixedWidth": 200, "fontFamily": "CPLCD", "fontSize": "85px" });

        // symbol_148
        const symbol_148 = this.add.image(1689.4455660938256, 442.29315115653714, "forts-new", "Symbol 148");
        symbol_148.setOrigin(0.5335009053948715, 0.6068178293854843);

        // ampmText_1
        const ampmText_1 = this.add.text(1900.0537920506454, 431.8655772790593, "", {});
        ampmText_1.angle = -1;
        ampmText_1.setOrigin(0.21075047763553353, 7.132116777736319);
        ampmText_1.setStyle({ "align": "center", "color": "#DBEDF0", "fixedWidth": 50, "fontFamily": "CPLCD", "fontSize": "36px" });

        // dayText
        const dayText = this.add.text(1819, 531, "", {});
        dayText.scaleX = 1.0226119696890932;
        dayText.angle = 4;
        dayText.setOrigin(0.45458474051392955, 16.005201704637127);
        dayText.setStyle({ "align": "center", "fixedWidth": 200, "fontFamily": "CCComiccrazy", "fontStyle": "italic" });

        // symbol_152
        const symbol_152 = this.add.image(1506.9973167696821, 413.88472670990257, "forts-new", "Symbol 152");
        symbol_152.setOrigin(0.4361131227591942, 0.7790955566641683);

        // symbol_157
        const symbol_157 = this.add.image(1834.94580078125, 520.5682318858455, "forts-new", "Symbol 157");
        symbol_157.setOrigin(0.5449617089759613, 0.33386241902939773);

        // flag1_top
        const flag1_top = this.add.container(1473.851640521198, 506.46794301143257);

        // symbol_153
        const symbol_153 = this.add.image(1.148252286357092, -69.46796981099538, "forts-new", "Symbol 153");
        flag1_top.add(symbol_153);

        // flag10001
        const flag10001 = this.add.sprite(-56.851681463687555, -168.46798280690507, "forts", "flag10001");
        flag1_top.add(flag10001);

        // symbol_159
        const symbol_159 = this.add.image(1696.8793907798652, 560.6373241155621, "forts-new", "Symbol 159");
        symbol_159.setOrigin(0.4751426736886658, 0.6903316458894686);

        // lists
        const sort = [bg, symbol_176, symbol_116, symbol_181, symbol_144, timeText, symbol_114, symbol_107, symbol_115, symbol_102, ampmText, dayText, symbol_146, symbol_159, symbol_157, symbol_152, symbol_148, symbol_150, flag_top, flag1_top];

        // symbol_1410001 (components)
        const symbol_1410001Animation = new Animation(symbol_1410001);
        symbol_1410001Animation.key = "Symbol 141";
        symbol_1410001Animation.end = 16;

        // flag10001 (components)
        const flag10001Animation = new Animation(flag10001);
        flag10001Animation.key = "flag1";
        flag10001Animation.end = 16;

        this.timeText = timeText;
        this.ampmText = ampmText;
        this.timeText_1 = timeText_1;
        this.ampmText_1 = ampmText_1;
        this.dayText = dayText;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    create() {
        super.create()

        this.time.addEvent({
            delay: 1000,
            callback: () => this.updateTime(),
            loop: true,
            startAt: 1000
        })
    }

    update() {
        super.update()
        this.cameras.main.setBounds(0, 0, 2502, 960)
        this.cameras.main.startFollow(this.world.client.penguin, true)
    }

    updateTime() {
        const now = this.world.getWorldTime()

        const hours = now.getHours()
        // Convert to 12 hour format
        const hoursFormatted = hours % 12 || 12

        const minutes = now.getMinutes().toString().padStart(2, '0')

        this.timeText.text = `${hoursFormatted}:${minutes}`

        this.ampmText.text = hours >= 12 ? 'PM' : 'AM'

        this.dayText.text = now.toLocaleDateString('en-US', {weekday: 'long' }).toUpperCase()
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
