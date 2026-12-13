<?php
$host = getenv('DB_HOST') ?: 'db';
$user = getenv('DB_USER') ?: 'root';
$pass = getenv('DB_PASS') !== false ? getenv('DB_PASS') : 'root123';
$db   = getenv('DB_NAME') ?: 'db_sinhvien';
$port = (int)(getenv('DB_PORT') ?: 3306);

mysqli_report(MYSQLI_REPORT_OFF);

$conn = @new mysqli($host, $user, $pass, $db, $port);
$connected = !$conn->connect_error;
$mysqlVersion = '';
$errorMsg = '';

if ($connected) {
    $conn->set_charset('utf8mb4');
    $result = $conn->query('SELECT VERSION() AS version');
    if ($result && $row = $result->fetch_assoc()) {
        $mysqlVersion = $row['version'];
    }
    $conn->close();
} else {
    http_response_code(500);
    $errorMsg = $conn->connect_error;
}
?>
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DH52300789 - Docker PHP &amp; MySQL</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', system-ui, sans-serif;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
      color: #f8fafc;
    }
    .card {
      width: 100%;
      max-width: 580px;
      background: rgba(30, 41, 59, 0.9);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 16px;
      padding: 32px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
    }
    .status {
      padding: 14px 18px;
      border-radius: 12px;
      font-weight: 600;
      margin-bottom: 20px;
      line-height: 1.45;
    }
    .ok {
      background: rgba(34, 197, 94, 0.16);
      border: 1px solid rgba(34, 197, 94, 0.45);
      color: #4ade80;
    }
    .err {
      background: rgba(239, 68, 68, 0.16);
      border: 1px solid rgba(239, 68, 68, 0.45);
      color: #f87171;
    }
    h1 { font-size: 1.4rem; margin-bottom: 16px; }
    .row {
      display: flex;
      justify-content: space-between;
      padding: 10px 14px;
      margin-bottom: 10px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.05);
      gap: 12px;
    }
    .label { color: #94a3b8; }
    .val { font-weight: 600; text-align: right; }
  </style>
</head>
<body>
  <main class="card">
    <h1>Hệ thống Multi-Container PHP &amp; MySQL</h1>
    <?php if ($connected): ?>
      <div class="status ok">
        Kết nối thành công tới MySQL từ Docker Container!
      </div>
      <div class="row">
        <span class="label">Họ và tên</span>
        <span class="val">Nguyễn Hoàng Khang</span>
      </div>
      <div class="row">
        <span class="label">MSSV</span>
        <span class="val">DH52300789</span>
      </div>
      <div class="row">
        <span class="label">Phiên bản MySQL</span>
        <span class="val"><?php echo htmlspecialchars($mysqlVersion, ENT_QUOTES, 'UTF-8'); ?></span>
      </div>
      <div class="row">
        <span class="label">Database</span>
        <span class="val"><?php echo htmlspecialchars($db, ENT_QUOTES, 'UTF-8'); ?></span>
      </div>
      <div class="row">
        <span class="label">Phiên bản PHP</span>
        <span class="val"><?php echo htmlspecialchars(PHP_VERSION, ENT_QUOTES, 'UTF-8'); ?></span>
      </div>
    <?php else: ?>
      <div class="status err">
        Kết nối MySQL thất bại: <?php echo htmlspecialchars($errorMsg, ENT_QUOTES, 'UTF-8'); ?>
      </div>
    <?php endif; ?>
  </main>
</body>
</html>
