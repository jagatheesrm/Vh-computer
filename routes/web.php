<?php

use Illuminate\Support\Facades\Route;

route::get('/{any?}', function () {
    return view('app');
})->where('any', '^(?!api|storage-link).*$');

Route::get('/storage-link', function () {
    $target = storage_path('app/public');
    $link = public_path('storage');
    
    if (file_exists($link)) {
        return 'Storage link already exists.';
    }

    symlink($target, $link);
    return 'Storage link created successfully.';
});
