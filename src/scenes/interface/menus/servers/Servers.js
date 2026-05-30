import BaseScene from '@scenes/base/BaseScene'

import Server from './server/Server'


/* START OF COMPILED CODE */

export default class Servers extends BaseScene {

    constructor() {
        super("Servers");

        /* START-USER-CTR-CODE */
        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _create() {

        // bg
        const bg = this.add.image(0, 0, "load", "bg");
        bg.setOrigin(0, 0);

        // text_2
        const text_2 = this.add.text(1056, 912, "", {});
        text_2.setOrigin(0, 0.5);
        text_2.text = "Ultimate safe chat";
        text_2.setStyle({ "fontFamily": "Burbank Small", "fontSize": "28px" });

        // safe_small
        const safe_small = this.add.image(1026, 914, "servers", "safe_small");
        safe_small.setOrigin(0.5, 0.5161290322580645);

        // text_1
        const text_1 = this.add.text(587, 912, "", {});
        text_1.setOrigin(0, 0.5);
        text_1.text = "Amount of penguins online";
        text_1.setStyle({ "fontFamily": "Burbank Small", "fontSize": "28px" });

        // bar_full_small
        this.add.image(563, 909, "servers", "bar_full_small");

        // text
        const text = this.add.text(237, 912, "", {});
        text.setOrigin(0, 0.5);
        text.text = "Buddies online";
        text.setStyle({ "fontFamily": "Burbank Small", "fontSize": "28px" });

        // online_small
        this.add.image(207, 909, "servers", "online_small");

        // more
        const more = this.add.image(1333, 601, "servers", "more");
        more.setOrigin(0.5, 0.5027322404371585);
        more.visible = false;

        // suggested
        const suggested = this.add.text(760, 85, "", {});
        suggested.setOrigin(0.5, 0.5);
        suggested.text = "YOUR SUGGESTED SERVERS";
        suggested.setStyle({ "align": "center", "fixedWidth": 1200, "fontFamily": "CCFaceFront", "fontSize": "40px", "fontStyle": "bold italic", "stroke": "#003366", "strokeThickness": 10, "shadow.color": "#000000ff" });

        // redemption
        const redemption = this.add.image(1406, 126, "servers", "redemption");
        redemption.visible = false;

        this.events.emit("scene-awake");
    }

    /* START-USER-CODE */

    create(data) {
        this._create()

        this.createServers(data)
    }

    createServers(data) {
        let y = 122
        let worlds = Object.entries(this.crumbs.worlds).slice(0, 5).filter(world => !world[1].login)
        let populations = data?.populations || {}
        let buddyServers = data?.buddyServers || {}

        for (let [world, config] of worlds) {
            y += 102

            let server = new Server(this, 760, y)

            server.name.text = world
            server.safe.visible = config.safe

            let population = populations[world] || 1

            server.setPopulation(population)
            server.setBuddyOnline(buddyServers[world] > 0)

            server.button.callback = () => this.onServerClick(world, data.username, data.key, population >= 6)

            this.add.existing(server)
        }
    }

    onServerClick(world, username, key, isFull) {
        if (isFull) {
            return this.interface.prompt.showError('Sorry this server is full. Please select another server.')
        }

        this.interface.showLoading(`${this.getString('joining')} ${world}`, true, true)
        this.scene.stop()

        this.interface.loading.runAfterLogo(() => {
            this.network.connectGame(world, username, key)
        })
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
