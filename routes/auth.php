<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Public auth routes
Route::get('/login', function () {
    return Inertia::render('Login');
})->middleware('guest')->name('login');

Route::get('/register', function () {
    return Inertia::render('Register');
})->middleware('guest')->name('register');

Route::post('/logout', function () {
    auth()->logout();
    return redirect('/');
})->middleware('auth')->name('logout');
