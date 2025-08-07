<?php

use App\Http\Controllers\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


Route::post("register", [AuthController::class, "register"]);
Route::post("login", [AuthController::class, "login"]);


Route::group([
    "middleware" => ["auth:sanctum"]
], function () {
    Route::get("profile", [AuthController::class, "profile"]);
    Route::post("logout", [AuthController::class, "logout"]);
    Route::apiResource("products", \App\Http\Controllers\ProductController::class);
});
// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');
