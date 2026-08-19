<?php
date_default_timezone_set('Asia/Kolkata');
require_once('watermark.php');

$config= [
'wm1-font-size'=>80,
'wm2-font-size'=>50,
'font-family'=>"Arial",
'document-folder'=>[
	"../pdf/links/",
		
	
	]
];

$file = $_GET['show'].".pdf";
new WaterMark($file,$config);








?> 

