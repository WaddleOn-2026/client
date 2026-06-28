// You can write more code here

/* START OF COMPILED CODE */

import BaseContainer from "../../../base/BaseContainer";
import Interactive from "../../../components/Interactive";
import Button from "../../../components/Button";
import StampbookFrontCover from "./StampbookFrontCover";
import StampbookEditor from "./StampbookEditor";
import StampbookRecentlyEarned from "./StampbookRecentlyEarned";
import Polaroid from "./Polaroid";
/* START-USER-IMPORTS */
import SimpleButton from "../../../components/SimpleButton";
import CategoryItem from "./CategoryItem";
import StampbookAssetLoader from "@engine/loaders/StampbookAssetLoader";
import Stamp from "./Stamp";
/* END-USER-IMPORTS */

export default class Stampbook extends BaseContainer {

    constructor(scene, x, y) {
        super(scene, x ?? 760, y ?? 480);

        // block
        const block = scene.add.rectangle(0, 0, 1520, 960);
        block.isFilled = true;
        block.fillColor = 0;
        block.fillAlpha = 0.2;
        this.add(block);

        // edit_btn
        const edit_btn = scene.add.image(701, 419, "stampbook", "edit-btn");
        edit_btn.visible = false;
        this.add(edit_btn);

        // editor_bg
        const editor_bg = scene.add.image(0.015380859375, -0.0111083984375, "stampbook", "editor-bg");
        editor_bg.visible = false;
        this.add(editor_bg);

        // front_cover
        const front_cover = new StampbookFrontCover(scene, 21, 39);
        front_cover.visible = false;
        this.add(front_cover);

        // editor
        const editor = new StampbookEditor(scene, 0, 0);
        editor.visible = false;
        this.add(editor);

        // stampbookRecentlyEarned
        const stampbookRecentlyEarned = new StampbookRecentlyEarned(scene, 0, 0);
        stampbookRecentlyEarned.visible = false;
        this.add(stampbookRecentlyEarned);

        // book
        const book = scene.add.container(-672, -377);
        book.visible = false;
        this.add(book);

        // stampbook_bg
        const stampbook_bg = scene.add.image(672, 377, "stampbook", "stampbook-bg");
        book.add(stampbook_bg);

        // pins_tab_selected
        const pins_tab_selected = scene.add.image(1381.5, 430, "stampbook", "tab-selected");
        pins_tab_selected.scaleX = 1.02;
        pins_tab_selected.visible = false;
        book.add(pins_tab_selected);

        // pins_tab
        const pins_tab = scene.add.image(1381.5, 430, "stampbook", "tab");
        book.add(pins_tab);

        // pins_img
        const pins_img = scene.add.image(1378, 430, "_MISSING");
        pins_img.scaleX = 0.8;
        pins_img.scaleY = 0.8;
        book.add(pins_img);

        // games_tab_selected
        const games_tab_selected = scene.add.image(1381.5, 347, "stampbook", "tab-selected");
        games_tab_selected.scaleX = 1.02;
        games_tab_selected.visible = false;
        book.add(games_tab_selected);

        // games_tab
        const games_tab = scene.add.image(1381.5, 347, "stampbook", "tab");
        book.add(games_tab);

        // games_img
        const games_img = scene.add.image(1378, 348, "_MISSING");
        games_img.scaleX = 0.8;
        games_img.scaleY = 0.8;
        book.add(games_img);

        // activities_tab_selected
        const activities_tab_selected = scene.add.image(1381.5, 263, "stampbook", "tab-selected");
        activities_tab_selected.scaleX = 1.02;
        activities_tab_selected.visible = false;
        book.add(activities_tab_selected);

        // activities_tab
        const activities_tab = scene.add.image(1381.5, 263, "stampbook", "tab");
        book.add(activities_tab);

        // activities_img
        const activities_img = scene.add.image(1378, 264, "_MISSING");
        activities_img.scaleX = 0.8;
        activities_img.scaleY = 0.8;
        book.add(activities_img);

        // events_tab_selected
        const events_tab_selected = scene.add.image(1381.5, 180, "stampbook", "tab-selected");
        events_tab_selected.scaleX = 1.02;
        events_tab_selected.visible = false;
        book.add(events_tab_selected);

        // events_tab
        const events_tab = scene.add.image(1381.5, 180, "stampbook", "tab");
        book.add(events_tab);

        // events_img
        const events_img = scene.add.image(1378, 181, "_MISSING");
        events_img.scaleX = 0.8;
        events_img.scaleY = 0.8;
        book.add(events_img);

        // insidepage_bg_cntr
        const insidepage_bg_cntr = scene.add.container(672, 377);
        book.add(insidepage_bg_cntr);

        // stampbook_page_background
        const stampbook_page_background = scene.add.image(0, 0, "_MISSING");
        insidepage_bg_cntr.add(stampbook_page_background);

        // pageturn_right
        const pageturn_right = scene.add.image(1284, 657, "stampbook", "pageturn-right");
        pageturn_right.setOrigin(0.5, 0.502283105022831);
        book.add(pageturn_right);

        // pageturn_left
        const pageturn_left = scene.add.image(0, 681, "stampbook", "pageturn-left");
        book.add(pageturn_left);

        // stampbook_closebtn
        const stampbook_closebtn = scene.add.image(1295, 52, "stampbook", "stampbook-closebtn");
        stampbook_closebtn.setOrigin(0.5, 0.5023255813953489);
        book.add(stampbook_closebtn);

        // upper_page_cntr
        const upper_page_cntr = scene.add.container(-88, -103);
        book.add(upper_page_cntr);

        // category_headers_icon
        const category_headers_icon = scene.add.image(233, 131, "_MISSING");
        category_headers_icon.visible = false;
        upper_page_cntr.add(category_headers_icon);

        // header_txt
        const header_txt = scene.add.text(199, 134, "", {});
        header_txt.setOrigin(0, 0.5);
        header_txt.text = "Events";
        header_txt.setStyle({ "color": "#666666", "fontFamily": "Burbank Small", "fontSize": "64px", "fontStyle": "bold" });
        header_txt.setPadding({"left":100});
        upper_page_cntr.add(header_txt);

        // totalstamps_txt
        const totalstamps_txt = scene.add.text(1152, 111, "", {});
        totalstamps_txt.setOrigin(1, 0.5);
        totalstamps_txt.text = "Total Stamps:";
        totalstamps_txt.setStyle({ "align": "right", "color": "#666666", "fontFamily": "Burbank Small", "fontSize": "28px", "fontStyle": "bold" });
        upper_page_cntr.add(totalstamps_txt);

        // totalstamps_num
        const totalstamps_num = scene.add.text(1152, 145, "", {});
        totalstamps_num.setOrigin(1, 0.5);
        totalstamps_num.text = "888/888";
        totalstamps_num.setStyle({ "align": "right", "color": "#666666", "fontFamily": "Burbank Big Wide", "fontSize": "34px", "fontStyle": "bold" });
        upper_page_cntr.add(totalstamps_num);

        // page_num
        const page_num = scene.add.text(1200, 131, "", {});
        page_num.setOrigin(0, 0.5);
        page_num.text = "Page\n99 of 99";
        page_num.setStyle({ "color": "#666666", "fontFamily": "Burbank Small", "fontSize": "22px" });
        upper_page_cntr.add(page_num);

        // guide
        const guide = scene.add.image(1194, 433, "stampbook", "guide");
        upper_page_cntr.add(guide);

        // polaroids_cntr
        const polaroids_cntr = scene.add.container(973, 217);
        polaroids_cntr.visible = false;
        upper_page_cntr.add(polaroids_cntr);

        // polaroid_bg
        const polaroid_bg = scene.add.image(160, 307, "stampbook", "polaroid-bg");
        polaroid_bg.setOrigin(0.5, 0.5008025682182986);
        polaroids_cntr.add(polaroid_bg);

        // polaroid_3_count_cntr
        const polaroid_3_count_cntr = scene.add.container(238, 496);
        polaroid_3_count_cntr.visible = false;
        polaroids_cntr.add(polaroid_3_count_cntr);

        // polaroid_3_stampcount
        const polaroid_3_stampcount = scene.add.text(0, 0, "", {});
        polaroid_3_stampcount.angle = 10;
        polaroid_3_stampcount.setOrigin(1, 0.5);
        polaroid_3_stampcount.text = "1";
        polaroid_3_stampcount.setStyle({ "align": "right", "color": "#666666", "fontFamily": "Burbank Small", "fontSize": "22px", "fontStyle": "bold" });
        polaroid_3_count_cntr.add(polaroid_3_stampcount);

        // polaroid_3_stamp
        const polaroid_3_stamp = scene.add.image(16, 3, "stampbook", "polaroid-3-stamp");
        polaroid_3_stamp.setOrigin(0.5, 0.5161290322580645);
        polaroid_3_count_cntr.add(polaroid_3_stamp);

        // polaroid_2_count_cntr
        const polaroid_2_count_cntr = scene.add.container(82, 290);
        polaroid_2_count_cntr.visible = false;
        polaroids_cntr.add(polaroid_2_count_cntr);

        // polaroid_2_stampcount
        const polaroid_2_stampcount = scene.add.text(0, 6, "", {});
        polaroid_2_stampcount.angle = -20;
        polaroid_2_stampcount.setOrigin(1, 0.5);
        polaroid_2_stampcount.text = "1";
        polaroid_2_stampcount.setStyle({ "align": "right", "color": "#666666", "fontFamily": "Burbank Small", "fontSize": "22px", "fontStyle": "bold" });
        polaroid_2_count_cntr.add(polaroid_2_stampcount);

        // polaroid_2_stamp
        const polaroid_2_stamp = scene.add.image(20, 0, "stampbook", "polaroid-2-stamp");
        polaroid_2_stamp.setOrigin(0.5151515151515151, 0.5151515151515151);
        polaroid_2_count_cntr.add(polaroid_2_stamp);

        // polaroid_1_count_cntr
        const polaroid_1_count_cntr = scene.add.container(250, 112);
        polaroid_1_count_cntr.visible = false;
        polaroids_cntr.add(polaroid_1_count_cntr);

        // polaroid_1_stampcount
        const polaroid_1_stampcount = scene.add.text(0, 0, "", {});
        polaroid_1_stampcount.angle = 10;
        polaroid_1_stampcount.setOrigin(1, 0.5);
        polaroid_1_stampcount.text = "1";
        polaroid_1_stampcount.setStyle({ "align": "right", "color": "#666666", "fontFamily": "Burbank Small", "fontSize": "22px", "fontStyle": "bold" });
        polaroid_1_count_cntr.add(polaroid_1_stampcount);

        // polaroid_1_stamp
        const polaroid_1_stamp = scene.add.image(18, 4, "stampbook", "polaroid-1-stamp");
        polaroid_1_stamp.setOrigin(0.5, 0.5161290322580645);
        polaroid_1_count_cntr.add(polaroid_1_stamp);

        // polaroid_3_cntr
        const polaroid_3_cntr = scene.add.container(228, 366);
        polaroid_3_cntr.visible = false;
        polaroids_cntr.add(polaroid_3_cntr);

        // polaroid_3_sprite
        const polaroid_3_sprite = new Polaroid(scene, 4, 97);
        polaroid_3_cntr.add(polaroid_3_sprite);

        // polaroid_3
        const polaroid_3 = scene.add.image(0, 113, "stampbook", "polaroid-3");
        polaroid_3_cntr.add(polaroid_3);

        // polaroid_3_tape
        const polaroid_3_tape = scene.add.image(39, 3, "stampbook", "polaroid-3-tape");
        polaroid_3_tape.setOrigin(0.5, 0.5161290322580645);
        polaroid_3_cntr.add(polaroid_3_tape);

        // polaroid_2_cntr
        const polaroid_2_cntr = scene.add.container(0, 192);
        polaroid_2_cntr.visible = false;
        polaroids_cntr.add(polaroid_2_cntr);

        // polaroid_2_sprite
        const polaroid_2_sprite = new Polaroid(scene, 62, 80);
        polaroid_2_cntr.add(polaroid_2_sprite);

        // polaroid_2
        const polaroid_2 = scene.add.image(67, 94, "stampbook", "polaroid-2");
        polaroid_2_cntr.add(polaroid_2);

        // polaroid_2_tape
        const polaroid_2_tape = scene.add.image(-1, 1, "stampbook", "polaroid-2-tape");
        polaroid_2_tape.setOrigin(0.5074626865671642, 0.5);
        polaroid_2_cntr.add(polaroid_2_tape);

        // polaroid_1_cntr
        const polaroid_1_cntr = scene.add.container(241, 0);
        polaroid_1_cntr.visible = false;
        polaroids_cntr.add(polaroid_1_cntr);

        // polaroid_1_sprite
        const polaroid_1_sprite = new Polaroid(scene, 3, 93);
        polaroid_1_cntr.add(polaroid_1_sprite);

        // polaroid_1
        const polaroid_1 = scene.add.image(0, 107, "stampbook", "polaroid-1");
        polaroid_1_cntr.add(polaroid_1);

        // polaroid_1_tape
        const polaroid_1_tape = scene.add.image(30, 0, "stampbook", "polaroid-1-tape");
        polaroid_1_cntr.add(polaroid_1_tape);

        // divider
        const divider = scene.add.image(779, 137, "stampbook", "divider");
        upper_page_cntr.add(divider);

        // stamps_cntr
        const stamps_cntr = scene.add.container(0, 0);
        upper_page_cntr.add(stamps_cntr);

        // stamppage_btns
        const stamppage_btns = scene.add.container(1254, 233);
        stamppage_btns.visible = false;
        upper_page_cntr.add(stamppage_btns);

        // up_arrow
        const up_arrow = scene.add.image(0, 14, "stampbook", "up-arrow");
        up_arrow.setOrigin(0.509090909090909, 0.509090909090909);
        stamppage_btns.add(up_arrow);

        // down_arrow
        const down_arrow = scene.add.image(0, 386, "stampbook", "down-arrow");
        down_arrow.setOrigin(0.509090909090909, 0.509090909090909);
        stamppage_btns.add(down_arrow);

        // lists
        const polaroidItemsList = [polaroid_1_cntr, polaroid_2_cntr, polaroid_3_cntr, polaroid_1_count_cntr, polaroid_2_count_cntr, polaroid_3_count_cntr];

        // block (components)
        new Interactive(block);

        // edit_btn (components)
        const edit_btnButton = new Button(edit_btn);
        edit_btnButton.spriteName = "edit-btn";
        edit_btnButton.callback = () => this.editStampbook();
        edit_btnButton.activeFrame = false;

        // editor_bg (components)
        new Interactive(editor_bg);

        // pins_tab (components)
        const pins_tabButton = new Button(pins_tab);
        pins_tabButton.spriteName = "tab";
        pins_tabButton.hoverCallback = () => this.onTabOver(pins_img);
        pins_tabButton.hoverOutCallback = () => this.onTabOut(pins_img);
        pins_tabButton.callback = () => this.onTabClick(9001, pins_img);

        // games_tab (components)
        const games_tabButton = new Button(games_tab);
        games_tabButton.spriteName = "tab";
        games_tabButton.hoverCallback = () => this.onTabOver(games_img);
        games_tabButton.hoverOutCallback = () => this.onTabOut(games_img);
        games_tabButton.callback = () => this.onTabClick(8, games_img);

        // activities_tab (components)
        const activities_tabButton = new Button(activities_tab);
        activities_tabButton.spriteName = "tab";
        activities_tabButton.hoverCallback = () => this.onTabOver(activities_img);
        activities_tabButton.hoverOutCallback = () => this.onTabOut(activities_img);
        activities_tabButton.callback = () => this.onTabClick(7, activities_img);

        // events_tab (components)
        const events_tabButton = new Button(events_tab);
        events_tabButton.spriteName = "tab";
        events_tabButton.hoverCallback = () => this.onTabOver(events_img);
        events_tabButton.hoverOutCallback = () => this.onTabOut(events_img);
        events_tabButton.callback = () => this.onTabClick(5, events_img);

        // pageturn_right (components)
        const pageturn_rightButton = new Button(pageturn_right);
        pageturn_rightButton.spriteName = "pageturn-right";
        pageturn_rightButton.callback = () => this.turnPage(1);

        // pageturn_left (components)
        const pageturn_leftButton = new Button(pageturn_left);
        pageturn_leftButton.spriteName = "pageturn-left";
        pageturn_leftButton.callback = () => this.turnPage(-1);

        // stampbook_closebtn (components)
        const stampbook_closebtnButton = new Button(stampbook_closebtn);
        stampbook_closebtnButton.spriteName = "stampbook-closebtn";
        stampbook_closebtnButton.callback = () => this.close();

        // up_arrow (components)
        const up_arrowButton = new Button(up_arrow);
        up_arrowButton.spriteName = "up-arrow";
        up_arrowButton.callback = () => this.showPreviousStampPage();

        // down_arrow (components)
        const down_arrowButton = new Button(down_arrow);
        down_arrowButton.spriteName = "down-arrow";
        down_arrowButton.callback = () => this.showNextStampPage();

        this.block = block;
        this.edit_btn = edit_btn;
        this.editor_bg = editor_bg;
        this.front_cover = front_cover;
        this.editor = editor;
        this.stampbookRecentlyEarned = stampbookRecentlyEarned;
        this.pins_tab_selected = pins_tab_selected;
        this.pins_tab = pins_tab;
        this.games_tab_selected = games_tab_selected;
        this.games_tab = games_tab;
        this.activities_tab_selected = activities_tab_selected;
        this.activities_tab = activities_tab;
        this.events_tab_selected = events_tab_selected;
        this.events_tab = events_tab;
        this.stampbook_page_background = stampbook_page_background;
        this.insidepage_bg_cntr = insidepage_bg_cntr;
        this.category_headers_icon = category_headers_icon;
        this.header_txt = header_txt;
        this.totalstamps_txt = totalstamps_txt;
        this.totalstamps_num = totalstamps_num;
        this.page_num = page_num;
        this.guide = guide;
        this.polaroid_3_stampcount = polaroid_3_stampcount;
        this.polaroid_3_count_cntr = polaroid_3_count_cntr;
        this.polaroid_2_stampcount = polaroid_2_stampcount;
        this.polaroid_2_count_cntr = polaroid_2_count_cntr;
        this.polaroid_1_stampcount = polaroid_1_stampcount;
        this.polaroid_1_count_cntr = polaroid_1_count_cntr;
        this.polaroid_3_sprite = polaroid_3_sprite;
        this.polaroid_2_sprite = polaroid_2_sprite;
        this.polaroid_1_sprite = polaroid_1_sprite;
        this.polaroids_cntr = polaroids_cntr;
        this.stamps_cntr = stamps_cntr;
        this.up_arrow = up_arrow;
        this.down_arrow = down_arrow;
        this.stamppage_btns = stamppage_btns;
        this.upper_page_cntr = upper_page_cntr;
        this.book = book;
        this.polaroidItemsList = polaroidItemsList;

        /* START-USER-CTR-CODE */

        this.loader = new StampbookAssetLoader(this.scene);
        this.interface.stampbook = this;

        this.network.events.once("get_stampbook_data", (data) => this.init(data));
        this.network.send("get_stampbook_data", { id: this.interface.stampbookId });

        this.loader.loadCategory(5, () => events_img.setTexture("stampbook-assets/category/5-hover"));
        this.loader.loadCategory(7, () => activities_img.setTexture("stampbook-assets/category/7-hover"));
        this.loader.loadCategory(8, () => games_img.setTexture("stampbook-assets/category/8-hover"));
        this.loader.loadCategory(9001, () => pins_img.setTexture("stampbook-assets/category/9001-hover"));

        /* END-USER-CTR-CODE */
    }

