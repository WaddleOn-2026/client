<?php

    include 'Database.php';
    include 'Security.php';
    include 'Validator.php';

    $hcaptchaSecret = getenv('HCAPTCHA_SECRET') ?: '0x0000000000000000000000000000000000000000';

    error_reporting(0);

    securityRejectBadOrigin(array('username' => 'Forbidden.'));

    if (!securityRateLimit('create-account', 5, 600)) {
        http_response_code(429);
        die(json_encode(array('username' => 'Please wait before trying again.')));
    }

    $v = new Validator();

    $username = $v->name('username', 'Username')
        ->required()
        ->trim()
        ->pattern('/[^A-Za-z0-9 ]/')
        ->string()
        ->length(4, 12)
        ->getField();

    $email = $v->name('email', 'Email Address')
        ->required()
        ->trim()
        ->email()
        ->length(3, 254)
        ->getField();

    $color = $v->name('color', 'Penguin Color')
        ->required()
        ->integer()
        ->range(1, 16)
        ->getField();

    $password = $v->name('password', 'Password')
        ->required()
        ->trim()
        ->pattern($v::PASSWORD_PATTERN)
        ->length(8, 60)
        ->getField();

    $v->name('password-repeat', 'Repeat Password')
        ->required()
        ->trim()
        ->pattern($v::PASSWORD_PATTERN)
        ->length(8, 60)
        ->equals('password', 'Password');

    $v->name('terms', 'Terms')
        ->accepted();

    $v->name('h-captcha-response', 'Captcha')
        ->hcaptcha($hcaptchaSecret);

    if ($v->isFailure()) {
        die($v->getErrors());
    }

    $db = new Database();
    $db->insertUser($username, $email, $password, $color);

?>
