import { Button, MoveTo, ShowHint } from '@components/components'

import SeatPoint from '@scenes/shared_prefabs/seat/SeatPoint'


/* START OF COMPILED CODE */

export default class FourTable2 extends Phaser.GameObjects.Container {

    constructor(scene, x, y) {
        super(scene, x ?? 746.2803076807804, y ?? 446.72175779591123);

        /** @type {Phaser.GameObjects.Image} */
        this.game;
        /** @type {SeatPoint} */
        this.seat2;
        /** @type {SeatPoint} */
        this.seat1;


        // table
        const table = scene.add.image(13.719689033559007, 33.27822978674345, "four_tables", "table_four");
        table.setOrigin(0.46107784431137727, 0.7651515151515151);
        this.add(table);

        // game
        const game = scene.add.image(18.719689033559007, -33.72177021325655, "four_tables", "four");
        game.setOrigin(0.5392156862745098, 0.5581395348837209);
        this.add(game);

        // done2
        const done2 = new SeatPoint(scene, -34.28031096644099, 65.27822978674345);
        this.add(done2);

        // done1
        const done1 = new SeatPoint(scene, 89.719689033559, -54.72177021325655);
        this.add(done1);

        // seat2
        const seat2 = new SeatPoint(scene, 93.719689033559, 34.27822978674345);
        this.add(seat2);

        // seat1
        const seat1 = new SeatPoint(scene, -47.28031096644099, -41.72177021325655);
        this.add(seat1);

        // game (components)
        const gameButton = new Button(game);
        gameButton.spriteName = "four";
        gameButton.activeFrame = false;
        const gameMoveTo = new MoveTo(game);
        gameMoveTo.x = this.x;
        gameMoveTo.y = this.y;
        const gameShowHint = new ShowHint(game);
        gameShowHint.text = "four_hint";

        // seat2 (prefab fields)
        seat2.sitFrame = 18;
        seat2.donePoint = done2;

        // seat1 (prefab fields)
        seat1.sitFrame = 22;
        seat1.donePoint = done1;

        this.game = game;
        this.seat2 = seat2;
        this.seat1 = seat1;

        /* START-USER-CTR-CODE */
        /* END-USER-CTR-CODE */
    }


    /* START-USER-CODE */
    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
