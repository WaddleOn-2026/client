import BaseContainer from '@scenes/base/BaseContainer'

import { Button, ShowHint } from '@components/components'

const reportCategoryOptions = [
    ['bad_language', 'Bad language'],
    ['rude_or_mean', 'Rude or mean'],
    ['lying_or_scamming', 'Lying or scamming'],
    ['cheating', 'Cheating'],
    ['bad_penguin_name', 'Bad penguin name'],
    ['personal_information', 'Personal information'],
    ['spam', 'Spam'],
    ['other', 'Other']
]


/* START OF COMPILED CODE */

export default class Buttons extends BaseContainer {

    constructor(scene, x, y) {
        super(scene, x ?? 760, y ?? 480);

        /** @type {Phaser.GameObjects.Image} */
        this.report_button;
        /** @type {Phaser.GameObjects.Image} */
        this.ignore_button;
        /** @type {Phaser.GameObjects.Image} */
        this.stamps_button;
        /** @type {Phaser.GameObjects.Image} */
        this.mail_button;
        /** @type {Phaser.GameObjects.Image} */
        this.igloo_button;
        /** @type {Phaser.GameObjects.Image} */
        this.profile_button;
        /** @type {Phaser.GameObjects.Image} */
        this.buddy_button;
        /** @type {Phaser.GameObjects.Image} */
        this.report_icon;
        /** @type {Phaser.GameObjects.Image} */
        this.ignore_icon;
        /** @type {Phaser.GameObjects.Image} */
        this.stamps_icon;
        /** @type {Phaser.GameObjects.Image} */
        this.mail_icon;
        /** @type {Phaser.GameObjects.Image} */
        this.igloo_icon;
        /** @type {Phaser.GameObjects.Image} */
        this.profile_icon;
        /** @type {Phaser.GameObjects.Image} */
        this.buddy_icon;


        // report_button
        const report_button = scene.add.image(210, 0, "main", "blue-button-disabled");
        this.add(report_button);

        // ignore_button
        const ignore_button = scene.add.image(150, 0, "main", "blue-button-disabled");
        this.add(ignore_button);

        // stamps_button
        const stamps_button = scene.add.image(90, 0, "main", "blue-button-disabled");
        this.add(stamps_button);

        // mail_button
        const mail_button = scene.add.image(30, 0, "main", "blue-button-disabled");
        this.add(mail_button);

        // igloo_button
        const igloo_button = scene.add.image(-30, 0, "main", "blue-button-disabled");
        this.add(igloo_button);

        // profile_button
        const profile_button = scene.add.image(-90, 0, "main", "blue-button-disabled");
        this.add(profile_button);

        // buddy_button
        const buddy_button = scene.add.image(-150, 0, "main", "blue-button-disabled");
        this.add(buddy_button);

        // report_icon
        const report_icon = scene.add.image(210, -1, "main", "mod-icon-disabled");
        this.add(report_icon);

        // ignore_icon
        const ignore_icon = scene.add.image(150, -2, "main", "ignore-icon-disabled");
        this.add(ignore_icon);

        // stamps_icon
        const stamps_icon = scene.add.image(90.5, -0.5, "main", "stamps-icon-disabled");
        this.add(stamps_icon);

        // mail_icon
        const mail_icon = scene.add.image(30, -2, "main", "mail-icon-disabled");
        this.add(mail_icon);

        // igloo_icon
        const igloo_icon = scene.add.image(-29.5, 0, "main", "igloo-icon-disabled");
        this.add(igloo_icon);

        // profile_icon
        const profile_icon = scene.add.image(-90, -2, "main", "help-icon-disabled");
        this.add(profile_icon);

        // buddy_icon
        const buddy_icon = scene.add.image(-150, -0.5, "main", "buddies-icon-disabled");
        this.add(buddy_icon);

        // report_button (components)
        const report_buttonButton = new Button(report_button);
        report_buttonButton.spriteName = "blue-button";
        report_buttonButton.callback = () => this.onReportClick();
        const report_buttonShowHint = new ShowHint(report_button);
        report_buttonShowHint.text = "report_player_hint";

        // ignore_button (components)
        const ignore_buttonButton = new Button(ignore_button);
        ignore_buttonButton.spriteName = "blue-button";
        ignore_buttonButton.callback = () => this.onIgnoreClick();
        const ignore_buttonShowHint = new ShowHint(ignore_button);
        ignore_buttonShowHint.text = "add_ignore_hint";

        // stamps_button (components)
        const stamps_buttonButton = new Button(stamps_button);
        stamps_buttonButton.spriteName = "blue-button";
        stamps_buttonButton.callback = () => this.onStampbookClick();
        const stamps_buttonShowHint = new ShowHint(stamps_button);
        stamps_buttonShowHint.text = "stamps_hint";

        // mail_button (components)
        const mail_buttonButton = new Button(mail_button);
        mail_buttonButton.spriteName = "blue-button";
        mail_buttonButton.callback = () => this.onMailClick();
        const mail_buttonShowHint = new ShowHint(mail_button);
        mail_buttonShowHint.text = "send_mail_hint";

        // igloo_button (components)
        const igloo_buttonButton = new Button(igloo_button);
        igloo_buttonButton.spriteName = "blue-button";
        igloo_buttonButton.callback = () => this.onIglooClick();
        const igloo_buttonShowHint = new ShowHint(igloo_button);
        igloo_buttonShowHint.text = "visit_home_hint";

        // profile_button (components)
        const profile_buttonButton = new Button(profile_button);
        profile_buttonButton.spriteName = "blue-button";
        profile_buttonButton.callback = () => this.onFindClick();
        const profile_buttonShowHint = new ShowHint(profile_button);
        profile_buttonShowHint.text = "profile_hint";

        // buddy_button (components)
        const buddy_buttonButton = new Button(buddy_button);
        buddy_buttonButton.spriteName = "blue-button";
        buddy_buttonButton.callback = () => this.onBuddyClick();
        const buddy_buttonShowHint = new ShowHint(buddy_button);
        buddy_buttonShowHint.text = "add_buddy_hint";

        this.report_button = report_button;
        this.ignore_button = ignore_button;
        this.stamps_button = stamps_button;
        this.mail_button = mail_button;
        this.igloo_button = igloo_button;
        this.profile_button = profile_button;
        this.buddy_button = buddy_button;
        this.report_icon = report_icon;
        this.ignore_icon = ignore_icon;
        this.stamps_icon = stamps_icon;
        this.mail_icon = mail_icon;
        this.igloo_icon = igloo_icon;
        this.profile_icon = profile_icon;
        this.buddy_icon = buddy_icon;

        /* START-USER-CTR-CODE */

        this.buttonNames = ['buddy', 'profile', 'igloo', 'mail', 'stamps', 'ignore', 'report']
        this.buttons = this.initButtons()

        /* END-USER-CTR-CODE */
    }


