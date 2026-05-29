/* START OF COMPILED CODE */

import BaseDynamicWidget from "../../../base/BaseDynamicWidget";
import Interactive from "../../../components/Interactive";
import Animation from "../../../components/Animation";
import SimpleButton from "../../../components/SimpleButton";
import Button from "../../../components/Button";
import PuffleName from "./pufflename/PuffleName";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class AdoptCatalog extends BaseDynamicWidget {

    constructor(scene, x, y) {
        super(scene, x ?? 0, y ?? 0);

        /** @type {Phaser.GameObjects.Sprite} */
        this.spotlight_bottom;
        /** @type {Phaser.GameObjects.Sprite} */
        this.black;
        /** @type {Phaser.GameObjects.Sprite} */
        this.pink;
        /** @type {Phaser.GameObjects.Sprite} */
        this.purple;
        /** @type {Phaser.GameObjects.Sprite} */
        this.white;
        /** @type {Phaser.GameObjects.Sprite} */
        this.green;
        /** @type {Phaser.GameObjects.Sprite} */
        this.orange;
        /** @type {Phaser.GameObjects.Sprite} */
        this.brown;
        /** @type {Phaser.GameObjects.Sprite} */
        this.yellow;
        /** @type {Phaser.GameObjects.Sprite} */
        this.blue;
        /** @type {Phaser.GameObjects.Sprite} */
        this.dog;
        /** @type {Phaser.GameObjects.Sprite} */
        this.cat;
        /** @type {Phaser.GameObjects.Sprite} */
        this.red;
        /** @type {Phaser.GameObjects.Sprite} */
        this.spotlight_top;
        /** @type {Phaser.GameObjects.Text} */
        this.coins_txt;
        /** @type {Phaser.GameObjects.Container} */
        this.clipboard_cat;
        /** @type {Phaser.GameObjects.Container} */
        this.clipboard_dog;
        /** @type {Phaser.GameObjects.Container} */
        this.clipboard_white;
        /** @type {Phaser.GameObjects.Container} */
        this.clipboard_black;
        /** @type {Phaser.GameObjects.Container} */
        this.clipboard_brown;
        /** @type {Phaser.GameObjects.Container} */
        this.clipboard_pink;
        /** @type {Phaser.GameObjects.Container} */
        this.clipboard_purple;
        /** @type {Phaser.GameObjects.Container} */
        this.clipboard_green;
        /** @type {Phaser.GameObjects.Container} */
        this.clipboard_yellow;
        /** @type {Phaser.GameObjects.Container} */
        this.clipboard_orange;
        /** @type {Phaser.GameObjects.Container} */
        this.clipboard_red;
        /** @type {Phaser.GameObjects.Container} */
        this.clipboard_blue;
        /** @type {Phaser.GameObjects.Text} */
        this.puffles_txt;
        /** @type {Phaser.GameObjects.Container} */
        this.normal;
        /** @type {Phaser.GameObjects.Container} */
        this.clipboard;
        /** @type {PuffleName} */
        this.puffleName;


        // block
        const block = scene.add.rectangle(760, 480, 1520, 960);
        block.isFilled = true;
        block.fillColor = 0;
        block.fillAlpha = 0.2;
        this.add(block);

        // bg
        const bg = scene.add.image(618, 467, "adopt", "bg");
        this.add(bg);

        // gold
        const gold = scene.add.image(700, 31, "adopt", "gold");
        this.add(gold);

        // rainbow
        const rainbow = scene.add.image(477, 30, "adopt", "rainbow");
        this.add(rainbow);

        // sparkles
        const sparkles = scene.add.sprite(471, 34, "adopt", "sparkles/sparkles0001");
        this.add(sparkles);

        // sparkles_1
        const sparkles_1 = scene.add.sprite(716, -3, "adopt", "sparkles/sparkles0001");
        sparkles_1.angle = 6;
        this.add(sparkles_1);

        // food
        const food = scene.add.image(798, 153, "adopt", "food");
        this.add(food);

        // light
        const light = scene.add.image(835, 257, "adopt", "light");
        this.add(light);

        // thing
        const thing = scene.add.image(107, 130, "adopt", "thing");
        this.add(thing);

        // rug
        const rug = scene.add.image(581, 736, "adopt", "rug");
        this.add(rug);

        // spotlight_bottom
        const spotlight_bottom = scene.add.sprite(-299, 948, "adopt", "spotlight/spotlight_bottom0001");
        spotlight_bottom.scaleX = 0.86;
        spotlight_bottom.scaleY = 0.86;
        this.add(spotlight_bottom);

        // black
        const black = scene.add.sprite(396, 191, "adopt", "black/black0001");
        black.scaleX = 0.8;
        black.scaleY = 0.8;
        this.add(black);

        // pink
        const pink = scene.add.sprite(654, 153, "adopt", "pink/pink0001");
        pink.scaleX = 0.81;
        pink.scaleY = 0.81;
        this.add(pink);

        // purple
        const purple = scene.add.sprite(922, 97, "adopt", "purple/purple0001");
        purple.scaleX = 0.8;
        purple.scaleY = 0.8;
        this.add(purple);

        // white
        const white = scene.add.sprite(122, 165, "adopt", "white/white0001");
        white.scaleX = 0.7;
        white.scaleY = 0.7;
        this.add(white);

        // green
        const green = scene.add.sprite(135, 319, "adopt", "green/green0001");
        green.scaleX = 0.81;
        green.scaleY = 0.81;
        this.add(green);

        // orange
        const orange = scene.add.sprite(331, 437, "adopt", "orange/orange0001");
        orange.scaleX = 0.85;
        orange.scaleY = 0.85;
        this.add(orange);

        // brown
        const brown = scene.add.sprite(702, 468, "adopt", "brown/brown0001");
        brown.scaleX = 0.85;
        brown.scaleY = 0.85;
        this.add(brown);

        // yellow
        const yellow = scene.add.sprite(955, 293, "adopt", "yellow/yellow0001");
        yellow.scaleX = 0.81;
        yellow.scaleY = 0.81;
        this.add(yellow);

        // blue
        const blue = scene.add.sprite(160, 662, "adopt", "blue/blue0001");
        blue.scaleX = 0.85;
        blue.scaleY = 0.85;
        this.add(blue);

        // dog
        const dog = scene.add.sprite(488, 613, "adopt", "dog/dog0001");
        dog.scaleX = 0.85;
        dog.scaleY = 0.85;
        this.add(dog);

        // cat
        const cat = scene.add.sprite(651, 657, "adopt", "cat/cat0001");
        cat.scaleX = 0.85;
        cat.scaleY = 0.85;
        this.add(cat);

        // red
        const red = scene.add.sprite(919, 735, "adopt", "red/red0001");
        red.scaleX = 0.85;
        red.scaleY = 0.85;
        this.add(red);

        // spotlight_top
        const spotlight_top = scene.add.sprite(-296, 489, "adopt", "spotlight/spotlight0001");
        spotlight_top.scaleX = 0.85;
        spotlight_top.scaleY = 0.85;
        this.add(spotlight_top);

        // wood
        const wood = scene.add.image(762, 475, "adopt", "wood");
        this.add(wood);

        // wood1
        const wood1 = scene.add.image(760, 916, "adopt", "wood1");
        this.add(wood1);

        // clipboard
        const clipboard = scene.add.container(1293, 264);
        clipboard.name = "clipboard";
        this.add(clipboard);

        // clipboard_asset
        const clipboard_asset = scene.add.image(17, 238, "adopt", "clipboard");
        clipboard.add(clipboard_asset);

        // coins_txt
        const coins_txt = scene.add.text(-155, 579, "", {});
        coins_txt.angle = 3;
        coins_txt.text = "Your coins:\n000000000";
        coins_txt.setStyle({ "align": "center", "color": "#32451e", "fontFamily": "Burbank Small", "fontSize": "25px", "fontStyle": "bold" });
        clipboard.add(coins_txt);

        // clipboard_cat
        const clipboard_cat = scene.add.container(-148, -70);
        clipboard_cat.visible = false;
        clipboard.add(clipboard_cat);

        // text_90
        const text_90 = scene.add.text(5, 208, "", {});
        text_90.angle = 3;
        text_90.text = "Loves to hide in tiny spaces";
        text_90.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "24px" });
        clipboard_cat.add(text_90);

        // text_91
        const text_91 = scene.add.text(7, 163, "", {});
        text_91.angle = 3;
        text_91.text = "Cool Fact";
        text_91.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_cat.add(text_91);

        // text_99
        const text_99 = scene.add.text(9, 120, "", {});
        text_99.angle = 3;
        text_99.text = "Curious, demanding";
        text_99.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "24px" });
        clipboard_cat.add(text_99);

        // text_100
        const text_100 = scene.add.text(12, 76, "", {});
        text_100.angle = 3;
        text_100.text = "Personality";
        text_100.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_cat.add(text_100);

        // line_12
        const line_12 = scene.add.image(158, 70, "adopt", "line");
        line_12.angle = 3;
        clipboard_cat.add(line_12);

        // color_puffle11
        const color_puffle11 = scene.add.image(44, 17, "adopt", "color/puffle0011");
        color_puffle11.angle = 3;
        clipboard_cat.add(color_puffle11);

        // text_101
        const text_101 = scene.add.text(91, -11, "", {});
        text_101.angle = 3;
        text_101.text = "Orange Tabby\nCat";
        text_101.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "32px", "fontStyle": "bold" });
        clipboard_cat.add(text_101);

        // adopt_11
        const adopt_11 = scene.add.image(148, 536, "adopt", "adopt");
        adopt_11.angle = 3;
        clipboard_cat.add(adopt_11);

        // text_102
        const text_102 = scene.add.text(94, 516, "", {});
        text_102.angle = 3;
        text_102.text = "Adopt";
        text_102.setStyle({ "color": "#543810", "fontFamily": "Burbank Small", "fontSize": "40px", "fontStyle": "bold" });
        clipboard_cat.add(text_102);

        // coin_11
        const coin_11 = scene.add.image(241, 620, "adopt", "coin");
        clipboard_cat.add(coin_11);

        // text_103
        const text_103 = scene.add.text(257, 608, "", {});
        text_103.angle = 3;
        text_103.text = "800";
        text_103.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "25px", "fontStyle": "bold italic" });
        clipboard_cat.add(text_103);

        // clipboard_dog
        const clipboard_dog = scene.add.container(-148, -70);
        clipboard_dog.visible = false;
        clipboard.add(clipboard_dog);

        // text_92
        const text_92 = scene.add.text(5, 208, "", {});
        text_92.angle = 3;
        text_92.text = "Loves chasing cat puffles";
        text_92.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_dog.add(text_92);

        // text_93
        const text_93 = scene.add.text(7, 163, "", {});
        text_93.angle = 3;
        text_93.text = "Cool Fact";
        text_93.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_dog.add(text_93);

        // text_94
        const text_94 = scene.add.text(9, 120, "", {});
        text_94.angle = 3;
        text_94.text = "Loyal, mischievous";
        text_94.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_dog.add(text_94);

        // text_95
        const text_95 = scene.add.text(12, 76, "", {});
        text_95.angle = 3;
        text_95.text = "Personality";
        text_95.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_dog.add(text_95);

        // line_11
        const line_11 = scene.add.image(158, 70, "adopt", "line");
        line_11.angle = 3;
        clipboard_dog.add(line_11);

        // color_puffle12
        const color_puffle12 = scene.add.image(44, 17, "adopt", "color/puffle0012");
        color_puffle12.angle = 3;
        clipboard_dog.add(color_puffle12);

        // text_96
        const text_96 = scene.add.text(91, -11, "", {});
        text_96.angle = 3;
        text_96.text = "Blue Border\nCollie";
        text_96.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "32px", "fontStyle": "bold" });
        clipboard_dog.add(text_96);

        // adopt_10
        const adopt_10 = scene.add.image(148, 536, "adopt", "adopt");
        adopt_10.angle = 3;
        clipboard_dog.add(adopt_10);

        // text_97
        const text_97 = scene.add.text(94, 516, "", {});
        text_97.angle = 3;
        text_97.text = "Adopt";
        text_97.setStyle({ "color": "#543810", "fontFamily": "Burbank Small", "fontSize": "40px", "fontStyle": "bold" });
        clipboard_dog.add(text_97);

        // coin_10
        const coin_10 = scene.add.image(241, 620, "adopt", "coin");
        clipboard_dog.add(coin_10);

        // text_98
        const text_98 = scene.add.text(257, 608, "", {});
        text_98.angle = 3;
        text_98.text = "800";
        text_98.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "25px", "fontStyle": "bold italic" });
        clipboard_dog.add(text_98);

        // clipboard_white
        const clipboard_white = scene.add.container(-148, -70);
        clipboard_white.visible = false;
        clipboard.add(clipboard_white);

        // text_81
        const text_81 = scene.add.text(0, 298, "", {});
        text_81.angle = 3;
        text_81.text = "Slightly smaller than\nother species";
        text_81.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_white.add(text_81);

        // text_82
        const text_82 = scene.add.text(2, 255, "", {});
        text_82.angle = 3;
        text_82.text = "Cool Fact";
        text_82.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_white.add(text_82);

        // text_83
        const text_83 = scene.add.text(5, 208, "", {});
        text_83.angle = 3;
        text_83.text = "Yogurt parfait";
        text_83.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_white.add(text_83);

        // text_84
        const text_84 = scene.add.text(7, 163, "", {});
        text_84.angle = 3;
        text_84.text = "Favorite Snack";
        text_84.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_white.add(text_84);

        // text_85
        const text_85 = scene.add.text(9, 120, "", {});
        text_85.angle = 3;
        text_85.text = "Shy, powerful, gentle";
        text_85.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_white.add(text_85);

        // text_86
        const text_86 = scene.add.text(12, 76, "", {});
        text_86.angle = 3;
        text_86.text = "Personality";
        text_86.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_white.add(text_86);

        // line_10
        const line_10 = scene.add.image(158, 70, "adopt", "line");
        line_10.angle = 3;
        clipboard_white.add(line_10);

        // color_puffle8
        const color_puffle8 = scene.add.image(44, 17, "adopt", "color/puffle0008");
        color_puffle8.angle = 3;
        clipboard_white.add(color_puffle8);

        // text_87
        const text_87 = scene.add.text(90, 0, "", {});
        text_87.angle = 3;
        text_87.text = "White";
        text_87.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "47px", "fontStyle": "bold" });
        clipboard_white.add(text_87);

        // adopt_9
        const adopt_9 = scene.add.image(148, 536, "adopt", "adopt");
        adopt_9.angle = 3;
        clipboard_white.add(adopt_9);

        // text_88
        const text_88 = scene.add.text(94, 516, "", {});
        text_88.angle = 3;
        text_88.text = "Adopt";
        text_88.setStyle({ "color": "#543810", "fontFamily": "Burbank Small", "fontSize": "40px", "fontStyle": "bold" });
        clipboard_white.add(text_88);

        // coin_9
        const coin_9 = scene.add.image(241, 620, "adopt", "coin");
        clipboard_white.add(coin_9);

        // text_89
        const text_89 = scene.add.text(257, 608, "", {});
        text_89.angle = 3;
        text_89.text = "400";
        text_89.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "25px", "fontStyle": "bold italic" });
        clipboard_white.add(text_89);

        // clipboard_black
        const clipboard_black = scene.add.container(-148, -70);
        clipboard_black.visible = false;
        clipboard.add(clipboard_black);

        // text_72
        const text_72 = scene.add.text(0, 298, "", {});
        text_72.angle = 3;
        text_72.text = "Super good at\nskateboarding";
        text_72.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_black.add(text_72);

        // text_73
        const text_73 = scene.add.text(2, 255, "", {});
        text_73.angle = 3;
        text_73.text = "Cool Fact";
        text_73.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_black.add(text_73);

        // text_74
        const text_74 = scene.add.text(5, 208, "", {});
        text_74.angle = 3;
        text_74.text = "Fish burger";
        text_74.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_black.add(text_74);

        // text_75
        const text_75 = scene.add.text(7, 163, "", {});
        text_75.angle = 3;
        text_75.text = "Favorite Snack";
        text_75.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_black.add(text_75);

        // text_76
        const text_76 = scene.add.text(9, 120, "", {});
        text_76.angle = 3;
        text_76.text = "Intense, strong";
        text_76.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_black.add(text_76);

        // text_77
        const text_77 = scene.add.text(12, 76, "", {});
        text_77.angle = 3;
        text_77.text = "Personality";
        text_77.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_black.add(text_77);

        // line_9
        const line_9 = scene.add.image(158, 70, "adopt", "line");
        line_9.angle = 3;
        clipboard_black.add(line_9);

        // color_puffle3
        const color_puffle3 = scene.add.image(44, 17, "adopt", "color/puffle0003");
        color_puffle3.angle = 3;
        clipboard_black.add(color_puffle3);

        // text_78
        const text_78 = scene.add.text(90, 0, "", {});
        text_78.angle = 3;
        text_78.text = "Black";
        text_78.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "47px", "fontStyle": "bold" });
        clipboard_black.add(text_78);

        // adopt_8
        const adopt_8 = scene.add.image(148, 536, "adopt", "adopt");
        adopt_8.angle = 3;
        clipboard_black.add(adopt_8);

        // text_79
        const text_79 = scene.add.text(94, 516, "", {});
        text_79.angle = 3;
        text_79.text = "Adopt";
        text_79.setStyle({ "color": "#543810", "fontFamily": "Burbank Small", "fontSize": "40px", "fontStyle": "bold" });
        clipboard_black.add(text_79);

        // coin_8
        const coin_8 = scene.add.image(241, 620, "adopt", "coin");
        clipboard_black.add(coin_8);

        // text_80
        const text_80 = scene.add.text(257, 608, "", {});
        text_80.angle = 3;
        text_80.text = "400";
        text_80.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "25px", "fontStyle": "bold italic" });
        clipboard_black.add(text_80);

        // clipboard_brown
        const clipboard_brown = scene.add.container(-148, -70);
        clipboard_brown.visible = false;
        clipboard.add(clipboard_brown);

        // text_63
        const text_63 = scene.add.text(0, 298, "", {});
        text_63.angle = 3;
        text_63.text = "Afraid of balloons";
        text_63.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_brown.add(text_63);

        // text_64
        const text_64 = scene.add.text(2, 255, "", {});
        text_64.angle = 3;
        text_64.text = "Cool Fact";
        text_64.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_brown.add(text_64);

        // text_65
        const text_65 = scene.add.text(5, 208, "", {});
        text_65.angle = 3;
        text_65.text = "Astronaut ice cream";
        text_65.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_brown.add(text_65);

        // text_66
        const text_66 = scene.add.text(7, 163, "", {});
        text_66.angle = 3;
        text_66.text = "Favorite Snack";
        text_66.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_brown.add(text_66);

        // text_67
        const text_67 = scene.add.text(9, 120, "", {});
        text_67.angle = 3;
        text_67.text = "Smart, inventive";
        text_67.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_brown.add(text_67);

        // text_68
        const text_68 = scene.add.text(12, 76, "", {});
        text_68.angle = 3;
        text_68.text = "Personality";
        text_68.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_brown.add(text_68);

        // line_8
        const line_8 = scene.add.image(158, 70, "adopt", "line");
        line_8.angle = 3;
        clipboard_brown.add(line_8);

        // color_puffle10
        const color_puffle10 = scene.add.image(44, 17, "adopt", "color/puffle0010");
        color_puffle10.angle = 3;
        clipboard_brown.add(color_puffle10);

        // text_69
        const text_69 = scene.add.text(90, 0, "", {});
        text_69.angle = 3;
        text_69.text = "Brown";
        text_69.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "47px", "fontStyle": "bold" });
        clipboard_brown.add(text_69);

        // adopt_7
        const adopt_7 = scene.add.image(148, 536, "adopt", "adopt");
        adopt_7.angle = 3;
        clipboard_brown.add(adopt_7);

        // text_70
        const text_70 = scene.add.text(94, 516, "", {});
        text_70.angle = 3;
        text_70.text = "Adopt";
        text_70.setStyle({ "color": "#543810", "fontFamily": "Burbank Small", "fontSize": "40px", "fontStyle": "bold" });
        clipboard_brown.add(text_70);

        // coin_7
        const coin_7 = scene.add.image(241, 620, "adopt", "coin");
        clipboard_brown.add(coin_7);

        // text_71
        const text_71 = scene.add.text(257, 608, "", {});
        text_71.angle = 3;
        text_71.text = "400";
        text_71.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "25px", "fontStyle": "bold italic" });
        clipboard_brown.add(text_71);

        // clipboard_pink
        const clipboard_pink = scene.add.container(-148, -70);
        clipboard_pink.visible = false;
        clipboard.add(clipboard_pink);

        // text_54
        const text_54 = scene.add.text(0, 298, "", {});
        text_54.angle = 3;
        text_54.text = "Loves to exercise and\nswim";
        text_54.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_pink.add(text_54);

        // text_55
        const text_55 = scene.add.text(2, 255, "", {});
        text_55.angle = 3;
        text_55.text = "Cool Fact";
        text_55.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_pink.add(text_55);

        // text_56
        const text_56 = scene.add.text(5, 208, "", {});
        text_56.angle = 3;
        text_56.text = "Watermelon";
        text_56.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_pink.add(text_56);

        // text_57
        const text_57 = scene.add.text(7, 163, "", {});
        text_57.angle = 3;
        text_57.text = "Favorite Snack";
        text_57.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_pink.add(text_57);

        // text_58
        const text_58 = scene.add.text(9, 120, "", {});
        text_58.angle = 3;
        text_58.text = "Athletic, cheery";
        text_58.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_pink.add(text_58);

        // text_59
        const text_59 = scene.add.text(12, 76, "", {});
        text_59.angle = 3;
        text_59.text = "Personality";
        text_59.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_pink.add(text_59);

        // line_7
        const line_7 = scene.add.image(158, 70, "adopt", "line");
        line_7.angle = 3;
        clipboard_pink.add(line_7);

        // color_puffle2
        const color_puffle2 = scene.add.image(44, 17, "adopt", "color/puffle0002");
        color_puffle2.angle = 3;
        clipboard_pink.add(color_puffle2);

        // text_60
        const text_60 = scene.add.text(90, 0, "", {});
        text_60.angle = 3;
        text_60.text = "Pink";
        text_60.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "47px", "fontStyle": "bold" });
        clipboard_pink.add(text_60);

        // adopt_6
        const adopt_6 = scene.add.image(148, 536, "adopt", "adopt");
        adopt_6.angle = 3;
        clipboard_pink.add(adopt_6);

        // text_61
        const text_61 = scene.add.text(94, 516, "", {});
        text_61.angle = 3;
        text_61.text = "Adopt";
        text_61.setStyle({ "color": "#543810", "fontFamily": "Burbank Small", "fontSize": "40px", "fontStyle": "bold" });
        clipboard_pink.add(text_61);

        // coin_6
        const coin_6 = scene.add.image(241, 620, "adopt", "coin");
        clipboard_pink.add(coin_6);

        // text_62
        const text_62 = scene.add.text(257, 608, "", {});
        text_62.angle = 3;
        text_62.text = "400";
        text_62.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "25px", "fontStyle": "bold italic" });
        clipboard_pink.add(text_62);

        // clipboard_purple
        const clipboard_purple = scene.add.container(-148, -70);
        clipboard_purple.visible = false;
        clipboard.add(clipboard_purple);

        // text_45
        const text_45 = scene.add.text(0, 298, "", {});
        text_45.angle = 3;
        text_45.text = "Uses a sleep mask for\nbeauty rest";
        text_45.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_purple.add(text_45);

        // text_46
        const text_46 = scene.add.text(2, 255, "", {});
        text_46.angle = 3;
        text_46.text = "Cool Fact";
        text_46.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_purple.add(text_46);

        // text_47
        const text_47 = scene.add.text(5, 208, "", {});
        text_47.angle = 3;
        text_47.text = "Hummus and pita";
        text_47.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_purple.add(text_47);

        // text_48
        const text_48 = scene.add.text(7, 163, "", {});
        text_48.angle = 3;
        text_48.text = "Favorite Snack";
        text_48.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_purple.add(text_48);

        // text_49
        const text_49 = scene.add.text(9, 120, "", {});
        text_49.angle = 3;
        text_49.text = "Fabulous, particular";
        text_49.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_purple.add(text_49);

        // text_50
        const text_50 = scene.add.text(12, 76, "", {});
        text_50.angle = 3;
        text_50.text = "Personality";
        text_50.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_purple.add(text_50);

        // line_6
        const line_6 = scene.add.image(158, 70, "adopt", "line");
        line_6.angle = 3;
        clipboard_purple.add(line_6);

        // color_puffle5
        const color_puffle5 = scene.add.image(44, 17, "adopt", "color/puffle0005");
        color_puffle5.angle = 3;
        clipboard_purple.add(color_puffle5);

        // text_51
        const text_51 = scene.add.text(90, 0, "", {});
        text_51.angle = 3;
        text_51.text = "Purple";
        text_51.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "47px", "fontStyle": "bold" });
        clipboard_purple.add(text_51);

        // adopt_5
        const adopt_5 = scene.add.image(148, 536, "adopt", "adopt");
        adopt_5.angle = 3;
        clipboard_purple.add(adopt_5);

        // text_52
        const text_52 = scene.add.text(94, 516, "", {});
        text_52.angle = 3;
        text_52.text = "Adopt";
        text_52.setStyle({ "color": "#543810", "fontFamily": "Burbank Small", "fontSize": "40px", "fontStyle": "bold" });
        clipboard_purple.add(text_52);

        // coin_5
        const coin_5 = scene.add.image(241, 620, "adopt", "coin");
        clipboard_purple.add(coin_5);

        // text_53
        const text_53 = scene.add.text(257, 608, "", {});
        text_53.angle = 3;
        text_53.text = "400";
        text_53.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "25px", "fontStyle": "bold italic" });
        clipboard_purple.add(text_53);

        // clipboard_green
        const clipboard_green = scene.add.container(-148, -70);
        clipboard_green.visible = false;
        clipboard.add(clipboard_green);

        // text_36
        const text_36 = scene.add.text(0, 298, "", {});
        text_36.angle = 3;
        text_36.text = "Laughs an average of 14.7\ntimes a day";
        text_36.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_green.add(text_36);

        // text_37
        const text_37 = scene.add.text(2, 255, "", {});
        text_37.angle = 3;
        text_37.text = "Cool Fact";
        text_37.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_green.add(text_37);

        // text_38
        const text_38 = scene.add.text(5, 208, "", {});
        text_38.angle = 3;
        text_38.text = "Tacos";
        text_38.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_green.add(text_38);

        // text_39
        const text_39 = scene.add.text(7, 163, "", {});
        text_39.angle = 3;
        text_39.text = "Favorite Snack";
        text_39.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_green.add(text_39);

        // text_40
        const text_40 = scene.add.text(9, 120, "", {});
        text_40.angle = 3;
        text_40.text = "Playful, funny";
        text_40.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_green.add(text_40);

        // text_41
        const text_41 = scene.add.text(12, 76, "", {});
        text_41.angle = 3;
        text_41.text = "Personality";
        text_41.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_green.add(text_41);

        // line_5
        const line_5 = scene.add.image(158, 70, "adopt", "line");
        line_5.angle = 3;
        clipboard_green.add(line_5);

        // color_puffle4
        const color_puffle4 = scene.add.image(44, 17, "adopt", "color/puffle0004");
        color_puffle4.angle = 3;
        clipboard_green.add(color_puffle4);

        // text_42
        const text_42 = scene.add.text(90, 0, "", {});
        text_42.angle = 3;
        text_42.text = "Green";
        text_42.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "47px", "fontStyle": "bold" });
        clipboard_green.add(text_42);

        // adopt_4
        const adopt_4 = scene.add.image(148, 536, "adopt", "adopt");
        adopt_4.angle = 3;
        clipboard_green.add(adopt_4);

        // text_43
        const text_43 = scene.add.text(94, 516, "", {});
        text_43.angle = 3;
        text_43.text = "Adopt";
        text_43.setStyle({ "color": "#543810", "fontFamily": "Burbank Small", "fontSize": "40px", "fontStyle": "bold" });
        clipboard_green.add(text_43);

        // coin_4
        const coin_4 = scene.add.image(241, 620, "adopt", "coin");
        clipboard_green.add(coin_4);

        // text_44
        const text_44 = scene.add.text(257, 608, "", {});
        text_44.angle = 3;
        text_44.text = "400";
        text_44.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "25px", "fontStyle": "bold italic" });
        clipboard_green.add(text_44);

        // clipboard_yellow
        const clipboard_yellow = scene.add.container(-148, -70);
        clipboard_yellow.visible = false;
        clipboard.add(clipboard_yellow);

        // text_27
        const text_27 = scene.add.text(0, 298, "", {});
        text_27.angle = 3;
        text_27.text = "Wears a beret to paint";
        text_27.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_yellow.add(text_27);

        // text_28
        const text_28 = scene.add.text(2, 255, "", {});
        text_28.angle = 3;
        text_28.text = "Cool Fact";
        text_28.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_yellow.add(text_28);

        // text_29
        const text_29 = scene.add.text(5, 208, "", {});
        text_29.angle = 3;
        text_29.text = "Popcorn";
        text_29.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_yellow.add(text_29);

        // text_30
        const text_30 = scene.add.text(7, 163, "", {});
        text_30.angle = 3;
        text_30.text = "Favorite Snack";
        text_30.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_yellow.add(text_30);

        // text_31
        const text_31 = scene.add.text(9, 120, "", {});
        text_31.angle = 3;
        text_31.text = "Creative, spontaneous";
        text_31.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_yellow.add(text_31);

        // text_32
        const text_32 = scene.add.text(12, 76, "", {});
        text_32.angle = 3;
        text_32.text = "Personality";
        text_32.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_yellow.add(text_32);

        // line_4
        const line_4 = scene.add.image(158, 70, "adopt", "line");
        line_4.angle = 3;
        clipboard_yellow.add(line_4);

        // color_puffle7
        const color_puffle7 = scene.add.image(44, 17, "adopt", "color/puffle0007");
        color_puffle7.angle = 3;
        clipboard_yellow.add(color_puffle7);

        // text_33
        const text_33 = scene.add.text(90, 0, "", {});
        text_33.angle = 3;
        text_33.text = "Yellow";
        text_33.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "47px", "fontStyle": "bold" });
        clipboard_yellow.add(text_33);

        // adopt_3
        const adopt_3 = scene.add.image(148, 536, "adopt", "adopt");
        adopt_3.angle = 3;
        clipboard_yellow.add(adopt_3);

        // text_34
        const text_34 = scene.add.text(94, 516, "", {});
        text_34.angle = 3;
        text_34.text = "Adopt";
        text_34.setStyle({ "color": "#543810", "fontFamily": "Burbank Small", "fontSize": "40px", "fontStyle": "bold" });
        clipboard_yellow.add(text_34);

        // coin_3
        const coin_3 = scene.add.image(241, 620, "adopt", "coin");
        clipboard_yellow.add(coin_3);

        // text_35
        const text_35 = scene.add.text(257, 608, "", {});
        text_35.angle = 3;
        text_35.text = "400";
        text_35.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "25px", "fontStyle": "bold italic" });
        clipboard_yellow.add(text_35);

        // clipboard_orange
        const clipboard_orange = scene.add.container(-148, -70);
        clipboard_orange.visible = false;
        clipboard.add(clipboard_orange);

        // text_18
        const text_18 = scene.add.text(0, 298, "", {});
        text_18.angle = 3;
        text_18.text = "Rumored to eat fridges\nwhole";
        text_18.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_orange.add(text_18);

        // text_19
        const text_19 = scene.add.text(2, 255, "", {});
        text_19.angle = 3;
        text_19.text = "Cool Fact";
        text_19.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_orange.add(text_19);

        // text_20
        const text_20 = scene.add.text(5, 208, "", {});
        text_20.angle = 3;
        text_20.text = "Socks";
        text_20.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_orange.add(text_20);

        // text_21
        const text_21 = scene.add.text(7, 163, "", {});
        text_21.angle = 3;
        text_21.text = "Favorite Snack";
        text_21.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_orange.add(text_21);

        // text_22
        const text_22 = scene.add.text(9, 120, "", {});
        text_22.angle = 3;
        text_22.text = "Curious, zany";
        text_22.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_orange.add(text_22);

        // text_23
        const text_23 = scene.add.text(12, 76, "", {});
        text_23.angle = 3;
        text_23.text = "Personality";
        text_23.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_orange.add(text_23);

        // line_3
        const line_3 = scene.add.image(158, 70, "adopt", "line");
        line_3.angle = 3;
        clipboard_orange.add(line_3);

        // color_puffle9
        const color_puffle9 = scene.add.image(44, 17, "adopt", "color/puffle0009");
        color_puffle9.angle = 3;
        clipboard_orange.add(color_puffle9);

        // text_24
        const text_24 = scene.add.text(90, 0, "", {});
        text_24.angle = 3;
        text_24.text = "Orange";
        text_24.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "47px", "fontStyle": "bold" });
        clipboard_orange.add(text_24);

        // adopt_2
        const adopt_2 = scene.add.image(148, 536, "adopt", "adopt");
        adopt_2.angle = 3;
        clipboard_orange.add(adopt_2);

        // text_25
        const text_25 = scene.add.text(94, 516, "", {});
        text_25.angle = 3;
        text_25.text = "Adopt";
        text_25.setStyle({ "color": "#543810", "fontFamily": "Burbank Small", "fontSize": "40px", "fontStyle": "bold" });
        clipboard_orange.add(text_25);

        // coin_2
        const coin_2 = scene.add.image(241, 620, "adopt", "coin");
        clipboard_orange.add(coin_2);

        // text_26
        const text_26 = scene.add.text(257, 608, "", {});
        text_26.angle = 3;
        text_26.text = "400";
        text_26.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "25px", "fontStyle": "bold italic" });
        clipboard_orange.add(text_26);

        // clipboard_red
        const clipboard_red = scene.add.container(-148, -70);
        clipboard_red.visible = false;
        clipboard.add(clipboard_red);

        // text_9
        const text_9 = scene.add.text(0, 298, "", {});
        text_9.angle = 3;
        text_9.text = "Originally from\nRockhopper Island";
        text_9.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "24px" });
        clipboard_red.add(text_9);

        // text_10
        const text_10 = scene.add.text(2, 255, "", {});
        text_10.angle = 3;
        text_10.text = "Cool Fact";
        text_10.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_red.add(text_10);

        // text_11
        const text_11 = scene.add.text(5, 208, "", {});
        text_11.angle = 3;
        text_11.text = "Stinky cheese";
        text_11.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "24px" });
        clipboard_red.add(text_11);

        // text_12
        const text_12 = scene.add.text(7, 163, "", {});
        text_12.angle = 3;
        text_12.text = "Favorite Snack";
        text_12.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_red.add(text_12);

        // text_13
        const text_13 = scene.add.text(9, 120, "", {});
        text_13.angle = 3;
        text_13.text = "Adventurous, extreme";
        text_13.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "24px" });
        clipboard_red.add(text_13);

        // text_14
        const text_14 = scene.add.text(12, 76, "", {});
        text_14.angle = 3;
        text_14.text = "Personality";
        text_14.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_red.add(text_14);

        // line_2
        const line_2 = scene.add.image(158, 70, "adopt", "line");
        line_2.angle = 3;
        clipboard_red.add(line_2);

        // color_puffle6
        const color_puffle6 = scene.add.image(44, 17, "adopt", "color/puffle0006");
        color_puffle6.angle = 3;
        clipboard_red.add(color_puffle6);

        // text_15
        const text_15 = scene.add.text(90, 0, "", {});
        text_15.angle = 3;
        text_15.text = "Red";
        text_15.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "47px", "fontStyle": "bold" });
        clipboard_red.add(text_15);

        // adopt_1
        const adopt_1 = scene.add.image(148, 536, "adopt", "adopt");
        adopt_1.angle = 3;
        clipboard_red.add(adopt_1);

        // text_16
        const text_16 = scene.add.text(94, 516, "", {});
        text_16.angle = 3;
        text_16.text = "Adopt";
        text_16.setStyle({ "color": "#543810", "fontFamily": "Burbank Small", "fontSize": "40px", "fontStyle": "bold" });
        clipboard_red.add(text_16);

        // coin_1
        const coin_1 = scene.add.image(241, 620, "adopt", "coin");
        clipboard_red.add(coin_1);

        // text_17
        const text_17 = scene.add.text(257, 608, "", {});
        text_17.angle = 3;
        text_17.text = "400";
        text_17.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "25px", "fontStyle": "bold italic" });
        clipboard_red.add(text_17);

        // clipboard_blue
        const clipboard_blue = scene.add.container(-148, -70);
        clipboard_blue.visible = false;
        clipboard.add(clipboard_blue);

        // text_5
        const text_5 = scene.add.text(0, 298, "", {});
        text_5.angle = 3;
        text_5.text = "Can bounce really high";
        text_5.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_blue.add(text_5);

        // text_6
        const text_6 = scene.add.text(2, 255, "", {});
        text_6.angle = 3;
        text_6.text = "Cool Fact";
        text_6.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_blue.add(text_6);

        // text_3
        const text_3 = scene.add.text(5, 208, "", {});
        text_3.angle = 3;
        text_3.text = "Pretzels";
        text_3.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_blue.add(text_3);

        // text_4
        const text_4 = scene.add.text(7, 163, "", {});
        text_4.angle = 3;
        text_4.text = "Favorite Snack";
        text_4.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_blue.add(text_4);

        // text_2
        const text_2 = scene.add.text(9, 120, "", {});
        text_2.angle = 3;
        text_2.text = "Loyal, team player";
        text_2.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px" });
        clipboard_blue.add(text_2);

        // text
        const text = scene.add.text(12, 76, "", {});
        text.angle = 3;
        text.text = "Personality";
        text.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "26px", "fontStyle": "bold" });
        clipboard_blue.add(text);

        // line
        const line = scene.add.image(158, 70, "adopt", "line");
        line.angle = 3;
        clipboard_blue.add(line);

        // color_puffle1
        const color_puffle1 = scene.add.image(44, 17, "adopt", "color/puffle0001");
        color_puffle1.angle = 3;
        clipboard_blue.add(color_puffle1);

        // text_1
        const text_1 = scene.add.text(90, 0, "", {});
        text_1.angle = 3;
        text_1.text = "Blue";
        text_1.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "47px", "fontStyle": "bold" });
        clipboard_blue.add(text_1);

        // adopt
        const adopt = scene.add.image(148, 536, "adopt", "adopt");
        adopt.angle = 3;
        clipboard_blue.add(adopt);

        // text_7
        const text_7 = scene.add.text(94, 516, "", {});
        text_7.angle = 3;
        text_7.text = "Adopt";
        text_7.setStyle({ "color": "#543810", "fontFamily": "Burbank Small", "fontSize": "40px", "fontStyle": "bold" });
        clipboard_blue.add(text_7);

        // coin
        const coin = scene.add.image(241, 620, "adopt", "coin");
        clipboard_blue.add(coin);

        // text_8
        const text_8 = scene.add.text(257, 608, "", {});
        text_8.angle = 3;
        text_8.text = "400";
        text_8.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "25px", "fontStyle": "bold italic" });
        clipboard_blue.add(text_8);

        // normal
        const normal = scene.add.container(-9.156023487482571, 205.84499839735486);
        clipboard.add(normal);

        // buttons_bluedog
        const buttons_bluedog = scene.add.image(-45.84397651251743, 202.15500160264514, "adopt", "buttons/bluedog");
        buttons_bluedog.angle = 4;
        normal.add(buttons_bluedog);

        // buttons_orangecat
        const buttons_orangecat = scene.add.image(64.15602348748257, 207.15500160264514, "adopt", "buttons/orangecat");
        buttons_orangecat.angle = 4;
        normal.add(buttons_orangecat);

        // buttons_white
        const buttons_white = scene.add.image(59.15602348748257, 123.15500160264514, "adopt", "buttons/white");
        buttons_white.angle = 4;
        normal.add(buttons_white);

        // buttons_black
        const buttons_black = scene.add.image(-42.84397651251743, 119.15500160264514, "adopt", "buttons/black");
        buttons_black.angle = 4;
        normal.add(buttons_black);

        // buttons_brown
        const buttons_brown = scene.add.image(102.15602348748257, 32.15500160264514, "adopt", "buttons/brown");
        buttons_brown.angle = 4;
        normal.add(buttons_brown);

        // buttons_pink
        const buttons_pink = scene.add.image(5.156023487482571, 30.155001602645143, "adopt", "buttons/pink");
        buttons_pink.angle = 4;
        normal.add(buttons_pink);

        // buttons_purple
        const buttons_purple = scene.add.image(-94.84397651251743, 28.155001602645143, "adopt", "buttons/purple");
        buttons_purple.angle = 4;
        normal.add(buttons_purple);

        // buttons_green
        const buttons_green = scene.add.image(104.15602348748257, -51.84499839735486, "adopt", "buttons/green");
        buttons_green.angle = 4;
        normal.add(buttons_green);

        // buttons_yellow
        const buttons_yellow = scene.add.image(10.156023487482571, -56.84499839735486, "adopt", "buttons/yellow");
        buttons_yellow.angle = 4;
        normal.add(buttons_yellow);

        // buttons_orange
        const buttons_orange = scene.add.image(-89.84397651251743, -59.84499839735486, "adopt", "buttons/orange");
        buttons_orange.angle = 4;
        normal.add(buttons_orange);

        // line_1
        const line_1 = scene.add.image(7.156023487482571, -119.84499839735486, "adopt", "line");
        line_1.angle = 3;
        normal.add(line_1);

        // buttons_blue
        const buttons_blue = scene.add.image(-36.84397651251743, -173.84499839735486, "adopt", "buttons/blue");
        buttons_blue.angle = 4;
        normal.add(buttons_blue);

        // buttons_red
        const buttons_red = scene.add.image(58.15602348748257, -169.84499839735486, "adopt", "buttons/red");
        buttons_red.angle = 4;
        normal.add(buttons_red);

        // puffles_txt
        const puffles_txt = scene.add.text(-152.84397651251743, 300.15500160264514, "", {});
        puffles_txt.angle = 4;
        puffles_txt.text = "Your puffles: 0";
        puffles_txt.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "24px" });
        normal.add(puffles_txt);

        // title_normal
        const title_normal = scene.add.text(-112, -288, "", {});
        title_normal.angle = 3;
        title_normal.text = "Puffles for everyone";
        title_normal.setStyle({ "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "28px", "fontStyle": "bold" });
        normal.add(title_normal);

        // close
        const close = scene.add.image(1477, 50, "adopt", "close");
        this.add(close);

        // puffleName
        const puffleName = new PuffleName(scene, 0, 0);
        puffleName.visible = false;
        this.add(puffleName);

        // block (components)
        new Interactive(block);

        // sparkles (components)
        const sparklesAnimation = new Animation(sparkles);
        sparklesAnimation.key = "sparkles/sparkles";
        sparklesAnimation.end = 50;

        // sparkles_1 (components)
        const sparkles_1Animation = new Animation(sparkles_1);
        sparkles_1Animation.key = "sparkles/sparkles";
        sparkles_1Animation.end = 50;

        // black (components)
        const blackSimpleButton = new SimpleButton(black);
        blackSimpleButton.callback = () => this.onPuffleSelected("black");
        blackSimpleButton.pixelPerfect = true;

        // pink (components)
        const pinkSimpleButton = new SimpleButton(pink);
        pinkSimpleButton.callback = () => this.onPuffleSelected("pink");
        pinkSimpleButton.pixelPerfect = true;

        // purple (components)
        const purpleSimpleButton = new SimpleButton(purple);
        purpleSimpleButton.callback = () => this.onPuffleSelected("purple");
        purpleSimpleButton.pixelPerfect = true;

        // white (components)
        const whiteSimpleButton = new SimpleButton(white);
        whiteSimpleButton.callback = () => this.onPuffleSelected("white");
        whiteSimpleButton.pixelPerfect = true;

        // green (components)
        const greenSimpleButton = new SimpleButton(green);
        greenSimpleButton.callback = () => this.onPuffleSelected("green");
        greenSimpleButton.pixelPerfect = true;

        // orange (components)
        const orangeSimpleButton = new SimpleButton(orange);
        orangeSimpleButton.callback = () => this.onPuffleSelected("orange");
        orangeSimpleButton.pixelPerfect = true;

        // brown (components)
        const brownSimpleButton = new SimpleButton(brown);
        brownSimpleButton.callback = () => this.onPuffleSelected("brown");
        brownSimpleButton.pixelPerfect = true;

        // yellow (components)
        const yellowSimpleButton = new SimpleButton(yellow);
        yellowSimpleButton.callback = () => this.onPuffleSelected("yellow");
        yellowSimpleButton.pixelPerfect = true;

        // blue (components)
        const blueSimpleButton = new SimpleButton(blue);
        blueSimpleButton.callback = () => this.onPuffleSelected("blue");
        blueSimpleButton.pixelPerfect = true;

        // dog (components)
        const dogSimpleButton = new SimpleButton(dog);
        dogSimpleButton.callback = () => this.onPuffleSelected("dog");
        dogSimpleButton.pixelPerfect = true;

        // cat (components)
        const catSimpleButton = new SimpleButton(cat);
        catSimpleButton.callback = () => this.onPuffleSelected("cat");
        catSimpleButton.pixelPerfect = true;

        // red (components)
        const redSimpleButton = new SimpleButton(red);
        redSimpleButton.callback = () => this.onPuffleSelected("red");
        redSimpleButton.pixelPerfect = true;

        // adopt_11 (components)
        const adopt_11Button = new Button(adopt_11);
        adopt_11Button.spriteName = "adopt";
        adopt_11Button.callback = () => this.adoptPuffle("cat", 1007);

        // adopt_10 (components)
        const adopt_10Button = new Button(adopt_10);
        adopt_10Button.spriteName = "adopt";
        adopt_10Button.callback = () => this.adoptPuffle("dog", 1006);

        // adopt_9 (components)
        const adopt_9Button = new Button(adopt_9);
        adopt_9Button.spriteName = "adopt";
        adopt_9Button.callback = () => this.adoptPuffle("white", 7);

        // adopt_8 (components)
        const adopt_8Button = new Button(adopt_8);
        adopt_8Button.spriteName = "adopt";
        adopt_8Button.callback = () => this.adoptPuffle("black", 2);

        // adopt_7 (components)
        const adopt_7Button = new Button(adopt_7);
        adopt_7Button.spriteName = "adopt";
        adopt_7Button.callback = () => this.adoptPuffle("brown", 9);

        // adopt_6 (components)
        const adopt_6Button = new Button(adopt_6);
        adopt_6Button.spriteName = "adopt";
        adopt_6Button.callback = () => this.adoptPuffle("pink", 1);

        // adopt_5 (components)
        const adopt_5Button = new Button(adopt_5);
        adopt_5Button.spriteName = "adopt";
        adopt_5Button.callback = () => this.adoptPuffle("purple", 4);

        // adopt_4 (components)
        const adopt_4Button = new Button(adopt_4);
        adopt_4Button.spriteName = "adopt";
        adopt_4Button.callback = () => this.adoptPuffle("green", 3);

        // adopt_3 (components)
        const adopt_3Button = new Button(adopt_3);
        adopt_3Button.spriteName = "adopt";
        adopt_3Button.callback = () => this.adoptPuffle("yellow", 6);

        // adopt_2 (components)
        const adopt_2Button = new Button(adopt_2);
        adopt_2Button.spriteName = "adopt";
        adopt_2Button.callback = () => this.adoptPuffle("orange", 8);

        // adopt_1 (components)
        const adopt_1Button = new Button(adopt_1);
        adopt_1Button.spriteName = "adopt";
        adopt_1Button.callback = () => this.adoptPuffle("red", 5);

        // adopt (components)
        const adoptButton = new Button(adopt);
        adoptButton.spriteName = "adopt";
        adoptButton.callback = () => this.adoptPuffle("blue", 0);

        // buttons_bluedog (components)
        const buttons_bluedogButton = new Button(buttons_bluedog);
        buttons_bluedogButton.spriteName = "buttons/bluedog";
        buttons_bluedogButton.callback = () => this.onPuffleSelected("dog");
        buttons_bluedogButton.pixelPerfect = true;

        // buttons_orangecat (components)
        const buttons_orangecatButton = new Button(buttons_orangecat);
        buttons_orangecatButton.spriteName = "buttons/orangecat";
        buttons_orangecatButton.callback = () => this.onPuffleSelected("cat");
        buttons_orangecatButton.pixelPerfect = true;

        // buttons_white (components)
        const buttons_whiteButton = new Button(buttons_white);
        buttons_whiteButton.spriteName = "buttons/white";
        buttons_whiteButton.callback = () => this.onPuffleSelected("white");
        buttons_whiteButton.pixelPerfect = true;

        // buttons_black (components)
        const buttons_blackButton = new Button(buttons_black);
        buttons_blackButton.spriteName = "buttons/black";
        buttons_blackButton.callback = () => this.onPuffleSelected("black");
        buttons_blackButton.pixelPerfect = true;

        // buttons_brown (components)
        const buttons_brownButton = new Button(buttons_brown);
        buttons_brownButton.spriteName = "buttons/brown";
        buttons_brownButton.callback = () => this.onPuffleSelected("brown");
        buttons_brownButton.pixelPerfect = true;

        // buttons_pink (components)
        const buttons_pinkButton = new Button(buttons_pink);
        buttons_pinkButton.spriteName = "buttons/pink";
        buttons_pinkButton.callback = () => this.onPuffleSelected("pink");
        buttons_pinkButton.pixelPerfect = true;

        // buttons_purple (components)
        const buttons_purpleButton = new Button(buttons_purple);
        buttons_purpleButton.spriteName = "buttons/purple";
        buttons_purpleButton.callback = () => this.onPuffleSelected("purple");
        buttons_purpleButton.pixelPerfect = true;

        // buttons_green (components)
        const buttons_greenButton = new Button(buttons_green);
        buttons_greenButton.spriteName = "buttons/green";
        buttons_greenButton.callback = () => this.onPuffleSelected("green");
        buttons_greenButton.pixelPerfect = true;

        // buttons_yellow (components)
        const buttons_yellowButton = new Button(buttons_yellow);
        buttons_yellowButton.spriteName = "buttons/yellow";
        buttons_yellowButton.callback = () => this.onPuffleSelected("yellow");
        buttons_yellowButton.pixelPerfect = true;

        // buttons_orange (components)
        const buttons_orangeButton = new Button(buttons_orange);
        buttons_orangeButton.spriteName = "buttons/orange";
        buttons_orangeButton.callback = () => this.onPuffleSelected("orange");
        buttons_orangeButton.pixelPerfect = true;

        // buttons_blue (components)
        const buttons_blueButton = new Button(buttons_blue);
        buttons_blueButton.spriteName = "buttons/blue";
        buttons_blueButton.callback = () => this.onPuffleSelected("blue");
        buttons_blueButton.pixelPerfect = true;

        // buttons_red (components)
        const buttons_redButton = new Button(buttons_red);
        buttons_redButton.spriteName = "buttons/red";
        buttons_redButton.callback = () => this.onPuffleSelected("red");
        buttons_redButton.pixelPerfect = true;

        // close (components)
        const closeSimpleButton = new SimpleButton(close);
        closeSimpleButton.callback = () => this.close();

        this.spotlight_bottom = spotlight_bottom;
        this.black = black;
        this.pink = pink;
        this.purple = purple;
        this.white = white;
        this.green = green;
        this.orange = orange;
        this.brown = brown;
        this.yellow = yellow;
        this.blue = blue;
        this.dog = dog;
        this.cat = cat;
        this.red = red;
        this.spotlight_top = spotlight_top;
        this.coins_txt = coins_txt;
        this.clipboard_cat = clipboard_cat;
        this.clipboard_dog = clipboard_dog;
        this.clipboard_white = clipboard_white;
        this.clipboard_black = clipboard_black;
        this.clipboard_brown = clipboard_brown;
        this.clipboard_pink = clipboard_pink;
        this.clipboard_purple = clipboard_purple;
        this.clipboard_green = clipboard_green;
        this.clipboard_yellow = clipboard_yellow;
        this.clipboard_orange = clipboard_orange;
        this.clipboard_red = clipboard_red;
        this.clipboard_blue = clipboard_blue;
        this.puffles_txt = puffles_txt;
        this.normal = normal;
        this.clipboard = clipboard;
        this.puffleName = puffleName;

        /* START-USER-CTR-CODE */

        puffles_txt.text = `Your puffles: ${this.world.client.pets.length}`;
        coins_txt.text = `Your coins:\n${this.world.client.coins}`

        this.puffleColors = ['blue', 'green', 'red', 'yellow', 'white', 'orange', 'pink', 'purple', 'brown', 'black', 'cat', 'dog'];
        this.puffleStates = {};
        this.puffleAnimationHandlers = {};
        this.selectedPuffleColor = null;
        this.puffleSpotlightPositions = {
            blue: { topX: 165, topY: 289, botX: 162, botY: 748 },
            red: { topX: 936, topY: 364, botX: 933, botY: 823 },
            orange: { topX: 328, topY: 73, botX: 325, botY: 532 },
            yellow: { topX: 975, topY: 16, botX: 972, botY: 475 },
            green: { topX: 131, topY: 8, botX: 128, botY: 467 },
            purple: { topX: 921, topY: -205, botX: 918, botY: 254 },
            pink: { topX: 656, topY: -163, botX: 653, botY: 296 },
            brown: { topX: 706, topY: 104, botX: 703, botY: 563 },
            black: { topX: 401, topY: -188, botX: 398, botY: 271 },
            white: { topX: 103, topY: -227, botX: 100, botY: 232 },
            dog: { topX: 473, topY: 275, botX: 470, botY: 734 },
            cat: { topX: 683, topY: 340, botX: 680, botY: 799 }
        };

        this.puffleColors.forEach(color => {
            const sprite = this[color];
            this.puffleStates[color] = sprite;

            const animationHandler = (anim) => this.onPuffleAnimationComplete(color, anim);
            this.puffleAnimationHandlers[color] = animationHandler;
            sprite.on('animationcomplete', animationHandler);
            this.playPuffleAnimation(color, 'attention');
        });

        /* END-USER-CTR-CODE */
    }


    /* START-USER-CODE */

    onPuffleSelected(color) {
        if (this.selectedPuffleColor === color) return;
        if (this.selectedPuffleColor !== null) this.releasePuffle(this.selectedPuffleColor);

        this.selectedPuffleColor = color;
        this.playPuffleAnimation(color, 'selected_click');

        const pos = this.puffleSpotlightPositions[color];
        this.spotlight_top.setPosition(pos.topX, pos.topY);
        this.spotlight_bottom.setPosition(pos.botX, pos.botY);
        this.spotlight_top.play("spotlight_open");
        this.spotlight_bottom.play("spotlight_bottom_open");

        this.updateClipboardVisibility(color);
    }

    releasePuffle(color) {
        if (this.selectedPuffleColor === color) this.selectedPuffleColor = null;
        this.playPuffleAnimation(color, 'selected_end');
    }

    onPuffleAnimationComplete(color, animation) {
        const key = animation.key;
        if (this.selectedPuffleColor === color) {
            if (key === `${color}_selected_click`) this.playPuffleAnimation(color, 'selected_blink');
            return;
        }

        if (key === `${color}_selected_end`) {
            this.playPuffleAnimation(color, 'attention');
        } else if (key === `${color}_attention`) {
            this.playPuffleAnimation(color, 'ambient1');
        } else if (key === `${color}_ambient1`) {
            this.playPuffleAnimation(color, 'ambient2');
        } else if (key === `${color}_ambient2`) {
            this.playPuffleAnimation(color, 'attention');
        }
    }

    playPuffleAnimation(color, animationName) {
        const sprite = this.puffleStates[color];
        if (!sprite || !sprite.scene || !sprite.anims) return;
        sprite.play(`${color}_${animationName}`);
    }

    destroy(fromScene) {
        if (this.puffleStates && this.puffleAnimationHandlers) {
            this.puffleColors?.forEach(color => {
                const sprite = this.puffleStates[color];
                const handler = this.puffleAnimationHandlers[color];

                if (sprite && handler) {
                    sprite.off('animationcomplete', handler);
                }
            });
        }

        this.puffleAnimationHandlers = null;
        this.puffleStates = null;
        this.selectedPuffleColor = null;

        super.destroy(fromScene);
    }

    updateClipboardVisibility(activeColor) {
        this.normal.setVisible(false);
        this.puffleColors.forEach(color => this[`clipboard_${color}`].setVisible(color === activeColor));
    }

    syncClipboardVisibility() {
        this.clipboard.visible = !this.puffleName.visible
    }

    adoptPuffle(puffle, puffleId) {
        if (this.crumbs.pets[puffleId].cost > this.world.client.coins) {
            this.interface.prompt.showNotEnoughCoins();
        } else {
            this.puffleName.initPuffle(puffle, puffleId);
            this.puffleName.visible = true;
            this.syncClipboardVisibility();
        }
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
