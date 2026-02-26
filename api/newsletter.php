<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"));

    if (!empty($data->email)) {
        if (filter_var($data->email, FILTER_VALIDATE_EMAIL)) {
            // Here you would typically save to database or send email
            http_response_code(201);
            echo json_encode(array("message" => "Subscription successful.", "email" => $data->email));
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Invalid email format."));
        }
    } else {
        http_response_code(400);
        echo json_encode(array("message" => "Email is required."));
    }
} else {
    http_response_code(405);
    echo json_encode(array("message" => "Method Not Allowed"));
}
?>
