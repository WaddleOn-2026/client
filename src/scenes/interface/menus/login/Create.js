import BaseScene from '@scenes/base/BaseScene'

import { Animation, Button, SimpleButton } from '@components/components'
import TextInput from '@engine/interface/text/TextInput'

import Checks from './checks/Checks'
import WaitPrompt from './prompts/WaitPrompt'
import SavePrompt from './prompts/SavePrompt'

/* START OF COMPILED CODE */

export default class Create extends BaseScene {

    constructor() {
        super("Create");

        /** @type {Checks} */
        this.checks;
        /** @type {WaitPrompt} */
        this.waitPrompt;
        /** @type {SavePrompt} */
        this.savePrompt;


        /* START-USER-CTR-CODE */
        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _create() {

        // bg
        const bg = this.add.image(0, 1, "load", "bg");
        bg.setOrigin(0, 0);

        // backButton
        const backButton = this.add.sprite(760, 876, "login", "small-button");

        // createButton
        const createButton = this.add.sprite(760, 581, "login", "login-button");

        // createText
        const createText = this.add.text(760, 581, "", {});
        createText.setOrigin(0.5, 0.5);
        createText.text = "Create";
        createText.setStyle({ "align": "right", "color": "#ffffffff", "fontFamily": "Arial Narrow", "fontSize": "38px" });
        createText.setLineSpacing(25);

        // backText
        const backText = this.add.text(760, 876, "", {});
        backText.setOrigin(0.5, 0.5);
        backText.text = "Back";
        backText.setStyle({ "align": "right", "color": "#ffffffff", "fontFamily": "Arial Narrow", "fontSize": "30px" });
        backText.setLineSpacing(25);

        // username
        this.add.image(832, 298, "login", "input");

        // password
        this.add.image(832, 356, "login", "input");

        // note
        this.add.image(1182, 556, "login", "note");

        // usernameText
        const usernameText = this.add.text(448, 298, "", {});
        usernameText.setOrigin(0, 0.5);
        usernameText.text = "Penguin Name:";
        usernameText.setStyle({ "align": "right", "color": "#000000ff", "fontFamily": "Arial Narrow", "fontSize": "30px" });
        usernameText.setLineSpacing(25);

        // passwordText
        const passwordText = this.add.text(503, 356, "", {});
        passwordText.setOrigin(0, 0.5);
        passwordText.text = "Password:";
        passwordText.setStyle({ "align": "right", "color": "#000000ff", "fontFamily": "Arial Narrow", "fontSize": "30px" });
        passwordText.setLineSpacing(25);

        // email
        this.add.image(832, 240, "login", "input");

        // emailText
        const emailText = this.add.text(455, 240, "", {});
        emailText.setOrigin(0, 0.5);
        emailText.text = "Email Address:";
        emailText.setStyle({ "align": "right", "color": "#000000ff", "fontFamily": "Arial Narrow", "fontSize": "30px" });
        emailText.setLineSpacing(25);

        // checks
        const checks = new Checks(this, 568, 426);
        this.add.existing(checks);

        // waitPrompt
        const waitPrompt = new WaitPrompt(this, 760, 480);
        this.add.existing(waitPrompt);
        waitPrompt.visible = false;

        // savePrompt
        const savePrompt = new SavePrompt(this, 760, 480);
        this.add.existing(savePrompt);
        savePrompt.visible = false;

        // backButton (components)
        const backButtonSimpleButton = new SimpleButton(backButton);
        backButtonSimpleButton.callback = () => this.onBackClick();
        const backButtonAnimation = new Animation(backButton);
        backButtonAnimation.key = "small-button";
        backButtonAnimation.end = 3;
        backButtonAnimation.repeat = 0;
        backButtonAnimation.onHover = true;

        // createButton (components)
        const createButtonButton = new Button(createButton);
        createButtonButton.spriteName = "login-button";
        createButtonButton.callback = () => this.onCreateSubmit();

        this.checks = checks;
        this.waitPrompt = waitPrompt;
        this.savePrompt = savePrompt;
        this.createButton = createButton;
        this.createText = createText;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    create() {
        this._create()

        // Todo: change to depth component
        this.waitPrompt.depth = 1
        this.savePrompt.depth = 1
        this.checks.visible = false

        // Create form
        let style = {
            width: 380,
            height: 53,
            padding: '0 6px 0 6px',
            filter: 'none',
            fontFamily: 'Arial',
            fontSize: 35,
            color: '#000'
        }

        let passwordStyle = {
            ...style,
            fontFamily: 'Asterisk'
        }

        // TODO: increase username max length to 20 when we can better support it
        this.add.image(815, 414, "login", "input")

        const repeatText = this.add.text(431, 414, "Repeat Password:", {})
        repeatText.setOrigin(0, 0.5)
        repeatText.setStyle({ align: "right", color: "#000000ff", fontFamily: "Arial Narrow", fontSize: "30px" })
        repeatText.setLineSpacing(25)

        this.emailInput = new TextInput(this, 815, 240, 'text', style, () => this.onCreateSubmit(), 254, false)
        this.usernameInput = new TextInput(this, 815, 298, 'text', style, () => this.onCreateSubmit(), 12, false, /[^A-Za-z0-9 ]/)
        this.passwordInput = new TextInput(this, 815, 356, 'password', passwordStyle, () => this.onCreateSubmit(), 60, false, /[^A-Za-z0-9!@#$%^&*()_+\-=\[\]{};\':"\\\\|,.<>\/?`~ ]/)
        this.passwordRepeatInput = new TextInput(this, 815, 414, 'password', passwordStyle, () => this.onCreateSubmit(), 60, false, /[^A-Za-z0-9!@#$%^&*()_+\-=\[\]{};\':"\\\\|,.<>\/?`~ ]/)

        this.add.existing(this.emailInput)
        this.add.existing(this.usernameInput)
        this.add.existing(this.passwordInput)
        this.add.existing(this.passwordRepeatInput)

        this.selectedColor = 1
        this.createColorSelector()
        this.createTermsToggle()

        this.input.keyboard.on('keydown-ENTER', () => this.onCreateSubmit())
    }

    createColorSelector() {
        const colors = this.crumbs.colors || [
            '0x003366', '0x009900', '0xFF3399', '0x333333',
            '0xCC0000', '0xFF6600', '0xFFCC00', '0x660099',
            '0x996600', '0xFF6666', '0x006600', '0x0099CC',
            '0x8AE302', '0x93A0A4', '0x02A797', '0xF0F0D8'
        ]

        const label = this.add.text(455, 474, 'Penguin Color:', {})
        label.setOrigin(0, 0.5)
        label.setStyle({ align: 'right', color: '#000000ff', fontFamily: 'Arial Narrow', fontSize: '30px' })

        this.colorSwatches = colors.slice(0, 16).map((color, index) => {
            const swatch = this.add.rectangle(671 + (index % 8) * 38, 462 + Math.floor(index / 8) * 32, 26, 24, Number(color))
            swatch.setStrokeStyle(index === 0 ? 4 : 2, index === 0 ? 0xffffff : 0x000000)
            swatch.setInteractive({ useHandCursor: true })
            swatch.on('pointerup', () => this.selectColor(index + 1))

            return swatch
        })
    }

    selectColor(color) {
        this.selectedColor = color

        for (let index = 0; index < this.colorSwatches.length; index++) {
            this.colorSwatches[index].setStrokeStyle(index + 1 === color ? 4 : 2, index + 1 === color ? 0xffffff : 0x000000)
        }
    }

    createTermsToggle() {
        this.termsAccepted = false

        this.termsCheckbox = this.add.image(596, 531, 'login', 'checkbox')
        this.termsCheckbox.setInteractive({ useHandCursor: true })
        this.termsCheckbox.on('pointerup', () => this.toggleTerms())

        const termsText = this.add.text(626, 531, 'I accept the terms', {})
        termsText.setOrigin(0, 0.5)
        termsText.setStyle({ color: '#000000ff', fontFamily: 'Arial Narrow', fontSize: '28px' })
        termsText.setInteractive({ useHandCursor: true })
        termsText.on('pointerup', () => this.toggleTerms())
    }

    toggleTerms() {
        this.termsAccepted = !this.termsAccepted
        this.termsCheckbox.setTexture('login', this.termsAccepted ? 'checkbox-active' : 'checkbox')
    }

    async onCreateSubmit() {
        let username = this.usernameInput.text
        let password = this.passwordInput.text
        let passwordRepeat = this.passwordRepeatInput.text
        let email = this.emailInput.text
        let color = this.selectedColor
        let errors = this.validateForm({ email, username, password, passwordRepeat, color, terms: this.termsAccepted })

        if (errors.length) {
            return this.showCreateError(errors[0])
        }

        this.interface.showLoading('Creating your penguin')
        this.scene.stop()

        try {
            const response = await fetch(`${this.getApiBaseUrl()}/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: email,
                    username: username,
                    password: password,
                    passwordRepeat: passwordRepeat,
                    color: color,
                    terms: this.termsAccepted
                })
            })

            const result = await response.json()

            if (!response.ok || !result.success) {
                throw new Error(this.getRegisterError(result))
            }

            this.interface.hideLoading()
            this.interface.prompt.showWindow(
                `Account created.\nVerify your email before logging in.\nYour temporary name is ${result.username} while ${result.requestedUsername} is reviewed.`,
                'single',
                () => {
                    this.interface.prompt.window.close()
                    this.scene.start('Login')
                }
            )

        } catch (error) {
            this.interface.hideLoading()
            this.events.once('create', () => this.showCreateError(error.message))
            this.scene.start('Create')
        }
    }

    validateForm({ email, username, password, passwordRepeat, color, terms }) {
        const errors = []

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.trim() !== email) {
            errors.push('Please provide a valid email address.')
        }

        if (!username || username.trim() !== username || username.length < 4 || username.length > 12 || !/^[A-Za-z0-9]+(?: [A-Za-z0-9]+)*$/.test(username)) {
            errors.push('Please provide a valid penguin name.')
        }

        if (!password || password.trim() !== password || password.length < 8 || password.length > 60) {
            errors.push('Password must be between 8 and 60 characters.')
        }

        if (passwordRepeat !== password) {
            errors.push('Repeat password does not match password.')
        }

        if (!Number.isInteger(color) || color < 1 || color > 16) {
            errors.push('Please choose a valid penguin color.')
        }

        if (!terms) {
            errors.push('You must accept the terms.')
        }

        return errors
    }

    getRegisterError(result) {
        if (result?.errors) {
            return Object.values(result.errors)[0]
        }

        return result?.error || 'Account creation failed.'
    }

    getApiBaseUrl() {
        if (window.WADDLE_API_URL) {
            return window.WADDLE_API_URL.replace(/\/$/, '')
        }

        return window.location.port === '8080'
            ? 'http://localhost:3001'
            : ''
    }

    showCreateError(message) {
        this.events.emit('hideinput')

        this.interface.prompt.showError(message, 'Okay', () => {
            this.events.emit('showinput')
            this.interface.prompt.error.visible = false
        })
    }

    onBackClick() {
        this.network.disconnect()
        this.scene.start('Start')
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
