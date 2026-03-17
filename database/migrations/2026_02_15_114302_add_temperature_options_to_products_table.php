<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->boolean('can_hot')->default(false)->after('category');
            $table->boolean('can_cold')->default(false)->after('can_hot');
        });

        // Initialize values based on Category
        $products = DB::table('products')->get();
        foreach ($products as $product) {
            $category = $product->category ?? '';
            $can_hot = false;
            $can_cold = false;

            // Simple heuristic to guess defaults
            if (str_contains($category, 'Coffee') || str_contains($category, 'Tea') || str_contains($category, 'Latte') || str_contains($category, 'Espresso')) {
                $can_hot = true;
                $can_cold = true;
            } elseif (str_contains($category, 'Beverage') || str_contains($category, 'Drink') || str_contains($category, 'Mocktail') || str_contains($category, 'Juice')) {
                $can_cold = true;
            } elseif (str_contains($category, 'Food') || str_contains($category, 'Snack') || str_contains($category, 'Dessert') || str_contains($category, 'Pastry')) {
                // Food usually neither, unless soup? Let's assume neither for safety.
            } else {
                // Default fallback: if it sounds like a drink, maybe Cold?
                // Let's check "Non-Coffee"
                if (str_contains($category, 'Non-Coffee')) {
                    $can_hot = true;
                    $can_cold = true;
                }
            }

            // Special case: specific product names
            if (stripos($product->name, 'Ice') !== false || stripos($product->name, 'Es') !== false) {
                $can_cold = true;
                // If it's explicitly "Ice", maybe disable Hot unless it's "Ice/Hot"
                 if (stripos($product->name, 'Hot') === false && stripos($product->name, 'Panas') === false) {
                    $can_hot = false; 
                 }
            }

            DB::table('products')
                ->where('id', $product->id)
                ->update([
                    'can_hot' => $can_hot,
                    'can_cold' => $can_cold
                ]);
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn(['can_hot', 'can_cold']);
        });
    }
};
