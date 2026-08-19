<?php
header('Content-Type: text/plain');
header('Access-Control-Allow-Origin: *'); // Allow local development
$ipaddress = 'UNKNOWN';
if (!empty($_SERVER['HTTP_X_REAL_IP'])) {
    $ipaddress = $_SERVER['HTTP_X_REAL_IP'];
} else if (!empty($_SERVER['HTTP_CLIENT_IP'])) {
    $ipaddress = $_SERVER['HTTP_CLIENT_IP'];
} else if (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
    // X-Forwarded-For can be a comma-separated list; the first IP is the client
    $ipList = explode(',', $_SERVER['HTTP_X_FORWARDED_FOR']);
    $ipaddress = trim($ipList[0]);
} else if (!empty($_SERVER['REMOTE_ADDR'])) {
    $ipaddress = $_SERVER['REMOTE_ADDR'];
}
echo $ipaddress;
?>
