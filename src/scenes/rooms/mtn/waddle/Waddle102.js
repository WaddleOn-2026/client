/* START OF COMPILED CODE */

import BaseContainer from "../../../base/BaseContainer";
import MtnSeat1 from "../seats/MtnSeat1";
import SeatPoint from "../../../shared_prefabs/seat/SeatPoint";
import Zone from "../../../components/Zone";
import ShowHint from "../../../components/ShowHint";
import MoveTo from "../../../components/MoveTo";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Waddle102 extends BaseContainer {

    constructor(scene, x, y) {
        super(scene, x ?? 90.97854614257812, y ?? -6.936780316169665);

        /** @type {MtnSeat1} */
        this.seat1;
        /** @type {MtnSeat1} */
        this.seat0;
        /** @type {SeatPoint} */
        this.done1;
        /** @type {SeatPoint} */
        this.done0;


        // seat1
        const seat1 = new MtnSeat1(scene, 0.021457299708814048, 13.936780381840386);
        seat1.visible = false;
        this.add(seat1);

        // barrier
        const barrier = scene.add.image(-46.978542700291186, 19.936780381840386, "mtn", "barrier5");
        barrier.setOrigin(0.48, 0.47761194029850745);
        this.add(barrier);

        // seat0
        const seat0 = new MtnSeat1(scene, -99.97854270029119, 19.936780381840386);
        seat0.visible = false;
        this.add(seat0);

        // done1
        const done1 = new SeatPoint(scene, -11.978542700291186, -78.06321961815962);
        done1.visible = false;
        this.add(done1);

        // done0
        const done0 = new SeatPoint(scene, -101.97854270029119, -70.06321961815962);
        done0.visible = false;
        this.add(done0);

        // zone
        const zone = scene.add.rectangle(-50.978542700291186, 7.936780381840385, 195, 80);
        zone.angle = -7;
        zone.visible = false;
        zone.alpha = 0.5;
        zone.isFilled = true;
        zone.fillColor = 65280;
        this.add(zone);

        // seat1 (prefab fields)
        seat1.donePoint = done1;

        // seat0 (prefab fields)
        seat0.donePoint = done0;

        // zone (components)
        new Zone(zone);
        const zoneShowHint = new ShowHint(zone);
        zoneShowHint.text = "sled_hint";
        const zoneMoveTo = new MoveTo(zone);
        zoneMoveTo.x = 866;
        zoneMoveTo.y = 628;

        this.seat1 = seat1;
        this.seat0 = seat0;
        this.done1 = done1;
        this.done0 = done0;

        /* START-USER-CTR-CODE */
        /* END-USER-CTR-CODE */
    }


    /* START-USER-CODE */
    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