    /** @type {Phaser.GameObjects.Rectangle} */
    block;
    /** @type {Phaser.GameObjects.Image} */
    edit_btn;
    /** @type {Phaser.GameObjects.Image} */
    editor_bg;
    /** @type {StampbookFrontCover} */
    front_cover;
    /** @type {StampbookEditor} */
    editor;
    /** @type {StampbookRecentlyEarned} */
    stampbookRecentlyEarned;
    /** @type {Phaser.GameObjects.Image} */
    pins_tab_selected;
    /** @type {Phaser.GameObjects.Image} */
    pins_tab;
    /** @type {Phaser.GameObjects.Image} */
    games_tab_selected;
    /** @type {Phaser.GameObjects.Image} */
    games_tab;
    /** @type {Phaser.GameObjects.Image} */
    activities_tab_selected;
    /** @type {Phaser.GameObjects.Image} */
    activities_tab;
    /** @type {Phaser.GameObjects.Image} */
    events_tab_selected;
    /** @type {Phaser.GameObjects.Image} */
    events_tab;
    /** @type {Phaser.GameObjects.Image} */
    stampbook_page_background;
    /** @type {Phaser.GameObjects.Container} */
    insidepage_bg_cntr;
    /** @type {Phaser.GameObjects.Image} */
    category_headers_icon;
    /** @type {Phaser.GameObjects.Text} */
    header_txt;
    /** @type {Phaser.GameObjects.Text} */
    totalstamps_txt;
    /** @type {Phaser.GameObjects.Text} */
    totalstamps_num;
    /** @type {Phaser.GameObjects.Text} */
    page_num;
    /** @type {Phaser.GameObjects.Image} */
    guide;
    /** @type {Phaser.GameObjects.Text} */
    polaroid_3_stampcount;
    /** @type {Phaser.GameObjects.Container} */
    polaroid_3_count_cntr;
    /** @type {Phaser.GameObjects.Text} */
    polaroid_2_stampcount;
    /** @type {Phaser.GameObjects.Container} */
    polaroid_2_count_cntr;
    /** @type {Phaser.GameObjects.Text} */
    polaroid_1_stampcount;
    /** @type {Phaser.GameObjects.Container} */
    polaroid_1_count_cntr;
    /** @type {Polaroid} */
    polaroid_3_sprite;
    /** @type {Polaroid} */
    polaroid_2_sprite;
    /** @type {Polaroid} */
    polaroid_1_sprite;
    /** @type {Phaser.GameObjects.Container} */
    polaroids_cntr;
    /** @type {Phaser.GameObjects.Container} */
    stamps_cntr;
    /** @type {Phaser.GameObjects.Image} */
    up_arrow;
    /** @type {Phaser.GameObjects.Image} */
    down_arrow;
    /** @type {Phaser.GameObjects.Container} */
    stamppage_btns;
    /** @type {Phaser.GameObjects.Container} */
    upper_page_cntr;
    /** @type {Phaser.GameObjects.Container} */
    book;
    /** @type {Phaser.GameObjects.Container[]} */
    polaroidItemsList;

