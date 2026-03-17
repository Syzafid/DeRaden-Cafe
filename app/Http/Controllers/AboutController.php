<?php

namespace App\Http\Controllers;

use App\Models\About;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;
use App\Services\ImageService;

class AboutController extends Controller
{
    /**
     * Show the form for editing the about section.
     */
    public function edit()
    {
        $about = About::firstOrCreate(
            ['id' => 1],
            [
                'title' => 'Seni Menikmati Kopi Sejati',
                'content_1' => 'Berawal dari kecintaan kami pada aroma kopi pagi...',
                'button_text' => 'Kunjungi Kami',
                'button_link' => '/kontak'
            ]
        );

        return Inertia::render('Admin/About/Edit', [
            'about' => $about
        ]);
    }

    /**
     * Update the about section.
     */
    public function update(Request $request)
    {
        $about = About::firstOrFail();

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content_1' => 'required|string',
            'content_2' => 'nullable|string',
            'button_text' => 'required|string|max:50',
            'button_link' => 'required|string|max:255',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:10240',
        ]);

        if ($request->hasFile('image')) {
            ImageService::deleteOldImage($about->image);
            $validated['image'] = ImageService::uploadAndOptimize($request->file('image'), 'about', 1200);
        }

        $about->update($validated);

        Cache::forget('home.about');

        return redirect()->back();
    }
}
