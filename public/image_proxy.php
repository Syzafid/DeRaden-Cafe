<?php
// image_proxy.php
// Serves files from ../storage/app/public/ mostly invisibly

$file = $_GET['file'] ?? null;

if (!$file) {
    http_response_code(404);
    die("File not specificed.");
}

// Security: Prevent directory traversal
if (strpos($file, '..') !== false) {
    http_response_code(403);
    die("Invalid filename.");
}

// Hardcoded path to storage (Relative to public folder)
$basePath = __DIR__ . '/../storage/app/public/';
$filePath = $basePath . $file;

if (!file_exists($filePath)) {
    http_response_code(404);
    die("File not found.");
}

// Get MIME type based on extension
$ext = strtolower(pathinfo($filePath, PATHINFO_EXTENSION));
$section = 'image/';
// Basic mime mapping
$mimes = [
    'jpg'  => 'image/jpeg',
    'jpeg' => 'image/jpeg',
    'png'  => 'image/png',
    'gif'  => 'image/gif',
    'webp' => 'image/webp',
    'svg'  => 'image/svg+xml',
    'css'  => 'text/css',
    'js'   => 'text/javascript',
];

$contentType = $mimes[$ext] ?? mime_content_type($filePath);

// Send headers
header('Content-Type: ' . $contentType);
header('Content-Length: ' . filesize($filePath));
// Cache for 30 days
header('Cache-Control: public, max-age=2592000');

// Output file
readfile($filePath);
exit;
