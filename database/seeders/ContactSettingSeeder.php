<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ContactSettingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('contact_settings')->updateOrInsert(
            ['id' => 1],
            [
                'address' => "Jl. Vetpur Raya III No.4, Tembung, Kec. Percut Sei Tuan, Kabupaten Deli Serdang, Sumatera Utara 20371",
                'hours_weekday' => "Senin - Jumat: 08:00 - 23:00",
                'hours_weekend' => "Sabtu - Minggu: 08:00 - 23:00",
                'whatsapp_number' => "6281234567890",
                'maps_embed_url' => "https://maps.google.com/maps?q=Jl.+Vetpur+Raya+III+No.4,+Tembung,+Kec.+Percut+Sei+Tuan,+Kabupaten+Deli+Serdang,+Sumatera+Utara+20371&t=&z=15&ie=UTF8&iwloc=&output=embed",
                'created_at' => now(),
                'updated_at' => now(),
            ]
        );
    }
}
