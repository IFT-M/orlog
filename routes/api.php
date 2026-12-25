<?php

use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\WatchController;
use Illuminate\Support\Facades\Route;

Route::get('/categories', [WatchController::class, 'categories']);
Route::get('/watches', [WatchController::class, 'index']);
Route::get('/watches/{slug}', [WatchController::class, 'show']);

Route::get('/orders', [OrderController::class, 'index']);
Route::get('/orders/{orderNumber}', [OrderController::class, 'show']);
Route::post('/orders', [OrderController::class, 'store']);
