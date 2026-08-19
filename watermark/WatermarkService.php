<?php

declare(strict_types=1);

namespace Watermark;

use Exception;
use setasign\Fpdi\Fpdi;
use setasign\Fpdi\PdfParser\CrossReference\CrossReferenceException;
use setasign\Fpdi\PdfParser\Filter\FilterException;
use setasign\Fpdi\PdfParser\PdfParserException;
use setasign\Fpdi\PdfParser\Type\PdfTypeException;
use setasign\Fpdi\PdfReader\PdfReaderException;
use InvalidArgumentException;

/**
 * Watermark Service
 * Handles IP tracking and placing the watermark in a secure OOP structure.
 */
class WatermarkService
{
    private string $clientIp;
    private string $currentDateTime;
    private Fpdi $pdf;
    private string $sourcePath;

    /**
     * @param array<string, mixed> $config
     * @param string $sourcePathsBase Usually the real path of the `upload_document` dir
     */
    public function __construct(
        private readonly array $config,
        private readonly string $sourcePathsBase
    ) {
        $this->detectClientIp();
        
        $tz = $this->config['timezone'] ?? 'UTC';
        date_default_timezone_set($tz);
        $this->currentDateTime = date('d-m-Y H:i');
        
        $this->pdf = new Fpdi();
    }

    /**
     * Detects the real client IP address safely.
     */
    private function detectClientIp(): void
    {
        $ip = 'UNKNOWN';
        if (!empty($_SERVER['HTTP_CLIENT_IP'])) {
            $ip = $_SERVER['HTTP_CLIENT_IP'];
        } elseif (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
            $ip = $_SERVER['HTTP_X_FORWARDED_FOR'];
        } elseif (!empty($_SERVER['REMOTE_ADDR'])) {
            $ip = $_SERVER['REMOTE_ADDR'];
        }
        
        // Ensure IP is somewhat sane
        $this->clientIp = filter_var($ip, FILTER_VALIDATE_IP) !== false ? $ip : 'UNKNOWN';
    }

    /**
     * Set the target file by sanitizing it to prevent path traversal and arbitrary access.
     */
    public function setTargetFile(string $filename): void
    {
        if (empty($filename)) {
            throw new InvalidArgumentException("Filename cannot be empty.");
        }

        // Extremely strict validation: no directory separators, no dot-dot
        if (str_contains($filename, '/') || str_contains($filename, '\\') || str_contains($filename, '..')) {
            throw new InvalidArgumentException("Invalid filename provided.");
        }

        $fullPath = $this->sourcePathsBase . DIRECTORY_SEPARATOR . $filename;
        $realPath = realpath($fullPath);

        if ($realPath === false || !file_exists($realPath)) {
            throw new Exception("File does not exist: {$filename}");
        }

        // Ensure that the real path actually starts with our base to prevent traversal
        if (!str_starts_with($realPath, $this->sourcePathsBase)) {
            throw new Exception("Security Error: Path traversal attempt.");
        }

        $this->sourcePath = $realPath;
    }

    /**
     * Render and output the inline PDF.
     * Throws Exception on any PDF modification error.
     */
    public function renderAndOutput(string $filename): void
    {
        try {
            $pageCount = $this->pdf->setSourceFile($this->sourcePath);
            
            for ($pageNo = 1; $pageNo <= $pageCount; $pageNo++) {
                $this->processPage($pageNo);
            }
            
            $this->pdf->Output('I', $filename);
        } catch (PdfParserException | CrossReferenceException | FilterException | PdfTypeException | PdfReaderException $e) {
            throw new Exception("Failed to process the PDF: " . $e->getMessage(), 0, $e);
        }
    }

    /**
     * Processes a single page to add a watermark.
     */
    private function processPage(int $pageNo): void
    {
        $templateId = $this->pdf->importPage($pageNo);
        $size = $this->pdf->getTemplateSize($templateId);
        
        $orientation = $size['width'] > $size['height'] ? 'L' : 'P';
        $this->pdf->AddPage($orientation, [$size['width'], $size['height']]);
        
        $this->pdf->useTemplate($templateId);
        
        // Watermark Config
        $wmConf = $this->config['watermark'];
        $this->pdf->SetFont($wmConf['font_family'] ?? 'Arial', $wmConf['font_style'] ?? 'B', $wmConf['font_size'] ?? 12);
        
        // FPDI natively doesn't support Alpha transparency output natively unless wrapped, 
        // we specify color text as close requested.
        $this->pdf->SetTextColor($wmConf['r'] ?? 150, $wmConf['g'] ?? 150, $wmConf['b'] ?? 150);
        
        $text = "IP: {$this->clientIp} | Date: {$this->currentDateTime}";
        
        // Fallback positioning
        $x = $wmConf['x'] ?? 10;
        $y = $wmConf['y'] ?? 10;
        $this->pdf->SetXY((float) $x, (float) $y);
        $this->pdf->Cell(0, 10, $text, 0, 0, 'C');
    }
}
