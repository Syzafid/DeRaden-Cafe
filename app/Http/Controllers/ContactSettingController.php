<?php

namespace App\Http\Controllers;

use App\Models\ContactSetting;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Cache;

class ContactSettingController extends Controller
{
    /**
     * Show the form for editing the contact settings.
     */
    public function edit()
    {
        $contact = ContactSetting::firstOrCreate(
            ['id' => 1],
            [
                'address' => "Jl. Vetpur Raya III No.4, Tembung, Kec. Percut Sei Tuan, Kabupaten Deli Serdang, Sumatera Utara 20371",
                'hours_weekday' => "Senin - Jumat: 08:00 - 23:00",
                'hours_weekend' => "Sabtu - Minggu: 08:00 - 23:00",
                'whatsapp_number' => "6281234567890",
                'order_whatsapp_number' => "6281234567890",
                'maps_embed_url' => "https://maps.google.com/maps?q=Jl.+Vetpur+Raya+III+No.4,+Tembung,+Kec.+Percut+Sei+Tuan,+Kabupaten+Deli+Serdang,+Sumatera+Utara+20371&t=&z=15&ie=UTF8&iwloc=&output=embed",
            ]
        );

        return Inertia::render('Admin/Contact/Edit', [
            'contact' => $contact
        ]);
    }

    /**
     * Update the contact settings.
     */
    public function update(Request $request)
    {
        $contact = ContactSetting::firstOrFail();

        $validated = $request->validate([
            'address' => 'required|string',
            'hours_weekday' => 'required|string|max:255',
            'hours_weekend' => 'required|string|max:255',
            'whatsapp_number' => 'required|string|max:50',
            'order_whatsapp_number' => 'nullable|string|max:50',
            'maps_embed_url' => 'required|string',
        ]);

        $contact->update($validated);

        Cache::forget('menu.contact');
        Cache::forget('contact.setting');
        Cache::forget('global.contact');

        return redirect()->back();
    }
}
