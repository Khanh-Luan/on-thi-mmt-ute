# Ôn Thi Cuối Kỳ – Mạng Máy Tính Căn Bản (NEES330380 · HCM-UTE)

Ứng dụng web tĩnh (Static Site) tổng hợp trọn bộ kiến thức ôn thi trắc nghiệm cuối kỳ môn **Mạng Máy Tính Căn Bản (NEES330380)** bám sát 100% **6 chương bài giảng** của Ths. Đỗ Minh Hậu (HCM-UTE).

## Tính năng chính (2 Tab gọn gàng)
1. **Lý thuyết (6 Chương – 33 mục + 6 Video minh họa riêng):**
   - Bao phủ đầy đủ **Chương 1 (Tổng quan)**, **Chương 2 (IPv4, NAT, FLSM, VLSM, CIDR & IPv6/EUI-64)**, **Chương 3 (Routing, LPM, AD, RIPv2, OSPFv2, EIGRP, BGP, VLAN, 802.1Q, Inter-VLAN, STP/RSTP)**, **Chương 4 (DHCP, DNS, HTTP/S, FTP, Email)**, **Chương 5 (Workgroup, Active Directory, Kerberos, FSMO, AGDLP, Share ∩ NTFS, GPO LSDOU)** và **Chương 6 (An ninh mạng: CIA, AAA, 8 nguyên tắc, Malware, Social Engineering, Tấn công L2–L7, Cyber Kill Chain, Firewall & DMZ, IDS/IPS, Bảo vệ LAN, 3-2-1 Backup, NSM/SIEM/SOC)**.
   - Mỗi chương có **1 video hoạt hình chuyển động minh họa có giọng đọc tiếng Việt** (`assets/videos/ch1.mp4`–`ch6.mp4`), **6 ảnh bìa chương**, **12 sơ đồ kỹ thuật SVG**, bảng so sánh chuẩn, ví dụ giải từng bước và hộp cảnh báo *Bẫy trắc nghiệm*.
2. **Trắc nghiệm (290 câu đã kiểm chứng toán học):**
   - Chương 1 (42) · Chương 2 (64 – gồm cả IPv4 & IPv6/EUI-64) · Chương 3 (52) · Chương 4 (44 – gồm cả DNS `AAAA`) · Chương 5 (42) · Chương 6 (46).
   - 2 chế độ: **Luyện tập chấm ngay** và **Thi thử bấm giờ** (đồng hồ đếm ngược, gắn cờ, bảng chọn câu, phím tắt `1–4` và `←/→`, thang điểm 10, thống kê theo chương) + tự lưu **Sổ tay câu từng sai** trên trình duyệt (`localStorage`).

## Triển khai miễn phí bằng Render Blueprint (`render.yaml`)
1. Đẩy code lên nhánh `main` của repository GitHub (`git push`).
2. Trên [Render Dashboard](https://dashboard.render.com/), dịch vụ Blueprint sẽ tự động build & deploy lại từ `render.yaml` (`runtime: static`).
