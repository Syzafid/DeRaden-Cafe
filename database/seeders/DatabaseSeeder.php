<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Admin De Raden',
            'email' => 'admin@deraden.com',
            'password' => bcrypt('password'), // You can change this later
        ]);

        $this->call([
            ProductSeeder::class,
        ]);
    }
}
