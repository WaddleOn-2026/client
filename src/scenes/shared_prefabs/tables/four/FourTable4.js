import { Button, MoveTo, ShowHint } from '@components/components'

import SeatPoint from '@scenes/shared_prefabs/seat/SeatPoint'


/* START OF COMPILED CODE */

export default class FourTable4 extends Phaser.GameObjects.Container {

    constructor(scene, x, y) {
        super(scene, x ?? -14.410364053344065, y ?? -14.479025303038494);

        /** @type {Phaser.GameObjects.Image} */
        this.game;
        /** @type {SeatPoint} */
        this.seat2;
        /** @type {SeatPoint} */
        this.seat1;


        // table
        const table = scene.add.image(20.41036398355192, 8.479025752131918, "four_tables", "table_four");
        table.setOrigin(0.5033557046979866, 0.5308641975308642);
        this.add(table);

        // game
        const game = scene.add.image(9.410363983551923, -44.52097424786808, "four_tables", "four");
        game.setOrigin(0.4537037037037037, 0.4675324675324675);
        this.add(game);

        // done2
        const done2 = new SeatPoint(scene, 48, -146);
        this.add(done2);

        // done1
        const done1 = new SeatPoint(scene, -16, -147);
        this.add(done1);

        // seat2
        const seat2 = new SeatPoint(scene, -41, -59);
        this.add(seat2);

        // seat1
        const seat1 = new SeatPoint(scene, 84, 56);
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
        seat2.sitFrame = 24;
        seat2.donePoint = done2;

        // seat1 (prefab fields)
        seat1.sitFrame = 20;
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