    /* START-USER-CODE */

    get username() {
        return this.parentContainer.username.text
    }

    initButtons() {
        let buttons = {}

        for (let name of this.buttonNames) {
            let button = this[`${name}_button`]
            let icon = this[`${name}_icon`]
            let iconTexture = icon.frame.name.replace('-disabled', '')
            let hint = button.__ShowHint.text.slice()

            buttons[name] = { button: button, icon: icon, buttonTexture: 'blue-button', iconTexture: iconTexture, hint: hint }
        }

        return buttons
    }

    updateButtons(relationship) {
        this.resetButtons()

        switch (relationship) {
            case 'online':
                this.enableButton('buddy', 'buddies-remove-icon', 'remove_buddy_hint')
                this.enableButtons(['profile', 'igloo', 'mail', 'report', 'stamps'])
                break

            case 'offline':
                this.enableButton('buddy', 'buddies-remove-icon', 'remove_buddy_hint')
                this.enableButtons(['igloo', 'mail', 'report', 'stamps'])
                break

            case 'ignore':
                this.enableButton('ignore', 'ignore-remove-icon', 'remove_ignore_hint')
                this.enableButton('report')
                break

            case 'character':
                this.enableButton('buddy', 'gift-icon', 'free_item_hint')
                break

            default:
                this.enableButtons(['buddy', 'mail', 'ignore', 'report', 'stamps'])
                break
        }

        if (this.world.client.isModerator) {
            //this.enableButton('profile', 'mute-icon', 'Mute Player')
            this.enableButton('ignore', 'ignore-icon', 'kick_player_hint')
            this.enableButton('report', 'mod-icon', 'ban_player_hint')
        }

        if (!['online', 'offline'].includes(relationship)) {
            this.network.send('get_igloo_open', { igloo: this.parentContainer.id })
        }
    }

    resetButtons() {
        for (let name of this.buttonNames) {
            this.disableButton(name)
        }
    }

    enableButtons(names) {
        for (let name of names) {
            this.enableButton(name)
        }
    }

