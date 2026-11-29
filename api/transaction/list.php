<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit;

require_once '../../config/db.php';

$userId = requireAuth();
$pdo    = getDbConnection();

$conditions = ['t.user_id = ?'];
$params = [$userId];

foreach (['type', 'payment_method'] as $field) {
    if (isset($_GET[$field]) && $_GET[$field] !== '') {
        $conditions[] = "t.$field = ?";
        $params[] = $_GET[$field];
    }
}

if (isset($_GET['category_id']) && filter_var($_GET['category_id'], FILTER_VALIDATE_INT) !== false) {
    $conditions[] = 't.category_id = ?';
    $params[] = (int)$_GET['category_id'];
}
$minAmount = null;
$maxAmount = null;

if (isset($_GET['min_amount']) && $_GET['min_amount'] !== '') {
    $minAmount = filter_var($_GET['min_amount'], FILTER_VALIDATE_FLOAT);

    if ($minAmount === false || !is_finite((float)$minAmount) || $minAmount < 0) {
        jsonResponse(['success' => false, 'message' => 'Số tiền tối thiểu không hợp lệ'], 400);
    }
}

if (isset($_GET['max_amount']) && $_GET['max_amount'] !== '') {
    $maxAmount = filter_var($_GET['max_amount'], FILTER_VALIDATE_FLOAT);

    if ($maxAmount === false || !is_finite((float)$maxAmount) || $maxAmount < 0) {
        jsonResponse(['success' => false, 'message' => 'Số tiền tối đa không hợp lệ'], 400);
    }
}

if ($minAmount !== null && $maxAmount !== null && $minAmount > $maxAmount) {
    jsonResponse(['success' => false, 'message' => 'Số tiền tối thiểu không được lớn hơn số tiền tối đa'], 400);
}

if ($minAmount !== null) {
    $conditions[] = 't.amount >= ?';
    $params[] = $minAmount;
}

if ($maxAmount !== null) {
    $conditions[] = 't.amount <= ?';
    $params[] = $maxAmount;
}
if (!empty($_GET['from_date'])) {
    $conditions[] = 't.transaction_date >= ?';
    $params[] = $_GET['from_date'];
}
if (!empty($_GET['to_date'])) {
    $conditions[] = 't.transaction_date <= ?';
    $params[] = $_GET['to_date'];
}
if (!empty($_GET['month']) && !empty($_GET['year'])) {
    $conditions[] = 'MONTH(t.transaction_date) = ? AND YEAR(t.transaction_date) = ?';
    $params[] = (int)$_GET['month'];
    $params[] = (int)$_GET['year'];
}
if (!empty($_GET['search'])) {
    $conditions[] = '(t.note LIKE ? OR c.name LIKE ?)';
    $search = '%' . $_GET['search'] . '%';
    $params[] = $search;
    $params[] = $search;
}

$where = implode(' AND ', $conditions);
$page = max(1, (int)($_GET['page'] ?? 1));
$limit = min(100, max(1, (int)($_GET['limit'] ?? 20)));
$offset = ($page - 1) * $limit;

$countStmt = $pdo->prepare("SELECT COUNT(*) FROM transactions t JOIN categories c ON c.id = t.category_id WHERE $where");
$countStmt->execute($params);
$totalRecords = (int)$countStmt->fetchColumn();

try {
    $listStmt = $pdo->prepare(
        "SELECT t.id, t.type, t.category_id, t.amount, t.transaction_date, t.payment_method, t.note,
                t.latitude, t.longitude, t.location_name,
                c.name AS category_name, c.icon, c.color
         FROM transactions t
         JOIN categories c ON c.id = t.category_id
         WHERE $where
         ORDER BY t.transaction_date DESC, t.id DESC
         LIMIT $limit OFFSET $offset"
    );
    $listStmt->execute($params);
    $transactions = $listStmt->fetchAll();
} catch (Throwable $e) {
    // Fallback cho DB chưa có cột latitude/longitude/location_name
    $listStmt = $pdo->prepare(
        "SELECT t.id, t.type, t.category_id, t.amount, t.transaction_date, t.payment_method, t.note,
                c.name AS category_name, c.icon, c.color
         FROM transactions t
         JOIN categories c ON c.id = t.category_id
         WHERE $where
         ORDER BY t.transaction_date DESC, t.id DESC
         LIMIT $limit OFFSET $offset"
    );
    $listStmt->execute($params);
    $transactions = $listStmt->fetchAll();
}

$totalsStmt = $pdo->prepare(
    "SELECT
        COALESCE(SUM(CASE WHEN t.type = 'income' THEN t.amount ELSE 0 END), 0) AS total_income,
        COALESCE(SUM(CASE WHEN t.type = 'expense' THEN t.amount ELSE 0 END), 0) AS total_expense
     FROM transactions t
     JOIN categories c ON c.id = t.category_id
     WHERE $where"
);
$totalsStmt->execute($params);
$totals = $totalsStmt->fetch();

jsonResponse([
    'success' => true,
    'data' => [
        'transactions' => $transactions,
        'pagination' => [
            'page' => $page,
            'limit' => $limit,
            'total_records' => $totalRecords,
            'total_pages' => (int)ceil($totalRecords / $limit)
        ],
        'summary' => [
            'total_income' => (float)$totals['total_income'],
            'total_expense' => (float)$totals['total_expense'],
            'net_balance' => (float)$totals['total_income'] - (float)$totals['total_expense']
        ]
    ]
]);
