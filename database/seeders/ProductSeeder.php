<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = [
            ['name' => 'Espresso', 'price' => 'Rp 25.000', 'image' => '/images/coffee-espresso.jpg', 'description' => 'Strong and concentrated coffee shot.', 'category' => 'Hot Coffee'],
            ['name' => 'Sanger', 'price' => 'Rp 20.000', 'image' => '/images/coffee-latte.jpg', 'description' => 'Kopi susu khas Aceh yang ditarik (saring), nikmat disajikan panas atau dingin.', 'category' => 'Hot Coffee, Cold Coffee'],
            ['name' => 'Cappuccino', 'price' => 'Rp 35.000', 'image' => '/images/coffee-cappuccino.jpg', 'description' => 'Espresso with steamed milk and foam.', 'category' => 'Hot Coffee, Cold Coffee'],
            ['name' => 'Café Latte', 'price' => 'Rp 32.000', 'image' => '/images/coffee-latte.jpg', 'description' => 'Espresso with steamed milk.', 'category' => 'Hot Coffee, Cold Coffee'],
            ['name' => 'Americano', 'price' => 'Rp 28.000', 'image' => '/images/coffee-americano.jpg', 'description' => 'Espresso with hot/cold water.', 'category' => 'Hot Coffee, Cold Coffee'],
            ['name' => 'Mocha', 'price' => 'Rp 38.000', 'image' => '/images/coffee-mocha.jpg', 'description' => 'Espresso with chocolate and steamed milk.', 'category' => 'Hot Coffee'],
            ['name' => 'Flat White', 'price' => 'Rp 34.000', 'image' => '/images/coffee-flatwhite.jpg', 'description' => 'Espresso with microfoam.', 'category' => 'Hot Coffee'],
            
            // Food Items
            ['name' => 'Cireng Rujak', 'price' => 'Rp 18.000', 'image' => '/images/cireng_rujak.jpg', 'description' => 'Cireng renyah dengan bumbu rujak pedas manis.', 'category' => 'Snack'],
            ['name' => 'French Fries', 'price' => 'Rp 22.000', 'image' => '/images/french_fries.jpg', 'description' => 'Kentang goreng renyah dengan saus sambal dan mayones.', 'category' => 'Snack'],
            ['name' => 'Pisang Goreng Coklat Keju', 'price' => 'Rp 25.000', 'image' => '/images/pisang_goreng_coklat_keju.jpg', 'description' => 'Pisang goreng manis dengan topping coklat dan keju melimpah.', 'category' => 'Snack'],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
