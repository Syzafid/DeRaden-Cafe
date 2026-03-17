<?php

use App\Models\Product;
use App\Models\Hero;
use App\Models\About;
use App\Models\Feature;
use App\Models\Team;
use App\Models\ContactSetting;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\HeroController;
use App\Http\Controllers\AboutController;
use App\Http\Controllers\FeatureController;
use App\Http\Controllers\TeamController;
use App\Http\Controllers\ContactSettingController;



Route::get('/', function () {
    return Inertia::render('Index', [
        'featuredProducts' => Product::where('is_favorite', true)->latest()->get(),
        'hero' => Hero::first(),
        'about' => About::first(),
        'features' => Feature::all(),
        'teams' => Team::all()
    ]);
})->name('home');

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    
    // Admin Product Routes
    Route::resource('products', ProductController::class)->except(['create', 'edit', 'show']);

    // Admin Hero Routes
    Route::get('/hero', [HeroController::class, 'edit'])->name('hero.edit');
    Route::post('/hero', [HeroController::class, 'update'])->name('hero.update');

    // Admin About Routes
    Route::get('/about', [AboutController::class, 'edit'])->name('about.edit');
    Route::post('/about', [AboutController::class, 'update'])->name('about.update');

    // Admin Feature Routes
    Route::resource('features', FeatureController::class)->except(['create', 'edit', 'show']);

    // Admin Team Routes
    Route::resource('teams', TeamController::class)->except(['create', 'edit', 'show']);

    // Admin Contact Routes
    Route::get('/contact-setting', [ContactSettingController::class, 'edit'])->name('contact.edit');
    Route::post('/contact-setting', [ContactSettingController::class, 'update'])->name('contact.update');

    // Admin Category Routes
    Route::resource('categories', \App\Http\Controllers\Admin\CategoryController::class)->except(['create', 'edit', 'show']);
    Route::patch('/categories/{category}/move-up', [\App\Http\Controllers\Admin\CategoryController::class, 'moveUp'])->name('categories.move-up');
    Route::patch('/categories/{category}/move-down', [\App\Http\Controllers\Admin\CategoryController::class, 'moveDown'])->name('categories.move-down');

    // Admin User Management Routes
    Route::resource('users', \App\Http\Controllers\Admin\UserController::class)->except(['create', 'edit', 'show']);
});

// Fallback for Shared Hosting where symlink() is disabled
Route::get('/storage/{path}', function ($path) {
    $filePath = storage_path('app/public/' . $path);

    if (!file_exists($filePath)) {
        abort(404);
    }

    return response()->file($filePath);
})->where('path', '.*');

Route::get('/menu', function () {
    return Inertia::render('Menu', [
        'products' => Product::all(),
        'categories' => \App\Models\Category::orderBy('order', 'asc')->get(),
        'contactSetting' => ContactSetting::first()
    ]);
})->name('menu');

Route::get('/kontak', function () {
    return Inertia::render('Contact', [
        'contactSetting' => ContactSetting::first()
    ]);
})->name('contact');

require __DIR__.'/auth.php';
