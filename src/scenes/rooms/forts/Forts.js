import RoomScene from '../RoomScene'

import { Animation, Zone } from '@components/components'


/* START OF COMPILED CODE */

export default class Forts extends RoomScene {

    constructor() {
        super("Forts");

        /** @type {Phaser.GameObjects.Sprite} */
        this.tower;
        /** @type {Phaser.GameObjects.Sprite} */
        this.target;
        /** @type {Phaser.GameObjects.Text} */
        this.dayText;
        /** @type {Phaser.GameObjects.Text} */
        this.ampmText;
        /** @type {Phaser.GameObjects.Text} */
        this.timeText;
        /** @type {Phaser.GameObjects.Ellipse} */
        this.hitbox;
        /** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Sprite>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'town': () => this.triggerRoom(100, 1240, 660),
            'rink': () => this.triggerRoom(802, 780, 340),
            'plaza': () => this.triggerRoom(300, 340, 660)
        }

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("forts-pack", "assets/media/rooms/forts/forts-pack.json");
    }

    /** @returns {void} */
    _create() {

        // background
        this.add.image(742, 449, "forts", "background");

        // fort_top2
        const fort_top2 = this.add.image(874, 409.5010881800033, "forts", "fort_top2");
        fort_top2.setOrigin(0.5, 0.7436178658924542);

        // fort_top5
        const fort_top5 = this.add.image(1199, 522.414962577877, "forts", "fort_top5");
        fort_top5.setOrigin(0.5, 0.3326741285106741);

        // fort_top4
        const fort_top4 = this.add.image(1063, 437.58959449041544, "forts", "fort_top4");
        fort_top4.setOrigin(0.5, 0.5699954447565345);

        // fort_top1
        const fort_top1 = this.add.image(758, 438.41081944821707, "forts", "fort_top1");
        fort_top1.setOrigin(0.5, 0.3718032753465234);

        // fort_top
        const fort_top = this.add.image(841.5, 496.3867033239624, "forts", "fort_top");
        fort_top.setOrigin(0.5, 0.7391951039801383);

        // fort_top3
        const fort_top3 = this.add.image(1069, 556.0626146698722, "forts", "fort_top3");
        fort_top3.setOrigin(0.5, 0.6924267693857681);

        // flag1
        const flag1 = this.add.sprite(784.5, 496.52751728625987, "forts", "flag10001");
        flag1.setOrigin(0.5, 3.6042931808082086);

        // fort_bottom
        const fort_bottom = this.add.image(482, 661.0419685574317, "forts", "fort_bottom");
        fort_bottom.setOrigin(0.5, 0.5635490743634805);

        // fort_bottom1
        const fort_bottom1 = this.add.image(550.5, 761.7877707337826, "forts", "fort_bottom1");
        fort_bottom1.setOrigin(0.5, 0.6360398362248488);

        // fort_bottom3
        const fort_bottom3 = this.add.image(866, 662.6984564263854, "forts", "fort_bottom3");
        fort_bottom3.setOrigin(0.5, 0.3902976048335081);

        // fort_bottom2
        const fort_bottom2 = this.add.image(766, 702.6882025201354, "forts", "fort_bottom2");
        fort_bottom2.setOrigin(0.5, 0.5447202830266281);

        // flag
        const flag = this.add.sprite(439, 665.5951815254772, "forts", "flag0001");
        flag.setOrigin(0.5, 3.5822819125761547);

        // tower
        const tower = this.add.sprite(1193.5, 201, "forts", "tower0001");

        // clock_text_en
        this.add.image(1104, 80, "forts", "clock_text-en");

        // snowpuffle
        const snowpuffle = this.add.image(1377.5, 769.1753149268709, "forts", "snowpuffle");
        snowpuffle.setOrigin(0.5, 0.8623898875279506);

        // target
        const target = this.add.sprite(1297, 183, "forts", "target0001");

        // dayText
        const dayText = this.add.text(1111, 235, "", {});
        dayText.scaleX = 1.0226119696890932;
        dayText.angle = 4;
        dayText.setOrigin(0.5, 0.5);
        dayText.setStyle({ "align": "center", "fixedWidth": 200, "fontFamily": "CCComiccrazy", "fontStyle": "italic" });

        // ampmText
        const ampmText = this.add.text(1177, 157, "", {});
        ampmText.angle = -1;
        ampmText.setOrigin(0.5, 0.5);
        ampmText.setStyle({ "align": "center", "color": "#DBEDF0", "fixedWidth": 50, "fontFamily": "CPLCD", "fontSize": "36px" });

        // timeText
        const timeText = this.add.text(1098.5, 174, "", {});
        timeText.scaleX = 0.65;
        timeText.setOrigin(0.5, 0.5);
        timeText.setStyle({ "align": "center", "color": "#DBEDF0", "fixedWidth": 200, "fontFamily": "CPLCD", "fontSize": "85px" });

        // hitbox
        const hitbox = this.add.ellipse(1302, 150, 54, 60);
        hitbox.fillColor = 1690752;
        hitbox.fillAlpha = 0.5;

        // lists
        const sort = [snowpuffle, fort_top5, fort_top4, fort_top3, fort_top, flag1, fort_top1, fort_top2, fort_bottom1, fort_bottom2, fort_bottom3, fort_bottom, flag];

        // flag1 (components)
        const flag1Animation = new Animation(flag1);
        flag1Animation.key = "flag1";
        flag1Animation.end = 16;

        // flag (components)
        const flagAnimation = new Animation(flag);
        flagAnimation.key = "flag";
        flagAnimation.end = 16;

        // tower (components)
        const towerAnimation = new Animation(tower);
        towerAnimation.key = "tower";
        towerAnimation.end = 12;
        towerAnimation.repeat = 0;
        towerAnimation.autoPlay = false;

        // target (components)
        const targetAnimation = new Animation(target);
        targetAnimation.key = "target";
        targetAnimation.end = 12;
        targetAnimation.repeat = 0;
        targetAnimation.autoPlay = false;

        this.tower = tower;
        this.target = target;
        this.dayText = dayText;
        this.ampmText = ampmText;
        this.timeText = timeText;
        this.hitbox = hitbox;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    create() {
        super.create()

        this.dayText.setResolution(2)

        this.bounds = this.hitbox.getBounds()
        this.tower.on('animationcomplete', () => this.onTowerAnimComplete())

        this.time.addEvent({
            delay: 1000,
            callback: () => this.updateTime(),
            loop: true,
            startAt: 1000
        })
    }

    onSnowballComplete(ball, x, y) {
        if (this.bounds.contains(x, y)) {
            this.target.__Animation.play()
            this.tower.__Animation.play()
            this.interface.main.snowballFactory.destroy(ball)
        }
    }

    onTowerAnimComplete() {
        this.tower.__Animation.stop();
        this.target.__Animation.stop();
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
