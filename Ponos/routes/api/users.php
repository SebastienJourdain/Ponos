<?php

    use Illuminate\Support\Facades\Route;
    use App\Http\Controllers\UsersController;
    use App\Http\Middleware\CheckTokenUser;
    use App\Http\Middleware\CheckTokenAdmin;
    use Illuminate\Http\Request;


    Route::post('/login', [UsersController::class, 'logUser']);
    Route::post('/register', [UsersController::class, 'regUser']);
    Route::post('/emptyUser', [UsersController::class, 'addEmptyUser'])->middleware(CheckTokenUser::class);
    Route::post('/disconnect', function (Request $request) {
        return response()->json(["message" => "OK"], 200)->withoutCookie("access_token");
    });

    Route::delete('/user/{id}', [UsersController::class, 'deleteUser'])->middleware(CheckTokenUser::class);
    
    Route::put('/user/{id}', [UsersController::class, 'putUser'])->middleware(CheckTokenUser::class);

    Route::get('/user', [UsersController::class, 'getUser'])->middleware(CheckTokenUser::class);
    Route::get('/users', [UsersController::class, 'getUsers'])->middleware(CheckTokenAdmin::class);
    Route::get('/isAuth', function (Request $request) {
        if ($request->cookies->has('access_token'))
        {
            return response()->json(["message" => "OK"], 200);
        }
        else return response()->json(["message" => "KO"], 400);
    });