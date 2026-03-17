<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class AboutSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('abouts')->insert([
            'id' => 1,
            'title' => 'Seni Menikmati Kopi Sejati',
            'content_1' => 'Berawal dari kecintaan kami pada aroma kopi pagi, De Raden hadir untuk membawa standar baru dalam menikmati kopi. Kami percaya bahwa setiap cangkir memiliki ceritanya sendiri—dari mana bijinya berasal, bagaimana ia diproses, hingga sampai di tangan Anda.',
            'content_2' => 'Filosofi kami sederhana: menyajikan kopi terbaik dengan ketulusan hati, dalam suasana yang hangat dan menenangkan ala kafe-kafe Eropa klasik.',
            'image' => null,
            'button_text' => 'Kunjungi Kami',
            'button_link' => '/kontak',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }
}
