<?php
define('LARAVEL_START', microtime(true));
$autoload = __DIR__.'/../vendor/autoload.php';
if (!file_exists($autoload)) {
    echo "Veuillez exécuter 'composer install' à la racine du projet.";
    exit;
}
require $autoload;
$app = require __DIR__.'/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);
$response = $kernel->handle(
    $request = Illuminate\Http\Request::capture()
)->send();
$kernel->terminate($request, $response);
