<?php
// backend/config/cors.php

function setCorsHeaders() {
    header('Access-Control-Allow-Origin: http://localhost:3000');
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
    header('Content-Type: application/json; charset=utf-8');

    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(200);
        exit();
    }
}

function jsonResponse($data, $code = 200) {
    http_response_code($code);
    echo json_encode($data);
    exit();
}

function getRequestBody() {
    return json_decode(file_get_contents('php://input'), true) ?? [];
}

function getBearerToken() {
    $headers = getallheaders();
    if (isset($headers['Authorization'])) {
        if (preg_match('/Bearer\s(\S+)/', $headers['Authorization'], $matches)) {
            return $matches[1];
        }
    }
    return null;
}

function verifyToken($token) {
    // Simple token: base64(userId:email:timestamp)
    $decoded = base64_decode($token);
    $parts = explode(':', $decoded);
    if (count($parts) !== 3) return null;
    return ['id' => $parts[0], 'email' => $parts[1]];
}

function generateToken($userId, $email) {
    return base64_encode($userId . ':' . $email . ':' . time());
}
