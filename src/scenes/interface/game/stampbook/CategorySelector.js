
// You can write more code here

/* START OF COMPILED CODE */

import BaseContainer from "../../../base/BaseContainer";
import Zone from "../../../components/Zone";
/* START-USER-IMPORTS */
import StampCategoryDropdownItem from "./thumbs/StampCategoryDropdownItem";
/* END-USER-IMPORTS */

export default class CategorySelector extends BaseContainer {

    constructor(scene, x, y) {
        super(scene, x ?? -0.000019750649542533928, y ?? -0.00003439855461640287);

        // selector_nineslice
        const selector_nineslice = scene.add.nineslice(0, 0, "stampbook", "selector-nineslice", 280, 300, 25, 25, 25, 25);
        selector_nineslice.setOrigin(0.5, 0.5021097046413502);
        this.add(selector_nineslice);

        // selected_nineslice
        const selected_nineslice = scene.add.nineslice(0, 0, "stampbook", "selected-nineslice", 280, 300, 25, 25, 25, 25);
        selected_nineslice.visible = false;
        this.add(selected_nineslice);

        // seperators_container
        const seperators_container = scene.add.container(0, 0);
        this.add(seperators_container);

        // zone
        const zone = scene.add.rectangle(0, 0, 280, 300);
        zone.isFilled = true;
        zone.fillColor = 1234926;
        zone.fillAlpha = 0;
        this.add(zone);

        // selector_outline_nineslice
        const selector_outline_nineslice = scene.add.nineslice(0, 0, "stampbook", "selector-outline-nineslice", 280, 300, 25, 25, 25, 25);
        selector_outline_nineslice.setOrigin(0.5, 0.5021097046413502);
        this.add(selector_outline_nineslice);

        // zone (components)
        const zoneZone = new Zone(zone);
        zoneZone.hoverCallback = () => this.preventClose(this);
        zoneZone.hoverOutCallback = () => this.unpreventClose(this);

        this.selector_nineslice = selector_nineslice;
        this.selected_nineslice = selected_nineslice;
        this.seperators_container = seperators_container;
        this.zone = zone;
        this.selector_outline_nineslice = selector_outline_nineslice;

        /* START-USER-CTR-CODE */
        this.preventingClose = [];
        /* END-USER-CTR-CODE */
    }

    /** @type {Phaser.GameObjects.NineSlice} */
    selector_nineslice;
    /** @type {Phaser.GameObjects.NineSlice} */
    selected_nineslice;
    /** @type {Phaser.GameObjects.Container} */
    seperators_container;
    /** @type {Phaser.GameObjects.Rectangle} */
    zone;
    /** @type {Phaser.GameObjects.NineSlice} */
    selector_outline_nineslice;

    /* START-USER-CODE */

