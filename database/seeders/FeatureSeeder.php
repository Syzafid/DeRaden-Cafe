<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class FeatureSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('features')->insert([
            [
                'icon' => 'Coffee',
                'title' => 'Biji Kopi Pilihan',
                'description' => 'Kami hanya menggunakan biji kopi arabika terbaik yang dipetik langsung dari petani lokal partner kami.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'icon' => 'Award',
                'title' => 'Barista Berpengalaman',
                'description' => 'Setiap cangkir diracik oleh tangan ahli yang mengerti seni mengekstraksi rasa sempurna.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'icon' => 'Armchair',
                'title' => 'Suasana Nyaman',
                'description' => 'Interior bergaya Eropa klasik yang tenang, cocok untuk bekerja atau sekadar bersantai.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