    enableButton(name, icon = this.buttons[name].iconTexture, hint = this.buttons[name].hint) {
        let button = this.buttons[name]

        button.button.setInteractive()
        button.button.setTexture('main', button.buttonTexture)
        button.icon.setTexture('main', icon)
        button.button.__ShowHint.text = hint
    }

    disableButton(name) {
        let button = this.buttons[name]

        button.button.disableInteractive()
        button.button.setTexture('main', `${button.buttonTexture}-disabled`)
        button.icon.setTexture('main', `${button.iconTexture}-disabled`)
    }

    onBuddyClick() {
        if(this.buddy_icon.frame.name === 'gift-icon'){
            Object.entries(this.world.crumbs.characters).forEach(([id, character]) => {
                if(id == this.parentContainer.character){
                    this.interface.prompt.showItem(character.gift_id)
                }
            })
        }
        else if (this.buddy_icon.frame.name == 'buddies-remove-icon') {
            this.showRemoveBuddy()
        } else {
            this.showRequestBuddy()
        }
    }

    onFindClick() {
        this.network.send('buddy_find', { id: this.parentContainer.id })
    }

    onIglooClick() {
        this.world.client.sendJoinIgloo(this.parentContainer.id)
    }

    onMailClick() {
        this.interface.main.mailbook.showPostcards(this.parentContainer.id, this.username)
    }

    onStampbookClick() {
        this.interface.stampbookId = this.parentContainer.id
        this.interface.loadWidget("Stampbook")
    }

    onIgnoreClick() {
        if (this.world.client.isModerator) {
            this.showKick()
        } else if (this.ignore_icon.frame.name == 'ignore-remove-icon') {
            this.showRemoveIgnore()
        } else {
            this.showAddIgnore()
        }
    }

    onReportClick() {
        if (this.world.client.isModerator) {
            this.showBan()
        } else {
            this.showReport()
        }
    }

    showRequestBuddy() {
        let text = `Would you like to add ${this.username}\nto your buddy list?`

        this.interface.prompt.showWindow(text, 'dual', () => {
            this.network.send('buddy_request', { id: this.parentContainer.id })

            this.interface.prompt.showWindow('Request Sent', 'single')
        })
    }

    showRemoveBuddy() {
        let text = `Would you like to remove ${this.username}\nfrom your buddy list?`

        this.interface.prompt.showWindow(text, 'dual', () => {
            this.network.send('buddy_remove', { id: this.parentContainer.id })

            this.interface.prompt.window.visible = false
        })
    }

    showAddIgnore() {
        let text = `Would you like to add ${this.username}\nto your ignore list?`

        this.interface.prompt.showWindow(text, 'dual', () => {
            this.network.send('ignore_add', { id: this.parentContainer.id })

            this.interface.prompt.showWindow('Done', 'single')
        })
    }

    showRemoveIgnore() {
        let text = `Would you like to remove ${this.username}\nfrom your ignore list?`

        this.interface.prompt.showWindow(text, 'dual', () => {
            this.network.send('ignore_remove', { id: this.parentContainer.id })

            this.interface.prompt.showWindow('Done', 'single')
        })
    }

    showMute() {
        let text = `Mute Player: ${this.username}`

        this.interface.prompt.showWindow(text, 'dual', () => {
            this.network.send('mute_player', { id: this.parentContainer.id })

            this.interface.prompt.window.visible = false
        })
    }

    showKick() {
        let text = `Kick Player: ${this.username}`

        this.interface.prompt.showWindow(text, 'dual', () => {
            this.network.send('kick_player', { id: this.parentContainer.id })

            this.interface.prompt.window.visible = false
        })
    }

    showBan() {
        this.showModerationForm({
            title: `Ban ${this.username}`,
            fields: `
                <label>
                    Duration
                    <select name="hours">
                        <option value="1">1 hour</option>
                        <option value="6">6 hours</option>
                        <option value="24" selected>24 hours</option>
                        <option value="72">3 days</option>
                        <option value="168">7 days</option>
                    </select>
                </label>
                <label>
                    Moderator note
                    <textarea name="message" maxlength="60" placeholder="Reason for this ban"></textarea>
                </label>
            `,
            submitText: 'Apply Ban',
            onSubmit: form => {
                this.network.send('ban_player', {
                    id: this.parentContainer.id,
                    hours: Number(form.hours.value || 24),
                    message: form.message.value.trim()
                })
            }
        })
    }

