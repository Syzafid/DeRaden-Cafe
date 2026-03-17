<?php

namespace App\Services;

use Illuminate\Support\Facades\Storage;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class ImageService
{
    /**
     * Upload and optimize an image.
     *
     * @param \Illuminate\Http\UploadedFile $file The uploaded file
     * @param string $path The storage path (e.g. 'hero', 'products')
     * @param int $maxWidth The maximum width to resize to
     * @param int $quality The WebP compression quality
     * @return string The relative public path of the stored WebP image
     */
    public static function uploadAndOptimize($file, $path, $maxWidth = 1200, $quality = 80)
    {
        $manager = new ImageManager(new Driver());
        
        // Read image
        $image = $manager->read($file);
        
        // Resize if width is larger than max width, keeping aspect ratio
        if ($image->width() > $maxWidth) {
            $image->scale(width: $maxWidth);
        }
        
        // Convert to webp
        $encoded = $image->toWebp(quality: $quality);
        
        // Generate a unique filename and relative path
        $filename = uniqid('img_') . '_' . time() . '.webp';
        $fullPath = $path . '/' . $filename;
        
        // Store in public disk
        Storage::disk('public')->put($fullPath, $encoded->toString());
        
        return '/storage/' . $fullPath;
    }

    /**
     * Delete an old image from storage if it exists and is not a default/placeholder image.
     *
     * @param string|null $oldImagePath Built-in path string
     * @return void
     */
    public static function deleteOldImage($oldImagePath)
    {
        if (!$oldImagePath) return;

        // Don't delete placeholder or random unsplash image URLs
        if (str_starts_with($oldImagePath, 'http') || str_contains($oldImagePath, 'placeholder')) {
            return;
        }

        $relativePath = str_replace('/storage/', '', $oldImagePath);
        
        if (Storage::disk('public')->exists($relativePath)) {
            Storage::disk('public')->delete($relativePath);
        }
    }
}
