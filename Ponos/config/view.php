<?php

return [

    /*
    |--------------------------------------------------------------------------
    | View Storage Paths
    |--------------------------------------------------------------------------
    */
    'paths' => [
        resource_path('views'),
    ],

    /*
    |--------------------------------------------------------------------------
    | Compiled View Path
    |--------------------------------------------------------------------------
    | Si VIEW_COMPILED_PATH n'est pas défini dans .env, on utilise
    | storage/framework/views par défaut.
    */
    'compiled' => env('VIEW_COMPILED_PATH', storage_path('framework/views')),
];