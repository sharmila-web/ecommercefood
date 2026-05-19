<?php
// backend/api/wishlist.php
require_once '../config/cors.php';
require_once '../config/db.php';

setCorsHeaders();

$token = getBearerToken();
if (!$token) jsonResponse(['success' => false, 'message' => 'Unauthorized.'], 401);
$payload = verifyToken($token);
if (!$payload) jsonResponse(['success' => false, 'message' => 'Invalid token.'], 401);
$userId = (int)$payload['id'];

$method = $_SERVER['REQUEST_METHOD'];

// GET - fetch user's wishlist
if ($method === 'GET') {
    $db   = getDB();
    $stmt = $db->prepare('SELECT f.*, c.name AS category_name FROM wishlist w JOIN foods f ON w.food_id = f.id JOIN categories c ON f.category_id = c.id WHERE w.user_id = ? ORDER BY w.created_at DESC');
    $stmt->bind_param('i', $userId);
    $stmt->execute();
    $foods = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

    foreach ($foods as &$food) {
        $s = $db->prepare('SELECT tag FROM food_tags WHERE food_id = ?');
        $s->bind_param('i', $food['id']); $s->execute();
        $food['tags'] = array_column($s->get_result()->fetch_all(MYSQLI_ASSOC), 'tag');
    }
    jsonResponse(['success' => true, 'wishlist' => $foods]);
}

// POST - toggle wishlist item
elseif ($method === 'POST') {
    $body   = getRequestBody();
    $foodId = (int)($body['food_id'] ?? 0);
    if (!$foodId) jsonResponse(['success' => false, 'message' => 'food_id required.'], 400);

    $db   = getDB();
    $stmt = $db->prepare('SELECT id FROM wishlist WHERE user_id = ? AND food_id = ?');
    $stmt->bind_param('ii', $userId, $foodId);
    $stmt->execute();

    if ($stmt->get_result()->num_rows > 0) {
        // Remove
        $stmt = $db->prepare('DELETE FROM wishlist WHERE user_id = ? AND food_id = ?');
        $stmt->bind_param('ii', $userId, $foodId);
        $stmt->execute();
        jsonResponse(['success' => true, 'action' => 'removed', 'message' => 'Removed from wishlist.']);
    } else {
        // Add
        $stmt = $db->prepare('INSERT INTO wishlist (user_id, food_id) VALUES (?, ?)');
        $stmt->bind_param('ii', $userId, $foodId);
        $stmt->execute();
        jsonResponse(['success' => true, 'action' => 'added', 'message' => 'Added to wishlist.']);
    }
}

else {
    jsonResponse(['success' => false, 'message' => 'Method not allowed.'], 405);
}
