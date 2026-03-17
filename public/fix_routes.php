<?php
// Script to clear Laravel caches on shared hosting
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);
$response = $kernel->handle(
    $request = Illuminate\Http\Request::capture()
);

echo "<h1>Cache Clearing Tool</h1>";

try {
    echo "Running <code>route:clear</code>... ";
    \Illuminate\Support\Facades\Artisan::call('route:clear');
    echo "<span style='color:green'>DONE</span><br>";
    
    echo "Running <code>config:clear</code>... ";
    \Illuminate\Support\Facades\Artisan::call('config:clear');
    echo "<span style='color:green'>DONE</span><br>";

    echo "Running <code>cache:clear</code>... ";
    \Illuminate\Support\Facades\Artisan::call('cache:clear');
    echo "<span style='color:green'>DONE</span><br>";
    
    echo "Running <code>view:clear</code>... ";
    \Illuminate\Support\Facades\Artisan::call('view:clear');
    echo "<span style='color:green'>DONE</span><br>";

    echo "<hr><h3>✅ All Caches Cleared!</h3>";
    echo "The new routes should now be active. <a href='/'>Go back to Home</a>";
} catch (Exception $e) {
    echo "<hr><span style='color:red'>Error: " . $e->getMessage() . "</span>";
}
