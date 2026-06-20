import BaseScene from '@scenes/base/BaseScene'

import { Animation, Button, SimpleButton } from '@components/components'
import TextInput from '@engine/interface/text/TextInput'

import Checks from './checks/Checks'
import WaitPrompt from './prompts/WaitPrompt'
import SavePrompt from './prompts/SavePrompt'


/* START OF COMPILED CODE */

export default class Login extends BaseScene {

    constructor() {
        super("Login");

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
        const backButton = this.add.sprite(760, 877, "login", "back-button");

        // rulesButton
        const rulesButton = this.add.sprite(760, 776, "login", "rules-button");

        // createButton
        const createButton = this.add.sprite(760, 664, "login", "create-button");

        // forgotButton
        const forgotButton = this.add.sprite(760, 547, "login", "forgot-button");
        forgotButton.scaleX = 1.1457952085489562;

        // note
        this.add.image(1183, 493, "login", "note");

        // backText
        const backText = this.add.text(758, 880, "", {});
        backText.setOrigin(0.5, 0.5);
        backText.text = "Back";
        backText.setStyle({ "align": "right", "color": "#ffffffff", "fontFamily": "Burbank Small", "fontSize": "32px" });
        backText.setLineSpacing(25);

        // rulesText
        const rulesText = this.add.text(760, 777, "", {});
        rulesText.setOrigin(0.5, 0.5);
        rulesText.text = "Club Penguin Infinite Rules";
        rulesText.setStyle({ "align": "right", "color": "#ffffffff", "fontFamily": "Burbank Small", "fontSize": "34px" });
        rulesText.setLineSpacing(25);

        // registerText2
        const registerText2 = this.add.text(759, 690, "", {});
        registerText2.setOrigin(0.5, 0.5);
        registerText2.text = "Create a free account now";
        registerText2.setStyle({ "align": "right", "color": "#ffffffff", "fontFamily": "Burbank Small", "fontSize": "34px" });
        registerText2.setLineSpacing(25);

        // registerText
        const registerText = this.add.text(764, 639, "", {});
        registerText.setOrigin(0.5, 0.5);
        registerText.text = "Don't have a penguin?";
        registerText.setStyle({ "align": "right", "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "32px" });
        registerText.setLineSpacing(25);

        // forgotText
        const forgotText = this.add.text(758, 548, "", {});
        forgotText.setOrigin(0.5, 0.5);
        forgotText.text = "Forgot your password?";
        forgotText.setStyle({ "align": "right", "color": "#ffffffff", "fontFamily": "Burbank Small", "fontSize": "32px" });
        forgotText.setLineSpacing(25);

        // loginButton
        const loginButton = this.add.sprite(763, 427, "login", "login-button");

        // loginText
        const loginText = this.add.text(764, 429, "", {});
        loginText.setOrigin(0.5, 0.5);
        loginText.text = "Login";
        loginText.setStyle({ "align": "right", "color": "#ffffffff", "fontFamily": "Burbank Small", "fontSize": "41px" });
        loginText.setLineSpacing(25);

        // passwordText
        const passwordText = this.add.text(470, 207, "", {});
        passwordText.setOrigin(0, 0.5);
        passwordText.text = "Password:";
        passwordText.setStyle({ "align": "right", "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "32px" });
        passwordText.setLineSpacing(25);

        // usernameText
        const usernameText = this.add.text(403, 145, "", {});
        usernameText.setOrigin(0, 0.5);
        usernameText.text = "Penguin Name:";
        usernameText.setStyle({ "align": "right", "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "32px" });
        usernameText.setLineSpacing(25);

        // password
        const password = this.add.rectangle(835, 204, 406, 56);
        password.isFilled = true;
        password.isStroked = true;
        password.strokeColor = 0;
        password.lineWidth = 2;

        // username
        const username = this.add.rectangle(835, 144, 406, 56);
        username.isFilled = true;
        username.isStroked = true;
        username.strokeColor = 0;
        username.lineWidth = 2;

        // checks
        const checks = new Checks(this, 566, 266);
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
        backButtonAnimation.key = "back-button";
        backButtonAnimation.end = 3;
        backButtonAnimation.repeat = 0;
        backButtonAnimation.onHover = true;

        // rulesButton (components)
        const rulesButtonSimpleButton = new SimpleButton(rulesButton);
        rulesButtonSimpleButton.callback = () => this.onRulesClick();
        const rulesButtonAnimation = new Animation(rulesButton);
        rulesButtonAnimation.key = "rules-button";
        rulesButtonAnimation.end = 3;
        rulesButtonAnimation.repeat = 0;
        rulesButtonAnimation.onHover = true;

        // createButton (components)
        const createButtonSimpleButton = new SimpleButton(createButton);
        createButtonSimpleButton.callback = () => this.onCreateClick();
        const createButtonAnimation = new Animation(createButton);
        createButtonAnimation.key = "create-button";
        createButtonAnimation.end = 3;
        createButtonAnimation.repeat = 0;
        createButtonAnimation.onHover = true;

        // forgotButton (components)
        const forgotButtonSimpleButton = new SimpleButton(forgotButton);
        forgotButtonSimpleButton.callback = () => this.onForgotPasswordClick();
        const forgotButtonAnimation = new Animation(forgotButton);
        forgotButtonAnimation.key = "forgot-button";
        forgotButtonAnimation.end = 3;
        forgotButtonAnimation.repeat = 0;
        forgotButtonAnimation.onHover = true;

        // loginButton (components)
        const loginButtonButton = new Button(loginButton);
        loginButtonButton.spriteName = "login-button";
        loginButtonButton.callback = () => this.onLoginSubmit();

        this.checks = checks;
        this.waitPrompt = waitPrompt;
        this.savePrompt = savePrompt;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    create() {
        this._create()

        this.network.lastLoginScene = 'Login'

        // Todo: change to depth component
        this.waitPrompt.depth = 1
        this.savePrompt.depth = 1

        // Login form
        let style = {
            width: 406,
            height: 56,
            padding: '0 0 0 8px',
            filter: 'none',
            fontFamily: 'Burbank Small',
            fontSize: 40,
            color: '#000'
        }

        let passwordStyle = {
            ...style,
            fontFamily: 'Asterisk'
        }

        // TODO: increase username max length to 20 when we can better support it
        this.usernameInput = new TextInput(this, 835, 146, 'text', style, () => this.onLoginSubmit(), 12, false, /[^A-Za-z0-9 ]/)
        this.passwordInput = new TextInput(this, 835, 204, 'password', passwordStyle, () => this.onLoginSubmit(), 60, false, /[^A-Za-z0-9!@#$%^&*()_+\-=\[\]{};\':"\\\\|,.<>\/?`~ ]/)

        this.add.existing(this.usernameInput)
        this.add.existing(this.passwordInput)

        // Input
        this.input.keyboard.on('keydown-ENTER', () => this.onLoginSubmit())
    }

    onLoginSubmit() {
        let username = this.usernameInput.text
        let password = this.passwordInput.text

        this.interface.showLoading(`Logging in ${username}`)
        this.scene.stop()

        this.network.connectLogin(this.checks.username.checked, this.checks.password.checked, () => {
            this.network.send('login', { username: username, password: password })
        })
    }

    onCreateClick() {
        this.network.disconnect()
        window.location.href = '/register'
    }

    onForgotPasswordClick() {
        this.network.disconnect()
        window.location.href = '/forgot-password'
    }

    onRulesClick() {
        openRulesOverlay()
    }

    onBackClick() {
        this.network.disconnect()
        window.location.href = "https://www.cpinfinite.com/"
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