    /* START-USER-CODE */

    get totalPages() {
        return this.crumbs.stamps.length + 1;
    };

    init(playerdata) {
        this.playerdata = playerdata;
        this.playerdata.inventory = this.playerdata.inventory.filter(id => {
            const itemCrumbs = this.crumbs.items[id];
            return itemCrumbs && itemCrumbs.type === 8;
        });

        this.updateColor(this.playerdata.color);
        this.updatePattern(this.playerdata.pattern);
        this.updateHighlight(this.playerdata.highlight);
        this.updateIcon(this.playerdata.clasp);
        this.front_cover.usernameItems.forEach(item => item.text = this.playerdata.nickname);
        this.front_cover.stampsTotalItems.forEach(item => item.text = `Total Stamps ${this.playerdata.stamps.length}/${this.world.totalStampsAvailable}`);

        this.playerdata.cover.forEach(stamp => {
            this.addCoverStamp(stamp.id, stamp.x, stamp.y);
        });

        const unseenStamps = this.playerdata.stamps.filter(s => s.seen === false);
        if (this.interface.stampbookId == this.world.client.id && unseenStamps.length > 0) {
            this.stampbookRecentlyEarned.show(unseenStamps);
            this.network.send("stamps_seen", { ids: unseenStamps.map(s => s.id) });
        } else {
            this.stampbookRecentlyEarned.close();
        }

        this.front_cover.visible = true;
        this.edit_btn.visible = this.interface.stampbookId == this.world.client.id;
    }

