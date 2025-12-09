<?php
    use Illuminate\Support\Facades\Route;
    use Inertia\Inertia;
    use App\Http\Middleware\CheckToken;
    use App\Http\Middleware\CheckTokenAdmin;

Route::get('/', function () {
    return Inertia::render('Home', [
        'appName' => config('app.name', 'Laravel React Tailwind Starter'),
    ]);
});

    //ENTREPRISES
    Route::get('/companies', function () {
        return Inertia::render('CompaniesPage', [
            'appName' => config('app.name', 'Laravel React Tailwind Starter'),
        ]);
    });
    Route::get('/company/{id}', function ($id) {
        return Inertia::render('CompanyPage', [
            'id' => $id,
        ]);
    });

    //OFFRES
    Route::get('/offers', function () {
        return Inertia::render('OffersPage', [
            'appName' => config('app.name', 'Laravel React Tailwind Starter'),
        ]);
    });
    Route::get('/offer/{id}', function ($id) {
        return Inertia::render('OfferPage', [
            'id' => $id,
        ]);
    });

    //PAGES UTILISATEUR
    Route::get('/login', function () {
        return Inertia::render('LoginPage', [
            'appName' => config('app.name', 'Laravel React Tailwind Starter'),
        ]);
    })->middleware(CheckToken::class);
    Route::get('/dashboard', function () {
        return Inertia::render('Profile', [
            'appName' => config('app.name', 'Laravel React Tailwind Starter'),
        ]);
    })->middleware(CheckToken::class);
    Route::get('/admin', function () {
        return Inertia::render('AdminPage', [
            'appName' => config('app.name', 'Laravel React Tailwind Starter'),
        ]);
    })->middleware(CheckToken::class);