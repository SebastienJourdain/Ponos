<?php
// app/Http/Middleware/EncryptCookies.php
namespace App\Http\Middleware;

use Illuminate\Cookie\Middleware\EncryptCookies as Middleware;

class EncryptCookies extends Middleware
{
    // Cookies NON chiffrés (posés depuis l’API, lus côté web)
    protected $except = [
        'access_token',
    ];
}