    editStampbook() {
        this.editor_bg.visible = true;
        this.editor.visible = true;
        this.toggleClaspClickable(false);
        this.editor.showCategory(0);

        this.front_cover.coverStampsContainer.getAll().forEach(stamp => {
            const buttonComponent = SimpleButton.getComponent(stamp.stamp);
            buttonComponent.enableButton()
        });
    }

    saveStampbook() {
        this.editor_bg.visible = false;
        this.editor.visible = false;
        this.toggleClaspClickable(true);

        this.front_cover.coverStampsContainer.getAll().forEach(stamp => {
            const buttonComponent = SimpleButton.getComponent(stamp.stamp);
            buttonComponent.disableButton()
        });

        this.network.send("update_stampbook", { 
            color: this.playerdata.color, 
            pattern: this.playerdata.pattern, 
            highlight: this.playerdata.highlight, 
            clasp: this.playerdata.clasp, 
            cover: this.front_cover.coverStampsContainer.getAll().map(stamp => ({ id: stamp.id, x: stamp.x, y: stamp.y, type: stamp.isPin ? "pin" : "stamp" })) 
        });
    }

    close() {
        for (let event of ["Color", "Pattern", "Highlight", "Icon"]) {
            this.interface.events.off(`updateStampbook${event}`);
        }

        this.interface.destroyWidget('Stampbook')
    }

