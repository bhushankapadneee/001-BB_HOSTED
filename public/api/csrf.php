<?php
require __DIR__ . '/_core/bootstrap.php';
if (!isset($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32));
respond(200, ['csrfToken' => $_SESSION['csrf']]);
