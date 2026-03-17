<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return \Inertia\Inertia::render('Admin/Category/Index', [
            'categories' => \App\Models\Category::orderBy('order', 'asc')->get()
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|unique:categories,name|max:255',
        ]);

        $maxOrder = \App\Models\Category::max('order') ?? 0;
        $validated['order'] = $maxOrder + 1;

        \App\Models\Category::create($validated);

        Cache::forget('menu.categories');

        return redirect()->back();
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $category = \App\Models\Category::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:categories,name,' . $category->id,
        ]);

        $category->update($validated);

        Cache::forget('menu.categories');

        return redirect()->back();
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $category = \App\Models\Category::findOrFail($id);
        $category->delete();

        Cache::forget('menu.categories');

        return redirect()->back();
    }

    public function moveUp(\App\Models\Category $category)
    {
        $previousCategory = \App\Models\Category::where('order', '<', $category->order)
            ->orderBy('order', 'desc')
            ->first();

        if ($previousCategory) {
            $tempOrder = $category->order;
            $category->update(['order' => $previousCategory->order]);
            $previousCategory->update(['order' => $tempOrder]);
        }

        Cache::forget('menu.categories');

        return redirect()->back();
    }

    public function moveDown(\App\Models\Category $category)
    {
        $nextCategory = \App\Models\Category::where('order', '>', $category->order)
            ->orderBy('order', 'asc')
            ->first();

        if ($nextCategory) {
            $tempOrder = $category->order;
            $category->update(['order' => $nextCategory->order]);
            $nextCategory->update(['order' => $tempOrder]);
        }

        Cache::forget('menu.categories');

        return redirect()->back();
    }
}