    setFrontCoverBackground(color, pattern) {
        this.front_cover.background.visible = false;
        this.loader.loadColorPattern(`${color}_${pattern}`, () => {
            this.front_cover.background.setTexture(`stampbook-assets/color-patterns/${color}_${pattern}`)
            this.front_cover.background.visible = true;
        });
    }

    toggleClaspClickable(toggle) {
        if (toggle) {
            this.front_cover.clasp.setInteractive();
        } else {
            this.front_cover.clasp.disableInteractive();
        }
    }

    updateColor(id) {
        this.setFrontCoverBackground(id, this.playerdata.pattern);
        this.interface.events.emit("updateStampbookColor", id);
        this.editor.color_prefab.setId(id);
    }

    setColor(id) {
        this.closeSelector(this.editor.color_selector);

        id = parseInt(id);
        if (id == this.editor.color_prefab.id) return;
        this.playerdata.color = id;

        this.updateColor(id);

        if (!this.crumbs.cover.color_highlight[id].includes(this.playerdata.highlight)) {
            this.setHighlight(this.crumbs.cover.color_highlight[id][0]);
            this.editor.highlight_selector.init();
        }
    }

    updatePattern(id) {
        this.setFrontCoverBackground(this.playerdata.color, id);
        this.interface.events.emit("updateStampbookPattern", id);
        this.editor.pattern_prefab.setId(id);
    }

