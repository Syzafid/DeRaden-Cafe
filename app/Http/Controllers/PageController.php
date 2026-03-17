<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Hero;
use App\Models\About;
use App\Models\Feature;
use App\Models\Team;
use App\Models\Category;
use App\Models\ContactSetting;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

class PageController extends Controller
{
    /**
     * Homepage — cached queries for Hero, About, Features, Teams, and Featured Products.
     */
    public function home()
    {
        return Inertia::render('Index', [
            'featuredProducts' => Cache::remember('home.featured_products', 3600, fn () =>
                Product::where('is_favorite', true)
                    ->latest()
                    ->get()
            ),
            'hero' => Cache::remember('home.hero', 3600, fn () =>
                Hero::first()
            ),
            'about' => Cache::remember('home.about', 3600, fn () =>
                About::first()
            ),
            'features' => Cache::remember('home.features', 3600, fn () =>
                Feature::all()
            ),
            'teams' => Cache::remember('home.teams', 3600, fn () =>
                Team::all()
            ),
        ]);
    }

    /**
     * Menu page — cached product list with only necessary columns.
     */
    public function menu()
    {
        return Inertia::render('Menu', [
            'products' => Cache::remember('menu.products', 3600, fn () =>
                Product::select('id', 'name', 'price', 'image', 'category', 'description', 'can_hot', 'can_cold')
                    ->get()
            ),
            'categories' => Cache::remember('menu.categories', 3600, fn () =>
                Category::orderBy('order', 'asc')->get()
            ),
            'contactSetting' => Cache::remember('menu.contact', 3600, fn () =>
                ContactSetting::first()
            ),
        ]);
    }

    /**
     * Contact page — cached contact settings.
     */
    public function contact()
    {
        return Inertia::render('Contact', [
            'contactSetting' => Cache::remember('contact.setting', 3600, fn () =>
                ContactSetting::first()
            ),
        ]);
    }
}
