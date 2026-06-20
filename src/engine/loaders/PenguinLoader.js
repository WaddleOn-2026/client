import PenguinSpriteFactory from './PenguinSpriteFactory'
import { getDisplayName } from '@engine/utils/names'


export default class PenguinLoader {

    constructor(world) {
        this.world = world

        this.nameStyle = {
            fontFamily: 'Burbank Small',
            fontSize: 24,
            color: '#000000',
            align: 'center',
            fixedWidth: 250
        }

        this.clientNameStyle = {
            ...this.nameStyle,
            color: '#FFFFFF',
            stroke: '#333333',
            strokeThickness: 8
        }
    }

    loadPenguin(penguin) {
        this.addPenguin(penguin)
        this.addShadow(penguin)
        this.addInput(penguin)

        penguin.playFrame(penguin.frame)
    }

    addPenguin(penguin) {
        penguin.bodySprite = PenguinSpriteFactory.create(penguin, 'body', 1)
        penguin.penguinSprite = PenguinSpriteFactory.create(penguin, 'penguin', 2)
    }

    addShadow(penguin) {
        let shadow = penguin.room.add.image(0, 0, 'penguin_base', 'shadow')

        penguin.addAt(shadow, 0)
    }

    addRing(penguin) {
        let ring = penguin.room.add.image(0, 0, 'penguin_base', 'ring')

        penguin.addAt(ring, 0)
    }

    addName(penguin) {
        Object.entries(this.world.crumbs.characters).forEach(([id, character]) => {
            if(id == penguin.character){
                penguin.displayName = character.name
            }
        })

        let x = penguin.x
        let y = penguin.y + 40
        let nameTag = penguin.room.add.text(x, y, getDisplayName(penguin), penguin.id === this.world.client.id ? this.clientNameStyle : this.nameStyle)

        nameTag.setOrigin(0.5)
        nameTag.depth = penguin.depth + 2000 // Keep nametag above everything else

        return nameTag
    }

    addInput(penguin) {
        let hitArea = new Phaser.Geom.Ellipse(0, -20, 70, 90)

        penguin.setInteractive({
            cursor: 'pointer',
            hitArea: hitArea,
            hitAreaCallback: Phaser.Geom.Ellipse.Contains
        })

        penguin.on('pointerup', () => this.onPenguinClick(penguin.id, getDisplayName(penguin)))
    }

    onPenguinClick(id, username) {
        this.world.interface.showCard(id, username)
    }

}