    setPattern(id) {
        this.closeSelector(this.editor.pattern_selector);

        id = parseInt(id);
        if (id == this.editor.pattern_prefab.id) return this.setPattern(0);
        this.playerdata.pattern = id;

        this.updatePattern(id);
    }

    setFrontCoverClaspHighlight(id) {
        this.front_cover.clasp.visible = false;
        this.loader.loadHighlight(id, () => {
            this.front_cover.clasp.setTexture(`stampbook-assets/highlight/${id}`)
            this.front_cover.clasp.visible = true;
        });
    }

    updateHighlight(id) {
        this.setFrontCoverClaspHighlight(id);
        this.interface.events.emit("updateStampbookHighlight", id);
        this.editor.highlight_prefab.setId(id);
        this.front_cover.usernameItems.forEach(item => item.setColor(this.crumbs.cover.highlight[id]));
        this.front_cover.stampsTotalItems.forEach(item => item.setColor(this.crumbs.cover.highlight[id]));
    }

    setHighlight(id) {
        this.closeSelector(this.editor.highlight_selector);

        id = parseInt(id);
        if (id == this.editor.highlight_prefab.id) return;
        this.playerdata.highlight = id;

        this.updateHighlight(id);
    }

    setFrontCoverClaspIcon(id) {
        this.front_cover.icon.visible = false;
        this.loader.loadClasp(id, () => {
            this.front_cover.icon.setTexture(`stampbook-assets/clasp/${id}`)
            this.front_cover.icon.visible = true;
        });
    }

    updateIcon(id) {
        this.setFrontCoverClaspIcon(id);
        this.interface.events.emit("updateStampbookIcon", id);
        this.editor.icon_prefab.setId(id);
    }

    setIcon(id) {
        this.closeSelector(this.editor.icon_selector);

        id = parseInt(id);
        if (id == this.editor.icon_prefab.id) return;
        this.playerdata.clasp = id;

        this.updateIcon(id);
    }

    getPageData(page) {
        return this.crumbs.stamps[page - 1];
    }

    getStampsByGroupId(id) {
        let stamps = [];
        this.crumbs.stamps.forEach(category => {
            if (category.parent_group_id == id) {
                stamps = stamps.concat(this.getStampsByGroupId(category.group_id));
            }

            if (category.group_id == id) {
                stamps = stamps.concat(category.stamps);
            }
        });
        return stamps;
    }

    getOwnedStampsByGroupId(id) {
        return this.getStampsByGroupId(id).filter(stamp => this.playerdata.stamps.map(s => s.id).includes(stamp.stamp_id));
    }

