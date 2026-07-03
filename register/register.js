(function () {
  var form = document.getElementById('penguin-create-form');
  if (!form) return;

  var message = document.createElement('div');
  message.id = 'register-message';
  form.parentNode.insertBefore(message, form);

  var password = document.getElementById('edit-pass');
  var passwordRepeat = document.getElementById('edit-pass-confirm');
  var showPassword = document.getElementById('edit-pass-show');
  if (password && showPassword) {
    function syncPasswordVisibility() {
      var type = showPassword.checked ? 'text' : 'password';
      password.type = type;
      if (passwordRepeat) passwordRepeat.type = type;
      var state = document.querySelector('.sp-val');
      if (state) {
        state.textContent = showPassword.checked ? 'On' : 'Off';
        state.className = 'sp-val ' + (showPassword.checked ? 'on' : 'off');
      }
    }

    syncPasswordVisibility();
    showPassword.addEventListener('change', syncPasswordVisibility);
  }

  function syncFieldLabel(input) {
    var item = input.closest('.form-item');
    if (!item) return;
    item.classList.toggle('is-filled', Boolean(input.value));
  }

  Array.prototype.slice.call(form.querySelectorAll('input.form-text')).forEach(function (input) {
    syncFieldLabel(input);
    input.addEventListener('input', function () {
      syncFieldLabel(input);
    });
    input.addEventListener('focus', function () {
      var item = input.closest('.form-item');
      if (item) item.classList.add('is-focused');
    });
    input.addEventListener('blur', function () {
      var item = input.closest('.form-item');
      if (item) item.classList.remove('is-focused');
      syncFieldLabel(input);
    });
  });

  var colorNames = {
    1: 'blue',
    2: 'green',
    3: 'pink',
    4: 'black',
    5: 'red',
    6: 'orange',
    7: 'yellow',
    8: 'dark-purple',
    9: 'brown',
    10: 'peach',
    11: 'dark-green',
    12: 'light-blue',
    13: 'lime-green',
    15: 'aqua',
    16: 'arctic-white'
  };

  var paperdollWrap = document.getElementById('paperdoll-wrap');
  var paperdoll = document.getElementById('penguin-paper-doll');
  var colorInputs = Array.prototype.slice.call(form.querySelectorAll('input[name="color"]'));

  function selectedColorInput() {
    return form.querySelector('input[name="color"]:checked') || colorInputs[colorInputs.length - 1];
  }

  function syncColorPicker() {
    var selected = selectedColorInput();
    var selectedValue = selected ? Number(selected.value) : 15;

    if (paperdoll) {
      Object.keys(colorNames).forEach(function (value) {
        paperdoll.classList.remove('color-' + value, 'color-' + colorNames[value]);
      });
      paperdoll.classList.add('color-' + selectedValue, 'color-' + (colorNames[selectedValue] || 'aqua'), 'is-ready');
    }

    colorInputs.forEach(function (input, index) {
      var label = form.querySelector('label[for="' + input.id + '"]');
      var value = Number(input.value);
      if (!label) return;

      label.classList.add('item-' + index, 'color-' + (colorNames[value] || value));
      label.classList.toggle('checked', input === selected);
      label.setAttribute('title', label.textContent.trim());
      label.setAttribute('aria-label', label.textContent.trim());
    });
  }

  if (paperdollWrap) {
    paperdollWrap.classList.add('paperdoll-processed');
  }

  colorInputs.forEach(function (input) {
    input.addEventListener('change', syncColorPicker);
  });
  syncColorPicker();

  var submit = document.getElementById('edit-submit');
  var preventer = document.querySelector('#submit-wrapper .preventer');
  if (preventer) preventer.parentNode.removeChild(preventer);

  function termsChecked() {
    var terms = document.getElementById('edit-terms');
    return Boolean(terms && terms.checked);
  }

  function syncTermsState(target) {
    var label = form.querySelector('label[for="' + target.id + '"]');
    label.classList.toggle('checked', target.checked);

    if (target.id == "edit-terms" && submit) {
      submit.classList.toggle('disabled', !target.checked);
      submit.disabled = !target.checked;
    }
  }

  var inputs = [document.getElementById('edit-terms'), document.getElementById('edit-link')];
  inputs.forEach(input => {
    var text = form.querySelector('label[for="' + input.id + '"]');
    input.addEventListener('change', event => syncTermsState(event.target));
    text.addEventListener('click', event => {
      if (event.target && event.target.closest && event.target.closest('a')) return;
      event.preventDefault();
      input.checked = !input.checked;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });
    syncTermsState(input);
  });

  function hcaptchaSiteKey() {
    return window.HCAPTCHA_SITE_KEY || '10000000-ffff-ffff-ffff-000000000001';
  }

  function renderHcaptcha() {
    var container = document.getElementById('hcaptcha-container');
    if (!container || container.dataset.rendered === '1') return;
    if (!window.hcaptcha || !window.hcaptcha.render) return;

    window.hcaptcha.render(container, {
      sitekey: hcaptchaSiteKey()
    });
    container.dataset.rendered = '1';
  }

  function loadHcaptcha() {
    if (window.hcaptcha && window.hcaptcha.render) {
      renderHcaptcha();
      return;
    }

    if (document.querySelector('script[data-register-hcaptcha]')) return;

    var script = document.createElement('script');
    script.src = 'https://js.hcaptcha.com/1/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    script.dataset.registerHcaptcha = 'true';
    script.onload = renderHcaptcha;
    document.head.appendChild(script);
  }

  loadHcaptcha();

  function setMessage(type, text) {
    message.className = 'is-visible ' + (type === 'success' ? 'is-success' : 'is-error');
    message.textContent = text;
  }

  function firstError(result) {
    if (result && result.errors) {
      for (var key in result.errors) {
        if (Object.prototype.hasOwnProperty.call(result.errors, key)) {
          return result.errors[key];
        }
      }
    }
    if (result) {
      for (var field in result) {
        if (field !== 'success' && Object.prototype.hasOwnProperty.call(result, field)) {
          return result[field];
        }
      }
    }
    return (result && result.error) || 'Account creation failed.';
  }

  function apiBaseUrl() {
    if (window.WADDLE_API_URL) return window.WADDLE_API_URL.replace(/\/$/, '');
    return '';
  }

  function goHome() {
    window.location.href = '/';
  }

  var backButton = document.querySelector('.modal-back');
  var closeButton = document.querySelector('.modal-close');
  if (backButton) {
    backButton.setAttribute('role', 'button');
    backButton.setAttribute('tabindex', '0');
    backButton.addEventListener('click', function () {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        goHome();
      }
    });
  }
  if (closeButton) {
    closeButton.setAttribute('role', 'button');
    closeButton.setAttribute('tabindex', '0');
    closeButton.addEventListener('click', goHome);
  }

  var codeInputs = document.querySelectorAll(".code-input");
  codeInputs.forEach((input, index) => {
    input.addEventListener('input', () => {
      input.value = input.value
        .replace(/[^a-z0-9]/gi, '')
        .toUpperCase();

      if (input.value && index < codeInputs.length - 1) {
        codeInputs[index + 1].focus();
      }
    });
    input.addEventListener('keydown', event => {
      if (event.key !== 'Backspace') return;
      input.value = '';
      if (index > 0) {
        codeInputs[index - 1].focus();
      }
      event.preventDefault();
    });
    input.addEventListener('paste', event => {
      event.preventDefault();
      const data = event.clipboardData
        .getData('text/plain')
        .replace(/[^a-z0-9]/gi, '')
        .slice(0, codeInputs.length)
        .toUpperCase();
      [...data].forEach((c, i) => codeInputs[i].value = c);
      codeInputs[Math.min(data.length, codeInputs.length) - 1].focus();
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (form.classList.contains('is-submitting')) return;
    if (!termsChecked()) {
      setMessage('error', 'You need to agree to the Terms of Use first.');
      return;
    }

    var data = new FormData(form);
    var passwordValue = data.get('password') || '';
    var passwordRepeatValue = data.get('passwordRepeat') || '';
    var captchaToken = data.get('h-captcha-response') || '';

    if (passwordValue !== passwordRepeatValue) {
      setMessage('error', 'Passwords do not match.');
      return;
    }

    var payload = {
      username: data.get('username') || '',
      email: data.get('email') || '',
      password: passwordValue,
      'password-repeat': passwordRepeatValue,
      color: Number(data.get('color') || 15),
      code: [...codeInputs].map(i => i.value).join(''),
      link: data.get('link') === '1' ? 'on' : '',
      terms: data.get('terms') === '1' ? 'on' : '',
      'h-captcha-response': captchaToken
    };
    var body = new URLSearchParams();

    Object.keys(payload).forEach(function (key) {
      body.set(key, payload[key]);
    });

    form.classList.add('is-submitting');
    setMessage('info', 'Creating your penguin...');

    fetch(apiBaseUrl() + '/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: body.toString()
    })
      .then(function (response) {
        return response.json().catch(function () { return {}; }).then(function (result) {
          if (!response.ok || !result.success) throw new Error(firstError(result));
          return result;
        });
      })
      .then(function (result) {
        setMessage('success', 'Account created.');
        form.reset();
        if (window.hcaptcha && window.hcaptcha.reset) window.hcaptcha.reset();
        syncColorPicker();
        window.location.href = '/';
      })
      .catch(function (error) {
        setMessage('error', error.message || 'Account creation failed.');
        if (window.hcaptcha && window.hcaptcha.reset) window.hcaptcha.reset();
      })
      .finally(function () {
        form.classList.remove('is-submitting');
      });
  });
}());
