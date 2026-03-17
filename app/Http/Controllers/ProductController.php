<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('Admin/Product/Index', [
            'products' => Product::latest()->get(),
            'categories' => \App\Models\Category::all(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|string|max:255',
            'description' => 'required|string',
            'category' => 'required|string|max:255',
            'is_favorite' => 'boolean',
            'can_hot' => 'boolean',
            'can_cold' => 'boolean',
            'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:10240',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('products', 'public');
            $validated['image'] = '/storage/' . $path;
        }

        $validated['price'] = $this->formatPrice($validated['price']);

        Product::create($validated);

        return redirect()->route('products.index');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Product $product)
    {
        // Handling multipart/form-data with PUT/PATCH in PHP/Laravel can be tricky
        // Often usually sending as POST with _method="PUT" from frontend
        
        $rules = [
            'name' => 'required|string|max:255',
            'price' => 'required|string|max:255',
            'description' => 'required|string',
            'category' => 'required|string|max:255',
            'is_favorite' => 'boolean',
            'can_hot' => 'boolean',
            'can_cold' => 'boolean',
        ];

        if ($request->hasFile('image')) {
             $rules['image'] = 'required|image|mimes:jpeg,png,jpg,gif|max:10240';
        }

        $validated = $request->validate($rules);

        if ($request->hasFile('image')) {
            // Delete old image if it's not a default seed image (optional check)
            // Storage::disk('public')->delete(str_replace('/storage/', '', $product->image));

            $path = $request->file('image')->store('products', 'public');
            $validated['image'] = '/storage/' . $path;
        }

        $validated['price'] = $this->formatPrice($validated['price']);

        $product->update($validated);

        return redirect()->route('products.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        $product->delete();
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
