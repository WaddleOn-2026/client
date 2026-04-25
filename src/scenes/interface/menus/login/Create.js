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
        this.add.image(815, 298, "login", "input");

        // password
        this.add.image(815, 356, "login", "input");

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
        this.add.image(815, 240, "login", "input");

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

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    create() {
        this._create()

        // Todo: change to depth component
        this.waitPrompt.depth = 1
        this.savePrompt.depth = 1

        // Login form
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
        this.emailInput = new TextInput(this, 815, 240, 'text', style, () => {}, 254, false)
        this.usernameInput = new TextInput(this, 815, 298, 'text', style, () => {}, 12, false, /[^A-Za-z0-9 ]/)
        this.passwordInput = new TextInput(this, 815, 356, 'password', passwordStyle, () => {}, 60, false, /[^A-Za-z0-9!@#$%^&*()_+\-=\[\]{};\':"\\\\|,.<>\/?`~ ]/)

        this.add.existing(this.emailInput)
        this.add.existing(this.usernameInput)
        this.add.existing(this.passwordInput)
    }

    onCreateSubmit() {
        let username = this.usernameInput.text
        let password = this.passwordInput.text
        let email = this.emailInput.text
        let color = 1 // TODO: give this functionality
        let captchaToken = '' // TODO: also give this functionality

        this.interface.showLoading('Creating your penguin')
        this.scene.stop()

        this.network.connectLogin(this.checks.username.checked, this.checks.password.checked, () => {
            this.network.send('register', {
                email: email,
                username: username,
                password: password,
                color: color,
                captchaToken: captchaToken
            })
        })
    }

    onBackClick() {
        this.network.disconnect()
        this.scene.start('Start')
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
