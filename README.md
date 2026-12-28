# Ôn Thi Cuối Kỳ – Mạng Máy Tính Căn Bản (NEES330380 · HCM-UTE)

Ứng dụng web tĩnh (Static Site) tổng hợp trọn bộ kiến thức ôn thi trắc nghiệm cuối kỳ môn **Mạng Máy Tính Căn Bản (NEES330380)** bám sát 100% **6 chương bài giảng** của Ths. Đỗ Minh Hậu (HCM-UTE).

## Tính năng chính (2 Tab gọn gàng + Sổ tay ôn nhanh Active Recall)
1. **Lý thuyết (6 Chương – 33 mục + 6 Video hoạt hình vector phong cách 28net):**
   - Bao phủ đầy đủ **6 chương bài giảng Ths. Đỗ Minh Hậu (HCM-UTE)** và bổ sung trọn vẹn các chủ điểm hay thi từ bộ đề cuối kỳ thật (4 loại Delay, FDM/TDM/WDM, chuẩn IEEE/Ethernet `T`/`X`, Rollover, Header sizes, Switch MAC/Modes, NAT 4 thuật ngữ, `ip subnet-zero`, `route print`/`tracert`, VTP, Roaming Profile, Share ẩn `$`, quy tắc Copy/Move NTFS, Passive/Active Attack, 3 mục tiêu thời gian & 3 trụ cột bảo mật).
   - Mỗi chương có **1 video hoạt hình đồ họa vector nền sáng sạch phong cách 28net kèm giọng đọc tiếng Việt** (`assets/videos/ch1.mp4`–`ch6.mp4`), **6 ảnh bìa chương**, **12 sơ đồ kỹ thuật SVG**, ví dụ giải từng bước và hộp *Bẫy trắc nghiệm*.
2. **Sổ tay Tổng hợp Tư duy & Tự kiểm tra Active Recall (`a4.html`):**
   - Mở trực tiếp ngay trong web qua nút **📘 Sổ tay ôn** (thiết kế thoáng dễ đọc để học hiểu & ghi nhớ lâu, không nhồi chữ nhỏ kiểu phao thi): có **chế độ Ẩn từ khóa tự kiểm tra (Active Recall)**, lọc theo từng chương, **5 công thức giải nhanh dạng bài tính/sơ đồ UTE**, **bảng đính chính 12 lỗi đáp án trong đề cũ Studocu/Moodle** và chế độ in PDF sạch.
3. **Trắc nghiệm (368 câu đã kiểm chứng toán học & đính chính):**
   - Chương 1 (62) · Chương 2 (80) · Chương 3 (67) · Chương 4 (53) · Chương 5 (52) · Chương 6 (54) — có riêng chế độ lọc **🔥 78 câu sát đề thi thật HCM-UTE** và **Sổ tay câu từng sai** (`localStorage`).
   - 2 chế độ: **Luyện tập chấm ngay** và **Thi thử bấm giờ** (đồng hồ đếm ngược, gắn cờ, bảng chọn câu, phím tắt `1–4` và `←/→`, thang điểm 10, thống kê theo chương).

## Triển khai & tự động cập nhật trên Render Blueprint (`render.yaml`)
1. Đẩy code lên nhánh `main` của repository GitHub (`git push origin main`).
2. `render.yaml` đã bật `autoDeploy: true` cùng header `Cache-Control: no-cache` cho HTML/CSS/JS/data (kèm query cache-busting `?v=20261229`), giúp Render tự động build & người dùng nhận bản mới ngay khi tải lại trang.
