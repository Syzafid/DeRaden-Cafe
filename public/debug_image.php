<?php
// debug_image.php
// Access: http://deraden.my.id/debug_image.php?file=products/filename.jpg

$file = $_GET['file'] ?? null;

if (!$file) {
    die("Please provide a file param. Example: ?file=products/your-image.jpg");
}

// Security: Prevent directory traversal
if (strpos($file, '..') !== false) {
    die("Invalid filename.");
}

// Hardcoded path to storage
$basePath = __DIR__ . '/../storage/app/public/';
$filePath = $basePath . $file;

if (!file_exists($filePath)) {
    die("File not found at: " . $filePath);
}

// Get MIME type
$mime = mime_content_type($filePath);

// Send headers
header('Content-Type: ' . $mime);
header('Content-Length: ' . filesize($filePath));

// Output file
readfile($filePath);
exit;
