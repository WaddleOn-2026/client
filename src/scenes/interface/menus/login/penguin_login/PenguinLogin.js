import BaseScene from '@scenes/base/BaseScene'

import { Animation, Button, SimpleButton } from '@components/components'
import TextInput from '@engine/interface/text/TextInput'
import { getDisplayName } from '@engine/utils/names'

import Checks from '../checks/Checks'
import PenguinLarge from '../card/PenguinLarge'
import WaitPrompt from '../prompts/WaitPrompt'
import SavePrompt from '../prompts/SavePrompt'

/* START OF COMPILED CODE */

export default class PenguinLogin extends BaseScene {

    constructor() {
        super("PenguinLogin");

        /** @type {PenguinLarge} */
        this.container;
        /** @type {Checks} */
        this.checks;
        /** @type {SavePrompt} */
        this.savePrompt;
        /** @type {WaitPrompt} */
        this.waitPrompt;


        /* START-USER-CTR-CODE */
        /* END-USER-CTR-CODE */
    }

    /** @returns {void} */
    _create() {

        // bg
        const bg = this.add.image(0, 0, "load", "bg");
        bg.setOrigin(0, 0);

        // forgetButton
        const forgetButton = this.add.sprite(930, 665, "login", "back-button");

        // forgotButton
        const forgotButton = this.add.sprite(930, 604, "login", "back-button");

        // container
        const container = new PenguinLarge(this, 475, 430);
        this.add.existing(container);

        // backButton
        const backButton = this.add.sprite(750, 875, "login", "back-button");

        // backText
        const backText = this.add.text(758, 876, "", {});
        backText.setOrigin(0.5, 0.5);
        backText.text = "Login as a different penguin";
        backText.setStyle({ "align": "center", "color": "#ffffffff", "fontFamily": "Burbank Small", "fontSize": "32px" });
        backText.setLineSpacing(25);

        // forgotText_1
        const forgotText_1 = this.add.text(919, 664, "", {});
        forgotText_1.setOrigin(0.5, 0.5);
        forgotText_1.text = "Forget my penguin";
        forgotText_1.setStyle({ "color": "#ffffffff", "fontFamily": "Burbank Small", "fontSize": "32px" });
        forgotText_1.setLineSpacing(25);

        // forgotText
        const forgotText = this.add.text(951, 604, "", {});
        forgotText.setOrigin(0.5, 0.5);
        forgotText.text = "Forgot your password?";
        forgotText.setStyle({ "color": "#ffffffff", "fontFamily": "Burbank Small", "fontSize": "32px" });
        forgotText.setLineSpacing(25);

        // loginButton
        const loginButton = this.add.sprite(940, 485, "login", "login-button");

        // loginText
        const loginText = this.add.text(941, 486, "", {});
        loginText.setOrigin(0.5, 0.5);
        loginText.text = "Login";
        loginText.setStyle({ "align": "center", "color": "#ffffffff", "fixedWidth": 100, "fontFamily": "Burbank Small", "fontSize": "40px" });
        loginText.setLineSpacing(25);

        // passwordText
        const passwordText = this.add.text(792, 183, "", {});
        passwordText.setOrigin(0, 0.5);
        passwordText.text = "Password:";
        passwordText.setStyle({ "align": "right", "color": "#000000ff", "fontFamily": "Burbank Small", "fontSize": "32px" });
        passwordText.setLineSpacing(25);

        // note
        this.add.image(1295, 775, "login", "note");

        // checks
        const checks = new Checks(this, 815, 322);
        this.add.existing(checks);

        // input
        const input = this.add.rectangle(991, 241, 406, 56);
        input.isFilled = true;
        input.isStroked = true;
        input.strokeColor = 0;
        input.lineWidth = 2;

        // savePrompt
        const savePrompt = new SavePrompt(this, 760, 480);
        this.add.existing(savePrompt);
        savePrompt.visible = false;

        // waitPrompt
        const waitPrompt = new WaitPrompt(this, 760, 480);
        this.add.existing(waitPrompt);
        waitPrompt.visible = false;

        // forgetButton (components)
        const forgetButtonSimpleButton = new SimpleButton(forgetButton);
        forgetButtonSimpleButton.callback = () => this.onForgetClick();
        const forgetButtonAnimation = new Animation(forgetButton);
        forgetButtonAnimation.key = "back-button";
        forgetButtonAnimation.end = 3;
        forgetButtonAnimation.repeat = 0;
        forgetButtonAnimation.onHover = true;

        // forgotButton (components)
        const forgotButtonSimpleButton = new SimpleButton(forgotButton);
        forgotButtonSimpleButton.callback = () => this.onForgotPasswordClick();
        const forgotButtonAnimation = new Animation(forgotButton);
        forgotButtonAnimation.key = "back-button";
        forgotButtonAnimation.end = 3;
        forgotButtonAnimation.repeat = 0;
        forgotButtonAnimation.onHover = true;

        // backButton (components)
        const backButtonSimpleButton = new SimpleButton(backButton);
        backButtonSimpleButton.callback = () => this.onBackClick();
        const backButtonAnimation = new Animation(backButton);
        backButtonAnimation.key = "back-button";
        backButtonAnimation.end = 3;
        backButtonAnimation.repeat = 0;
        backButtonAnimation.onHover = true;

        // loginButton (components)
        const loginButtonButton = new Button(loginButton);
        loginButtonButton.spriteName = "login-button";
        loginButtonButton.callback = () => this.onLoginSubmit();

        this.container = container;
        this.checks = checks;
        this.savePrompt = savePrompt;
        this.waitPrompt = waitPrompt;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    create(data) {
        this._create()

        this.network.lastLoginScene = 'PenguinLogin'

        // Todo: change to depth component
        this.waitPrompt.depth = 1
        this.savePrompt.depth = 1

        this.checks.enable(this.checks.username)

        // Penguin
        this.penguin = data.penguin
        this.container.paperDoll.loadDoll(this.penguin)
        this.container.username.text = getDisplayName(this.penguin).toUpperCase()
        this.container.button.callback = () => this.onBackClick(this.penguin)

        // Login form
        let style = {
            width: 406,
            height: 56,
            padding: '0 6px 0 6px',
            filter: 'none',
            fontFamily: 'Asterisk',
            fontSize: 40,
            color: '#000'
        }

        this.passwordInput = new TextInput(this, 991, 241, 'password', style, () => this.onLoginSubmit(), 128, false)
        this.add.existing(this.passwordInput)

        // Token
        let token = this.network.getToken(this.penguin.username)
        this.passwordEdited = false

        if (token) {
            this.passwordInput.setText('password')
            // Update password edited on password input
            this.passwordInput.node.addEventListener('keydown', () => this.passwordEdited = true, { once: true })

            this.checks.enable(this.checks.password)
        }

        // Input
        this.input.keyboard.on('keydown-ENTER', () => this.onLoginSubmit())
    }


    onLoginSubmit() {
        let username = this.penguin.username
        let password = this.passwordInput.text
        let token = this.network.getToken(username)
        let onConnect

        this.interface.showLoading(`Logging in ${getDisplayName(this.penguin) || username}`)
        this.scene.stop()

        if (token && !this.passwordEdited) {
            onConnect = () => this.network.send('token_login', { username: username, token: token })
        } else {
            onConnect = () => this.network.send('login', { username: username, password: password })
        }

        this.network.connectLogin(this.checks.username.checked, this.checks.password.checked, onConnect)
    }

    onForgetClick() {
        let savedPenguins = this.network.savedPenguins

        delete savedPenguins[this.penguin.username.toLowerCase()]
        localStorage.setItem('saved_penguins', JSON.stringify(savedPenguins))

        this.scene.start('PenguinSelect')
    }

    onForgotPasswordClick() {
        this.network.disconnect()
        window.location.href = '/forgot-password'
    }

    onBackClick() {
        this.network.disconnect()
        this.scene.start('PenguinSelect')
    }

    /* END-USER-CODE */
}

/* END OF COMPILED CODE */
