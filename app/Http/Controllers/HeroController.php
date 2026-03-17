<?php

namespace App\Http\Controllers;

use App\Models\Hero;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;
use App\Services\ImageService;

class HeroController extends Controller
{
    /**
     * Show the form for editing the hero section.
     */
    public function edit()
    {
        // Get the first hero record or create default if not exists
        $hero = Hero::firstOrCreate(
            ['id' => 1],
            [
                'title' => 'Rasakan Kehangatan De Raden', 
                'subtitle' => 'Default subtitle',
                'button_text' => 'Lihat Menu',
                'button_link' => '/menu'
            ]
        );

        return Inertia::render('Admin/Hero/Edit', [
            'hero' => $hero
        ]);
    }

    /**
     * Update the hero section.
     */
    public function update(Request $request)
    {
        $hero = Hero::firstOrFail();

        $rules = [
            'title' => 'required|string|max:255',
            'subtitle' => 'nullable|string',
            'button_text' => 'required|string|max:50',
            'button_link' => 'required|string|max:255',
            'background_image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:10240',
        ];

        $validated = $request->validate($rules);

        if ($request->hasFile('background_image')) {
            ImageService::deleteOldImage($hero->background_image);
            $validated['background_image'] = ImageService::uploadAndOptimize($request->file('background_image'), 'hero', 1920);
        }

        $hero->update($validated);

        Cache::forget('home.hero');

        return redirect()->back();
    }
}