    showReport() {
        this.showModerationForm({
            title: `Report ${this.username}`,
            fields: `
                <label>
                    Category
                    <select name="category">
                        ${reportCategoryOptions.map(([value, label]) => `<option value="${value}">${label}</option>`).join('')}
                    </select>
                </label>
                <label>
                    Report
                    <textarea name="message" maxlength="500" placeholder="What happened?"></textarea>
                </label>
            `,
            submitText: 'Send Report',
            onSubmit: form => {
                const message = form.message.value.trim()
                this.network.send('report_player', {
                    id: this.parentContainer.id,
                    category: form.category.value,
                    message: message || 'Player card report.'
                })
            },
            onSuccess: () => {
                this.interface.prompt.showWindow('Report Sent', 'single')
            }
        })
    }

    showModerationForm({ title, fields, submitText, onSubmit, onSuccess }) {
        this.closeModerationForm()

        const overlay = document.createElement('div')
        overlay.className = 'cpi-moderation-overlay'
        overlay.innerHTML = `
            <form class="cpi-moderation-form">
                <button class="cpi-moderation-close" type="button" aria-label="Close">&times;</button>
                <h2>${escapeHtml(title)}</h2>
                ${fields}
                <div class="cpi-moderation-actions">
                    <button type="button" data-action="cancel">Cancel</button>
                    <button type="submit">${escapeHtml(submitText)}</button>
                </div>
            </form>
        `

        document.body.appendChild(overlay)
        this.injectModerationFormStyles()
        this.activeModerationForm = overlay

        const form = overlay.querySelector('form')
        const close = () => this.closeModerationForm()

        overlay.querySelector('.cpi-moderation-close')?.addEventListener('click', close)
        overlay.querySelector('[data-action="cancel"]')?.addEventListener('click', close)
        overlay.addEventListener('click', event => {
            if (event.target === overlay) close()
        })

        form.addEventListener('submit', event => {
            event.preventDefault()
            onSubmit(form)
            close()
            if (onSuccess) onSuccess()
        })
    }

    closeModerationForm() {
        if (this.activeModerationForm) {
            this.activeModerationForm.remove()
            this.activeModerationForm = null
        }
    }

    injectModerationFormStyles() {
        if (document.getElementById('cpi-moderation-form-styles')) return

        const style = document.createElement('style')
        style.id = 'cpi-moderation-form-styles'
        style.textContent = `
            .cpi-moderation-overlay {
                position: fixed;
                inset: 0;
                z-index: 9999;
                display: grid;
                place-items: center;
                background: rgba(0, 37, 74, 0.38);
                font-family: Arial, sans-serif;
            }
            .cpi-moderation-form {
                position: relative;
                width: min(420px, calc(100vw - 32px));
                display: grid;
                gap: 14px;
                padding: 24px;
                border-radius: 16px;
                border: 4px solid #0a99d8;
                background: #eaf8ff;
                color: #08213d;
                box-shadow: 0 18px 50px rgba(0, 37, 74, 0.32);
            }
            .cpi-moderation-form h2 {
                margin: 0;
                font-size: 26px;
            }
            .cpi-moderation-form label {
                display: grid;
                gap: 6px;
                font-size: 13px;
                font-weight: 800;
                text-transform: uppercase;
            }
            .cpi-moderation-form select,
            .cpi-moderation-form textarea {
                width: 100%;
                border: 2px solid #9bc9e5;
                border-radius: 10px;
                font: inherit;
                font-size: 16px;
                background: #fff;
                color: #08213d;
            }
            .cpi-moderation-form select {
                height: 42px;
                line-height: 42px;
                padding: 0 10px;
            }
            .cpi-moderation-form textarea {
                min-height: 96px;
                padding: 10px 12px;
                resize: vertical;
                text-transform: none;
            }
            .cpi-moderation-actions {
                display: flex;
                justify-content: flex-end;
                gap: 10px;
            }
            .cpi-moderation-actions button,
            .cpi-moderation-close {
                border: 0;
                border-radius: 999px;
                padding: 10px 16px;
                background: #ffcf43;
                color: #08213d;
                font-weight: 900;
                cursor: pointer;
            }
            .cpi-moderation-actions button:first-child {
                background: #d7ecfa;
            }
            .cpi-moderation-close {
                position: absolute;
                top: -14px;
                right: -14px;
                width: 36px;
                height: 36px;
                padding: 0;
                background: #0a99d8;
                color: #fff;
                font-size: 24px;
                line-height: 1;
            }
        `
        document.head.appendChild(style)
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
