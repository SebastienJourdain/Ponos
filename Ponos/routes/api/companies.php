<?php

    use Illuminate\Support\Facades\Route;
    use App\Http\Controllers\CompaniesController;
    use App\Http\Middleware\CheckTokenUser;

    Route::get('/companies', [CompaniesController::class, 'getCompanies']);
    Route::get('/company/{id}', [CompaniesController::class, 'getCompany']);
    Route::get('/companyOffers/{id}', [CompaniesController::class, 'getCompanyOffers']);
    Route::put('/company/{id}', [CompaniesController::class, 'putCompany'])->middleware(CheckTokenUser::class);
    Route::delete('/company/{id}', [CompaniesController::class, 'deleteCompany'])->middleware(CheckTokenUser::class);
    Route::post('/emptyCompany', [CompaniesController::class, 'addEmptyCompany'])->middleware(CheckTokenUser::class);
