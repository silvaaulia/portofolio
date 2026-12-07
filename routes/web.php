<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('portfolio-grid');
});

Route::view('/mina', 'mina-portfolio');
