<?php
    use Illuminate\Support\Facades\Route;

    //Récupère toutes les routes situées dans le dossier routes/api/
    foreach (glob(base_path('routes/api/*.php')) as $file) {
        require $file;
    };