import BaseScene from '@scenes/base/BaseScene'

import TextInput from '@engine/interface/text/TextInput'
import PaperDoll from '@scenes/interface/game/playercard/paperdoll/PaperDoll'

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

        this.checks = checks;
        this.waitPrompt = waitPrompt;
        this.savePrompt = savePrompt;

        this.events.emit("scene-awake");
    }


    /* START-USER-CODE */

    create() {
        this._create()

        this.waitPrompt.depth = 10
        this.savePrompt.depth = 10
        this.checks.visible = false

        this.selectedColor = 12
        this.showPasswordMode = true
        this.termsAccepted = false
        this.captchaAccepted = false
        this.captchaToken = ''

        const avatarX = 370
        const avatarY = 384
        const formX = 1126
        const fieldWidth = 648
        const fieldHeight = 62

        this.createBackground()
        this.createHeader()
        this.createPenguinPreview(avatarX, avatarY)
        this.createColorSelector(avatarX, avatarY - 54)
        this.createNameArea(avatarX)
        this.createForm(formX, fieldWidth, fieldHeight)
        this.createTextInputs(avatarX, formX, fieldWidth, fieldHeight)
        this.updateCreateButtonState()

        this.input.keyboard.on('keydown-ENTER', () => this.onCreateSubmit())
    }

    createBackground() {
        this.add.rectangle(760, 480, 1520, 960, 0x1787d0)
        this.add.rectangle(760, 37, 1520, 74, 0x0f6fb9)
        this.add.rectangle(760, 74, 1520, 2, 0x2c9be2, 0.35)
    }

    createHeader() {
        const icon = this.add.image(78, 126, 'create', 'icon-choose-color')
        icon.setScale(0.9)

        const title = document.createElement('div')
        title.textContent = 'CREATE YOUR PENGUIN'
        title.style.color = '#ffffff'
        title.style.fontFamily = 'Burbank Small, Arial, sans-serif'
        title.style.fontSize = '28px'
        title.style.fontWeight = '700'
        title.style.lineHeight = '32px'
        title.style.pointerEvents = 'none'
        title.style.textAlign = 'center'
        title.style.textShadow = '-2px -2px 0 #07558f, 2px -2px 0 #07558f, -2px 2px 0 #07558f, 2px 2px 0 #07558f'
        title.style.whiteSpace = 'nowrap'

        this.headerTitle = this.add.dom(760, 38, title)
        this.headerTitle.setDepth(40)

        const close = this.add.image(1428, 38, 'create', 'btn-x')
        close.setScale(0.82)
        close.setInteractive({ useHandCursor: true })
        close.on('pointerup', () => this.onBackClick())
    }

    createPenguinPreview(cx, cy) {
        const halo = this.add.graphics()
        halo.fillStyle(0x0d73bf, 0.78)
        halo.fillCircle(cx, cy - 8, 176)
        halo.fillStyle(0x0868b5, 0.75)
        halo.fillCircle(cx, cy - 8, 142)

        const pattern = this.add.image(cx, cy - 8, 'create', 'paperdoll-base')
        pattern.setScale(0.86)
        pattern.setAlpha(0.2)

        this.penguinPreview = new PaperDoll(this, cx, cy + 20)
        this.add.existing(this.penguinPreview)
        this.penguinPreview.fadeIn = false
        this.penguinPreview.setScale(1.44)
        this.penguinPreview.loadDoll({ color: this.selectedColor })
    }

    createColorSelector(cx, cy) {
        const colors = this.getPenguinColors()
        const radius = 202

        this.colorDots = []

        colors.forEach((color, index) => {
            const colorId = index + 1
            const angle = ((index - 11) / colors.length) * Math.PI * 2
            const x = cx + Math.cos(angle) * radius
            const y = cy + Math.sin(angle) * radius

            const shadow = this.add.circle(x + 4, y + 6, 25, 0x003d69, 0.42)
            const dot = this.add.circle(x, y, 24, Number(color))

            dot.setStrokeStyle(colorId === this.selectedColor ? 5 : 3, colorId === this.selectedColor ? 0xffffff : 0x092f4b)
            dot.setInteractive({ useHandCursor: true })
            dot.on('pointerup', () => this.selectColor(colorId))
            dot.on('pointerover', () => {
                if (this.selectedColor !== colorId) {
                    dot.setScale(1.1)
                    shadow.setScale(1.1)
                }
            })
            dot.on('pointerout', () => {
                dot.setScale(1)
                shadow.setScale(1)
            })

            this.colorDots.push({ id: colorId, dot })
        })
    }

    createNameArea(cx) {
        this.nameField = { x: cx, y: 826, width: 648, height: 64 }

        this.createLabel(cx, 764, 'CREATE A PENGUIN NAME')
        this.createInputBox(this.nameField.x, this.nameField.y, this.nameField.width, this.nameField.height, 8)
    }

    createForm(cx, fieldWidth, fieldHeight) {
        this.passwordField = { x: cx, y: 154, width: fieldWidth, height: fieldHeight }
        this.passwordRepeatField = { x: cx, y: 312, width: fieldWidth, height: fieldHeight }
        this.emailField = { x: cx, y: 474, width: fieldWidth, height: fieldHeight }
        this.createButtonBounds = { x: cx - fieldWidth / 2, y: 820, width: fieldWidth, height: 62 }

        this.createLabel(cx, 108, 'CREATE A PASSWORD')
        this.createInputBox(this.passwordField.x, this.passwordField.y, this.passwordField.width, this.passwordField.height, 8)

        const showPwBtn = this.drawRoundedRect(cx - 241, 200, 482, 34, 17, 0x075c98, 0.92)
        showPwBtn.setInteractive(new Phaser.Geom.Rectangle(cx - 241, 200, 482, 34), Phaser.Geom.Rectangle.Contains)
        showPwBtn.on('pointerup', () => this.toggleShowPassword())

        const showPwLabel = document.createElement('div')
        showPwLabel.style.color = '#ffffff'
        showPwLabel.style.fontFamily = 'Burbank Small, Arial, sans-serif'
        showPwLabel.style.fontSize = '15px'
        showPwLabel.style.fontWeight = '700'
        showPwLabel.style.lineHeight = '18px'
        showPwLabel.style.pointerEvents = 'none'
        showPwLabel.style.textAlign = 'center'
        showPwLabel.style.whiteSpace = 'nowrap'
        showPwLabel.append('SHOW PASSWORD: ')
        this.showPwStateNode = document.createElement('span')
        this.showPwStateNode.textContent = 'ON'
        this.showPwStateNode.style.color = '#8cff42'
        showPwLabel.append(this.showPwStateNode)

        this.showPwText = this.add.dom(cx, 217, showPwLabel)
        this.showPwText.setDepth(20)

        this.createLabel(cx, 266, 'CONFIRM PASSWORD')
        this.createInputBox(this.passwordRepeatField.x, this.passwordRepeatField.y, this.passwordRepeatField.width, this.passwordRepeatField.height, 8)

        this.createLabel(cx, 428, "YOUR PARENT'S EMAIL")
        this.createInputBox(this.emailField.x, this.emailField.y, this.emailField.width, this.emailField.height, 8)

        this.createTermsToggle(cx, 562)
        this.add.rectangle(cx, 616, fieldWidth, 1, 0x005f9f, 0.42)

        this.createHCaptcha(cx, 704)

        this.createButton = this.add.graphics()
        this.createButton.setInteractive(new Phaser.Geom.Rectangle(this.createButtonBounds.x, this.createButtonBounds.y, this.createButtonBounds.width, this.createButtonBounds.height), Phaser.Geom.Rectangle.Contains)
        this.createButton.on('pointerup', () => this.onCreateSubmit())

        this.createBtnText = this.addGameText(cx, this.createButtonBounds.y + 31, 'CREATE YOUR PENGUIN', 24, '#ffffff', {
            fixedWidth: fieldWidth,
            stroke: '#087f60',
            strokeThickness: 4
        })
        this.createBtnText.setDepth(20)
    }

    createTextInputs(nameX, formX, fieldWidth, fieldHeight) {
        const inputFont = 'Burbank Small, Arial'
        const passwordRegex = /[^A-Za-z0-9!@#$%^&*()_+\-=\[\]{};\':"\\\\|,.<>\/?`~ ]/
        const sharedInputStyle = {
            width: fieldWidth - 22,
            height: fieldHeight - 8,
            padding: '0 11px 0 11px',
            filter: 'none',
            fontFamily: inputFont,
            fontSize: 22,
            fontWeight: '700',
            textAlign: 'center',
            color: '#556476'
        }

        const passwordStyle = this.showPasswordMode
            ? sharedInputStyle
            : {
                ...sharedInputStyle,
                fontFamily: 'Asterisk',
                fontSize: 24
            }

        const nameStyle = {
            width: this.nameField.width - 22,
            height: this.nameField.height - 10,
            padding: '0 11px 0 11px',
            filter: 'none',
            fontFamily: inputFont,
            fontSize: 25,
            fontWeight: '700',
            textAlign: 'center',
            color: '#556476'
        }

        this.usernameInput = new TextInput(this, this.nameField.x, this.nameField.y, 'text', nameStyle, () => this.onCreateSubmit(), 12, false, /[^A-Za-z0-9 ]/)
        this.add.existing(this.usernameInput)
        this.usernameInput.node.placeholder = ''

        this.passwordInput = new TextInput(this, this.passwordField.x, this.passwordField.y, this.showPasswordMode ? 'text' : 'password', passwordStyle, () => this.onCreateSubmit(), 60, false, passwordRegex)
        this.add.existing(this.passwordInput)
        this.passwordInput.node.placeholder = ''

        this.passwordRepeatInput = new TextInput(this, this.passwordRepeatField.x, this.passwordRepeatField.y, this.showPasswordMode ? 'text' : 'password', passwordStyle, () => this.onCreateSubmit(), 60, false, passwordRegex)
        this.add.existing(this.passwordRepeatInput)
        this.passwordRepeatInput.node.placeholder = ''

        this.emailInput = new TextInput(this, this.emailField.x, this.emailField.y, 'text', sharedInputStyle, () => this.onCreateSubmit(), 254, false)
        this.add.existing(this.emailInput)
        this.emailInput.node.placeholder = ''

        for (const input of [this.usernameInput, this.passwordInput, this.passwordRepeatInput, this.emailInput]) {
            input.node.addEventListener('input', () => this.updateCreateButtonState())
        }
    }

    createLabel(x, y, text) {
        const element = document.createElement('div')
        element.textContent = text
        element.style.width = '680px'
        element.style.color = '#ffffff'
        element.style.fontFamily = 'Burbank Small, Arial, sans-serif'
        element.style.fontSize = '21px'
        element.style.fontWeight = '700'
        element.style.lineHeight = '24px'
        element.style.pointerEvents = 'none'
        element.style.textAlign = 'center'
        element.style.textShadow = '-2px -2px 0 #0a6cad, 2px -2px 0 #0a6cad, -2px 2px 0 #0a6cad, 2px 2px 0 #0a6cad, 0 3px 0 #0a6cad'
        element.style.whiteSpace = 'nowrap'

        const label = this.add.dom(x, y, element)
        label.setDepth(20)
        return label
    }

    createInputBox(x, y, width, height, radius = 8, strokeColor = 0xd6e3eb) {
        this.drawRoundedRect(x - width / 2, y - height / 2, width, height, radius, 0xffffff, 1, strokeColor, 2)
    }

    createHCaptcha(cx, y) {
        const holder = document.createElement('div')
        holder.style.width = '340px'
        holder.style.height = '88px'
        holder.style.display = 'flex'
        holder.style.alignItems = 'center'
        holder.style.justifyContent = 'center'

        this.hcaptchaHolder = holder
        this.hcaptchaElement = this.add.dom(cx, y, holder)
        this.hcaptchaElement.setScale(1.14)
        this.hcaptchaElement.setDepth(20)

        this.loadHCaptchaScript()
            .then(() => this.renderHCaptcha(holder))
            .catch(() => this.showCaptchaLoadError(holder))
    }

    loadHCaptchaScript() {
        if (window.hcaptcha?.render) {
            return Promise.resolve()
        }

        if (window.__hcaptchaLoadPromise) {
            return window.__hcaptchaLoadPromise
        }

        window.__hcaptchaLoadPromise = new Promise((resolve, reject) => {
            const script = document.createElement('script')
            script.src = 'https://js.hcaptcha.com/1/api.js?render=explicit'
            script.async = true
            script.defer = true
            script.onload = resolve
            script.onerror = reject
            document.head.appendChild(script)
        })

        return window.__hcaptchaLoadPromise
    }

    renderHCaptcha(holder) {
        if (!holder.isConnected || !window.hcaptcha?.render) {
            const retries = Number(holder.dataset.renderRetries || 0)
            if (retries > 30) {
                return
            }

            holder.dataset.renderRetries = String(retries + 1)
            requestAnimationFrame(() => this.renderHCaptcha(holder))
            return
        }

        try {
            this.hcaptchaWidgetId = window.hcaptcha.render(holder, {
                sitekey: this.getHCaptchaSiteKey(),
                callback: (token) => {
                    this.captchaToken = token
                    this.captchaAccepted = Boolean(token)
                    this.updateCreateButtonState()
                },
                'expired-callback': () => this.resetCaptcha(),
                'error-callback': () => this.resetCaptcha()
            })
        } catch (error) {
            this.showCaptchaLoadError(holder)
        }
    }

    resetCaptcha() {
        this.captchaToken = ''
        this.captchaAccepted = false
        this.updateCreateButtonState()
    }

    getHCaptchaSiteKey() {
        return window.HCAPTCHA_SITE_KEY || '10000000-ffff-ffff-ffff-000000000001'
    }

    showCaptchaLoadError(holder) {
        holder.textContent = 'CAPTCHA failed to load.'
        holder.style.color = '#ffffff'
        holder.style.font = '700 16px Arial'
    }

    createTermsToggle(cx, cy) {
        this.termsCheckbox = this.add.circle(cx - 270, cy, 18, 0xffffff, 1)
        this.termsCheckbox.setInteractive({ useHandCursor: true })
        this.termsCheckbox.on('pointerup', () => this.toggleTerms())

        const termsText = document.createElement('div')
        termsText.innerHTML = 'I agree to the <span>TERMS OF USE</span> and <span>CLUB PENGUIN RULES</span>. For more<br>information on our Privacy Policy. click here.'
        termsText.style.color = '#ffffff'
        termsText.style.cursor = 'pointer'
        termsText.style.fontFamily = 'Burbank Small, Arial, sans-serif'
        termsText.style.fontSize = '14px'
        termsText.style.fontWeight = '700'
        termsText.style.lineHeight = '18px'
        termsText.style.textAlign = 'left'
        termsText.style.whiteSpace = 'normal'
        termsText.style.width = '520px'
        termsText.querySelectorAll('span').forEach((span) => {
            span.style.color = '#fff200'
        })
        termsText.addEventListener('click', () => this.toggleTerms())

        this.termsText = this.add.dom(cx + 20, cy + 2, termsText)
        this.termsText.setDepth(20)
    }

    toggleTerms() {
        this.termsAccepted = !this.termsAccepted
        this.termsCheckbox.setFillStyle(this.termsAccepted ? 0xe9fbff : 0xffffff)

        if (!this.termsTick) {
            this.termsTick = this.add.text(this.termsCheckbox.x, this.termsCheckbox.y - 1, '', {
                color: '#0078bd',
                fontFamily: 'Arial',
                fontSize: '26px',
                fontStyle: 'bold'
            }).setOrigin(0.5)
        }

        this.termsTick.text = this.termsAccepted ? '\u2713' : ''
        this.updateCreateButtonState()
    }

    drawHintBubble(cx, cy, width, height) {
        const g = this.drawRoundedRect(cx - width / 2, cy - height / 2, width, height, 10, 0xffbf35, 1, 0xf7ae12, 2)
        g.fillStyle(0xffbf35, 1)
        g.fillTriangle(cx - 15, cy + height / 2 - 1, cx + 15, cy + height / 2 - 1, cx, cy + height / 2 + 18)
        g.lineStyle(2, 0xf7ae12, 1)
        g.strokeTriangle(cx - 15, cy + height / 2 - 1, cx + 15, cy + height / 2 - 1, cx, cy + height / 2 + 18)
    }

    drawRoundedRect(x, y, width, height, radius, fillColor, fillAlpha = 1, strokeColor = null, lineWidth = 0) {
        const g = this.add.graphics()
        g.fillStyle(fillColor, fillAlpha)
        g.fillRoundedRect(x, y, width, height, radius)

        if (strokeColor !== null && lineWidth > 0) {
            g.lineStyle(lineWidth, strokeColor, 1)
            g.strokeRoundedRect(x, y, width, height, radius)
        }

        return g
    }

    addGameText(x, y, text, fontSize, color, options = {}) {
        const label = this.add.text(x, y, text, {})
        label.setOrigin(0.5, 0.5)
        label.setStyle({
            align: 'center',
            color: color,
            fontFamily: options.fontFamily || 'Burbank Small',
            fontSize: `${fontSize}px`,
            fontStyle: 'bold',
            stroke: options.stroke || '',
            strokeThickness: options.strokeThickness ?? 2,
            fixedWidth: options.fixedWidth
        })

        return label
    }

    selectColor(color) {
        this.selectedColor = color

        for (const colorDot of this.colorDots) {
            colorDot.dot.setStrokeStyle(colorDot.id === color ? 5 : 3, colorDot.id === color ? 0xffffff : 0x092f4b)
        }

        if (this.penguinPreview) {
            this.penguinPreview.setColor(color)
        }
    }

    getPenguinColors() {
        const colors = this.crumbs.colors || [
            '0x003366', '0x009900', '0xFF3399', '0x333333',
            '0xCC0000', '0xFF6600', '0xFFCC00', '0x660099',
            '0x996600', '0xFF6666', '0x006600', '0x0099CC',
            '0x8AE302', '0x93A0A4', '0x02A797'
        ]

        return colors.slice(0, 16)
    }

    toggleShowPassword() {
        this.showPasswordMode = !this.showPasswordMode

        for (const input of [this.passwordInput, this.passwordRepeatInput]) {
            if (input?.node) {
                input.node.type = this.showPasswordMode ? 'text' : 'password'
                input.node.style.fontFamily = this.showPasswordMode ? 'Burbank Small, Arial' : 'Asterisk'
            }
        }

        this.showPwStateNode.textContent = this.showPasswordMode ? 'ON' : 'OFF'
        this.showPwStateNode.style.color = this.showPasswordMode ? '#8cff42' : '#ff3333'
    }

    updateCreateButtonState() {
        if (!this.createButton || !this.createBtnText) {
            return
        }

        const enabled = Boolean(
            this.usernameInput?.text
            && this.passwordInput?.text
            && this.passwordRepeatInput?.text
            && this.emailInput?.text
            && this.termsAccepted
            && this.captchaAccepted
        )

        const bounds = this.createButtonBounds

        this.createButton.clear()
        this.createButton.fillStyle(enabled ? 0x22ad67 : 0x238ea4, enabled ? 1 : 0.9)
        this.createButton.fillRoundedRect(bounds.x, bounds.y, bounds.width, bounds.height, 7)
        this.createButton.lineStyle(2, enabled ? 0x0c7f5d : 0x137a91, 1)
        this.createButton.strokeRoundedRect(bounds.x, bounds.y, bounds.width, bounds.height, 7)
        this.createBtnText.setColor(enabled ? '#ffffff' : '#d7f8ff')
        this.createBtnText.setStroke(enabled ? '#087f60' : '#207c95', 4)
    }

    async onCreateSubmit() {
        let username = this.usernameInput.text
        let password = this.passwordInput.text
        let passwordRepeat = this.passwordRepeatInput.text
        let email = this.emailInput.text
        let color = this.selectedColor
        let errors = this.validateForm({
            email,
            username,
            password,
            passwordRepeat,
            color,
            terms: this.termsAccepted,
            captcha: this.captchaAccepted
        })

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
                    terms: this.termsAccepted,
                    captcha: this.captchaAccepted,
                    captchaToken: this.captchaToken
                })
            })

            const result = await response.json()

            if (!response.ok || !result.success) {
                throw new Error(this.getRegisterError(result))
            }

            this.interface.hideLoading()
            this.interface.prompt.showWindow(
                `Account created.\nVerify your email before logging in.\nYour temporary name is ${result.displayName || result.username} while ${result.requestedUsername} is reviewed.`,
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

    validateForm({ email, username, password, passwordRepeat, color, terms, captcha }) {
        const errors = []

        if (!username || username.trim() !== username || username.length < 4 || username.length > 12 || !/^[A-Za-z0-9]+(?: [A-Za-z0-9]+)*$/.test(username)) {
            errors.push('Please provide a valid penguin name.')
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.trim() !== email) {
            errors.push('Please provide a valid email address.')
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

        if (!captcha) {
            errors.push('Please complete the CAPTCHA.')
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

        return ['localhost', '127.0.0.1'].includes(window.location.hostname)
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
