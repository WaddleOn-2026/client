/* START OF COMPILED CODE */

import BaseDynamicWidget from "../../../base/BaseDynamicWidget";
import Interactive from "../../../components/Interactive";
import Button from "../../../components/Button";
import ShowHint from "../../../components/ShowHint";
import SimpleButton from "../../../components/SimpleButton";
import IglooMap from "./igloo_map/IglooMap";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Map extends BaseDynamicWidget {

    constructor(scene, x, y) {
        super(scene, x ?? 760, y ?? 480);

        /** @type {Phaser.GameObjects.Rectangle} */
        this.tint;
        /** @type {Phaser.GameObjects.Container} */
        this.places;
        /** @type {Phaser.GameObjects.Container} */
        this.games;
        /** @type {Phaser.GameObjects.Container} */
        this.shops;
        /** @type {Phaser.GameObjects.Image} */
        this.pets_jetpack;
        /** @type {Phaser.GameObjects.Image} */
        this.pets_waves;
        /** @type {Phaser.GameObjects.Image} */
        this.pets_cart;
        /** @type {Phaser.GameObjects.Image} */
        this.pets_aqua;
        /** @type {Phaser.GameObjects.Image} */
        this.pets_dance;
        /** @type {Phaser.GameObjects.Container} */
        this.pets;
        /** @type {Phaser.GameObjects.Text} */
        this.pets_info_txt;
        /** @type {Phaser.GameObjects.Text} */
        this.pets_games_txt;
        /** @type {Phaser.GameObjects.Container} */
        this.nav_puffle;
        /** @type {Phaser.GameObjects.Image} */
        this.shop_btn;
        /** @type {Phaser.GameObjects.Image} */
        this.places_btn;
        /** @type {Phaser.GameObjects.Image} */
        this.pets_btn;
        /** @type {Phaser.GameObjects.Image} */
        this.games_btn;
        /** @type {IglooMap} */
        this.iglooMap;


        // bg
        const bg = scene.add.image(0, 1, "map", "bg");
        this.add(bg);

        // dojo
        const dojo = scene.add.image(163.27068515039718, -213.5, "map", "dojo");
        dojo.setOrigin(0.4839617636719222, 0.5);
        this.add(dojo);

        // island
        const island = scene.add.image(3.5, 101, "map", "island");
        this.add(island);

        // forts
        const forts = scene.add.image(12, 47.5, "map", "forts");
        this.add(forts);

        // forest
        const forest = scene.add.image(422, 135.5, "map", "forest");
        this.add(forest);

        // cove
        const cove = scene.add.image(657, 161, "map", "cove");
        this.add(cove);

        // shack
        const shack = scene.add.image(406, -8, "map", "shack");
        this.add(shack);

        // tree
        const tree = scene.add.image(327.5, 22, "map", "tree");
        this.add(tree);

        // snow
        const snow = scene.add.image(-264, -56, "map", "snow");
        this.add(snow);

        // mtn
        const mtn = scene.add.image(-447, -115, "map", "mtn");
        this.add(mtn);

        // pufflewild
        const pufflewild = scene.add.image(-244, -84, "map", "pufflewild");
        this.add(pufflewild);

        // snow1
        const snow1 = scene.add.image(-614, 54, "map", "snow1");
        this.add(snow1);

        // berg
        const berg = scene.add.image(672, -41, "map", "berg");
        this.add(berg);

        // beach
        const beach = scene.add.image(-628.164881008752, 112.53665787425837, "map", "beach");
        beach.setOrigin(0.9401022533687549, 0.4362596552224392);
        this.add(beach);

        // snow2
        const snow2 = scene.add.image(-195, 46.5, "map", "snow2");
        this.add(snow2);

        // village
        const village = scene.add.image(-316.5, -9, "map", "village");
        this.add(village);

        // stadium
        const stadium = scene.add.image(-99, -91, "map", "stadium");
        this.add(stadium);

        // tree1
        const tree1 = scene.add.image(-182.5, -13, "map", "tree1");
        this.add(tree1);

        // igloos
        const igloos = scene.add.image(-150, 256, "map", "igloos");
        this.add(igloos);

        // myigloo
        const myigloo = scene.add.image(-26.5, 179, "map", "myigloo");
        this.add(myigloo);

        // dock
        const dock = scene.add.image(-459, 318.5, "map", "dock");
        this.add(dock);

        // plaza
        const plaza = scene.add.image(228, 108, "map", "plaza");
        this.add(plaza);

        // town
        const town = scene.add.image(-187.5, 94.5, "map", "town");
        this.add(town);

        // pufflepark
        const pufflepark = scene.add.image(163.5, -15, "map", "pufflepark");
        this.add(pufflepark);

        // skatepark
        const skatepark = scene.add.image(619.5, 8, "map", "skatepark");
        this.add(skatepark);

        // tint
        const tint = scene.add.rectangle(0, 0, 1520, 960);
        tint.visible = false;
        tint.isFilled = true;
        tint.fillAlpha = 0.4;
        this.add(tint);

        // places
        const places = scene.add.container(-22.515880584716797, 60.627116971169585);
        places.visible = false;
        this.add(places);

        // places_beach
        const places_beach = scene.add.image(-607.1388019845334, 55.42385590964943, "map", "places/beach");
        places_beach.setOrigin(0.9313873572624429, 0.4625056795426112);
        places.add(places_beach);

        // places_dock
        const places_dock = scene.add.image(-435.48412015481995, 256.37288037255496, "map", "places/dock");
        places.add(places_dock);

        // places_igloos
        const places_igloos = scene.add.image(-126.48412015481995, 193.37288037255496, "map", "places/igloos");
        places.add(places_igloos);

        // places_dojo
        const places_dojo = scene.add.image(186.40122697461265, -274.1271057128906, "map", "places/dojo");
        places_dojo.setOrigin(0.4919808818359611, 0.5);
        places.add(places_dojo);

        // places_forts
        const places_forts = scene.add.image(34.01587984518005, -12.62711962744504, "map", "places/forts");
        places.add(places_forts);

        // places_town
        const places_town = scene.add.image(-163.98412015481995, 34.37288037255496, "map", "places/town");
        places.add(places_town);

        // places_shack
        const places_shack = scene.add.image(429.01587984518005, -69.62711962744504, "map", "places/shack");
        places.add(places_shack);

        // places_plaza
        const places_plaza = scene.add.image(250.51587984518005, 47.37288037255496, "map", "places/plaza");
        places.add(places_plaza);

        // places_cove
        const places_cove = scene.add.image(681.51587984518, 108.37288037255496, "map", "places/cove");
        places.add(places_cove);

        // places_mtn
        const places_mtn = scene.add.image(-411.78412015482013, -176.12711962744504, "map", "places/mtn");
        places.add(places_mtn);

        // places_pufflewild
        const places_pufflewild = scene.add.image(-221, -145, "map", "places/pufflewild");
        places.add(places_pufflewild);

        // places_village
        const places_village = scene.add.image(-292.98412015481995, -68.62711962744504, "map", "places/village");
        places.add(places_village);

        // places_forest
        const places_forest = scene.add.image(443.01587984518005, 74.37288037255496, "map", "places/forest");
        places.add(places_forest);

        // places_berg
        const places_berg = scene.add.image(694.51587984518, -101.12711962744504, "map", "berg");
        places.add(places_berg);

        // places_myigloo
        const places_myigloo = scene.add.image(6.015879845180052, 119.87288037255496, "map", "places/myigloo");
        places.add(places_myigloo);

        // places_stadium
        const places_stadium = scene.add.image(-75.48412015481995, -151.12711962744504, "map", "places/stadium");
        places.add(places_stadium);

        // places_pufflepark
        const places_pufflepark = scene.add.image(185.01587984518005, -73.12711962744504, "map", "places/pufflepark");
        places.add(places_pufflepark);

        // places_skatepark
        const places_skatepark = scene.add.image(641.01587984518, -53.12711962744504, "map", "places/skatepark");
        places.add(places_skatepark);

        // games
        const games = scene.add.container(-11.062798500061035, -26.874243248880703);
        games.visible = false;
        this.add(games);

        // games_sled
        const games_sled = scene.add.image(-452.4372019146042, -174.62575547884614, "map", "games/sled");
        games.add(games_sled);

        // games_fish
        const games_fish = scene.add.image(-390, -16, "map", "games/fish");
        games.add(games_fish);

        // games_jetpack
        const games_jetpack = scene.add.image(-598, 82, "map", "games/jetpack");
        games.add(games_jetpack);

        // games_hydro
        const games_hydro = scene.add.image(-476.5, 316.5, "map", "games/hydro");
        games.add(games_hydro);

        // games_bean
        const games_bean = scene.add.image(-317, 111, "map", "games/bean");
        games.add(games_bean);

        // games_superdj
        const games_superdj = scene.add.image(-169, 157, "map", "games/superdj");
        games.add(games_superdj);

        // games_arcade
        const games_arcade = scene.add.image(-177, 17, "map", "games/arcade");
        games.add(games_arcade);

        // games_dance
        const games_dance = scene.add.image(-45, 81.5, "map", "games/dance");
        games.add(games_dance);

        // games_launch
        const games_launch = scene.add.image(166, 123, "map", "games/launch");
        games.add(games_launch);

        // games_roundup
        const games_roundup = scene.add.image(135, -7, "map", "games/roundup");
        games.add(games_roundup);

        // games_pizza
        const games_pizza = scene.add.image(323, 103, "map", "games/pizza");
        games.add(games_pizza);

        // games_waves
        const games_waves = scene.add.image(602.5, 173, "map", "games/waves");
        games.add(games_waves);

        // games_aqua
        const games_aqua = scene.add.image(621.5, -66, "map", "games/aqua");
        games.add(games_aqua);

        // games_cart
        const games_cart = scene.add.image(458, -46, "map", "games/cart");
        games.add(games_cart);

        // games_rescue
        const games_rescue = scene.add.image(294.5, -28.5, "map", "games/rescue");
        games.add(games_rescue);

        // games_ninja
        const games_ninja = scene.add.image(164.8, -217.5, "map", "games/ninja");
        games.add(games_ninja);

        // games_pufflescape
        const games_pufflescape = scene.add.image(258.5, 208, "map", "games/pufflescape");
        games.add(games_pufflescape);

        // games_smoothie
        const games_smoothie = scene.add.image(-289.5, 240.5, "map", "games/smoothie");
        games.add(games_smoothie);

        // shops
        const shops = scene.add.container(-43.43413105219224, 40.53944278439508);
        shops.name = "shops";
        shops.visible = false;
        this.add(shops);

        // shops_tables
        const shops_tables = scene.add.image(-383.5, 230, "map", "shops/tables");
        shops.add(shops_tables);

        // shops_surf
        const shops_surf = scene.add.image(639.5, 131.5, "map", "shops/surf");
        shops.add(shops_surf);

        // shops_sports
        const shops_sports = scene.add.image(-22, -102.5, "map", "shops/sports");
        shops.add(shops_sports);

        // shops_sleds
        const shops_sleds = scene.add.image(-386.5, -195, "map", "shops/sleds");
        shops.add(shops_sleds);

        // shops_martial
        const shops_martial = scene.add.image(193.5, -235.5, "map", "shops/martial");
        shops.add(shops_martial);

        // shops_instruments
        const shops_instruments = scene.add.image(-546.5, 102.5, "map", "shops/instruments");
        shops.add(shops_instruments);

        // shops_furniture
        const shops_furniture = scene.add.image(207.5, 48, "map", "shops/furniture");
        shops.add(shops_furniture);

        // shops_fish
        const shops_fish = scene.add.image(-332, -59, "map", "shops/fish");
        shops.add(shops_fish);

        // shops_costumes
        const shops_costumes = scene.add.image(353.5, 52, "map", "shops/costumes");
        shops.add(shops_costumes);

        // shops_clothes
        const shops_clothes = scene.add.image(-49, 60, "map", "shops/clothes");
        shops.add(shops_clothes);

        // pets
        const pets = scene.add.container(3.181328860635176, 48.134685854760846);
        pets.visible = false;
        this.add(pets);

        // pets_jetpack
        const pets_jetpack = scene.add.image(-610, 7, "map", "pets/jetpack");
        pets_jetpack.visible = false;
        pets.add(pets_jetpack);

        // pets_igloo
        const pets_igloo = scene.add.image(-119, 215, "map", "pets/igloo");
        pets.add(pets_igloo);

        // pets_roundup
        const pets_roundup = scene.add.image(79, -85, "map", "pets/roundup");
        pets.add(pets_roundup);

        // pets_rescue
        const pets_rescue = scene.add.image(298.5, -109, "map", "pets/rescue");
        pets.add(pets_rescue);

        // pets_launch
        const pets_launch = scene.add.image(38.5, 48, "map", "pets/launch");
        pets.add(pets_launch);

        // pets_waves
        const pets_waves = scene.add.image(582.5, 95.5, "map", "pets/waves");
        pets_waves.visible = false;
        pets.add(pets_waves);

        // pets_cart
        const pets_cart = scene.add.image(454, -146, "map", "pets/cart");
        pets_cart.visible = false;
        pets.add(pets_cart);

        // pets_aqua
        const pets_aqua = scene.add.image(597, -138.5, "map", "pets/aqua");
        pets_aqua.visible = false;
        pets.add(pets_aqua);

        // pets_arcade
        const pets_arcade = scene.add.image(-188.5, -37.5, "map", "pets/arcade");
        pets.add(pets_arcade);

        // pets_dance
        const pets_dance = scene.add.image(-110, 81, "map", "pets/dance");
        pets_dance.visible = false;
        pets.add(pets_dance);

        // pets_adopt
        const pets_adopt = scene.add.image(169, 24, "map", "pets/adopt");
        pets.add(pets_adopt);

        // pets_rainbow
        const pets_rainbow = scene.add.image(302, 22, "map", "pets/rainbow");
        pets.add(pets_rainbow);

        // pets_shop
        const pets_shop = scene.add.image(259.5, 142, "map", "pets/shop");
        pets.add(pets_shop);

        // pets_pufflescape
        const pets_pufflescape = scene.add.image(125, 149, "map", "pets/pufflescape");
        pets.add(pets_pufflescape);

        // pets_wild
        const pets_wild = scene.add.image(-240.5, -173.5, "map", "pets/wild");
        pets.add(pets_wild);

        // border
        const border = scene.add.image(1, 0, "map", "border");
        this.add(border);

        // nav
        const nav = scene.add.container(-674, -393);
        this.add(nav);

        // nav_puffle
        const nav_puffle = scene.add.container(672, -56);
        nav_puffle.visible = false;
        nav.add(nav_puffle);

        // nav_puffle_back
        const nav_puffle_back = scene.add.image(29.5, 62.5, "map", "nav_puffle");
        nav_puffle.add(nav_puffle_back);

        // pets_info_txt
        const pets_info_txt = scene.add.text(0, 0, "", {});
        pets_info_txt.text = "Walk your puffle to its\nfavorite game to play it.";
        pets_info_txt.setStyle({ "align": "center", "color": "#333333", "fontFamily": "Burbank Small", "fontSize": "20px", "fontStyle": "bold" });
        pets_info_txt.setLineSpacing(4);
        pets_info_txt.setWordWrapWidth(260);
        nav_puffle.add(pets_info_txt);

        // pufflegames_btn
        const pufflegames_btn = scene.add.image(109, 104, "map", "hidegames_btn");
        nav_puffle.add(pufflegames_btn);

        // pets_games_txt
        const pets_games_txt = scene.add.text(14, 91, "", {});
        pets_games_txt.text = "Show games";
        pets_games_txt.setStyle({ "align": "center", "color": "#00475B", "fixedWidth": 190, "fontFamily": "Burbank Small", "fontSize": "20px", "fontStyle": "bold" });
        nav_puffle.add(pets_games_txt);

        // nav_back
        const nav_back = scene.add.image(199, 8, "map", "nav");
        nav.add(nav_back);

        // shop_btn
        const shop_btn = scene.add.image(264, 0, "map", "shop_btn");
        nav.add(shop_btn);

        // places_btn
        const places_btn = scene.add.image(0, 0, "map", "places_btn");
        nav.add(places_btn);

        // pets_btn
        const pets_btn = scene.add.image(396, 0, "map", "pets_btn");
        nav.add(pets_btn);

        // games_btn
        const games_btn = scene.add.image(134, 1, "map", "games_btn");
        nav.add(games_btn);

        // places_txt
        const places_txt = scene.add.text(-39, 64, "", {});
        places_txt.text = "Places";
        places_txt.setStyle({ "color": "#666666", "fontFamily": "Burbank Small", "fontSize": "22px", "fontStyle": "bold" });
        nav.add(places_txt);

        // games_txt
        const games_txt = scene.add.text(96, 64, "", {});
        games_txt.text = "Games";
        games_txt.setStyle({ "color": "#666666", "fontFamily": "Burbank Small", "fontSize": "22px", "fontStyle": "bold" });
        nav.add(games_txt);

        // shop_txt
        const shop_txt = scene.add.text(237, 64, "", {});
        shop_txt.text = "Shop";
        shop_txt.setStyle({ "color": "#666666", "fontFamily": "Burbank Small", "fontSize": "22px", "fontStyle": "bold" });
        nav.add(shop_txt);

        // pets_txt
        const pets_txt = scene.add.text(371, 64, "", {});
        pets_txt.text = "Pets";
        pets_txt.setStyle({ "color": "#666666", "fontFamily": "Burbank Small", "fontSize": "22px", "fontStyle": "bold" });
        nav.add(pets_txt);

        // grey_button
        const grey_button = scene.add.image(712, -438, "main", "grey-button");
        this.add(grey_button);

        // grey_x
        const grey_x = scene.add.image(712, -440, "main", "grey-x");
        this.add(grey_x);

        // iglooMap
        const iglooMap = new IglooMap(scene, 0, 0);
        iglooMap.visible = false;
        this.add(iglooMap);

        // bg (components)
        new Interactive(bg);

        // dojo (components)
        const dojoButton = new Button(dojo);
        dojoButton.spriteName = "dojo";
        dojoButton.callback = () => this.onRoomClick(321);
        dojoButton.activeFrame = false;
        const dojoShowHint = new ShowHint(dojo);
        dojoShowHint.text = "dojoext";

        // forts (components)
        const fortsButton = new Button(forts);
        fortsButton.spriteName = "forts";
        fortsButton.callback = () => this.onRoomClick(801);
        fortsButton.activeFrame = false;
        const fortsShowHint = new ShowHint(forts);
        fortsShowHint.text = "forts";

        // forest (components)
        const forestButton = new Button(forest);
        forestButton.spriteName = "forest";
        forestButton.callback = () => this.onRoomClick(809);
        forestButton.activeFrame = false;
        const forestShowHint = new ShowHint(forest);
        forestShowHint.text = "forest";

        // cove (components)
        const coveButton = new Button(cove);
        coveButton.spriteName = "cove";
        coveButton.callback = () => this.onRoomClick(810);
        coveButton.activeFrame = false;
        const coveShowHint = new ShowHint(cove);
        coveShowHint.text = "cove";

        // shack (components)
        const shackButton = new Button(shack);
        shackButton.spriteName = "shack";
        shackButton.callback = () => this.onRoomClick(807);
        shackButton.activeFrame = false;
        const shackShowHint = new ShowHint(shack);
        shackShowHint.text = "shack";

        // mtn (components)
        const mtnButton = new Button(mtn);
        mtnButton.spriteName = "mtn";
        mtnButton.callback = () => this.onRoomClick(230);
        mtnButton.activeFrame = false;
        const mtnShowHint = new ShowHint(mtn);
        mtnShowHint.text = "mtn";

        // pufflewild (components)
        const pufflewildButton = new Button(pufflewild);
        pufflewildButton.spriteName = "pufflewild";
        pufflewildButton.callback = () => this.onRoomClick(436);
        pufflewildButton.activeFrame = false;
        const pufflewildShowHint = new ShowHint(pufflewild);
        pufflewildShowHint.text = "pufflewild";

        // berg (components)
        const bergSimpleButton = new SimpleButton(berg);
        bergSimpleButton.callback = () => this.onRoomClick(805);
        bergSimpleButton.pixelPerfect = true;

        // beach (components)
        const beachButton = new Button(beach);
        beachButton.spriteName = "beach";
        beachButton.callback = () => this.onRoomClick(400);
        beachButton.activeFrame = false;
        const beachShowHint = new ShowHint(beach);
        beachShowHint.text = "beach";

        // village (components)
        const villageButton = new Button(village);
        villageButton.spriteName = "village";
        villageButton.callback = () => this.onRoomClick(200);
        villageButton.activeFrame = false;
        const villageShowHint = new ShowHint(village);
        villageShowHint.text = "village";

        // stadium (components)
        const stadiumButton = new Button(stadium);
        stadiumButton.spriteName = "stadium";
        stadiumButton.callback = () => this.onRoomClick(802);
        stadiumButton.activeFrame = false;
        const stadiumShowHint = new ShowHint(stadium);
        stadiumShowHint.text = "rink";

        // igloos (components)
        const igloosButton = new Button(igloos);
        igloosButton.spriteName = "igloos";
        igloosButton.callback = () => this.iglooMap.show();
        igloosButton.activeFrame = false;
        const igloosShowHint = new ShowHint(igloos);
        igloosShowHint.text = "igloos";

        // myigloo (components)
        const myiglooButton = new Button(myigloo);
        myiglooButton.spriteName = "myigloo";
        myiglooButton.callback = () => this.onMyIglooClick();
        myiglooButton.activeFrame = false;
        const myiglooShowHint = new ShowHint(myigloo);
        myiglooShowHint.text = "your_igloo";

        // dock (components)
        const dockButton = new Button(dock);
        dockButton.spriteName = "dock";
        dockButton.callback = () => this.onRoomClick(800);
        dockButton.activeFrame = false;
        const dockShowHint = new ShowHint(dock);
        dockShowHint.text = "dock";

        // plaza (components)
        const plazaButton = new Button(plaza);
        plazaButton.spriteName = "plaza";
        plazaButton.callback = () => this.onRoomClick(300);
        plazaButton.activeFrame = false;
        const plazaShowHint = new ShowHint(plaza);
        plazaShowHint.text = "plaza";

        // town (components)
        const townButton = new Button(town);
        townButton.spriteName = "town";
        townButton.callback = () => this.onRoomClick(100);
        townButton.activeFrame = false;
        const townShowHint = new ShowHint(town);
        townShowHint.text = "town";

        // pufflepark (components)
        const puffleparkButton = new Button(pufflepark);
        puffleparkButton.spriteName = "pufflepark";
        puffleparkButton.callback = () => this.interface.prompt.showWindow('Feature under development.', 'single');
        puffleparkButton.activeFrame = false;
        const puffleparkShowHint = new ShowHint(pufflepark);
        puffleparkShowHint.text = "pufflepark";

        // skatepark (components)
        const skateparkButton = new Button(skatepark);
        skateparkButton.spriteName = "skatepark";
        skateparkButton.callback = () => this.interface.prompt.showWindow('Feature under development.', 'single');
        skateparkButton.activeFrame = false;
        const skateparkShowHint = new ShowHint(skatepark);
        skateparkShowHint.text = "skatepark";

        // tint (components)
        new Interactive(tint);

        // places_beach (components)
        const places_beachButton = new Button(places_beach);
        places_beachButton.spriteName = "places/beach";
        places_beachButton.callback = () => this.onRoomClick(400);
        places_beachButton.activeFrame = false;
        const places_beachShowHint = new ShowHint(places_beach);
        places_beachShowHint.text = "beach";

        // places_dock (components)
        const places_dockButton = new Button(places_dock);
        places_dockButton.spriteName = "places/dock";
        places_dockButton.callback = () => this.onRoomClick(800);
        places_dockButton.activeFrame = false;
        const places_dockShowHint = new ShowHint(places_dock);
        places_dockShowHint.text = "dock";

        // places_igloos (components)
        const places_igloosButton = new Button(places_igloos);
        places_igloosButton.spriteName = "places/igloos";
        places_igloosButton.callback = () => this.iglooMap.show();
        places_igloosButton.activeFrame = false;
        const places_igloosShowHint = new ShowHint(places_igloos);
        places_igloosShowHint.text = "igloos";

        // places_dojo (components)
        const places_dojoButton = new Button(places_dojo);
        places_dojoButton.spriteName = "places/dojo";
        places_dojoButton.callback = () => this.onRoomClick(321);
        places_dojoButton.activeFrame = false;
        const places_dojoShowHint = new ShowHint(places_dojo);
        places_dojoShowHint.text = "dojoext";

        // places_forts (components)
        const places_fortsButton = new Button(places_forts);
        places_fortsButton.spriteName = "places/forts";
        places_fortsButton.callback = () => this.onRoomClick(801);
        places_fortsButton.activeFrame = false;
        const places_fortsShowHint = new ShowHint(places_forts);
        places_fortsShowHint.text = "forts";

        // places_town (components)
        const places_townButton = new Button(places_town);
        places_townButton.spriteName = "places/town";
        places_townButton.callback = () => this.onRoomClick(100);
        places_townButton.activeFrame = false;
        const places_townShowHint = new ShowHint(places_town);
        places_townShowHint.text = "town";

        // places_shack (components)
        const places_shackButton = new Button(places_shack);
        places_shackButton.spriteName = "places/shack";
        places_shackButton.callback = () => this.onRoomClick(807);
        places_shackButton.activeFrame = false;
        const places_shackShowHint = new ShowHint(places_shack);
        places_shackShowHint.text = "shack";

        // places_plaza (components)
        const places_plazaButton = new Button(places_plaza);
        places_plazaButton.spriteName = "places/plaza";
        places_plazaButton.callback = () => this.onRoomClick(300);
        places_plazaButton.activeFrame = false;
        const places_plazaShowHint = new ShowHint(places_plaza);
        places_plazaShowHint.text = "plaza";

        // places_cove (components)
        const places_coveButton = new Button(places_cove);
        places_coveButton.spriteName = "places/cove";
        places_coveButton.callback = () => this.onRoomClick(810);
        places_coveButton.activeFrame = false;
        const places_coveShowHint = new ShowHint(places_cove);
        places_coveShowHint.text = "cove";

        // places_mtn (components)
        const places_mtnButton = new Button(places_mtn);
        places_mtnButton.spriteName = "places/mtn";
        places_mtnButton.callback = () => this.onRoomClick(230);
        places_mtnButton.activeFrame = false;
        const places_mtnShowHint = new ShowHint(places_mtn);
        places_mtnShowHint.text = "mtn";

        // places_pufflewild (components)
        const places_pufflewildButton = new Button(places_pufflewild);
        places_pufflewildButton.spriteName = "places/pufflewild";
        places_pufflewildButton.callback = () => this.onRoomClick(436);
        places_pufflewildButton.activeFrame = false;
        const places_pufflewildShowHint = new ShowHint(places_pufflewild);
        places_pufflewildShowHint.text = "pufflewild";

        // places_village (components)
        const places_villageButton = new Button(places_village);
        places_villageButton.spriteName = "places/village";
        places_villageButton.callback = () => this.onRoomClick(200);
        places_villageButton.activeFrame = false;
        const places_villageShowHint = new ShowHint(places_village);
        places_villageShowHint.text = "village";

        // places_forest (components)
        const places_forestButton = new Button(places_forest);
        places_forestButton.spriteName = "places/forest";
        places_forestButton.callback = () => this.onRoomClick(809);
        places_forestButton.activeFrame = false;
        const places_forestShowHint = new ShowHint(places_forest);
        places_forestShowHint.text = "forest";

        // places_berg (components)
        const places_bergSimpleButton = new SimpleButton(places_berg);
        places_bergSimpleButton.callback = () => this.onRoomClick(805);
        places_bergSimpleButton.pixelPerfect = true;

        // places_myigloo (components)
        const places_myiglooButton = new Button(places_myigloo);
        places_myiglooButton.spriteName = "places/myigloo";
        places_myiglooButton.callback = () => this.onMyIglooClick();
        places_myiglooButton.activeFrame = false;
        const places_myiglooShowHint = new ShowHint(places_myigloo);
        places_myiglooShowHint.text = "your_igloo";

        // places_stadium (components)
        const places_stadiumButton = new Button(places_stadium);
        places_stadiumButton.spriteName = "places/stadium";
        places_stadiumButton.callback = () => this.onRoomClick(802);
        places_stadiumButton.activeFrame = false;
        const places_stadiumShowHint = new ShowHint(places_stadium);
        places_stadiumShowHint.text = "rink";

        // places_pufflepark (components)
        const places_puffleparkButton = new Button(places_pufflepark);
        places_puffleparkButton.spriteName = "places/pufflepark";
        places_puffleparkButton.callback = () => this.interface.prompt.showWindow('Feature under development.', 'single');
        places_puffleparkButton.activeFrame = false;
        const places_puffleparkShowHint = new ShowHint(places_pufflepark);
        places_puffleparkShowHint.text = "pufflepark";

        // places_skatepark (components)
        const places_skateparkButton = new Button(places_skatepark);
        places_skateparkButton.spriteName = "places/skatepark";
        places_skateparkButton.callback = () => this.interface.prompt.showWindow('Feature under development.', 'single');
        places_skateparkButton.activeFrame = false;
        const places_skateparkShowHint = new ShowHint(places_skatepark);
        places_skateparkShowHint.text = "skatepark";

        // games_sled (components)
        const games_sledButton = new Button(games_sled);
        games_sledButton.spriteName = "games/sled";
        games_sledButton.callback = () => this.onRoomClick(230);
        games_sledButton.activeFrame = false;
        const games_sledShowHint = new ShowHint(games_sled);
        games_sledShowHint.text = "sled";

        // games_fish (components)
        const games_fishButton = new Button(games_fish);
        games_fishButton.spriteName = "games/fish";
        games_fishButton.callback = () => this.onRoomClick(220);
        games_fishButton.activeFrame = false;
        const games_fishShowHint = new ShowHint(games_fish);
        games_fishShowHint.text = "fishing";

        // games_jetpack (components)
        const games_jetpackButton = new Button(games_jetpack);
        games_jetpackButton.spriteName = "games/jetpack";
        games_jetpackButton.callback = () => this.onRoomClick(411);
        games_jetpackButton.activeFrame = false;
        const games_jetpackShowHint = new ShowHint(games_jetpack);
        games_jetpackShowHint.text = "jetpack";

        // games_hydro (components)
        const games_hydroButton = new Button(games_hydro);
        games_hydroButton.spriteName = "games/hydro";
        games_hydroButton.callback = () => this.onRoomClick(800);
        games_hydroButton.activeFrame = false;
        const games_hydroShowHint = new ShowHint(games_hydro);
        games_hydroShowHint.text = "hydro_hint";

        // games_bean (components)
        const games_beanButton = new Button(games_bean);
        games_beanButton.spriteName = "games/bean";
        games_beanButton.callback = () => this.onRoomClick(110);
        games_beanButton.activeFrame = false;
        const games_beanShowHint = new ShowHint(games_bean);
        games_beanShowHint.text = "beans";

        // games_superdj (components)
        const games_superdjButton = new Button(games_superdj);
        games_superdjButton.spriteName = "games/superdj";
        games_superdjButton.callback = () => this.onRoomClick(120);
        games_superdjButton.activeFrame = false;
        const games_superdjShowHint = new ShowHint(games_superdj);
        games_superdjShowHint.text = "soundstudio";

        // games_arcade (components)
        const games_arcadeButton = new Button(games_arcade);
        games_arcadeButton.spriteName = "games/arcade";
        games_arcadeButton.callback = () => this.onRoomClick(121);
        games_arcadeButton.activeFrame = false;
        const games_arcadeShowHint = new ShowHint(games_arcade);
        games_arcadeShowHint.text = "arcade";

        // games_dance (components)
        const games_danceButton = new Button(games_dance);
        games_danceButton.spriteName = "games/dance";
        games_danceButton.callback = () => this.onRoomClick(120);
        games_danceButton.activeFrame = false;
        const games_danceShowHint = new ShowHint(games_dance);
        games_danceShowHint.text = "dancing_hint";

        // games_launch (components)
        const games_launchButton = new Button(games_launch);
        games_launchButton.spriteName = "games/launch";
        games_launchButton.callback = () => this.onRoomClick(310);
        games_launchButton.activeFrame = false;
        const games_launchShowHint = new ShowHint(games_launch);
        games_launchShowHint.text = "launch";

        // games_roundup (components)
        const games_roundupButton = new Button(games_roundup);
        games_roundupButton.spriteName = "games/roundup";
        games_roundupButton.callback = () => this.interface.prompt.showWindow('Feature under development.', 'single');
        games_roundupButton.activeFrame = false;
        const games_roundupShowHint = new ShowHint(games_roundup);
        games_roundupShowHint.text = "roundup";

        // games_pizza (components)
        const games_pizzaButton = new Button(games_pizza);
        games_pizzaButton.spriteName = "games/pizza";
        games_pizzaButton.callback = () => this.onRoomClick(330);
        games_pizzaButton.activeFrame = false;
        const games_pizzaShowHint = new ShowHint(games_pizza);
        games_pizzaShowHint.text = "pizzatron";

        // games_waves (components)
        const games_wavesButton = new Button(games_waves);
        games_wavesButton.spriteName = "games/waves";
        games_wavesButton.callback = () => this.onRoomClick(810);
        games_wavesButton.activeFrame = false;
        const games_wavesShowHint = new ShowHint(games_waves);
        games_wavesShowHint.text = "waves";

        // games_aqua (components)
        const games_aquaButton = new Button(games_aqua);
        games_aquaButton.spriteName = "games/aqua";
        games_aquaButton.callback = () => this.onRoomClick(805);
        games_aquaButton.activeFrame = false;
        const games_aquaShowHint = new ShowHint(games_aqua);
        games_aquaShowHint.text = "aqua";

        // games_cart (components)
        const games_cartButton = new Button(games_cart);
        games_cartButton.spriteName = "games/cart";
        games_cartButton.callback = () => this.onRoomClick(808);
        games_cartButton.activeFrame = false;
        const games_cartShowHint = new ShowHint(games_cart);
        games_cartShowHint.text = "cart";

        // games_rescue (components)
        const games_rescueButton = new Button(games_rescue);
        games_rescueButton.spriteName = "games/rescue";
        games_rescueButton.callback = () => this.onRoomClick(808);
        games_rescueButton.activeFrame = false;
        const games_rescueShowHint = new ShowHint(games_rescue);
        games_rescueShowHint.text = "rescue";

        // games_ninja (components)
        const games_ninjaButton = new Button(games_ninja);
        games_ninjaButton.spriteName = "games/ninja";
        games_ninjaButton.callback = () => this.onRoomClick(320);
        games_ninjaButton.activeFrame = false;
        const games_ninjaShowHint = new ShowHint(games_ninja);
        games_ninjaShowHint.text = "card_jitsu";

        // games_pufflescape (components)
        const games_pufflescapeButton = new Button(games_pufflescape);
        games_pufflescapeButton.spriteName = "games/pufflescape";
        games_pufflescapeButton.callback = () => this.onRoomClick(310);
        games_pufflescapeButton.activeFrame = false;
        const games_pufflescapeShowHint = new ShowHint(games_pufflescape);
        games_pufflescapeShowHint.text = "pufflescape";

        // games_smoothie (components)
        const games_smoothieButton = new Button(games_smoothie);
        games_smoothieButton.spriteName = "games/smoothie";
        games_smoothieButton.callback = () => this.onRoomClick(110);
        games_smoothieButton.activeFrame = false;
        const games_smoothieShowHint = new ShowHint(games_smoothie);
        games_smoothieShowHint.text = "smoothie";

        // shops_tables (components)
        const shops_tablesButton = new Button(shops_tables);
        shops_tablesButton.spriteName = "shops/tables";
        shops_tablesButton.callback = () => this.onRoomClick(800);
        shops_tablesButton.activeFrame = false;
        const shops_tablesShowHint = new ShowHint(shops_tables);
        shops_tablesShowHint.text = "game_upgrade";

        // shops_surf (components)
        const shops_surfButton = new Button(shops_surf);
        shops_surfButton.spriteName = "shops/surf";
        shops_surfButton.callback = () => this.onRoomClick(810);
        shops_surfButton.activeFrame = false;
        const shops_surfShowHint = new ShowHint(shops_surf);
        shops_surfShowHint.text = "game_upgrade";

        // shops_sports (components)
        const shops_sportsButton = new Button(shops_sports);
        shops_sportsButton.spriteName = "shops/sports";
        shops_sportsButton.callback = () => this.onRoomClick(802);
        shops_sportsButton.activeFrame = false;
        const shops_sportsShowHint = new ShowHint(shops_sports);
        shops_sportsShowHint.text = "sports";

        // shops_sleds (components)
        const shops_sledsButton = new Button(shops_sleds);
        shops_sledsButton.spriteName = "shops/sleds";
        shops_sledsButton.callback = () => this.onRoomClick(230);
        shops_sledsButton.activeFrame = false;
        const shops_sledsShowHint = new ShowHint(shops_sleds);
        shops_sledsShowHint.text = "game_upgrade";

        // shops_martial (components)
        const shops_martialButton = new Button(shops_martial);
        shops_martialButton.spriteName = "shops/martial";
        shops_martialButton.callback = () => this.onRoomClick(320);
        shops_martialButton.activeFrame = false;
        const shops_martialShowHint = new ShowHint(shops_martial);
        shops_martialShowHint.text = "martial";

        // shops_instruments (components)
        const shops_instrumentsButton = new Button(shops_instruments);
        shops_instrumentsButton.spriteName = "shops/instruments";
        shops_instrumentsButton.callback = () => this.onRoomClick(410);
        shops_instrumentsButton.activeFrame = false;
        const shops_instrumentsShowHint = new ShowHint(shops_instruments);
        shops_instrumentsShowHint.text = "music_catalog";

        // shops_furniture (components)
        const shops_furnitureButton = new Button(shops_furniture);
        shops_furnitureButton.spriteName = "shops/furniture";
        shops_furnitureButton.callback = () => this.onRoomClick(310);
        shops_furnitureButton.activeFrame = false;
        const shops_furnitureShowHint = new ShowHint(shops_furniture);
        shops_furnitureShowHint.text = "pet_furniture";

        // shops_fish (components)
        const shops_fishButton = new Button(shops_fish);
        shops_fishButton.spriteName = "shops/fish";
        shops_fishButton.callback = () => this.onRoomClick(220);
        shops_fishButton.activeFrame = false;
        const shops_fishShowHint = new ShowHint(shops_fish);
        shops_fishShowHint.text = "game_upgrade";

        // shops_costumes (components)
        const shops_costumesButton = new Button(shops_costumes);
        shops_costumesButton.spriteName = "shops/costumes";
        shops_costumesButton.activeFrame = false;
        const shops_costumesShowHint = new ShowHint(shops_costumes);
        shops_costumesShowHint.text = "costumes";

        // shops_clothes (components)
        const shops_clothesButton = new Button(shops_clothes);
        shops_clothesButton.spriteName = "shops/clothes";
        shops_clothesButton.callback = () => this.onRoomClick(130);
        shops_clothesButton.activeFrame = false;
        const shops_clothesShowHint = new ShowHint(shops_clothes);
        shops_clothesShowHint.text = "penguin_style";

        // pets_jetpack (components)
        const pets_jetpackButton = new Button(pets_jetpack);
        pets_jetpackButton.spriteName = "pets/jetpack";
        pets_jetpackButton.callback = () => this.onRoomClick(411);
        pets_jetpackButton.activeFrame = false;
        const pets_jetpackShowHint = new ShowHint(pets_jetpack);
        pets_jetpackShowHint.text = "jetpack";

        // pets_igloo (components)
        const pets_iglooButton = new Button(pets_igloo);
        pets_iglooButton.spriteName = "pets/igloo";
        pets_iglooButton.callback = () => this.onMyIglooClick();
        pets_iglooButton.activeFrame = false;
        const pets_iglooShowHint = new ShowHint(pets_igloo);
        pets_iglooShowHint.text = "puffle_care";

        // pets_roundup (components)
        const pets_roundupButton = new Button(pets_roundup);
        pets_roundupButton.spriteName = "pets/roundup";
        pets_roundupButton.callback = () => this.interface.prompt.showWindow('Feature under development.', 'single');
        pets_roundupButton.activeFrame = false;
        const pets_roundupShowHint = new ShowHint(pets_roundup);
        pets_roundupShowHint.text = "roundup";

        // pets_rescue (components)
        const pets_rescueButton = new Button(pets_rescue);
        pets_rescueButton.spriteName = "pets/rescue";
        pets_rescueButton.callback = () => this.onRoomClick(808);
        pets_rescueButton.activeFrame = false;
        const pets_rescueShowHint = new ShowHint(pets_rescue);
        pets_rescueShowHint.text = "rescue";

        // pets_launch (components)
        const pets_launchButton = new Button(pets_launch);
        pets_launchButton.spriteName = "pets/launch";
        pets_launchButton.callback = () => this.onRoomClick(310);
        pets_launchButton.activeFrame = false;
        const pets_launchShowHint = new ShowHint(pets_launch);
        pets_launchShowHint.text = "launch";

        // pets_waves (components)
        const pets_wavesButton = new Button(pets_waves);
        pets_wavesButton.spriteName = "pets/waves";
        pets_wavesButton.callback = () => this.onRoomClick(810);
        pets_wavesButton.activeFrame = false;
        const pets_wavesShowHint = new ShowHint(pets_waves);
        pets_wavesShowHint.text = "waves";

        // pets_cart (components)
        const pets_cartButton = new Button(pets_cart);
        pets_cartButton.spriteName = "pets/cart";
        pets_cartButton.callback = () => this.onRoomClick(808);
        pets_cartButton.activeFrame = false;
        const pets_cartShowHint = new ShowHint(pets_cart);
        pets_cartShowHint.text = "cart";

        // pets_aqua (components)
        const pets_aquaButton = new Button(pets_aqua);
        pets_aquaButton.spriteName = "pets/aqua";
        pets_aquaButton.callback = () => this.onRoomClick(805);
        pets_aquaButton.activeFrame = false;
        const pets_aquaShowHint = new ShowHint(pets_aqua);
        pets_aquaShowHint.text = "aqua";

        // pets_arcade (components)
        const pets_arcadeButton = new Button(pets_arcade);
        pets_arcadeButton.spriteName = "pets/arcade";
        pets_arcadeButton.callback = () => this.onRoomClick(121);
        pets_arcadeButton.activeFrame = false;
        const pets_arcadeShowHint = new ShowHint(pets_arcade);
        pets_arcadeShowHint.text = "arcade";

        // pets_dance (components)
        const pets_danceButton = new Button(pets_dance);
        pets_danceButton.spriteName = "pets/dance";
        pets_danceButton.callback = () => this.onRoomClick(120);
        pets_danceButton.activeFrame = false;
        const pets_danceShowHint = new ShowHint(pets_dance);
        pets_danceShowHint.text = "dance";

        // pets_adopt (components)
        const pets_adoptButton = new Button(pets_adopt);
        pets_adoptButton.spriteName = "pets/adopt";
        pets_adoptButton.callback = () => this.onRoomClick(310);
        pets_adoptButton.activeFrame = false;
        const pets_adoptShowHint = new ShowHint(pets_adopt);
        pets_adoptShowHint.text = "adoption";

        // pets_rainbow (components)
        const pets_rainbowButton = new Button(pets_rainbow);
        pets_rainbowButton.spriteName = "pets/rainbow";
        pets_rainbowButton.callback = () => this.interface.prompt.showWindow('Feature under development.', 'single');
        pets_rainbowButton.activeFrame = false;
        const pets_rainbowShowHint = new ShowHint(pets_rainbow);
        pets_rainbowShowHint.text = "rainbow";

        // pets_shop (components)
        const pets_shopButton = new Button(pets_shop);
        pets_shopButton.spriteName = "pets/shop";
        pets_shopButton.callback = () => this.onRoomClick(310);
        pets_shopButton.activeFrame = false;
        const pets_shopShowHint = new ShowHint(pets_shop);
        pets_shopShowHint.text = "pet_furniture";

        // pets_pufflescape (components)
        const pets_pufflescapeButton = new Button(pets_pufflescape);
        pets_pufflescapeButton.spriteName = "pets/pufflescape";
        pets_pufflescapeButton.callback = () => this.onRoomClick(310);
        pets_pufflescapeButton.activeFrame = false;
        const pets_pufflescapeShowHint = new ShowHint(pets_pufflescape);
        pets_pufflescapeShowHint.text = "pufflescape";

        // pets_wild (components)
        const pets_wildButton = new Button(pets_wild);
        pets_wildButton.spriteName = "pets/wild";
        pets_wildButton.callback = () => this.onRoomClick(436);
        pets_wildButton.activeFrame = false;
        const pets_wildShowHint = new ShowHint(pets_wild);
        pets_wildShowHint.text = "pufflewild";

        // pufflegames_btn (components)
        const pufflegames_btnButton = new Button(pufflegames_btn);
        pufflegames_btnButton.spriteName = "hidegames_btn";
        pufflegames_btnButton.callback = () => this.onPufflesGamesClick();

        // shop_btn (components)
        const shop_btnButton = new Button(shop_btn);
        shop_btnButton.spriteName = "shop_btn";
        shop_btnButton.callback = () => this.toggleSection('shop');
        shop_btnButton.activeFrame = false;

        // places_btn (components)
        const places_btnButton = new Button(places_btn);
        places_btnButton.spriteName = "places_btn";
        places_btnButton.callback = () => this.toggleSection('places');
        places_btnButton.activeFrame = false;

        // pets_btn (components)
        const pets_btnButton = new Button(pets_btn);
        pets_btnButton.spriteName = "pets_btn";
        pets_btnButton.callback = () => this.toggleSection('pets');
        pets_btnButton.activeFrame = false;

        // games_btn (components)
        const games_btnButton = new Button(games_btn);
        games_btnButton.spriteName = "games_btn";
        games_btnButton.callback = () => this.toggleSection('games');
        games_btnButton.activeFrame = false;

        // grey_button (components)
        const grey_buttonButton = new Button(grey_button);
        grey_buttonButton.spriteName = "grey-button";
        grey_buttonButton.callback = () => this.close();

        this.tint = tint;
        this.places = places;
        this.games = games;
        this.shops = shops;
        this.pets_jetpack = pets_jetpack;
        this.pets_waves = pets_waves;
        this.pets_cart = pets_cart;
        this.pets_aqua = pets_aqua;
        this.pets_dance = pets_dance;
        this.pets = pets;
        this.pets_info_txt = pets_info_txt;
        this.pets_games_txt = pets_games_txt;
        this.nav_puffle = nav_puffle;
        this.shop_btn = shop_btn;
        this.places_btn = places_btn;
        this.pets_btn = pets_btn;
        this.games_btn = games_btn;
        this.iglooMap = iglooMap;

        /* START-USER-CTR-CODE */

        this.puffleGamesAreHide = true;

        const savedSection = this.world.client.mapLastSection ?? this.scene.lastSection;

        if (savedSection === undefined) {
            this.toggleSection('places');
        } else if (savedSection) {
            this.toggleSection(savedSection);
        }

        /* END-USER-CTR-CODE */
    }


    /* START-USER-CODE */

    toggleSection(section) {
        const config = {
            shop: { btn: this.shop_btn, frame: 'shop_btn', content: this.shops },
            places: { btn: this.places_btn, frame: 'places_btn', content: this.places },
            pets: { btn: this.pets_btn, frame: 'pets_btn', content: this.pets },
            games: { btn: this.games_btn, frame: 'games_btn', content: this.games }
        };

        const current = config[section];
        const btn = current.btn.__Button;
        if (btn.spriteName === current.frame + '_pressed') {
            current.btn.setFrame(current.frame);
            btn.spriteName = current.frame;
            current.content.setVisible(false);
            this.world.client.mapLastSection = null;
            this.scene.lastSection = null;

            if (section === 'pets') {
                this.nav_puffle.setVisible(false);
            }

            this.tint.setVisible(false);

            return;
        }

        Object.keys(config).forEach(key => {
            const item = config[key];
            const b = item.btn.__Button;

            item.btn.setFrame(item.frame);
            b.spriteName = item.frame;
            item.content.setVisible(false);
        });

        current.btn.setFrame(current.frame + '_pressed');
        btn.spriteName = current.frame + '_pressed';

        this.world.client.mapLastSection = section;
        this.scene.lastSection = section;
        current.content.setVisible(true);
        this.tint.setVisible(true);

        if (section === 'pets') {
            this.nav_puffle.setVisible(true);
        } else {
            this.nav_puffle.setVisible(false);
        }
    }

    close() {
        if (this.world.client.mapLastSection === undefined) {
            this.world.client.mapLastSection = this.scene.lastSection ?? null;
        }

        super.close();
    }

    onMyIglooClick() {
        if (this.world.room.id == this.world.client.id) {
            return this.close();
        }

        this.world.client.sendJoinIgloo(this.world.client.id)
    }

    onRoomClick(id) {
        const room = this.crumbs.rooms[id]

        if (this.world.room.key === room.key) {
            return this.close();
        }

        this.world.client.sendJoinRoom(id, room.key, room.x, room.y, 80)
    }

    onPufflesGamesClick() {
        if(this.puffleGamesAreHide) {
            this.pets_jetpack.visible = true
            this.pets_waves.visible = true
            this.pets_cart.visible = true
            this.pets_aqua.visible = true
            this.pets_dance.visible = true
            this.pets_info_txt.text = "Different colored puffles\nplay different games."
            this.pets_games_txt.text = "Hide games"
            this.puffleGamesAreHide = false
        } else {
            this.pets_jetpack.visible = false
            this.pets_waves.visible = false
            this.pets_cart.visible = false
            this.pets_aqua.visible = false
            this.pets_dance.visible = false
            this.pets_info_txt.text = "Walk your puffle to its\nfavorite game to play it."
            this.pets_games_txt.text = "Show games"
            this.puffleGamesAreHide = true
        }
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
