<?php
// Load Laravel's autoloader to use helper functions
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);
$response = $kernel->handle(
    $request = Illuminate\Http\Request::capture()
);

echo "<h1>Storage Debugger</h1>";

// 1. Check if public/storage exists (this blocks the route)
$publicStorageLink = __DIR__ . '/storage';
echo "<b>Checking public/storage:</b> ";
if (file_exists($publicStorageLink)) {
    echo "<span style='color:red'>EXISTS! (Type: " . filetype($publicStorageLink) . ")</span><br>";
    echo "⚠️ <b>CRITICAL:</b> You MUST delete the 'storage' folder/file inside 'public_html/public' via File Manager. It is blocking the fallback route.<br>";
} else {
    echo "<span style='color:green'>DOES NOT EXIST (Good, fallback route can work)</span><br>";
}

echo "<hr>";

// 2. Check a common file
$testPath = 'products/example.jpg'; // Change this to a file you know exists
$realPath = storage_path('app/public/' . $testPath);

echo "<b>Looking for:</b> " . $realPath . "<br>";
echo "<b>Exists?</b> " . (file_exists($realPath) ? "<span style='color:green'>YES</span>" : "<span style='color:red'>NO</span>") . "<br>";

echo "<hr>";
echo "<h3>Directory Listing of storage/app/public/products:</h3>";
$dir = storage_path('app/public/products');
if (is_dir($dir)) {
    $files = scandir($dir);
    echo "<ul>";
    foreach ($files as $file) {
        if ($file != '.' && $file != '..') {
            echo "<li>" . $file . "</li>";
        }
    }
    echo "</ul>";
} else {
    echo "Directory not found: $dir";
}
