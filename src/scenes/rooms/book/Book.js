import RoomScene from '../RoomScene'

import { Button, Animation, MoveTo } from '@components/components'

import MancalaTable from '@scenes/shared_prefabs/tables/mancala/MancalaTable'


/* START OF COMPILED CODE */

export default class Book extends RoomScene {

    constructor() {
        super("Book");

        /** @type {Phaser.GameObjects.Sprite} */
        this.newspapers;
        /** @type {Phaser.GameObjects.Sprite} */
        this.squiggle;
        /** @type {Phaser.GameObjects.Ellipse} */
        this.seat_hit;
        /** @type {Phaser.GameObjects.Ellipse} */
        this.seat_hit1;
        /** @type {MancalaTable} */
        this.table104;
        /** @type {MancalaTable} */
        this.table103;
        /** @type {MancalaTable} */
        this.table102;
        /** @type {MancalaTable} */
        this.table101;
        /** @type {MancalaTable} */
        this.table100;
        /** @type {Array<MancalaTable|Phaser.GameObjects.Image|Phaser.GameObjects.Container>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'coffee': () => this.triggerRoom(110, 1270, 630),
            'table100': () => this.triggerTable('mancala', 100),
            'table101': () => this.triggerTable('mancala', 101),
            //'table102': () => this.triggerTable('mancala', 102),
            'table103': () => this.triggerTable('mancala', 103),
            'table104': () => this.triggerTable('mancala', 104)
        }

        this.music = 'Noir_Noises'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("book-pack", "assets/media/rooms/book/book-pack.json");
    }

    /** @returns {void} */
    _create() {

        // bg
        this.add.image(761, 483, "book", "bg");

        // times_sign
        this.add.image(1015, 205, "book", "times_sign");

        // desk
        const desk = this.add.image(1006.651078040176, 356.6377258300781, "book", "desk");
        desk.setOrigin(0.5423112977932307, 0.5801093904885173);

        // seat
        const seat = this.add.image(1068, 409.35499661876594, "book", "seat");
        seat.setOrigin(0.5, 0.5972833928122933);

        // desk1
        const desk1 = this.add.image(1091.5, 433.94416250540104, "book", "desk1");
        desk1.setOrigin(0.5, 0.3364833229469686);

        // coffee
        const coffee = this.add.image(1267, 351, "book", "coffee");

        // seat_1
        const seat_1 = this.add.image(1403, 437.22889996689156, "book", "seat2");
        seat_1.setOrigin(0.5, 0.23254131278095785);

        // table_1
        const table_1 = this.add.image(1421.8224271942177, 656.3832232318123, "book", "table");
        table_1.setOrigin(0.5151868932851471, 0.20560791478023951);

        // plant
        const plant = this.add.image(1447.6168212890625, 596.8037109375, "book", "plant");
        plant.setOrigin(0.4462617622217901, 0.4687057956548501);

        // seat3
        const seat3 = this.add.image(1381.0751953125, 733.7573791293224, "book", "seat3");
        seat3.setOrigin(0.4955535991303442, 0.14015072624611807);

        // mancala_btn
        const mancala_btn = this.add.image(1451, 298, "book", "mancala_btn");

        // art
        const art = this.add.image(632.5, 162, "book", "art");

        // art_sign
        this.add.image(630, 75, "book", "art_sign");

        // rack
        this.add.image(794, 302, "book", "rack");

        // plant1
        const plant1 = this.add.image(796.1547102290826, 416.7913041752142, "book", "plant1");
        plant1.setOrigin(0.48172963597814017, 0.5795030126030554);

        // seat1
        const seat1 = this.add.image(650, 302, "book", "seat1");

        // desk2
        const desk2 = this.add.image(623.4957457282578, 395.7721739509141, "book", "desk2");
        desk2.setOrigin(0.5043483705353433, 0.4591575900303413);

        // books
        const books = this.add.image(424, 320, "book", "books");

        // drawers
        this.add.image(320, 446, "book", "drawers");

        // wood
        const wood = this.add.image(837.8042602539062, 467.099615343077, "book", "wood");
        wood.setOrigin(0.4286897991597307, 0.952389667142545);

        // fence
        const fence = this.add.image(883.7315119331935, 472.05299786212856, "book", "fence");
        fence.setOrigin(0.68067746792468, 0.4899255410401496);

        // bulletin
        const bulletin = this.add.container(283.2626167629744, 675.7749088453544);

        // bulletin_box
        const bulletin_box = this.add.image(4.7373901039515545, -68.77489118035953, "book", "bulletin");
        bulletin.add(bulletin_box);

        // wanted
        const wanted = this.add.image(33.73740684081889, -119.77489871354783, "book", "wanted");
        bulletin.add(wanted);

        // box
        this.add.image(97, 815, "book", "box");

        // newspaper
        this.add.image(188, 918, "book", "newspaper");

        // seat4
        const seat4 = this.add.image(478.2795256970168, 712.2571746945811, "book", "seat4");
        seat4.setOrigin(0.41384007150485375, 0.09460008159310458);

        // seat5
        const seat5 = this.add.image(593.9712524414062, 712.7936675905752, "book", "seat5");
        seat5.setOrigin(0.36501611202427053, 0.10114257491759057);

        // table1
        const table1 = this.add.image(1004, 700.927689269639, "book", "table1");
        table1.setOrigin(0.5, 0.19232574568895067);

        // newsPaperMachine
        const newsPaperMachine = this.add.container(212.77650904038478, 830.3698481823933);

        // machine
        const machine = this.add.image(165.22349697058274, -93.36985444555296, "book", "machine");
        newsPaperMachine.add(machine);

        // newspapers
        const newspapers = this.add.sprite(93.22349697058274, -120.36985444555296, "book", "newspapers/newspapers0001");
        newsPaperMachine.add(newspapers);

        // machine_top
        const machine_top = this.add.image(283.22349697058274, 24.63014555444704, "book", "machine_top");
        newsPaperMachine.add(machine_top);

        // squiggle
        const squiggle = this.add.sprite(109.72349697058274, -57.36985444555296, "book", "squiggle/squiggle0001");
        newsPaperMachine.add(squiggle);

        // wood1
        const wood1 = this.add.image(888, 688.5897970957092, "book", "wood1");
        wood1.setOrigin(0.5, 0.8863567534499943);

        // chair
        const chair = this.add.image(745.0255126953125, 718.5539605163183, "book", "chair");
        chair.setOrigin(0.06543935251097635, 0.41757575186786033);

        // desk3
        const desk3 = this.add.image(893, 718.8390019099535, "book", "desk3");
        desk3.setOrigin(0.5, 0.37321326097570345);

        // seat_hit
        const seat_hit = this.add.ellipse(486, 746, 60, 60);
        seat_hit.fillColor = 1690752;

        // seat_hit1
        const seat_hit1 = this.add.ellipse(606, 746, 60, 60);
        seat_hit1.fillColor = 1690752;

        // table104
        const table104 = new MancalaTable(this, 1172, 800);
        this.add.existing(table104);

        // table103
        const table103 = new MancalaTable(this, 1286, 687);
        this.add.existing(table103);

        // table102
        const table102 = new MancalaTable(this, 1773, 584);
        this.add.existing(table102);

        // table101
        const table101 = new MancalaTable(this, 1243, 568);
        this.add.existing(table101);

        // table100
        const table100 = new MancalaTable(this, 1120, 657);
        this.add.existing(table100);

        // fg
        const fg = this.add.image(1629, 982, "book", "fg");
        fg.setOrigin(1, 1);

        // book
        const book = this.add.image(1480, 982.1359951549026, "book", "book");
        book.setOrigin(1, 1.326933118010593);

        // lists
        const sort = [table100, table101, table102, table103, table104, fg, book, seat1, desk2, newsPaperMachine, seat4, seat5, plant1, wood, fence, desk, seat, desk1, seat_1, table_1, plant, seat3, chair, desk3, wood1, table1, bulletin];

        // coffee (components)
        const coffeeButton = new Button(coffee);
        coffeeButton.spriteName = "coffee";
        coffeeButton.activeFrame = false;
        const coffeeMoveTo = new MoveTo(coffee);
        coffeeMoveTo.x = 1262;
        coffeeMoveTo.y = 412;

        // mancala_btn (components)
        const mancala_btnButton = new Button(mancala_btn);
        mancala_btnButton.spriteName = "mancala_btn";
        mancala_btnButton.callback = () => this.interface.prompt.showWindow('Feature under development.', 'single');
        mancala_btnButton.activeFrame = false;
        mancala_btnButton.pixelPerfect = true;

        // art (components)
        const artButton = new Button(art);
        artButton.spriteName = "art";
        artButton.activeFrame = false;

        // books (components)
        const booksButton = new Button(books);
        booksButton.spriteName = "books";
        booksButton.callback = () => this.interface.prompt.showWindow('Feature under development.', 'single');
        booksButton.activeFrame = false;
        booksButton.pixelPerfect = true;

        // newspapers (components)
        const newspapersAnimation = new Animation(newspapers);
        newspapersAnimation.key = "newspapers/newspapers";
        newspapersAnimation.end = 18;
        newspapersAnimation.autoPlay = false;

        // squiggle (components)
        const squiggleAnimation = new Animation(squiggle);
        squiggleAnimation.key = "squiggle/squiggle";
        squiggleAnimation.end = 7;
        squiggleAnimation.autoPlay = false;

        // book (components)
        const bookButton = new Button(book);
        bookButton.spriteName = "book";
        bookButton.callback = () => this.interface.prompt.showWindow('Feature under development.', 'single');
        bookButton.activeFrame = false;
        bookButton.pixelPerfect = true;

        this.newspapers = newspapers;
        this.squiggle = squiggle;
        this.seat_hit = seat_hit;
        this.seat_hit1 = seat_hit1;
        this.table104 = table104;
        this.table103 = table103;
        this.table102 = table102;
        this.table101 = table101;
        this.table100 = table100;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    update() {
        let someoneSeated = false

        for (let p of Object.values(this.penguins)) {
            if (!p || p.x === undefined || p.y === undefined) continue
            if (this.seat_hit.getBounds().contains(p.x, p.y) || this.seat_hit1.getBounds().contains(p.x, p.y)) {
                someoneSeated = true
                break
            }
        }

        if (someoneSeated && !this.newspapers.anims.isPlaying) {
            this.newspapers.__Animation.play()
            this.squiggle.__Animation.play()
        }

        if (!someoneSeated && this.newspapers.anims.isPlaying) {
            this.newspapers.__Animation.stop()
            this.squiggle.__Animation.stop()
        }
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
