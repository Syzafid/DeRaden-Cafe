<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TeamSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('teams')->insert([
            [
                'name' => 'Alexander Coffee',
                'role' => 'Founder & Head Roaster',
                'bio' => 'Berpengalaman lebih dari 15 tahun menjelajahi perkebunan kopi di seluruh dunia.',
                'image' => null,
                'twitter_link' => '#',
                'instagram_link' => '#',
                'linkedin_link' => '#',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Sarah Barista',
                'role' => 'Master Barista',
                'bio' => 'Pemenang kompetisi Latte Art Nasional 2023 dengan sentuhan artistik yang unik.',
                'image' => null,
                'twitter_link' => '#',
                'instagram_link' => '#',
                'linkedin_link' => '#',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Michael Pastry',
                'role' => 'Executive Pastry Chef',
                'bio' => 'Spesialis patisserie Prancis yang menghadirkan pendamping sempurna untuk kopi Anda.',
                'image' => null,
                'twitter_link' => '#',
                'instagram_link' => '#',
                'linkedin_link' => '#',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
