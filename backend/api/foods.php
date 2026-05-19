<?php
// backend/api/foods.php
require_once '../config/cors.php';
require_once '../config/db.php';

setCorsHeaders();

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? 'list';
$id     = (int)($_GET['id'] ?? 0);

// GET /api/foods.php?action=list  (optionally ?category=Indian&search=pizza)
if ($method === 'GET' && $action === 'list') {
    $db       = getDB();
    $category = $_GET['category'] ?? '';
    $search   = $_GET['search'] ?? '';

    $sql = 'SELECT f.*, c.name AS category_name, c.icon AS category_icon
            FROM foods f
            JOIN categories c ON f.category_id = c.id
            WHERE f.is_active = 1';
    $params = [];
    $types  = '';

    if ($category && $category !== 'All') {
        $sql    .= ' AND c.name = ?';
        $types  .= 's';
        $params[] = $category;
    }
    if ($search) {
        $like     = "%$search%";
        $sql     .= ' AND f.name LIKE ?';
        $types   .= 's';
        $params[] = $like;
    }
    $sql .= ' ORDER BY f.id ASC';

    $stmt = $db->prepare($sql);
    if ($params) $stmt->bind_param($types, ...$params);
    $stmt->execute();
    $foods = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

    foreach ($foods as &$food) {
        // tags
        $s = $db->prepare('SELECT tag FROM food_tags WHERE food_id = ?');
        $s->bind_param('i', $food['id']);
        $s->execute();
        $food['tags'] = array_column($s->get_result()->fetch_all(MYSQLI_ASSOC), 'tag');
    }
    jsonResponse(['success' => true, 'foods' => $foods]);
}

// GET /api/foods.php?action=detail&id=1
elseif ($method === 'GET' && $action === 'detail' && $id) {
    $db   = getDB();
    $stmt = $db->prepare('SELECT f.*, c.name AS category_name FROM foods f JOIN categories c ON f.category_id = c.id WHERE f.id = ? AND f.is_active = 1');
    $stmt->bind_param('i', $id);
    $stmt->execute();
    $food = $stmt->get_result()->fetch_assoc();

    if (!$food) jsonResponse(['success' => false, 'message' => 'Food not found.'], 404);

    // tags
    $s = $db->prepare('SELECT tag FROM food_tags WHERE food_id = ?');
    $s->bind_param('i', $id); $s->execute();
    $food['tags'] = array_column($s->get_result()->fetch_all(MYSQLI_ASSOC), 'tag');

    // ingredients
    $s = $db->prepare('SELECT ingredient FROM food_ingredients WHERE food_id = ?');
    $s->bind_param('i', $id); $s->execute();
    $food['ingredients'] = array_column($s->get_result()->fetch_all(MYSQLI_ASSOC), 'ingredient');

    // recipe steps
    $s = $db->prepare('SELECT step_number, title, description, time_required FROM recipe_steps WHERE food_id = ? ORDER BY step_number ASC');
    $s->bind_param('i', $id); $s->execute();
    $food['recipe'] = $s->get_result()->fetch_all(MYSQLI_ASSOC);

    jsonResponse(['success' => true, 'food' => $food]);
}

// GET /api/foods.php?action=categories
elseif ($method === 'GET' && $action === 'categories') {
    $db   = getDB();
    $result = $db->query('SELECT * FROM categories ORDER BY id ASC');
    jsonResponse(['success' => true, 'categories' => $result->fetch_all(MYSQLI_ASSOC)]);
}

else {
    jsonResponse(['success' => false, 'message' => 'Invalid endpoint.'], 404);
}
