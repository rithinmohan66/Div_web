<?php

declare(strict_types=1);

/**
 * Watermark System Configuration
 * PHP 8.3+
 */

return [
    // Paths
    // We assume watermark/ is inside the document root, and upload_document is a sibling.
    'storage_path' => realpath(__DIR__ . '/../upload_document') ?: (__DIR__ . '/../upload_document'),
    'log_file'     => __DIR__ . '/logs/error.log',

    // Watermark Settings
    'watermark' => [
        'font_family' => 'Arial',
        'font_style'  => 'B',
        'font_size'   => 12,
        'r'           => 150,
        'g'           => 150,
        'b'           => 150,
        // Positioning: X and Y coordinates; if 0, then auto-calculated if needed.
        'x'           => 10,
        'y'           => 10,
    ],

    // Timezone
    'timezone' => 'Asia/Kolkata', // Set to preferred local timezone
];
