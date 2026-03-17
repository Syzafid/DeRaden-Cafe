<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            'Coffee',
            'Non-Coffee',
            'Pastry',
            'Main Course',
            'Appetizer',
            'Dessert',
            'Beverage',
            'Snack',
            'Breakfast',
            'Lunch',
            'Dinner',
            'Merchandise',
        ];

        foreach ($categories as $category) {
            \App\Models\Category::firstOrCreate(['name' => $category]);
        }
    }
}
