/* START OF COMPILED CODE */

import BaseContainer from "../../../base/BaseContainer";
import MtnSeat from "../seats/MtnSeat";
import MtnSeat1 from "../seats/MtnSeat1";
import SeatPoint from "../../../shared_prefabs/seat/SeatPoint";
import Zone from "../../../components/Zone";
import ShowHint from "../../../components/ShowHint";
import MoveTo from "../../../components/MoveTo";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Waddle101 extends BaseContainer {

    constructor(scene, x, y) {
        super(scene, x ?? 94.98018646240234, y ?? -25.545282300207898);

        /** @type {MtnSeat} */
        this.seat0;
        /** @type {MtnSeat1} */
        this.seat1;
        /** @type {MtnSeat1} */
        this.seat2;
        /** @type {SeatPoint} */
        this.done2;
        /** @type {SeatPoint} */
        this.done1;
        /** @type {SeatPoint} */
        this.done0;


        // seat0
        const seat0 = new MtnSeat(scene, -94.98018784549956, 25.54528203483173);
        seat0.visible = false;
        this.add(seat0);

        // barrier1
        const barrier1 = scene.add.image(-52.98018784549956, 40.54528203483173, "mtn", "barrier3");
        barrier1.setOrigin(0.5, 0.45901639344262296);
        this.add(barrier1);

        // seat1
        const seat1 = new MtnSeat1(scene, -0.9801878454995574, 37.54528203483173);
        seat1.visible = false;
        this.add(seat1);

        // seat2
        const seat2 = new MtnSeat1(scene, 92.01981215450044, 39.54528203483173);
        seat2.visible = false;
        this.add(seat2);

        // barrier2
        const barrier2 = scene.add.image(47.01981215450044, 46.54528203483173, "mtn", "barrier4");
        barrier2.setOrigin(0.48, 0.47761194029850745);
        this.add(barrier2);

        // done2
        const done2 = new SeatPoint(scene, 113.01981215450044, -91.45471796516826);
        done2.visible = false;
        this.add(done2);

        // done1
        const done1 = new SeatPoint(scene, 31.019812154500443, -109.45471796516826);
        done1.visible = false;
        this.add(done1);

        // done0
        const done0 = new SeatPoint(scene, -52.98018784549956, -115.45471796516826);
        done0.visible = false;
        this.add(done0);

        // zone
        const zone = scene.add.rectangle(-0.9801878454995574, 32.54528203483173, 280, 90);
        zone.angle = 6;
        zone.visible = false;
        zone.alpha = 0.5;
        zone.isFilled = true;
        zone.fillColor = 65280;
        this.add(zone);

        // seat0 (prefab fields)
        seat0.sitFrame = 18;
        seat0.donePoint = done0;

        // seat1 (prefab fields)
        seat1.donePoint = done1;

        // seat2 (prefab fields)
        seat2.donePoint = done2;

        // zone (components)
        new Zone(zone);
        const zoneShowHint = new ShowHint(zone);
        zoneShowHint.text = "sled_hint";
        const zoneMoveTo = new MoveTo(zone);
        zoneMoveTo.x = 644;
        zoneMoveTo.y = 628;

        this.seat0 = seat0;
        this.seat1 = seat1;
        this.seat2 = seat2;
        this.done2 = done2;
        this.done1 = done1;
        this.done0 = done0;

        /* START-USER-CTR-CODE */
        /* END-USER-CTR-CODE */
    }


    /* START-USER-CODE */
    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
