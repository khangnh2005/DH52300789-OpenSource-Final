Dự án thực hành cuối kỳ - Nhánh Main
Dự án thực hành cuối kỳ - Nhánh Feature

## Thông tin sinh viên
- **Họ và tên:** Nguyễn Hoàng Khang
- **MSSV:** DH52300789
- **Repository:** https://github.com/khangnh2005/DH52300789-OpenSource-Final

## Mô tả kiến trúc dự án
Dự án gồm 3 phần tích hợp trong cùng một repository:

1. **Quản lý mã nguồn với Git & GitHub (Phần 1):**
   - Khởi tạo repository cục bộ, liên kết remote với GitHub và thực hành quy trình rẽ nhánh (`feature/update-info` và `main`), tạo và xử lý xung đột (Merge Conflict) trên `README.md`.

2. **Ứng dụng Web & Tự động hóa CI/CD (`web-app/`, Phần 2):**
   - Xây dựng ứng dụng web bằng **Node.js (Express)** hiển thị thông tin sinh viên, thời gian hệ thống hiện tại và trạng thái hoạt động (`Status: Running`).
   - Cấu hình workflow `.github/workflows/deploy.yml` trên **GitHub Actions** để tự động kiểm thử và triển khai phiên bản mới lên **Vercel** mỗi khi có `push` vào `web-app/` trên nhánh `main`.

3. **Hệ thống đa container với Docker (`docker-project/`, Phần 3):**
   - Thiết kế mô hình Multi-container bằng **Docker Compose** gồm 2 dịch vụ:
     - **Web Service:** PHP 8.2 + Apache (tùy chỉnh từ `php:8.2-apache`, cài đặt sẵn `mysqli` và `pdo_mysql`).
     - **Database Service:** MySQL 8.0 với database `db_sinhvien`.
   - Đóng gói Web Service thành Docker Image hoàn chỉnh và phân phối công khai trên **Docker Hub**.

## Đường dẫn triển khai (Phần 2 - CI/CD)
- **Live Web App (Vercel):** https://dh52300789-opensource-final.vercel.app
- **GitHub Actions CI/CD:** https://github.com/khangnh2005/DH52300789-OpenSource-Final/actions

## Docker Hub Image & Hướng dẫn chạy kiểm thử (Phần 3)
- **Link Docker Hub Image (Public):** https://hub.docker.com/r/khangchoigioi/opensource-final
- **Image Tag:** `khangchoigioi/opensource-final:v1.0`

### Tải image trực tiếp từ Docker Hub:
```bash
docker pull khangchoigioi/opensource-final:v1.0
```

### Chạy hệ thống Multi-container bằng Docker Compose:
```bash
cd docker-project
docker compose up -d --build
```
Sau khi chạy xong, truy cập trình duyệt tại: `http://localhost:8080` (hoặc chạy thử riêng web image kèm biến môi trường `DB_HOST`, `DB_USER`, `DB_PASS`, `DB_NAME` kết nối tới MySQL 8.0).
