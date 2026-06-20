(function () {
  var form = document.getElementById('forgot-password-form');
  if (!form) return;

  var message = document.getElementById('forgot-message');
  var email = document.getElementById('forgot-email');

  function syncFieldLabel(input) {
    var item = input.closest('.form-item');
    if (!item) return;
    item.classList.toggle('is-filled', Boolean(input.value));
  }

  if (email) {
    syncFieldLabel(email);
    email.addEventListener('input', function () {
      syncFieldLabel(email);
    });
    email.addEventListener('focus', function () {
      var item = email.closest('.form-item');
      if (item) item.classList.add('is-focused');
    });
    email.addEventListener('blur', function () {
      var item = email.closest('.form-item');
      if (item) item.classList.remove('is-focused');
      syncFieldLabel(email);
    });
  }

  function apiBaseUrl() {
    if (window.WADDLE_API_URL) return window.WADDLE_API_URL.replace(/\/$/, '');
    return '';
  }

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

    if (document.querySelector('script[data-forgot-hcaptcha]')) return;

    var script = document.createElement('script');
    script.src = 'https://js.hcaptcha.com/1/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    script.dataset.forgotHcaptcha = 'true';
    script.onload = renderHcaptcha;
    document.head.appendChild(script);
  }

  function setMessage(type, text) {
    if (!message) return;
    message.className = 'forgot-message is-visible is-' + type;
    message.textContent = text;
  }

  function firstError(result) {
    if (result && result.errors) {
      for (var key in result.errors) {
        if (Object.prototype.hasOwnProperty.call(result.errors, key)) return result.errors[key];
      }
    }

    return (result && (result.error || result.message)) || 'Password reset email could not be sent.';
  }

  function goHome() {
    window.location.href = '/';
  }

  var backButton = document.querySelector('.modal-back');
  var closeButton = document.querySelector('.modal-close');

  if (backButton) {
    backButton.addEventListener('click', function () {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        goHome();
      }
    });
  }

  if (closeButton) {
    closeButton.addEventListener('click', goHome);
  }

  loadHcaptcha();

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (form.classList.contains('is-submitting')) return;

    var emailValue = email ? email.value.trim() : '';
    var captchaToken = new FormData(form).get('h-captcha-response') || '';

    if (!emailValue || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      setMessage('error', 'Please enter a valid email address.');
      return;
    }

    var body = new URLSearchParams();
    body.set('email', emailValue);
    body.set('h-captcha-response', captchaToken);

    form.classList.add('is-submitting');
    setMessage('info', 'Sending password reset email...');

    fetch(apiBaseUrl() + form.getAttribute('action'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: body.toString()
    })
      .then(function (response) {
        return response.json().catch(function () { return {}; }).then(function (result) {
          if (!response.ok || result.success === false) throw new Error(firstError(result));
          return result;
        });
      })
      .then(function () {
        setMessage('success', 'If that email is registered, a reset link has been sent.');
        form.reset();
        if (window.hcaptcha && window.hcaptcha.reset) window.hcaptcha.reset();
      })
      .catch(function (error) {
        setMessage('error', error.message || 'Password reset email could not be sent.');
        if (window.hcaptcha && window.hcaptcha.reset) window.hcaptcha.reset();
      })
      .finally(function () {
        form.classList.remove('is-submitting');
      });
  });
}());