    init(parent_group_id, stampCategoryMain, isSubCategory = false) {
        if (this.sprites) this.sprites.forEach(sprite => sprite.destroy());
        if (this.seperators_container) this.seperators_container.removeAll(true);
        
        this.masksInit = false; 
        this.masks = {};
        this.sprites = [];
        this.currentParentGroupId = parent_group_id;
        this.stampCategoryMain = stampCategoryMain; 

        this.config = Object.values(this.crumbs.stamps).filter(c => c.parent_group_id === parent_group_id || parent_group_id == 0 && c.parent_group_id === -1);
        this.config.sort((a, b) => (b.group_id == 0 ? 9001 : b.group_id) - a.group_id);

        const totalItems = this.config.length;
        const maxItemsPerColumn = 10;
        const totalColumns = Math.max(1, Math.ceil(totalItems / maxItemsPerColumn));
        const itemWidth = 240;
        const itemHeight = 50;
        
        const topPadding = !isSubCategory ? 20 : 0;
        const selectorWidth = itemWidth * totalColumns;
        const rowsInTallestColumn = Math.min(totalItems, maxItemsPerColumn);
        
        const extraHeight = !isSubCategory ? 50 : 0;
        const selectorHeight = rowsInTallestColumn * itemHeight + extraHeight + topPadding;
        
        const middleRow = Math.floor(rowsInTallestColumn / 2);
        const middleRowY = 0;

        for (let i = 0; i < totalItems; i++) {
            const col = Math.floor(i / maxItemsPerColumn);
            const row = i % maxItemsPerColumn;
            const x = -80 + (col * itemWidth);
            let y = middleRowY - ((row - middleRow) * itemHeight);
            if (!isSubCategory) {
                y += topPadding;
            } else {
                y -= 25; 
            }

            const sprite = new StampCategoryDropdownItem(this.scene, x, y);
            this.add(sprite);
            this.sprites.push(sprite);
            sprite.loadCategory(this.config[i].group_id);

            const itemsInThisColumn = Math.min(totalItems - (col * maxItemsPerColumn), maxItemsPerColumn);
            if (row < itemsInThisColumn - 1) {
                const sepX = (col * itemWidth);
                const separator = this.scene.add.rectangle(sepX, y - (itemHeight / 2), itemWidth, 1, 0xAAAAAA);
                this.seperators_container.add(separator);
            }
        }

        this.selector_nineslice.setSize(selectorWidth, selectorHeight);
        this.selected_nineslice.setSize(selectorWidth, selectorHeight);
        this.selector_outline_nineslice.setSize(selectorWidth, selectorHeight);
        
        this.zone.setSize(selectorWidth + 30, selectorHeight + 30);

        const offsetX = (totalColumns - 1) * (itemWidth / 2);
        this.selector_nineslice.x = offsetX;
        this.selected_nineslice.x = offsetX;
        this.selector_outline_nineslice.x = offsetX;
        this.seperators_container.x = 0; 
        this.zone.x = offsetX;

        this.x = itemWidth / 2;
        this.y = selectorHeight / 2;

        this.inited = true;
    }

    onZoneOver(id, itemSprite) {
        if (!this.masksInit) {
            this.initMasks();
        }

        this.selected_nineslice.visible = true;
        this.selected_nineslice.setMask(this.masks[id]);

        this.preventClose(id);

        if ((this.currentParentGroupId === 0 || this.currentParentGroupId === -1) && this.stampCategoryMain) {
            const worldY = itemSprite.getWorldTransformMatrix().getY(0, 0);
            this.stampCategoryMain.onCategoryHover(id, worldY);
        }
    }

    onZoneOut(id) {
        this.selected_nineslice.visible = false;

        this.unpreventClose(id);

        if ((this.currentParentGroupId === 0 || this.currentParentGroupId === -1) && this.stampCategoryMain) {
            this.stampCategoryMain.onCategoryHoverOut(id);
        }
    }

    initMasks() {
        this.masksInit = true;
        for (let i = 0; i < this.config.length; i++) {
            const matrix = this.sprites[i].getWorldTransformMatrix();
            const graphics = this.scene.make.graphics();
            graphics.fillStyle(0xfffff, 1);
            graphics.fillRect(matrix.getX(0, 0) - 40, matrix.getY(0, 0) - 25, 240, 50);
            this.masks[this.config[i].group_id] = graphics.createGeometryMask();
        }
    }

    preventClose(a) {
        if (this.preventingClose.includes(a)) {
            return;
        }

        this.preventingClose.push(a);
        if (this.parentSelector) {
            this.parentSelector.preventParentClose(this.currentParentGroupId);
        }
    }

    unpreventClose(a) {
        this.preventingClose = this.preventingClose.filter(c => c !== a);
        if (this.parentSelector) {
            this.parentSelector.unpreventParentClose(this.currentParentGroupId);
        }

        this.closeTimeout = setTimeout(() => {
            if (this.preventingClose.length === 0) {
                this.visible = false;
                
                if (this.stampCategoryMain && this.stampCategoryMain.subCategorySelectorPositionOffset) {
                    this.stampCategoryMain.subCategorySelectorPositionOffset.visible = false;
                }
            }
        }, 300);
    }

    preventParentClose(id) {
        this.preventClose(id);
    }

    unpreventParentClose(id) {
        this.unpreventClose(id);
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
