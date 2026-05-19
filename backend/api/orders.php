<?php
// backend/api/orders.php
require_once '../config/cors.php';
require_once '../config/db.php';

setCorsHeaders();

$token = getBearerToken();
if (!$token) jsonResponse(['success' => false, 'message' => 'Unauthorized.'], 401);
$payload = verifyToken($token);
if (!$payload) jsonResponse(['success' => false, 'message' => 'Invalid token.'], 401);
$userId = (int)$payload['id'];

$method = $_SERVER['REQUEST_METHOD'];

// GET - fetch order history
if ($method === 'GET') {
    $db   = getDB();
    $stmt = $db->prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC');
    $stmt->bind_param('i', $userId);
    $stmt->execute();
    $orders = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

    foreach ($orders as &$order) {
        $s = $db->prepare('SELECT oi.*, f.name, f.image, f.color FROM order_items oi JOIN foods f ON oi.food_id = f.id WHERE oi.order_id = ?');
        $s->bind_param('i', $order['id']); $s->execute();
        $order['items'] = $s->get_result()->fetch_all(MYSQLI_ASSOC);
    }
    jsonResponse(['success' => true, 'orders' => $orders]);
}

// POST - place new order
elseif ($method === 'POST') {
    $body    = getRequestBody();
    $items   = $body['items'] ?? [];
    $address = trim($body['delivery_address'] ?? '');

    if (empty($items)) jsonResponse(['success' => false, 'message' => 'Cart is empty.'], 400);

    $db = getDB();
    $db->begin_transaction();

    try {
        $total = 0;
        $validatedItems = [];
        foreach ($items as $item) {
            $foodId = (int)($item['food_id'] ?? 0);
            $qty    = max(1, (int)($item['quantity'] ?? 1));
            $stmt   = $db->prepare('SELECT id, price FROM foods WHERE id = ? AND is_active = 1');
            $stmt->bind_param('i', $foodId);
            $stmt->execute();
            $food = $stmt->get_result()->fetch_assoc();
            if (!$food) throw new Exception("Food item #$foodId not found.");
            $total += $food['price'] * $qty;
            $validatedItems[] = ['food_id' => $foodId, 'qty' => $qty, 'price' => $food['price']];
        }

        $stmt = $db->prepare('INSERT INTO orders (user_id, total_amount, delivery_address) VALUES (?, ?, ?)');
        $stmt->bind_param('ids', $userId, $total, $address);
        $stmt->execute();
        $orderId = $db->insert_id;

        foreach ($validatedItems as $vi) {
            $stmt = $db->prepare('INSERT INTO order_items (order_id, food_id, quantity, unit_price) VALUES (?, ?, ?, ?)');
            $stmt->bind_param('iiid', $orderId, $vi['food_id'], $vi['qty'], $vi['price']);
            $stmt->execute();
        }

        $db->commit();
        jsonResponse(['success' => true, 'message' => 'Order placed successfully!', 'order_id' => $orderId, 'total' => $total]);
    } catch (Exception $e) {
        $db->rollback();
        jsonResponse(['success' => false, 'message' => $e->getMessage()], 500);
    }
}

else {
    jsonResponse(['success' => false, 'message' => 'Method not allowed.'], 405);
}
