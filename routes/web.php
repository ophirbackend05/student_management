<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'inventory/dashboard')->name('home');
Route::inertia('dashboard', 'inventory/dashboard')->name('dashboard');

Route::prefix('inventory')->name('inventory.')->group(function () {
    Route::inertia('dashboard', 'inventory/dashboard')->name('dashboard');
    Route::inertia('categories', 'inventory/categories')->name('categories');
    Route::inertia('units-of-measure', 'inventory/units-of-measure')->name('units');
    Route::inertia('products', 'inventory/products')->name('products');
});

require __DIR__.'/settings.php';
