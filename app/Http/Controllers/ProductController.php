<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;
use App\Services\ImageService;
use App\Http\Requests\StoreProductRequest;
use App\Http\Requests\UpdateProductRequest;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('Admin/Product/Index', [
            'products' => Product::latest()->paginate(10),
            'categories' => \App\Models\Category::all(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreProductRequest $request)
    {
        $validated = $request->validated();

        if ($request->hasFile('image')) {
            $validated['image'] = ImageService::uploadAndOptimize($request->file('image'), 'products', 800);
        }

        $validated['price'] = $this->formatPrice($validated['price']);

        Product::create($validated);

        Cache::forget('home.featured_products');
        Cache::forget('menu.products');

        return redirect()->route('products.index');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateProductRequest $request, Product $product)
    {
        $validated = $request->validated();

        if ($request->hasFile('image')) {
            ImageService::deleteOldImage($product->image);
            $validated['image'] = ImageService::uploadAndOptimize($request->file('image'), 'products', 800);
        }

        $validated['price'] = $this->formatPrice($validated['price']);

        $product->update($validated);

        Cache::forget('home.featured_products');
        Cache::forget('menu.products');

        return redirect()->route('products.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        ImageService::deleteOldImage($product->image);
        $product->delete();

        Cache::forget('home.featured_products');
        Cache::forget('menu.products');

        return redirect()->route('products.index');
    }

    private function formatPrice($price)
    {
        // Remove non-numeric characters
        $numericPrice = preg_replace('/[^0-9]/', '', $price);
        
        if (empty($numericPrice)) {
             return 'Rp 0';
        }

        return 'Rp ' . number_format((float)$numericPrice, 0, ',', '.');
    }
}
