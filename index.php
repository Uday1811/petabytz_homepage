<?php
error_reporting(0); // Production settings

// Geolocation Redirect Logic
$ip = $_SERVER['REMOTE_ADDR'];
$token = '880601f30852d7';
$geo = @file_get_contents("https://ipinfo.io/{$ip}?token={$token}");

if ($geo !== false) {
    $geo = json_decode($geo, true);
    if (isset($geo['country'])) {
        $country_code = $geo['country'];
        if ($country_code == 'US') {
            header("Location: /usa");
            exit;
        } elseif ($country_code == 'CA') {
            header("Location: /canada");
            exit;
        } elseif ($country_code == 'IN') {
            // Stay here
        } else {
            header("Location: /usa");
            exit;
        }
    }
}

include('header.php');
?>

<div id="root"></div>

<?php
include('footer.php');
?>