export default class PathEngine {

    static speed = 4

    // Valid screen region
    static minX = 30
    static maxX = 2502
    static minY = 30
    static maxY = 960

    /**
     * Sets a random position for spawning into a room, around the room's default spawn point.
     * If the generated position is blocked, then a different one will be tried up to 25 times.
     * If a correct position is unable to be generated then the room's default spawn point will be used.
     *
     * @param {object} penguin - Penguin object
     */
    static setStartPos(penguin) {
        let room = this.getRoomData(penguin)

        penguin.x = this.clampX(penguin.x, room)
        penguin.y = this.clampY(penguin.y, room)

        if (!this.isBlocked(penguin)) return

        for (let i = 0; i < 25; i++) {
            let random = this.getRandomPos(room.x, room.y, 80, room)

            if (!this.isBlocked(penguin, random.x, random.y)) {
                return penguin.setPos(random.x, random.y)
            }
        }

        penguin.setPos(room.x, room.y)
    }

    /**
     * Returns a correct path and duration, used for a penguin movement tween.
     * This will also set the respective direction to the penguin object.
     *
     * @param {object} penguin - Penguin object
     * @param {object} target - Target position
     * @returns {object} Path
     */
    static getPath(penguin, target) {
        let pos = penguin.pos
        let safe = this.getSafeTarget(penguin, pos, target)
        let distance = Phaser.Math.Distance.BetweenPoints(pos, safe)

        if (distance > 10) {
            let duration = this.getFrameBasedDuration(distance, this.speed * 2)
            let angle = this.getAngle(pos, safe)

            penguin.direction = this.getDirection(angle)

            return {
                target: safe,
                duration: duration
            }
        }
    }

    /**
     * Returns the safe target position, ensuring it is not inside the block.
     * This will loop over the distance between the current position and the target position
     * until the position is inside the block, or the distance ends.
     *
     * @param {object} penguin - Penguin object
     * @param {object} pos - Current position
     * @param {object} target - Target position
     * @returns {object} Safe target
     */
    static getSafeTarget(penguin, pos, target) {
        let room = this.getRoomData(penguin)
        target = this.clampPos(target, room)

        let distance = Math.round(Phaser.Math.Distance.BetweenPoints(pos, target))
        let moveX = (target.x - pos.x) / distance
        let moveY = (target.y - pos.y) / distance
        let safe = { ...pos }

        while (distance > 0) {
            if (this.isBlocked(penguin, safe.x + moveX, safe.y + moveY)) {
                break
            }

            safe.x += moveX
            safe.y += moveY
            distance--
        }

        safe.x = Math.round(safe.x)
        safe.y = Math.round(safe.y)

        return safe
    }

    static getFrameBasedDuration(distance, speed, fps = 24)  {
        const frames = distance / speed
        const seconds = frames / fps

        return seconds * 1000
    }

    static getAngle(pos, target) {
        let dx = target.x - pos.x
        let dy = target.y - pos.y
        let angle = Math.floor((Math.atan2(dy, dx) * (180 / Math.PI)) - 90)

        return (angle < 0) ? angle + 360 : angle
    }

    static getDirection(angle) {
        let direction = Math.round(angle / 45) + 1
        return (direction > 8) ? 1 : direction
    }

    static clampPos(pos, room) {
        pos.x = this.clampX(pos.x, room)
        pos.y = this.clampY(pos.y, room)

        return pos
    }

    static clampX(x, room) {
        let maxX = room?.maxX ?? this.maxX
        let clamped = Math.max(this.minX, Math.min(x, maxX))
        return Math.round(clamped)
    }

    static clampY(y, room) {
        let maxY = room?.maxY ?? this.maxY
        let clamped = Math.max(this.minY, Math.min(y, maxY))
        return Math.round(clamped)
    }

    static getRandomPos(x, y, range, room) {
        let randX = this.clampX(x + Phaser.Math.Between(-range, range), room)
        let randY = this.clampY(y + Phaser.Math.Between(-range, range), room)

        return { x: randX, y: randY }
    }

    static isBlocked(penguin, x = penguin.x, y = penguin.y) {
        return penguin.room.matter.containsPoint(penguin.room.block, x, y)
    }

    static getRoomData(penguin) {
        return (penguin.room.isIgloo)
            ? penguin.crumbs.igloos[penguin.room.args.type]
            : penguin.crumbs.rooms[penguin.room.id]
    }

}