    showPage(page) {
        if (page < 0 || page > this.totalPages) return;
        if (page == this.current_page) return;
        this.current_page = page;

        this.updateTabs();

        if (page == 0) {
            this.book.visible = false;
            this.front_cover.visible = true;
            this.edit_btn.visible = this.interface.stampbookId == this.world.client.id;
            return;
        }

        if (page == this.totalPages) {
            this.stampbook_page_background.visible = false;
            this.loader.loadInsidePagesBackground("10000", () => {
                this.stampbook_page_background.setTexture(`stampbook-assets/inside-pages-background/10000`);
                this.stampbook_page_background.visible = true;
            });
            this.upper_page_cntr.visible = false;
            return;
        }

        this.upper_page_cntr.visible = true;
        this.page_num.text = `Page\n${page} of ${this.totalPages}`;
        this.front_cover.visible = false;
        this.book.visible = true;
        this.edit_btn.visible = false;

        const data = this.getPageData(page);
        const isPinPage = data.group_id == 9001;
        const stampsPage = data.stamps.length > 0 || isPinPage;

        this.category_headers_icon.visible = false;

        if (page == 1) {
            this.guide.visible = true;
            this.header_txt.text = "Contents";
            this.header_txt.setPadding(0, 0, 0, 0);
        } else {
            this.guide.visible = false;
            this.header_txt.text = data.name;
            this.header_txt.setPadding(100, 0, 0, 0);
            this.loader.loadCategoryHeader(data.group_id, () => {
                this.category_headers_icon.setTexture(`stampbook-assets/category-headers/${data.group_id}`);
                this.category_headers_icon.visible = true;
            });
        }

        this.totalstamps_txt.text = `${data.name}${!stampsPage ? ' Stamps' : ''}:`;
        this.header_txt.setFontSize(stampsPage ? 48 : 64);

        if (isPinPage) {
            this.totalstamps_num.text = `${this.playerdata.inventory.length}`;
        } else {
            this.totalstamps_num.text = `${this.getOwnedStampsByGroupId(data.group_id).length}/${this.getStampsByGroupId(data.group_id).length}`;
        }

        this.stampbook_page_background.visible = false;
        this.loader.loadInsidePagesBackground(data.group_id, () => {
            this.stampbook_page_background.setTexture(`stampbook-assets/inside-pages-background/${data.group_id}`);
            this.stampbook_page_background.visible = true;
        });

        if (this.crumbs.polaroids[data.group_id]) {
            this.showPolaroids(data.group_id);
        } else {
            this.polaroids_cntr.visible = false;
        }

        if (stampsPage) {
            this.showStamps(data.stamps);
        } else {
            this.showCategories(data.group_id);
        }
    }

    turnPage(direction) {
        this.showPage(this.current_page + direction);
    }

    showPolaroids(group_id) {
        const polaroids = this.crumbs.polaroids[group_id].polaroids;
        const stamps = this.getOwnedStampsByGroupId(group_id).length;
        this.polaroids_cntr.visible = true;
        this.polaroidItemsList.forEach(item => item.visible = false);
        for (let i = 0; i < 3; i++) {
            const polaroid = polaroids[i];
            if (polaroid) {
                if (stamps >= polaroid.stamp_count) {
                    this[`polaroid_${i + 1}_sprite`].setPolaroid(polaroid.polaroid_id);
                } else {
                    this[`polaroid_${i + 1}_stampcount`].text = polaroid.stamp_count;
                    this[`polaroid_${i + 1}_count_cntr`].visible = true;
                    break; // Only show next polaroid to unlock.
                }
            }
        }
    }

    goToCategory(category) {
        this.showPage(this.crumbs.stamps.findIndex(cat => cat.group_id == category) + 1);
    }

    showStamps(stamps) {
        this.stamps_cntr.removeAll(true);
        this.stamps_cntr.pages = [];
        this.stamps_cntr.currentPage = -1;

        const data = this.getPageData(this.current_page);
        const isPinPage = data && data.group_id == 9001;

        if (isPinPage) {
            stamps = this.playerdata.inventory.map(pinId => ({ stamp_id: pinId }));
        } else {
            stamps = stamps.sort((a, b) => {
                if (a.rank === b.rank) {
                    return a.stamp_id - b.stamp_id;
                }
                return a.rank - b.rank;
            });
        }

        stamps.forEach((stamp, i) => {
            const pageWidth = 4;
            const page = Math.floor(i / (4 * pageWidth));
            const stampItem = new Stamp(this.scene, 175 * (i % pageWidth) + 250, 260 + Math.floor(i % (4 * pageWidth) / pageWidth) * 165);
            
            if (isPinPage) {
                stampItem.setPin(stamp.stamp_id);
            } else if (data && data.group_id == 22) {
                stampItem.setAward(stamp);
            } else {
                stampItem.setStamp(stamp);
            }

            this.stamps_cntr.add(stampItem);
            if (!this.stamps_cntr.pages[page]) this.stamps_cntr.pages[page] = [];
            this.stamps_cntr.pages[page].push(stampItem);
        });

        this.showNextStampPage();

        this.stamppage_btns.visible = this.stamps_cntr.pages.length > 1;

        this.down_arrow.x = -350;
        this.up_arrow.x = -350;
        this.down_arrow.y = 510;
        this.up_arrow.y = 0;
    }

