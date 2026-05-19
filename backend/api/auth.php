<?php
// backend/api/auth.php
require_once '../config/cors.php';
require_once '../config/db.php';

setCorsHeaders();

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? '';

if ($method === 'POST' && $action === 'register') {
    $body = getRequestBody();
    $name     = trim($body['name'] ?? '');
    $email    = trim($body['email'] ?? '');
    $password = $body['password'] ?? '';

    if (!$name || !$email || !$password) {
        jsonResponse(['success' => false, 'message' => 'Name, email, and password are required.'], 400);
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        jsonResponse(['success' => false, 'message' => 'Invalid email address.'], 400);
    }
    if (strlen($password) < 4) {
        jsonResponse(['success' => false, 'message' => 'Password must be at least 4 characters.'], 400);
    }

    $db = getDB();
    $stmt = $db->prepare('SELECT id FROM users WHERE email = ?');
    $stmt->bind_param('s', $email);
    $stmt->execute();
    if ($stmt->get_result()->num_rows > 0) {
        jsonResponse(['success' => false, 'message' => 'Email already registered.'], 409);
    }

    $hashed = password_hash($password, PASSWORD_BCRYPT);
    $stmt = $db->prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)');
    $stmt->bind_param('sss', $name, $email, $hashed);
    if ($stmt->execute()) {
        $userId = $db->insert_id;
        $token  = generateToken($userId, $email);
        jsonResponse(['success' => true, 'message' => 'Registration successful!', 'token' => $token, 'user' => ['id' => $userId, 'name' => $name, 'email' => $email]]);
    } else {
        jsonResponse(['success' => false, 'message' => 'Registration failed.'], 500);
    }
}

elseif ($method === 'POST' && $action === 'login') {
    $body     = getRequestBody();
    $email    = trim($body['email'] ?? '');
    $password = $body['password'] ?? '';

    if (!$email || !$password) {
        jsonResponse(['success' => false, 'message' => 'Email and password are required.'], 400);
    }

    $db   = getDB();
    $stmt = $db->prepare('SELECT id, name, email, password FROM users WHERE email = ?');
    $stmt->bind_param('s', $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 0) {
        jsonResponse(['success' => false, 'message' => 'Invalid email or password.'], 401);
    }

    $user = $result->fetch_assoc();
    if (!password_verify($password, $user['password'])) {
        jsonResponse(['success' => false, 'message' => 'Invalid email or password.'], 401);
    }

    $token = generateToken($user['id'], $user['email']);
    jsonResponse(['success' => true, 'message' => 'Login successful!', 'token' => $token, 'user' => ['id' => $user['id'], 'name' => $user['name'], 'email' => $user['email']]]);
}

elseif ($method === 'GET' && $action === 'me') {
    $token = getBearerToken();
    if (!$token) jsonResponse(['success' => false, 'message' => 'Unauthorized.'], 401);

    $payload = verifyToken($token);
    if (!$payload) jsonResponse(['success' => false, 'message' => 'Invalid token.'], 401);

    $db   = getDB();
    $stmt = $db->prepare('SELECT id, name, email, created_at FROM users WHERE id = ?');
    $stmt->bind_param('i', $payload['id']);
    $stmt->execute();
    $user = $stmt->get_result()->fetch_assoc();

    if (!$user) jsonResponse(['success' => false, 'message' => 'User not found.'], 404);
    jsonResponse(['success' => true, 'user' => $user]);
}

else {
    jsonResponse(['success' => false, 'message' => 'Invalid endpoint.'], 404);
}
