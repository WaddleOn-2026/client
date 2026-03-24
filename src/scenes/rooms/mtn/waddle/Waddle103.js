/* START OF COMPILED CODE */

import BaseContainer from "../../../base/BaseContainer";
import MtnSeat from "../seats/MtnSeat";
import SeatPoint from "../../../shared_prefabs/seat/SeatPoint";
import Zone from "../../../components/Zone";
import ShowHint from "../../../components/ShowHint";
import MoveTo from "../../../components/MoveTo";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Waddle103 extends BaseContainer {

    constructor(scene, x, y) {
        super(scene, x ?? 101.43866729736328, y ?? -3.600119560984679);

        /** @type {MtnSeat} */
        this.seat1;
        /** @type {MtnSeat} */
        this.seat0;
        /** @type {SeatPoint} */
        this.done1;
        /** @type {SeatPoint} */
        this.done0;


        // seat1
        const seat1 = new MtnSeat(scene, 3.5613286926030696, 13.600119858508867);
        seat1.scaleX = -1;
        seat1.scaleY = 1;
        seat1.visible = false;
        this.add(seat1);

        // barrier
        const barrier = scene.add.image(-35.43867130739693, 32.60011985850887, "mtn", "barrier6");
        barrier.scaleX = -1;
        barrier.setOrigin(0.5, 0.45901639344262296);
        barrier.flipX = true;
        this.add(barrier);

        // seat0
        const seat0 = new MtnSeat(scene, -76.43867130739693, 41.60011985850887);
        seat0.scaleX = -1;
        seat0.scaleY = 1;
        seat0.visible = false;
        this.add(seat0);

        // done1
        const done1 = new SeatPoint(scene, -16.43867130739693, -98.39988014149114);
        done1.visible = false;
        this.add(done1);

        // done0
        const done0 = new SeatPoint(scene, -88.43867130739693, -74.39988014149114);
        done0.visible = false;
        this.add(done0);

        // zone
        const zone = scene.add.rectangle(-35.43867130739693, 27.60011985850887, 195, 90);
        zone.angle = -9;
        zone.visible = false;
        zone.alpha = 0.5;
        zone.isFilled = true;
        zone.fillColor = 65280;
        this.add(zone);

        // seat1 (prefab fields)
        seat1.sitFrame = 24;
        seat1.donePoint = done1;

        // seat0 (prefab fields)
        seat0.sitFrame = 24;
        seat0.donePoint = done0;

        // zone (components)
        new Zone(zone);
        const zoneShowHint = new ShowHint(zone);
        zoneShowHint.text = "sled_hint";
        const zoneMoveTo = new MoveTo(zone);
        zoneMoveTo.x = 1076;
        zoneMoveTo.y = 600;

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