    showCategories(group_id) {
        this.stamps_cntr.removeAll(true);
        this.stamps_cntr.pages = [];
        this.stamps_cntr.currentPage = -1;
        const categories = this.crumbs.stamps.filter(cat => cat.parent_group_id == group_id);
        categories.forEach((category, i) => {
            const pageWidth = categories.length > 8 ? 3 : 2;
            const page = Math.floor(i / (5 * pageWidth));
            const categoryItem = new CategoryItem(this.scene, 350 * (i % pageWidth) + 200, 250 + Math.floor(i % (5 * pageWidth) / pageWidth) * 90);
            categoryItem.setCategory(category.group_id);
            this.stamps_cntr.add(categoryItem);
            if (!this.stamps_cntr.pages[page]) this.stamps_cntr.pages[page] = [];
            this.stamps_cntr.pages[page].push(categoryItem);
        });
        this.showNextStampPage();
        this.stamppage_btns.visible = this.stamps_cntr.pages.length > 1;

        this.down_arrow.x = 0;
        this.up_arrow.x = 0;
        this.down_arrow.y = 386;
        this.up_arrow.y = 14;
    }

    showNextStampPage() {
        if (this.stamps_cntr.pages.length <= 1) return;

        this.stamps_cntr.pages.forEach(page => page.forEach(item => item.visible = false));
        this.stamps_cntr.currentPage++;
        if (this.stamps_cntr.currentPage >= this.stamps_cntr.pages.length) this.stamps_cntr.currentPage--;
        this.stamps_cntr.pages[this.stamps_cntr.currentPage].forEach(item => item.visible = true);

        this.down_arrow.visible = this.stamps_cntr.currentPage < this.stamps_cntr.pages.length - 1;
        this.up_arrow.visible = this.stamps_cntr.currentPage > 0;
    }

    showPreviousStampPage() {
        if (this.stamps_cntr.pages.length <= 1) return;

        this.stamps_cntr.pages.forEach(page => page.forEach(item => item.visible = false));
        this.stamps_cntr.currentPage--;
        if (this.stamps_cntr.currentPage < 0) this.stamps_cntr.currentPage = 0;
        this.stamps_cntr.pages[this.stamps_cntr.currentPage].forEach(item => item.visible = true);

        this.down_arrow.visible = this.stamps_cntr.currentPage < this.stamps_cntr.pages.length - 1;
        this.up_arrow.visible = this.stamps_cntr.currentPage > 0;
    }

    openCategorySelector() {
        this.editor.leftbar.onZoneOver(0, "category")
    }

    updateEditorCategory(category) {
        this.closeSelector(this.editor.stampCategory.categorySelector);
        this.closeSelector(this.editor.stampCategory.subCategorySelector);

        this.editor.showCategory(category);
    }

    closeSelector(selector) {
        clearTimeout(selector.closeTimeout);
        selector.visible = false;
        selector.preventingClose = [];
    }

    addCoverStamp(stampId, x, y) {
        const hasStamp = this.playerdata.stamps.some(s => s.id === stampId);
        const hasPin = this.playerdata.inventory.includes(stampId);

        if (!hasStamp && !hasPin) {
            return;
        }

        const stamp = new Stamp(this.scene, x, y);
        stamp.setCoverStamp(stampId, 3); 
        this.front_cover.coverStampsContainer.add(stamp);

        stamp.stamp.on("pointerdown", (pointer) => {
            if (this.editor && this.editor.visible) {
                this.editor.onPointerDown(stamp, pointer);
            }
        });

        const buttonComponent = SimpleButton.getComponent(stamp.stamp);
        setTimeout(() => {
            const isEditorOpen = !!(this.editor && this.editor.visible);
            isEditorOpen ? buttonComponent.enableButton() : buttonComponent.disableButton();
        }, 10);
    }

    onTabOver(img) {
        img.setScale(0.95)
    }

    onTabOut(img) {
        img.setScale(0.8)
    }

    onTabClick(id, img) {
        this.goToCategory(id);
        this.onTabOut(img);
    }

    updateTabs() {
        let activeGroupId = -1;

        if (this.current_page > 0 && this.current_page < this.totalPages) {
            const data = this.getPageData(this.current_page);
            if (data) {
                activeGroupId = (data.parent_group_id <= 0) ? data.group_id : data.parent_group_id;
            }
        }

        this.events_tab.visible = activeGroupId !== 5;
        this.events_tab_selected.visible = activeGroupId === 5;

        this.activities_tab.visible = activeGroupId !== 7;
        this.activities_tab_selected.visible = activeGroupId === 7;

        this.games_tab.visible = activeGroupId !== 8;
        this.games_tab_selected.visible = activeGroupId === 8;

        this.pins_tab.visible = activeGroupId !== 9001;
        this.pins_tab_selected.visible = activeGroupId === 9001;
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
