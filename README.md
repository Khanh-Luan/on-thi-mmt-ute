# Ôn Thi Cuối Kỳ – Mạng Máy Tính Căn Bản (NEES330380 · HCM-UTE)

Ứng dụng web tĩnh (Static Site) tổng hợp trọn bộ kiến thức ôn thi trắc nghiệm cuối kỳ môn **Mạng Máy Tính Căn Bản (NEES330380)** bám sát 100% 5 chương bài giảng của Ths. Đỗ Minh Hậu (HCM-UTE).

## Tính năng chính (2 Tab gọn gàng)
1. **Lý thuyết (5 Chương – 28 mục):**
   - Bao phủ đầy đủ **Chương 1 (Tổng quan)**, **Chương 2 (IPv4, NAT, FLSM, VLSM, CIDR & IPv6/EUI-64)**, **Chương 3 (Routing, LPM, AD, RIPv2, OSPFv2, EIGRP, BGP, VLAN, 802.1Q, Inter-VLAN, STP/RSTP)**, **Chương 4 (DHCP, DNS, HTTP/S, FTP, Email)** và **Chương 5 (Workgroup, Active Directory, Kerberos, FSMO, AGDLP, Share ∩ NTFS, GPO LSDOU)**.
   - Có **5 ảnh minh họa chương**, **10 sơ đồ kỹ thuật SVG**, bảng so sánh chuẩn, ví dụ giải từng bước và hộp cảnh báo *Bẫy trắc nghiệm*.
   - Tìm kiếm nhanh khái niệm xuyên suốt cả 5 chương, hỗ trợ giao diện Sáng / Tối.
2. **Trắc nghiệm (230 câu đã kiểm chứng toán học):**
   - Chương 1 (42 câu) · Chương 2 (52 câu) · Chương 3 (52 câu) · Chương 4 (42 câu) · Chương 5 (42 câu).
   - 2 chế độ: **Luyện tập chấm ngay** và **Thi thử bấm giờ** (đồng hồ đếm ngược, gắn cờ, bảng chọn câu, phím tắt `1–4` và `←/→`, thang điểm 10, thống kê theo chương).
   - Tự động lưu **Sổ tay câu từng sai** trên trình duyệt (`localStorage`) để làm lại.

## Triển khai miễn phí bằng Render Blueprint (`render.yaml`)
1. Tạo một repository mới trên GitHub (VD: `on-thi-mmt-ute`).
2. Đẩy thư mục này lên GitHub:
   ```bash
   git remote add origin https://github.com/<USERNAME>/on-thi-mmt-ute.git
   git branch -M main
   git push -u origin main
   ```
3. Mở [Render Dashboard](https://dashboard.render.com/) → bấm **New +** → chọn **Blueprint** → chọn repo GitHub vừa đẩy → Render tự đọc file `render.yaml` và bấm **Apply** để triển khai miễn phí.
