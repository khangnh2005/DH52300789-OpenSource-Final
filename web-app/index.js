const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

const STUDENT_NAME = 'Nguyễn Hoàng Khang';
const STUDENT_MSSV = 'DH52300789';

function formatVietnamTime(date = new Date()) {
  return new Intl.DateTimeFormat('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).format(date);
}

app.get('/health', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({
    status: 'Running',
    name: STUDENT_NAME,
    mssv: STUDENT_MSSV,
    timestamp: new Date().toISOString(),
    localTime: formatVietnamTime()
  });
});

app.get('/', (req, res) => {
  const serverTime = formatVietnamTime();
  res.setHeader('Cache-Control', 'no-store');
  res.send(`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${STUDENT_MSSV} - Thực hành cuối kỳ CI/CD</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: linear-gradient(135deg, #065f46 0%, #0d9488 100%);
      color: #f8fafc;
    }
    .card {
      width: 100%;
      max-width: 560px;
      background: rgba(15, 23, 42, 0.78);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 18px;
      padding: 32px;
      box-shadow: 0 24px 48px rgba(0, 0, 0, 0.35);
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      border-radius: 999px;
      background: rgba(34, 197, 94, 0.18);
      border: 1px solid rgba(34, 197, 94, 0.5);
      color: #4ade80;
      font-weight: 600;
      font-size: 0.9rem;
      margin-bottom: 18px;
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #22c55e;
      box-shadow: 0 0 8px #22c55e;
    }
    h1 {
      font-size: 1.55rem;
      margin-bottom: 8px;
      line-height: 1.3;
    }
    .subtitle {
      color: #cbd5e1;
      font-size: 0.95rem;
      margin-bottom: 24px;
    }
    .info-list {
      display: grid;
      gap: 12px;
    }
    .info-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.08);
      gap: 12px;
    }
    .label {
      color: #94a3b8;
      font-size: 0.9rem;
    }
    .value {
      font-weight: 600;
      color: #ffffff;
      text-align: right;
    }
    .footer-note {
      margin-top: 22px;
      padding-top: 16px;
      border-top: 1px solid rgba(255, 255, 255, 0.12);
      font-size: 0.88rem;
      color: #99f6e4;
      text-align: center;
    }
  </style>
</head>
<body>
  <main class="card">
    <div class="badge">
      <span class="dot"></span>
      <span>Status: Running</span>
    </div>
    <h1>Ứng dụng Web Node.js - CI/CD</h1>
    <p class="subtitle">Thực hành cuối kỳ Mã nguồn mở — GitHub Actions &amp; Vercel</p>

    <div class="info-list">
      <div class="info-item">
        <span class="label">Họ và tên</span>
        <span class="value">${STUDENT_NAME}</span>
      </div>
      <div class="info-item">
        <span class="label">MSSV</span>
        <span class="value">${STUDENT_MSSV}</span>
      </div>
      <div class="info-item">
        <span class="label">Thời gian hệ thống (Server)</span>
        <span class="value" id="server-time">${serverTime} (UTC+7)</span>
      </div>
      <div class="info-item">
        <span class="label">Đồng hồ trực tiếp</span>
        <span class="value" id="live-clock">${serverTime}</span>
      </div>
    </div>

    <p class="footer-note">Cập nhật giao diện v1.1 - Tự động triển khai qua GitHub Actions CI/CD</p>
  </main>

  <script>
    function updateClock() {
      const el = document.getElementById('live-clock');
      if (!el) return;
      el.textContent = new Intl.DateTimeFormat('vi-VN', {
        timeZone: 'Asia/Ho_Chi_Minh',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).format(new Date());
    }
    setInterval(updateClock, 1000);
  </script>
</body>
</html>`);
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
}

module.exports = app;
