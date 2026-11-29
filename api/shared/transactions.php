<?php
// GET  /api/shared/transactions.php?space_id=1[&month=11&year=2026]  -> giao dịch quỹ + thành viên + tóm tắt
// POST /api/shared/transactions.php {space_id, type, category_id, amount, transaction_date, note, paid_by, split_mode, splits}
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit;

require_once '../../config/db.php';

$userId = requireAuth();
$pdo = getDbConnection();
$method = $_SERVER['REQUEST_METHOD'];

$data = $method === 'POST' ? getJsonInput() : $_GET;
$spaceId = filter_var($data['space_id'] ?? null, FILTER_VALIDATE_INT);
if (!$spaceId) jsonResponse(['success' => false, 'message' => 'Thiếu space_id'], 400);

$st = $pdo->prepare('SELECT 1 FROM shared_members WHERE space_id = ? AND user_id = ?');
$st->execute([$spaceId, $userId]);
if (!$st->fetch()) jsonResponse(['success' => false, 'message' => 'Bạn không thuộc quỹ này'], 403);

// Đảm bảo bảng chia tiền chi tiết tồn tại (tự động nâng cấp, không cần chạy tay SQL)
try {
    $pdo->exec("CREATE TABLE IF NOT EXISTS `shared_transaction_splits` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `transaction_id` INT NOT NULL,
        `space_id` INT NOT NULL,
        `user_id` INT NOT NULL,
        `amount` DECIMAL(15, 2) NOT NULL,
        KEY `idx_sts_space` (`space_id`),
        KEY `idx_sts_tx` (`transaction_id`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
} catch (Throwable $e) {}

if ($method === 'POST') {
    $type = $data['type'] ?? '';
    $categoryId = filter_var($data['category_id'] ?? null, FILTER_VALIDATE_INT);
    $customCategoryName = trim((string)($data['category_name'] ?? ''));
    $amount = $data['amount'] ?? null;
    $date = $data['transaction_date'] ?? ($data['date'] ?? '');
    $note = is_string($data['note'] ?? null) ? trim($data['note']) : '';
    $d = is_string($date) ? DateTime::createFromFormat('!Y-m-d', $date) : false;

    if (!in_array($type, ['income', 'expense'], true) || !is_numeric($amount) || (float)$amount <= 0
        || !$d || $d->format('Y-m-d') !== $date || mb_strlen($note) > 500) {
        jsonResponse(['success' => false, 'message' => 'Thông tin giao dịch không hợp lệ (số tiền phải > 0 và ngày hợp lệ)'], 400);
    }

    // Cho phép chọn Người trả là bất kỳ thành viên nào trong quỹ (mặc định là người đang đăng nhập)
    $payerId = filter_var($data['paid_by'] ?? $data['payer_id'] ?? null, FILTER_VALIDATE_INT);
    if ($payerId) {
        $chkPayer = $pdo->prepare('SELECT 1 FROM shared_members WHERE space_id = ? AND user_id = ?');
        $chkPayer->execute([$spaceId, $payerId]);
        if (!$chkPayer->fetch()) {
            $payerId = $userId;
        }
    } else {
        $payerId = $userId;
    }

    // Nếu người dùng nhập danh mục tùy chỉnh
    if (!$categoryId && $customCategoryName !== '') {
        $stCat = $pdo->prepare('SELECT id FROM categories WHERE name = ? AND type = ? AND (user_id IS NULL OR user_id = ?) LIMIT 1');
        $stCat->execute([$customCategoryName, $type, $userId]);
        $existingCat = $stCat->fetch();
        if ($existingCat) {
            $categoryId = (int)$existingCat['id'];
        } else {
            $stIns = $pdo->prepare('INSERT INTO categories (user_id, name, type, icon, color) VALUES (?, ?, ?, "fa-tag", "#2563eb")');
            $stIns->execute([$userId, $customCategoryName, $type]);
            $categoryId = (int)$pdo->lastInsertId();
        }
    }

    // Nếu vẫn chưa có categoryId, lấy danh mục mặc định đầu tiên hoặc tự tạo
    if (!$categoryId) {
        $stCat = $pdo->prepare('SELECT id FROM categories WHERE type = ? AND (user_id IS NULL OR user_id = ?) ORDER BY id ASC LIMIT 1');
        $stCat->execute([$type, $userId]);
        $cat = $stCat->fetch();
        if ($cat) {
            $categoryId = (int)$cat['id'];
        } else {
            $stIns = $pdo->prepare('INSERT INTO categories (name, type, icon, color) VALUES (?, ?, "fa-tag", "#2563eb")');
            $stIns->execute([$type === 'income' ? 'Thu nhập quỹ' : 'Chi tiêu quỹ', $type]);
            $categoryId = (int)$pdo->lastInsertId();
        }
    }

    $st = $pdo->prepare('SELECT id FROM categories WHERE id = ?');
    $st->execute([$categoryId]);
    if (!$st->fetch()) {
        $stFallback = $pdo->prepare('SELECT id FROM categories LIMIT 1');
        $stFallback->execute();
        $fb = $stFallback->fetch();
        $categoryId = $fb ? (int)$fb['id'] : 1;
    }

    $pdo->prepare('INSERT INTO shared_transactions (space_id, user_id, category_id, type, amount, transaction_date, note) VALUES (?, ?, ?, ?, ?, ?, ?)')
        ->execute([$spaceId, $payerId, $categoryId, $type, (float)$amount, $date, $note]);
    $txId = (int)$pdo->lastInsertId();

    // Lưu chia tiền tùy chỉnh nếu là chi tiêu và có splits
    $splitMode = (string)($data['split_mode'] ?? 'equal');
    $splits = is_array($data['splits'] ?? null) ? $data['splits'] : [];
    if ($type === 'expense' && $splitMode === 'custom' && !empty($splits)) {
        try {
            $insSplit = $pdo->prepare('INSERT INTO shared_transaction_splits (transaction_id, space_id, user_id, amount) VALUES (?, ?, ?, ?)');
            foreach ($splits as $sp) {
                $uid = filter_var($sp['user_id'] ?? null, FILTER_VALIDATE_INT);
                $amt = (float)($sp['amount'] ?? 0);
                if ($uid && $amt >= 0) {
                    $insSplit->execute([$txId, $spaceId, $uid, round($amt, 2)]);
                }
            }
        } catch (Throwable $e) {}
    }

    jsonResponse(['success' => true, 'message' => 'Đã thêm giao dịch vào quỹ', 'data' => ['id' => $txId]], 201);
}

// GET
$where = 'st.space_id = ?';
$params = [$spaceId];
$month = filter_var($_GET['month'] ?? null, FILTER_VALIDATE_INT);
$year = filter_var($_GET['year'] ?? null, FILTER_VALIDATE_INT);
if ($month && $year) {
    $where .= ' AND MONTH(st.transaction_date) = ? AND YEAR(st.transaction_date) = ?';
    array_push($params, $month, $year);
}

$st = $pdo->prepare("
    SELECT st.id, st.type, st.amount, st.transaction_date, st.note, st.created_at,
           st.user_id, u.username, u.full_name AS user_name,
           c.id AS category_id, c.name AS category_name, c.icon, c.color
    FROM shared_transactions st
    JOIN users u ON u.id = st.user_id
    JOIN categories c ON c.id = st.category_id
    WHERE $where ORDER BY st.transaction_date DESC, st.id DESC");
$st->execute($params);
$rows = $st->fetchAll();

// Danh sách thành viên quỹ để chọn người trả & chia tiền
$stMem = $pdo->prepare("
    SELECT u.id AS user_id, u.id, u.username, u.full_name, sm.role
    FROM shared_members sm
    JOIN users u ON u.id = sm.user_id
    WHERE sm.space_id = ?
    ORDER BY (sm.role = 'owner') DESC, u.id ASC");
$stMem->execute([$spaceId]);
$members = $stMem->fetchAll();

$income = 0; $expense = 0;
foreach ($rows as $r) {
    if ($r['type'] === 'income') $income += (float)$r['amount']; else $expense += (float)$r['amount'];
}

jsonResponse([
    'success' => true,
    'data' => [
        'transactions' => $rows,
        'members'      => $members,
        'summary'      => ['total_income' => $income, 'total_expense' => $expense, 'balance' => $income - $expense],
    ],
    'transactions' => $rows,
    'members'      => $members,
    'summary'      => ['total_income' => $income, 'total_expense' => $expense, 'balance' => $income - $expense],
]);
