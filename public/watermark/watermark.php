<?php
require('fpdf/fpdf.php');
require_once 'FPDI-2.3.6/src/autoload.php';
$pdf = new setasign\Fpdi\PDFWatermark();

class WaterMark {
	
	public $wMark1;
	public $wMark2;
	public $pdf = null;
	
	private $wmFs1 = 80;
	private $wmFs2 = 72;
	private $wmFml = "Arial";
	private $filePath = ["./"];
	private $fileName = "error.pdf";
	

	
	public function __construct($filePath,$config = array()){
		
		$this->config($config);
		
		$this->filePath = $this->setFilepath($filePath);
		
		if ( $this->filePath === FALSE ) {
			$this->filePath = "error.pdf";
		}
		$arr =  explode("/",$this->filePath);
		$this->filename = $arr[sizeof($arr) -1];
		$this->wMark1 = $this->getIp();
		$this->wMark2 = date("d-m-Y H:i");
		$this->init();
	}
	
	
	public function init(){
		$this->pdf = new setasign\Fpdi\PDFWatermark();
		
		if ( empty($this->pdf) ) {
			throw new Exception("Inputted PDF file doesn't exist");
		}
		$this->savePdf();
	}
	
	private function _updatePDF() {
	
		$totalPages = $this->_getTotalPages();
	
		for($ctr = 1; $ctr <= $totalPages; $ctr++){
			
			$this->_importPage($ctr);
			
			$this->_watermarkPage($ctr, false);
			
		}
	
	}
	
	private function _getTotalPages() {
		return $this->pdf->setSourceFile($this->filePath);
	}
	
	private function _importPage($page_number) {
		
		$templateId = $this->pdf->importPage($page_number);
		$templateDimension = $this->pdf->getTemplateSize($templateId);
		
		if ( $templateDimension['width'] > $templateDimension['height'] ) {
			$orientation = "L";
		}
		else {
			$orientation = "P";
		}
		
		$this->pdf->addPage($orientation,array($templateDimension['width'],$templateDimension['height']));
		
	}
	
	private function _watermarkPage($page_number) {
		
		$templateId = $this->pdf->importPage($page_number);
		$templateDimension = $this->pdf->getTemplateSize($templateId);
		
				
				$this->pdf->useTemplate($templateId);
				;
				if($templateDimension['width'] < $templateDimension['height']){
					$this->pdf->SetTextColor(255, 87, 87);
					$this->pdf->SetFont('Arial','B',$this->wmFs1);
					$this->pdf->SetAlpha(0.5);
					$this->pdf->SetXY(180,180);
					$this->pdf->Rotate(45);
					$this->pdf->SetXY(50,50);
					$this->pdf->Cell(250,40,$this->wMark1,0,1,'C',0);
					$this->pdf->Rotate(0);
					$this->pdf->SetXY(180,180);
					$this->pdf->Rotate(45);
					$this->pdf->SetXY(50,70);
					$this->pdf->SetFont('Arial','B',$this->wmFs2);
					$this->pdf->Cell(250,40,$this->wMark2,0,1,'C',0);
					 
			 }else if($templateDimension['height'] < 200) {
				
					$this->pdf->SetTextColor(255, 87, 87);
					$this->pdf->SetFont('Arial','B',$this->wmFs1);
					$this->pdf->SetAlpha(0.5);
					$this->pdf->SetXY(180,190);
					$this->pdf->Rotate(45);
					$this->pdf->SetXY(80,20);
					$this->pdf->Cell(250,40,$this->wMark1,0,1,'C',0);
					$this->pdf->Rotate(0);
					$this->pdf->SetXY(180,180);
					$this->pdf->Rotate(45);
					$this->pdf->SetXY(50,70);
					$this->pdf->SetFont('Arial','B',$this->wmFs2);
					$this->pdf->Cell(250,40,$this->wMark2,0,1,'C',0);
				 
			 }else {
				 
					$this->pdf->SetAlpha(0.5);
					$this->pdf->SetFont('Arial','B',$this->wmFs1);
					$this->pdf->SetTextColor(255, 87, 87);
					$this->pdf->SetXY(50,170);
					$this->pdf->Rotate(35);
					$this->pdf->SetXY(35,140);
					$this->pdf->Cell(250,40,$this->wMark1,0,1,'C',0);
					$this->pdf->Rotate(0);
					$this->pdf->SetXY(85,160);
					$this->pdf->Rotate(35);
					$this->pdf->SetXY(35,140);
					$this->pdf->SetFont('Arial','B',$this->wmFs2);
					$this->pdf->Cell(250,40,$this->wMark2,0,1,'C',0);
				}
		
	}
	
	public function setPageRange($startPage=1, $endPage=null) {
		
		$end = $endPage !== null ? $endPage : $this->_getTotalPages();
		
		$this->_specificPages = array();
		
		for ($ctr = $startPage; $ctr <= $end; $ctr++ ) {
			$this->_specificPages[] = $ctr;
		}
		
	}
	
	
	public function setFilepath($fileName){
		
		foreach($this->filePath as $path){
			if(file_exists($path.$fileName)){
				return $path.$fileName;
				break;
			}
		}
		return false;
	}
	
	public function savePdf() {
		$this->_updatePDF();
		$this->pdf->Output("I",$this->filename);
	}
	
	public function getIp(){
			 $ipaddress = '';
		if (isset($_SERVER['HTTP_CLIENT_IP']))
			$ipaddress = $_SERVER['HTTP_CLIENT_IP'];
		else if(isset($_SERVER['HTTP_X_FORWARDED_FOR']))
			$ipaddress = $_SERVER['HTTP_X_FORWARDED_FOR'];
		else if(isset($_SERVER['HTTP_X_FORWARDED']))
			$ipaddress = $_SERVER['HTTP_X_FORWARDED'];
		else if(isset($_SERVER['HTTP_FORWARDED_FOR']))
			$ipaddress = $_SERVER['HTTP_FORWARDED_FOR'];
		else if(isset($_SERVER['HTTP_FORWARDED']))
			$ipaddress = $_SERVER['HTTP_FORWARDED'];
		else if(isset($_SERVER['REMOTE_ADDR']))
			$ipaddress = $_SERVER['REMOTE_ADDR'];
		else
			$ipaddress = 'UNKNOWN';
		return $ipaddress;
	}
	
	public function config($config){
		(isset($config['wm1-font-size'])) ? 
				$this->wmFs1 = $config['wm1-font-size'] : '';
		(isset($config['wm2-font-size'])) ? 
				$this->wmFs2 = $config['wm2-font-size'] : '';
		(isset($config['font-family'])) ? 
				$this->wmFml = $config['font-family'] : '';
		(isset($config['document-folder'])) ? 
				$this->filePath = $config['document-folder'] : '';
	}
}