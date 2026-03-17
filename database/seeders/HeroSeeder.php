<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class HeroSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('heroes')->insert([
            'title' => 'Rasakan Kehangatan De Raden',
            'subtitle' => 'Nikmati cita rasa kopi Eropa yang autentik dengan sentuhan elegan di setiap tegukan. Tempat terbaik untuk bersantai dan menikmati momen.',
            'background_image' => null, // Will fall back to default assets image in frontend if null
            'button_text' => 'Lihat Menu',
            'button_link' => '/menu',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }
}
