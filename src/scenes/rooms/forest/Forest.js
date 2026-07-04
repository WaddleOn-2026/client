import RoomScene from '../RoomScene'
import { Animation, Button, MoveTo } from '@components/components'

/* START OF COMPILED CODE */

export default class Forest extends RoomScene {

    constructor() {
        super("Forest");

        /** @type {Array<Phaser.GameObjects.Image|Phaser.GameObjects.Container|Phaser.GameObjects.Sprite>} */
        this.sort;


        /* START-USER-CTR-CODE */

        this.roomTriggers = {
            'plaza': () => this.triggerRoom(300, 1240, 660),
            'shack': () => this.triggerRoom(807, 400, 660),
            'cove': () => this.triggerRoom(810, 520, 416),
            'school': () => this.triggerRoom(122, 520, 416),
        }

        this.music = "Sunshine_Days"

        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _preload() {

        this.load.pack("forest-pack", "assets/media/rooms/forest/forest-pack.json");
    }

    /** @returns {void} */
    _create() {

        // sky
        this.add.image(1836, 226, "forest", "sky");

        // pond
        this.add.image(2667, 1899, "forest", "pond");

        // rock4
        this.add.image(1869, 1758, "forest", "rock4");

        // rock5
        this.add.image(3110, 1653, "forest", "rock5");

        // cord
        this.add.image(2013, 2057, "forest", "cord");

        // wood3
        this.add.image(2545, 1747, "forest", "wood3");

        // wood4
        this.add.image(1765, 2078, "forest", "wood4");

        // fish1
        const fish1 = this.add.image(1737, 2001.8023770712684, "forest", "fish1");
        fish1.setOrigin(0.5, 0.6465581888244399);

        // fish2
        const fish2 = this.add.image(1718, 2109.683609536579, "forest", "fish2");
        fish2.setOrigin(0.5, 0.20702995970612348);

        // tires
        const tires = this.add.image(2056, 2185.4877868815215, "forest", "tires");
        tires.setOrigin(0.5, 0.4524655976753395);

        // grass3
        this.add.image(1792, 1489, "forest", "grass3");

        // floor
        this.add.image(1799, 1319, "forest", "floor");

        // bg
        this.add.image(1855, 373, "forest", "bg");

        // door
        const door = this.add.image(2548, 534, "forest", "door");

        // school
        this.add.image(2744, 466, "forest", "school");

        // bulb5
        const bulb5 = this.add.image(3212, 712.5450729545861, "forest", "bulb5");
        bulb5.setOrigin(0.5, 0.8814378039774421);

        // poster
        const poster = this.add.image(3523, 833.6324006258254, "forest", "poster");
        poster.setOrigin(0.5, 0.8916169509204108);

        // sign1
        const sign1 = this.add.image(3349, 761.7252243542019, "forest", "sign1");
        sign1.setOrigin(0.5, 0.8117280262204138);

        // font1
        const font1 = this.add.container(2544, 755.9198213009252);

        // font1_back
        const font1_back = this.add.image(1, 24.08017869907485, "forest", "font1");
        font1.add(font1_back);

        // water4
        const water4 = this.add.sprite(0, -19.91982130092515, "forest", "water/water40001");
        font1.add(water4);

        // telescope
        const telescope = this.add.image(2206, 756.7800808895411, "forest", "telescope");
        telescope.setOrigin(0.5, 0.8153526823207118);

        // table2
        const table2 = this.add.image(2128, 797.0315214798884, "forest", "table2");
        table2.setOrigin(0.5, 0.6547279217728046);

        // trash1
        const trash1 = this.add.image(3272, 865.8072650980471, "forest", "trash1");
        trash1.setOrigin(0.5, 0.8032342568866648);

        // fence4
        this.add.image(2811.0000306343327, 795.9999857102002, "forest", "fence4");

        // fish5
        const fish5 = this.add.image(2540, 1060.1394199218148, "forest", "fish5");
        fish5.setOrigin(0.5, 0.560540325662037);

        // snow4
        this.add.image(757, 812, "forest", "snow4");

        // tree3
        const tree3 = this.add.image(1405, 653.2147833864028, "forest", "tree3");
        tree3.setOrigin(0.5, 0.855371670934002);

        // tree4
        const tree4 = this.add.image(967, 601.609792484597, "forest", "tree4");
        tree4.setOrigin(0.5, 0.8671885385188981);

        // tree5
        const tree5 = this.add.image(506, 711.6073716109596, "forest", "tree5");
        tree5.setOrigin(0.5, 0.8876264720389193);

        // bush7
        const bush7 = this.add.image(1734, 746.3667846561275, "forest", "bush7");
        bush7.setOrigin(0.5, 0.6280565388010625);

        // bush10
        const bush10 = this.add.image(600, 734.3205055494567, "forest", "bush10");
        bush10.setOrigin(0.5, 0.7069951995092884);

        // box
        const box = this.add.image(1723, 792.1300209012716, "forest", "box");
        box.setOrigin(0.5, 0.7879509909940292);

        // tree6
        const tree6 = this.add.image(680, 644.2561802703932, "forest", "tree6");
        tree6.setOrigin(0.5, 0.7939325866848449);

        // bulbs
        const bulbs = this.add.container(1824.661376953125, 848.3386322165817);

        // bulb4
        const bulb4 = this.add.image(-1078.6613593525635, -330.33864264443525, "forest", "bulb4");
        bulbs.add(bulb4);

        // bulb3
        const bulb3 = this.add.image(-612.6613593525635, -335.33864264443525, "forest", "bulb3");
        bulbs.add(bulb3);

        // bulb2
        const bulb2 = this.add.image(-246.66135935256352, -206.33864264443525, "forest", "bulb2");
        bulbs.add(bulb2);

        // tree2
        const tree2 = this.add.image(1.3386406474364776, -164.33864264443525, "forest", "tree2");
        bulbs.add(tree2);

        // bush8
        const bush8 = this.add.image(1378, 696.706254731767, "forest", "bush8");
        bush8.setOrigin(0.5, 0.6602679054261937);

        // bush9
        const bush9 = this.add.image(972, 679.5571418743555, "forest", "bush9");
        bush9.setOrigin(0.5, 0.6316227366442279);

        // bulb1
        const bulb1 = this.add.image(1752, 987.1438455416533, "forest", "bulb1");
        bulb1.setOrigin(0.5, 0.8989370029047271);

        // snow3
        this.add.image(355, 1353, "forest", "snow3");

        // tree1
        const tree1 = this.add.image(237, 1316.3332332379448, "forest", "tree1");
        tree1.setOrigin(0.5, 0.7144093783061857);

        // bush6
        const bush6 = this.add.image(459, 1438.4334936008224, "forest", "bush6");
        bush6.setOrigin(0.5, 0.7248647016460855);

        // snow2
        this.add.image(35, 1813, "forest", "snow2");

        // wood2
        const wood2 = this.add.image(15, 1771.0057055092932, "forest", "wood2");
        wood2.setOrigin(0.5, 0.597395623976046);

        // tree
        const tree = this.add.image(3, 1910.6304895817325, "forest", "tree");
        tree.setOrigin(0.5, 0.73452195832693);

        // bush5
        const bush5 = this.add.image(-27, 1974, "forest", "bush5");

        // bush4
        const bush4 = this.add.image(3388, 1439.6904728323902, "forest", "bush4");
        bush4.setOrigin(0.5, 0.5981129724316093);

        // snow1
        this.add.image(917, 2195, "forest", "snow1");

        // rock3
        const rock3 = this.add.container(3329, 1622.2567722645247);

        // rock3_back
        const rock3_back = this.add.image(0, -98.25679949498226, "forest", "rock3_back");
        rock3.add(rock3_back);

        // water2
        const water2 = this.add.sprite(54, -42.25679949498226, "forest", "water/water20001");
        rock3.add(water2);

        // water3
        const water3 = this.add.sprite(48, 47.74320050501774, "forest", "water/water30001");
        rock3.add(water3);

        // rock3_top
        const rock3_top = this.add.image(175, -62.25679949498226, "forest", "rock3");
        rock3.add(rock3_top);

        // fish3
        const fish3 = this.add.sprite(17, 308.7432861328125, "forest", "fish/fish20001");
        rock3.add(fish3);

        // fish
        const fish = this.add.sprite(2120, 2022, "forest", "fish/fish0001");

        // fish4
        const fish4 = this.add.sprite(2895, 2150, "forest", "fish/fish10001");

        // stand
        const stand = this.add.image(1048, 721.8684067273987, "forest", "stand");
        stand.setOrigin(0.5, 0.7503123940352082);

        // drinks
        const drinks = this.add.image(1482.5684814453125, 781.4130355552182, "forest", "drinks");
        drinks.setOrigin(0.6061406467415043, 0.749729948417813);

        // fish_dogs
        const fish_dogs = this.add.image(969, 765.9365205494913, "forest", "fish_dogs");
        fish_dogs.setOrigin(0.5, 0.7809597743614702);

        // snow_back
        const snow_back = this.add.image(806.2547005321766, 766.9222326095073, "forest", "snow_back");
        snow_back.setOrigin(0.7682375712199632, 0.5829012513655288);

        // steam1
        const steam1 = this.add.sprite(806, 402, "forest", "steam/steam10001");

        // snow
        const snow = this.add.container(778.9468383789062, 832.5183133285389);

        // flag1
        const flag1 = this.add.sprite(-129.9468649607502, -168.51831039597664, "forest", "flag/flag10001");
        snow.add(flag1);

        // snow1_back
        const snow1_back = this.add.image(-101.94686496075019, -39.51831039597664, "forest", "snow");
        snow.add(snow1_back);

        // bulb
        const bulb = this.add.image(631.5, 773, "forest", "bulb");
        bulb.setOrigin(1, 1);

        // bulb_1
        const bulb_1 = this.add.image(647, 918.998152440208, "forest", "bulb1");
        bulb_1.setOrigin(0.5, 0.8941832051460911);

        // stairs
        const stairs = this.add.image(47, 1976.2072079263974, "forest", "stairs");
        stairs.setOrigin(0.5, 0.2324176225264481);

        // stairs_top
        const stairs_top = this.add.image(272.7220458984375, 2153.9078452404224, "forest", "stairs_top");
        stairs_top.setOrigin(0.5902527924519534, 0.474739853964416);

        // fence3
        const fence3 = this.add.image(1731, 1923.9995229129502, "forest", "fence3");
        fence3.setOrigin(0.5, 0.817303120366852);

        // rock
        this.add.image(1917, 1825, "forest", "rock");

        // rock1
        this.add.image(3237, 1945, "forest", "rock1");

        // rock1_top
        this.add.image(3327, 1962, "forest", "rock1_top");

        // steam
        const steam = this.add.sprite(1732, 1952.355098946325, "forest", "steam/steam0001");
        steam.setOrigin(0.5, 0.7774220941718412);

        // boat
        const boat = this.add.image(2494.4154745533647, 1884.9513399626908, "forest", "boat");
        boat.setOrigin(0.29257157181733545, 0.07358715887892489);

        // boat_1
        const boat_1 = this.add.image(2529, 1982.8318560338732, "forest", "boat_1");
        boat_1.setOrigin(0.5, 0.8276347276576504);

        // boat_top
        const boat_top = this.add.image(2721, 2076, "forest", "boat_top");
        boat_top.setOrigin(1, 1);

        // boat_2
        const boat_2 = this.add.image(2587.6220703125, 1968.534841683257, "forest", "boat_2");
        boat_2.setOrigin(0.03391091384774513, 0.8035630187263199);

        // grid
        this.add.image(2921, 1708, "forest", "grid");

        // fence
        const fence = this.add.image(2835, 1782.5611906346755, "forest", "fence");
        fence.setOrigin(0.5, 0.6459790345871309);

        // fence1
        const fence1 = this.add.image(2102, 1652.2562707634959, "forest", "fence1");
        fence1.setOrigin(0.5, 0.591465109051849);

        // fence2
        const fence2 = this.add.image(3036, 1679.84562979807, "forest", "fence2");
        fence2.setOrigin(0.5, 0.5917544985576423);

        // flowers4
        this.add.image(2179, 1905, "forest", "flowers4");

        // flowers5
        this.add.image(2966, 1773, "forest", "flowers5");

        // flowers6
        this.add.image(3453, 1702, "forest", "flowers6");

        // flowers7
        this.add.image(3228, 2074, "forest", "flowers7");

        // bush2
        this.add.image(132, 1373, "forest", "bush2");

        // bush3
        const bush3 = this.add.image(574, 888.9555786828669, "forest", "bush3");
        bush3.setOrigin(0.5, 0.67389832463888);

        // place_back
        const place_back = this.add.image(184, 1382.556295703196, "forest", "place");
        place_back.setOrigin(0.5, 0.4075300559982482);

        // place
        const place = this.add.container(106.47615814208984, 1543.1665267873243);

        // flag
        const flag = this.add.sprite(162.52384258758667, -490.16659303663846, "forest", "flag/flag0001");
        place.add(flag);

        // place_top
        const place_top = this.add.image(-27.47615741241333, -205.16659303663846, "forest", "place_top");
        place.add(place_top);

        // picnic
        this.add.image(255, 1762, "forest", "picnic");

        // picnic_1
        const picnic_1 = this.add.image(196, 1718.2504728054946, "forest", "picnic_1");
        picnic_1.setOrigin(0.5, 0.39948893143035036);

        // picnic_2
        const picnic_2 = this.add.image(224, 1773.9519621797613, "forest", "picnic_2");
        picnic_2.setOrigin(0.5, 0.27163550408548337);

        // picnic1
        this.add.image(780, 1647, "forest", "picnic1");

        // picnic1_1
        const picnic1_1 = this.add.image(694, 1630.0628913505884, "forest", "picnic1_1");
        picnic1_1.setOrigin(0.5, 0.6587222546130055);

        // picnic1_2
        const picnic1_2 = this.add.image(779, 1622.778245116588, "forest", "picnic1_2");
        picnic1_2.setOrigin(0.5, 0.21297075194313492);

        // picnic1_3
        const picnic1_3 = this.add.image(863, 1628.4713979284836, "forest", "picnic1_3");
        picnic1_3.setOrigin(0.5, 0.59135148554106);

        // trash2
        const trash2 = this.add.image(104, 1663.967188968047, "forest", "trash2");
        trash2.setOrigin(0.5, 0.7329692113558243);

        // seat
        const seat = this.add.image(863, 892.5346362653447, "forest", "seat");
        seat.setOrigin(0.5, 0.04016632119709904);

        // table
        const table = this.add.image(973, 1000.7363796081531, "forest", "table");
        table.setOrigin(0.5, 0.8547999799674363);

        // seat1
        const seat1 = this.add.image(1082, 995.1261423783936, "forest", "seat1");
        seat1.setOrigin(0.5, 0.10578178437795206);

        // seat2
        const seat2 = this.add.image(1216, 893.4684371009297, "forest", "seat2");
        seat2.setOrigin(0.5, 0.053195679772972515);

        // table1
        const table1 = this.add.image(1337, 955.5125977300479, "forest", "table1");
        table1.setOrigin(0.5, 0.8321573610486335);

        // seat3
        const seat3 = this.add.image(1475, 928.8266926628294, "forest", "seat3");
        seat3.setOrigin(0.5, 0.10249112816296015);

        // font
        this.add.image(1392, 1333, "forest", "font");

        // font_top
        const font_top = this.add.container(1392.405029296875, 1337.3779872734008);

        // water1
        const water1 = this.add.sprite(-82.4049954127197, -118.37802858817508, "forest", "water/water10001");
        water1.scaleX = 0.75;
        water1.scaleY = 0.75;
        font_top.add(water1);

        // fontfish_top
        const fontfish_top = this.add.image(3.5950045872803003, -79.37802858817508, "forest", "font_top");
        fontfish_top.scaleX = 0.75;
        fontfish_top.scaleY = 0.75;
        font_top.add(fontfish_top);

        // water
        const water = this.add.sprite(-93.4049954127197, -28.378028588175084, "forest", "water/water0001");
        water.scaleX = 0.75;
        water.scaleY = 0.75;
        font_top.add(water);

        // water_1
        const water_1 = this.add.sprite(97.5950045872803, -28.378028588175084, "forest", "water/water0001");
        water_1.scaleX = -0.75;
        water_1.scaleY = 0.75;
        font_top.add(water_1);

        // ice_cream
        const ice_cream = this.add.image(666, 1438.847302137409, "forest", "ice_cream");
        ice_cream.setOrigin(0.5, 0.658572405750976);

        // sign
        const sign = this.add.image(311, 939.6821797480903, "forest", "sign");
        sign.setOrigin(0.5, 0.7429900683582941);

        // flowers
        const flowers = this.add.image(1051, 789, "forest", "flowers");
        flowers.visible = false;

        // flowers1
        const flowers1 = this.add.image(2860, 741, "forest", "flowers1");
        flowers1.visible = false;

        // flowers2
        const flowers2 = this.add.image(811, 1649, "forest", "flowers2");
        flowers2.visible = false;

        // flowers3
        const flowers3 = this.add.image(2576, 1412, "forest", "flowers3");
        flowers3.visible = false;

        // wood
        const wood = this.add.image(2412, 1483.0882821731461, "forest", "wood");
        wood.setOrigin(0.5, 0.0680020012279867);

        // wood1
        const wood1 = this.add.image(2734, 1456.1275457820057, "forest", "wood1");
        wood1.setOrigin(0.5, 0.10928376471413564);

        // fire_back
        this.add.image(2584, 1613, "forest", "fire_back");

        // fire
        const fire = this.add.sprite(2592, 1583.7308233567726, "forest", "fire/fire0001");
        fire.setOrigin(0.5, 0.7468534748895308);

        // grass
        const grass = this.add.image(516, 1171, "forest", "grass");
        grass.visible = false;

        // grass1
        const grass1 = this.add.image(1728, 1354, "forest", "grass1");
        grass1.visible = false;

        // grass2
        const grass2 = this.add.image(2766, 1215, "forest", "grass2");
        grass2.visible = false;

        // bush
        const bush = this.add.image(1570, 1697.948318894883, "forest", "bush");
        bush.setOrigin(0.5, 0.6706902699268994);

        // bush1
        const bush1 = this.add.image(2073, 1378.4660464930346, "forest", "bush1");
        bush1.setOrigin(0.5, 0.7099630513367718);

        // trash
        const trash = this.add.image(215, 747.7259526319481, "forest", "trash");
        trash.setOrigin(0.5, 0.6219066095499851);

        // fg
        const fg = this.add.container(1694.000277492156, 2323.491560063486);

        // fg_1
        const fg_1 = this.add.image(-733.0002872063617, -180.49145679813728, "forest", "fg");
        fg.add(fg_1);

        // rock2
        const rock2 = this.add.image(-164.0002872063617, -192.49145679813728, "forest", "rock2");
        fg.add(rock2);

        // lists
        const sort = [sign, ice_cream, font_top, fire, bush, bush1, trash, trash1, wood1, wood, seat3, table1, seat2, seat1, table, seat, trash2, picnic1_3, picnic1_2, picnic1_1, picnic_2, picnic_1, place, place_back, bush3, fence2, fence1, fence, boat_2, boat_top, boat_1, boat, steam, fence3, stairs_top, stairs, rock2, fg, bulb_1, bulb, snow, fish_dogs, snow_back, drinks, stand, rock3, bush4, tree, bush5, wood2, bush6, tree1, bulb1, bush9, bush8, tree6, bulbs, box, bush10, bush7, tree5, tree4, tree3, table2, telescope, font1, poster, bulb5, tires, fish2, fish1, fish5];

        // door (components)
        const doorButton = new Button(door);
        doorButton.spriteName = "door";
        doorButton.activeFrame = false;
        const doorMoveTo = new MoveTo(door);
        doorMoveTo.x = 2545;
        doorMoveTo.y = 590;

        // water4 (components)
        const water4Animation = new Animation(water4);
        water4Animation.key = "water/water4";
        water4Animation.end = 14;

        // water2 (components)
        const water2Animation = new Animation(water2);
        water2Animation.key = "water/water2";
        water2Animation.end = 24;

        // water3 (components)
        const water3Animation = new Animation(water3);
        water3Animation.key = "water/water3";
        water3Animation.end = 16;

        // fish3 (components)
        const fish3Animation = new Animation(fish3);
        fish3Animation.key = "fish/fish2";
        fish3Animation.end = 60;

        // fish (components)
        const fishAnimation = new Animation(fish);
        fishAnimation.key = "fish/fish";
        fishAnimation.end = 38;

        // fish4 (components)
        const fish4Animation = new Animation(fish4);
        fish4Animation.key = "fish/fish1";
        fish4Animation.end = 80;

        // steam1 (components)
        const steam1Animation = new Animation(steam1);
        steam1Animation.key = "steam/steam1";
        steam1Animation.end = 5;

        // flag1 (components)
        const flag1Animation = new Animation(flag1);
        flag1Animation.key = "flag/flag1";
        flag1Animation.end = 15;

        // steam (components)
        const steamAnimation = new Animation(steam);
        steamAnimation.key = "steam/steam";
        steamAnimation.end = 201;

        // flag (components)
        const flagAnimation = new Animation(flag);
        flagAnimation.key = "flag/flag";
        flagAnimation.end = 15;

        // water1 (components)
        const water1Animation = new Animation(water1);
        water1Animation.key = "water/water1";
        water1Animation.end = 6;

        // water (components)
        const waterAnimation = new Animation(water);
        waterAnimation.key = "water/water";
        waterAnimation.end = 6;

        // water_1 (components)
        const water_1Animation = new Animation(water_1);
        water_1Animation.key = "water/water";
        water_1Animation.end = 6;

        // fire (components)
        const fireAnimation = new Animation(fire);
        fireAnimation.key = "fire/fire";
        fireAnimation.end = 20;

        this.sort = sort;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    update() {
        super.update()
        this.cameras.main.setBounds(0, 0, 3600, 2200);
        this.cameras.main.startFollow(this.world.client.penguin, true);
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
