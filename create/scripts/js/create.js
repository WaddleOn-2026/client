function onSubmit(event) {
    event.preventDefault()

    let request = new XMLHttpRequest()

    request.onreadystatechange = () => handleResponse(request)

    syncPasswordRepeat()

    let formData = new URLSearchParams(new FormData(event.target))

    request.open('POST', '/create/scripts/php/create.php')
    request.send(formData)
}

function handleResponse(request) {
    if (request.readyState !== XMLHttpRequest.DONE || request.status !== 200) {
        return
    }

    let response = parseJsonResponse(request)

    if (!response) {
        return
    }

    updateFeedback(response)

    if (response.success) {
        showSuccess()
    } else {
        if (window.hcaptcha && document.querySelector('.h-captcha iframe')) {
            hcaptcha.reset()
        }
    }
}

function parseJsonResponse(request) {
    try {
        return JSON.parse(request.responseText)
    } catch (error) {
        return null
    }
}

function updateFeedback(feedback) {
    let groups = document.querySelectorAll('.form-group')

    for (let group of groups) {
        setFeedback(group, feedback[group.id.replace('-group', '')])
    }
}

function setFeedback(group, message = null) {
    let input = group.querySelector('input')
    let feedback = group.querySelector('.feedback')

    group.classList.toggle('name-invalid', Boolean(message) && group.id === 'username-group')

    if (input) {
        if (message) {
            input.classList.add('invalid')
        } else {
            input.classList.remove('invalid')
        }
    }

    if (feedback) {
        feedback.innerText = message || ''
    }

    if (group.id === 'username-group' && message) {
        updateUsernameStatus(message, 'invalid')
    }
}

function showSuccess() {
    updateModal(
        'PENGUIN CREATED',
        '<div class="success-panel"><div class="success-badge"></div><p>Your account has been successfully created.</p></div>',
        'Play Now',
        () => window.location.href = '/'
    )
}

function updateModal(title, content, button, onclick) {
    document.getElementById('modal-title').innerHTML = title
    document.getElementById('modal').classList.add('success-layout')
    document.getElementById('modal-content').innerHTML = content

    let modalButton = document.getElementById('modal-button')

    modalButton.innerHTML = button
    modalButton.onclick = onclick

    // Replay fade animation
    let element = document.getElementById('modal')
    element.classList.remove('fade')

    // trigger a DOM reflow
    void element.offsetWidth

    element.classList.add('fade')
}

window.onload = function() {
    document.getElementById('modal-form').addEventListener('submit', onSubmit)
    initColorPicker()
    initPasswordToggle()
    initUsernameStatus()
}

function initUsernameStatus() {
    let username = document.getElementById('username')

    if (!username) {
        return
    }

    username.addEventListener('input', () => {
        let group = document.getElementById('username-group')
        let feedback = group.querySelector('.feedback')

        if (feedback) {
            feedback.innerText = ''
        }

        username.classList.remove('invalid')

        let status = getUsernameStatus(username.value)
        updateUsernameStatus(status)

    })

    updateUsernameStatus(getUsernameStatus(username.value))
}

function getUsernameStatus(username) {
    if (!username) {
        return {
            state: 'idle',
            message: 'Penguin names can only have letters, numbers and spaces.'
        }
    }

    if (username.trim() !== username || /\s{2}/.test(username)) {
        return {
            state: 'invalid',
            message: 'Penguin names can only have letters, numbers and spaces.'
        }
    }

    if (!/^[A-Za-z0-9 ]+$/.test(username)) {
        return {
            state: 'invalid',
            message: 'Penguin names can only have letters, numbers and spaces.'
        }
    }

    if (username.length < 4) {
        return {
            state: 'invalid',
            message: 'Penguin names must be at least 4 characters.'
        }
    }

    if (username.length > 12) {
        return {
            state: 'invalid',
            message: 'Penguin names must not exceed 12 characters.'
        }
    }

    return {
        state: 'valid',
        message: ''
    }
}

function updateUsernameStatus(status, forcedState = null) {
    let group = document.getElementById('username-group')
    let hint = document.getElementById('name-hint')

    if (!group || !hint) {
        return
    }

    let state = forcedState || status.state
    let message = typeof status === 'string' ? status : status.message

    group.classList.toggle('name-valid', state === 'valid')
    group.classList.toggle('name-invalid', state === 'invalid' || state === 'taken')
    hint.classList.toggle('name-hidden', state === 'valid')
    hint.innerText = message || 'Penguin names can only have letters, numbers and spaces.'
}

function initColorPicker() {
    let swatches = document.querySelectorAll('.color-swatch')
    let colorInput = document.getElementById('penguin-color')
    let preview = document.getElementById('penguin-preview')

    for (let swatch of swatches) {
        swatch.addEventListener('click', () => {
            let color = swatch.dataset.color

            for (let other of swatches) {
                other.classList.remove('selected')
            }

            swatch.classList.add('selected')
            colorInput.value = color
            preview.src = `/assets/media/clothing/icon/240/${color}.png`
        })
    }
}

function initPasswordToggle() {
    let toggle = document.getElementById('show-password-toggle')
    let password = document.getElementById('password')

    if (!toggle || !password) {
        return
    }

    let label = toggle.querySelector('span')

    let setVisible = visible => {
        password.type = visible ? 'text' : 'password'

        toggle.setAttribute('aria-pressed', visible ? 'true' : 'false')

        if (label) {
            label.innerText = visible ? 'ON' : 'OFF'
        }
    }

    setVisible(toggle.getAttribute('aria-pressed') === 'true')

    toggle.addEventListener('click', () => {
        setVisible(toggle.getAttribute('aria-pressed') !== 'true')
    })
}

function syncPasswordRepeat() {
    let password = document.getElementById('password')
    let passwordRepeat = document.getElementById('password-repeat')

    if (password && passwordRepeat) {
        passwordRepeat.value = password.value
    }
}
