<?php
// Enable full error reporting to see the 500 cause
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

echo "<h1>Symlink Debugger</h1>";

// Intelligently guess paths based on standard Laravel structure
// Assuming this file is in /public_html (web root) and laravel is one level up or same level
$target = __DIR__ . '/../storage/app/public'; 
$link = __DIR__ . '/storage';

echo "<b>Current Directory:</b> " . __DIR__ . "<br>";
echo "<b>Target (Source):</b> " . $target . "<br>";
echo "<b>Link (Destination):</b> " . $link . "<br><hr>";

// Check restrictions
if (!function_exists('symlink')) {
    die("<span style='color:red'>Error: symlink() function is DISABLED on this server. Please contact hosting support.</span>");
}

if (file_exists($link)) {
    die("<span style='color:orange'>Warning: The 'storage' link already exists. If images aren't loading, delete the 'public/storage' folder/file via File Manager and try again.</span>");
}

if (!file_exists($target)) {
    die("<span style='color:red'>Error: Target directory does not exist. Check if you uploaded the 'storage' folder correctly.</span>");
}

// Attempt creation
try {
    if (symlink($target, $link)) {
        echo "<span style='color:green'><b>Success!</b> Symlink created. Test your images now.</span>";
    } else {
        echo "<span style='color:red'><b>Failed.</b> symlink() returned false. Check folder permissions.</span>";
        print_r(error_get_last());
    }
} catch (Exception $e) {
    echo "<span style='color:red'><b>Exception:</b> " . $e->getMessage() . "</span>";
}
