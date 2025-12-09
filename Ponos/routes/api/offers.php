<?php

    use Illuminate\Support\Facades\Route;
    use App\Http\Controllers\OffersController;
    use App\Http\Middleware\CheckTokenUser;

    Route::get('/offers', [OffersController::class, 'getOffers']);
    Route::get('/offer/{id}', [OffersController::class, 'getOffer']);
    Route::put('/offer/{id}', [OffersController::class, 'putOffer'])->middleware(CheckTokenUser::class);
    Route::delete('/offer/{id}', [OffersController::class, 'deleteOffer'])->middleware(CheckTokenUser::class);
    Route::post('/emptyOffer', [OffersController::class, 'addEmptyOffer'])->middleware(CheckTokenUser::class);
    Route::post('/offer', [OffersController::class, 'addOffer'])->middleware(CheckTokenUser::class);