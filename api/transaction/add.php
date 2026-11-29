<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit;

require_once '../../config/db.php';

$userId = requireAuth();

$data = getJsonInput();
$type = $data['type'] ?? '';
$categoryId = filter_var($data['category_id'] ?? null, FILTER_VALIDATE_INT);
$amount = $data['amount'] ?? null;
$date = $data['transaction_date'] ?? '';
$paymentMethod = is_string($data['payment_method'] ?? null) ? trim($data['payment_method']) : 'Tiền mặt';
$note = is_string($data['note'] ?? null) ? trim($data['note']) : '';
$offlineTempId = isset($data['offline_temp_id']) ? trim((string)$data['offline_temp_id']) : null;
$parsedDate = is_string($date) ? DateTime::createFromFormat('!Y-m-d', $date) : false;

if (!in_array($type, ['income', 'expense'], true) || !$categoryId || !is_numeric($amount) || !is_finite((float)$amount) || (float)$amount <= 0 || !$parsedDate || $parsedDate->format('Y-m-d') !== $date || strlen($paymentMethod) > 50 || strlen($note) > 500) {
    jsonResponse(['success' => false, 'message' => 'Thông tin giao dịch không hợp lệ'], 400);
}

// Vị trí không bắt buộc: không có tọa độ thì lưu NULL
$loc = parseLocationInput($data);
if (!$loc['ok']) {
    jsonResponse(['success' => false, 'message' => 'Vị trí không hợp lệ (vĩ độ -90..90, kinh độ -180..180)'], 400);
}

$pdo = getDbConnection();

// Đảm bảo bảng transactions có đủ 3 cột vị trí để ghim lên Bản đồ 2 chiều (điện thoại <-> máy tính)
try {
    $pdo->exec("ALTER TABLE transactions ADD COLUMN latitude DECIMAL(10,7) DEFAULT NULL");
} catch (Throwable $e) {}
try {
    $pdo->exec("ALTER TABLE transactions ADD COLUMN longitude DECIMAL(10,7) DEFAULT NULL");
} catch (Throwable $e) {}
try {
    $pdo->exec("ALTER TABLE transactions ADD COLUMN location_name VARCHAR(255) DEFAULT NULL");
} catch (Throwable $e) {}

$stmt = $pdo->prepare('SELECT id FROM categories WHERE id = ? AND type = ? AND (user_id IS NULL OR user_id = ?)');
$stmt->execute([$categoryId, $type, $userId]);
if (!$stmt->fetch()) {
    jsonResponse(['success' => false, 'message' => 'Danh mục không hợp lệ'], 400);
}

try {
    $stmt = $pdo->prepare('INSERT INTO transactions (user_id, category_id, type, amount, transaction_date, payment_method, note, latitude, longitude, location_name) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
    $stmt->execute([
        $userId,
        $categoryId,
        $type,
        $amount,
        $date,
        $paymentMethod,
        $note,
        $loc['lat'],
        $loc['lng'],
        $loc['name']
    ]);
} catch (Throwable $locErr) {
    $noteWithLoc = !empty($loc['name']) ? trim($note . ' (📍 ' . $loc['name'] . ')') : $note;
    $stmt = $pdo->prepare('INSERT INTO transactions (user_id, category_id, type, amount, transaction_date, payment_method, note) VALUES (?, ?, ?, ?, ?, ?, ?)');
    $stmt->execute([
        $userId,
        $categoryId,
        $type,
        $amount,
        $date,
        $paymentMethod,
        $noteWithLoc
    ]);
}

$newId = (int)$pdo->lastInsertId();

// Nếu là giao dịch chi tiêu, kích hoạt cảnh báo ngân sách
if ($type === 'expense') {
    $txMonth = (int)$parsedDate->format('n');
    $txYear  = (int)$parsedDate->format('Y');
    checkBudgetAlerts($userId, $pdo, $txMonth, $txYear);
}
jsonResponse([
    'success'         => true,
    'message'         => 'Đã thêm giao dịch thành công',
    'id'              => $newId,
    'offline_temp_id' => $offlineTempId,
    'data'            => [
        'id'              => $newId,
        'offline_temp_id' => $offlineTempId
    ]
], 201);
