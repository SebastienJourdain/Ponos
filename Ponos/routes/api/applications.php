<?php

    use Illuminate\Support\Facades\Route;
    use Illuminate\Support\Facades\Storage;
    use App\Http\Controllers\ApplicationsController;
    use App\Http\Middleware\CheckTokenUser;

    Route::get('/applications', [ApplicationsController::class, 'getApplications'])->middleware(CheckTokenUser::class);
    Route::get('/application/{id}', [ApplicationsController::class, 'getApplications'])->middleware(CheckTokenUser::class);
    Route::get('/applicationsWithOffer/{id}', [ApplicationsController::class, 'getApplicationsWithOffer'])->middleware(CheckTokenUser::class);
    Route::put('/application/{id}', [ApplicationsController::class, 'putApplication'])->middleware(CheckTokenUser::class);
    Route::put('/applicationStatus/{id}', [ApplicationsController::class, 'putStatusApplication'])->middleware(CheckTokenUser::class);
    Route::delete('/application/{id}', [ApplicationsController::class, 'deleteApplication'])->middleware(CheckTokenUser::class);
    Route::post('/emptyApplication', [ApplicationsController::class, 'addEmptyApplication'])->middleware(CheckTokenUser::class);
    Route::post('/application', [ApplicationsController::class, 'addApplication'])->middleware(CheckTokenUser::class);

    Route::get('/cv/{path}', function ($path) {
        $path = "public/curriculum_vitaes/" . $path;
        if (!Storage::exists($path))
        {
            return response()->json(["message" => "Fichier non trouvé"], 404);
        }
        return response()->file(storage_path('app/' . $path));
    });