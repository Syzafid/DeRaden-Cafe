<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Models\Product;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        $products = Product::where('category', 'like', '%Food%')->get();

        foreach ($products as $product) {
            $categories = array_map('trim', explode(',', $product->category));
            $newCategories = array_filter($categories, function ($category) {
                return $category !== 'Food';
            });
            
            $product->category = implode(', ', $newCategories);
            $product->save();
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Reversing this is difficult as we don't know which products were originally 'Food'.
        // We can leave this empty or attempt to re-add based on names, but for now we'll leave it.
    }
};
