import RoomScene from '../RoomScene'

import { Animation, SimpleButton, Button, MoveTo, ShowHint, Zone } from '@components/components'


/* START OF COMPILED CODE */

export default class Dock extends RoomScene {

    constructor() {
        super("Dock");

        /** @type {Phaser.GameObjects.Sprite} */
        this.boat;
        /** @type {Phaser.GameObjects.Sprite} */
        this.tubes;
        /** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Sprite|Phaser.GameObjects.Container>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'beach': () => this.triggerRoom(400, 1130, 410),
            'village': () => this.triggerRoom(200, 1330, 700),
            'town': () => this.triggerRoom(100, 190, 640),
            'hydro': () => this.triggerGame(903)
        }

        this.music = 'Celebration'

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("dock-pack", "assets/media/rooms/dock/dock-pack.json");
    }

    /** @returns {void} */
    _create() {

        // background
        this.add.image(840, 446.5, "dock", "background");

        // trees
        const trees = this.add.image(1462, 595.0695770398003, "dock", "trees");
        trees.setOrigin(0.5, 0.7759910679747594);

        // catalog
        const catalog = this.add.container(781.832275390625, 663.4509531627685);

        // wood
        const wood = this.add.image(0.16773648505045458, -21.45096998251472, "dock", "wood");
        catalog.add(wood);

        // hydro_obj
        const hydro_obj = this.add.sprite(-30.332263514949545, -19.45096998251472, "dock", "hydro_obj0001");
        catalog.add(hydro_obj);

        // fence
        const fence = this.add.image(1213, 765.4555387353888, "dock", "fence");
        fence.setOrigin(0.5, 0.8643060801690519);

        // seat
        const seat = this.add.image(178, 323, "dock", "seat");

        // seat_top
        const seat_top = this.add.image(116, 388.3386990108523, "dock", "seat_top");
        seat_top.setOrigin(0.5, 0.7446669275068732);

        // table
        const table = this.add.image(936.5, 320.24560444281366, "dock", "table");
        table.setOrigin(0.5, 0.4080820892548176);

        // stairs
        const stairs = this.add.image(366, 420.3348585406, "dock", "stairs");
        stairs.setOrigin(0.5, 0.24941019063298211);

        // lamp
        const lamp = this.add.image(475.5, 506.7788372049411, "dock", "lamp");
        lamp.setOrigin(0.5, 0.5617369016812922);

        // fence_boat
        const fence_boat = this.add.container(179.39180588100336, 614.0913272028371);

        // boat
        const boat = this.add.sprite(-12.391807712182839, 27.908705507465584, "dock", "boat/boat0001");
        boat.play("boat");
        fence_boat.add(boat);

        // fence1
        const fence1 = this.add.image(50.10819228781716, 9.408766542621834, "dock", "fence1");
        fence_boat.add(fence1);

        // block
        const block = this.add.image(540, 646.5397037622864, "dock", "block");
        block.setOrigin(0.5, 0.558491121659496);

        // block1
        const block1 = this.add.image(295.5, 864.9289075177023, "dock", "block1");
        block1.setOrigin(0.5, 0.7373713582501573);

        // tubes
        const tubes = this.add.sprite(522, 739.4849147153109, "dock", "tubes/tubes0001");
        tubes.setOrigin(0.5, 0.8157233891128493);

        // hydro_catalog
        const hydro_catalog = this.add.image(1503.5, 944, "dock", "hydro_catalog");
        hydro_catalog.setOrigin(1, 1);

        // tubes_hit
        const tubes_hit = this.add.polygon(526, 716, "17.328166645185618 42.05625185663655 8.85856622788306 34.9417875061024 10.813263768192115 11.194622404239425 24.3507319832145 -0.8386826757804613 44.907628161581755 -8.860886062460423 76.50371221776248 -9.66590826066286 116.44784891580929 -8.687343102147267 126.61857924258828 -5.810097022861029 141.53667371726624 1.9713569362461385 149.09005182612316 13.30142409953146 153.70600511486907 20.43517009122968 153.70600511486907 27.988548200086598 152.02747664623416 31.765237254515114 149.50968394328186 34.70266207462612 161.6790153408847 41.83640806632434 170.2368620137795 55.2325535712218 166.68869041911773 68.4165564215182 161.8689270442294 74.7726675760456 168.44999214541758 80.41465703242422 170.7689507100896 84.43142454623116 172.52170364841135 89.36637198376907 172.9342628166616 103.52122405251464 167.34651472434962 112.49298858503325 164.92277834958963 115.41248921826686 155.26486372726328 123.08409580706416 141.3415262355918 130.03179521589743 125.92055609543917 136.0208335802339 107.70397157866574 138.84842790865048 94.36753713648835 139.95805031687098 57.575783626345014 139.0900095373364 42.35614101913444 137.03656569350642 32.33050342867028 134.62074940664752 24.1167280533503 131.600979048074 11.396756153870797 124.53784241584573 2.6066108434403077 117.91810335490426 -2.5211504430810123 108.79670314498071 -2.5268899231185173 92.1623299890041 6.487078111038343 78.64492565938372 4.115589994193627 71.53046130884957 3.4380219608094222 64.41599695831542 2.7604539274252176 60.01180474131809 5.809510077654139 52.558556374091836");
        tubes_hit.isFilled = true;
        tubes_hit.fillColor = 1690752;
        tubes_hit.fillAlpha = 0.5;

        // lists
        const sort = [hydro_catalog, stairs, tubes, seat, seat_top, lamp, block1, block, fence, trees, table, catalog, fence_boat];

        // hydro_obj (components)
        const hydro_objAnimation = new Animation(hydro_obj);
        hydro_objAnimation.key = "hydro_obj";
        hydro_objAnimation.end = 4;
        hydro_objAnimation.repeat = 0;
        hydro_objAnimation.autoPlay = false;
        hydro_objAnimation.onHover = true;
        const hydro_objSimpleButton = new SimpleButton(hydro_obj);
        hydro_objSimpleButton.callback = () => this.openDockCatalog();
        hydro_objSimpleButton.pixelPerfect = true;

        // boat (components)
        const boatSimpleButton = new SimpleButton(boat);
        boatSimpleButton.hoverCallback = () => this.onBoatHover();
        boatSimpleButton.hoverOutCallback = () => this.onBoatOut();
        boatSimpleButton.pixelPerfect = true;
        const boatMoveTo = new MoveTo(boat);
        boatMoveTo.x = 220;
        boatMoveTo.y = 640;
        const boatShowHint = new ShowHint(boat);
        boatShowHint.text = "hydro_hint";

        // tubes (components)
        const tubesAnimation = new Animation(tubes);
        tubesAnimation.key = "tubes/tubes";
        tubesAnimation.end = 34;
        tubesAnimation.repeat = 0;
        tubesAnimation.autoPlay = false;
        tubesAnimation.onHover = true;
        tubesAnimation.stopOnOut = false;

        // hydro_catalog (components)
        const hydro_catalogButton = new Button(hydro_catalog);
        hydro_catalogButton.spriteName = "hydro_catalog";
        hydro_catalogButton.callback = () => this.openDockCatalog();
        hydro_catalogButton.activeFrame = false;
        hydro_catalogButton.pixelPerfect = true;

        // tubes_hit (components)
        const tubes_hitZone = new Zone(tubes_hit);
        tubes_hitZone.hoverCallback = () => this.tubes.__Animation.play();
        tubes_hitZone.useHandCursor = false;

        this.boat = boat;
        this.tubes = tubes;
        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    onBoatHover() {
        const currentFrame = this.boat.anims?.currentFrame?.index ?? 0;
        const safeFrame = Phaser.Math.Clamp(currentFrame, 0, this.boat.anims.getTotalFrames() - 1);

        this.boat.play({ key: "boat_hover", startFrame: safeFrame });
    }

    onBoatOut() {
        const currentFrame = this.boat.anims?.currentFrame?.index ?? 0;
        const safeFrame = Phaser.Math.Clamp(currentFrame, 0, this.boat.anims.getTotalFrames() - 1);

        this.boat.play({ key: "boat", startFrame: safeFrame });
    }

    openDockCatalog() {
        this.interface.loadWidget("DockCatalog");
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
