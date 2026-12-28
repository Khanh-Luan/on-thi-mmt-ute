/* ==========================================================================
   Lý thuyết đầy đủ 6 Chương – Mạng Máy Tính Căn Bản (NEES330380 · HCM-UTE)
   Bám sát 100% slide bài giảng Ths. Đỗ Minh Hậu (kèm IPv6, Chương 6 & Video)
   ========================================================================== */

window.MMT_THEORY = [
  /* ========================================================================
     CHƯƠNG 1: TỔNG QUAN VỀ MẠNG MÁY TÍNH (38 SLIDES)
     ======================================================================== */
  {
    id: 1,
    shortTitle: "Tổng quan mạng",
    title: "Chương 1: Tổng quan về Mạng máy tính",
    slides: "38 slides",
    banner: "assets/ch1.jpg",
    video: {
      src: "assets/videos/ch1.mp4?v=20261228",
      title: "Video minh họa Chương 1: Đóng gói OSI ↔ TCP/IP, CSMA/CD & Đường đi gói tin",
      highlights: ["Hub vs Switch vs Router", "Đóng gói 7 tầng OSI", "TCP 3-Way Handshake vs UDP", "ARP & Hop-by-Hop đổi MAC"]
    },
    summary: "Nền tảng thiết bị mạng, môi trường truyền dẫn (UTP/STP & Cáp quang), mô hình OSI 7 tầng ↔ TCP/IP 4 tầng, TCP vs UDP, Ethernet 802.3 (CSMA/CD, ARP), Wi-Fi 802.11 (CSMA/CA) và cơ chế truyền gói tin Hop-by-Hop.",
    tags: ["PAN/LAN/MAN/WAN", "Hub/Switch/Router", "UTP/Quang", "OSI ↔ TCP/IP", "TCP vs UDP", "CSMA/CD & ARP", "Wi-Fi 802.11", "Hop-by-Hop"],
    sections: [
      {
        id: "ch1-s1",
        title: "1.1 Khái niệm, Phân loại mạng & Thiết bị mạng cơ bản",
        badge: "Nền tảng",
        html: `
          <p><strong>Mạng máy tính</strong> là tập hợp các thiết bị tính toán (PC, laptop, điện thoại, server, IoT) kết nối với nhau qua môi trường truyền dẫn có dây hoặc không dây theo các <strong>giao thức (protocol)</strong> chung nhằm trao đổi dữ liệu và chia sẻ tài nguyên.</p>

          <h3 class="sub-title">Phân loại theo phạm vi địa lý</h3>
          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng phân loại PAN LAN MAN WAN">
            <table class="data-table">
              <thead><tr><th>Loại mạng</th><th>Phạm vi địa lý</th><th>Ví dụ điển hình</th></tr></thead>
              <tbody>
                <tr><td><strong>PAN</strong> (Personal Area Network)</td><td>Vài mét (cá nhân)</td><td>Bluetooth tai nghe, chia sẻ dữ liệu điện thoại – laptop</td></tr>
                <tr><td><strong>LAN</strong> (Local Area Network)</td><td>Phòng học, tòa nhà, doanh nghiệp</td><td>Mạng phòng máy tính, văn phòng công ty (Ethernet, Wi-Fi)</td></tr>
                <tr><td><strong>MAN</strong> (Metropolitan Area Network)</td><td>Quy mô thành phố, đô thị</td><td>Liên kết nhiều cơ sở của trường ĐH hoặc ngân hàng trong thành phố</td></tr>
                <tr><td><strong>WAN</strong> (Wide Area Network)</td><td>Quốc gia, toàn cầu</td><td>Mạng nhà cung cấp ISP, Internet, kết nối trụ sở – chi nhánh khác tỉnh</td></tr>
              </tbody>
            </table>
          </div>

          <h3 class="sub-title">So sánh thiết bị mạng cốt lõi (Rất hay ra trắc nghiệm!)</h3>
          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng so sánh Hub Switch Router Access Point">
            <table class="data-table">
              <thead><tr><th>Thiết bị</th><th>Tầng OSI</th><th>Địa chỉ sử dụng</th><th>Cách chuyển tiếp &amp; Miền va chạm / Quảng bá</th></tr></thead>
              <tbody>
                <tr><td><strong>End Device</strong></td><td>Tầng 1–7</td><td>IP + MAC</td><td>Thiết bị đầu cuối tạo/nhận dữ liệu (PC, Server, Smartphone, Máy in mạng)</td></tr>
                <tr><td><strong>Hub / Repeater</strong></td><td>Tầng 1 (Physical)</td><td>Không đọc địa chỉ</td><td>Khuếch đại &amp; phát lại (<strong>broadcast/flood</strong>) ra mọi cổng; toàn bộ Hub là <strong>1 Collision Domain</strong> &amp; 1 Broadcast Domain; bán song công (half-duplex)</td></tr>
                <tr><td><strong>Switch (L2)</strong></td><td>Tầng 2 (Data Link)</td><td>Địa chỉ <strong>MAC</strong> (48-bit)</td><td>Học MAC vào bảng MAC Table, chuyển đúng cổng đích; <strong>mỗi cổng là 1 Collision Domain riêng</strong> (full-duplex); <strong>tất cả các cổng chung 1 Broadcast Domain</strong> (khi chưa chia VLAN)</td></tr>
                <tr><td><strong>Router</strong></td><td>Tầng 3 (Network)</td><td>Địa chỉ <strong>IP</strong> (32/128-bit)</td><td>Kết nối các mạng khác nhau, tìm đường (routing); <strong>mỗi cổng Router phân tách 1 Broadcast Domain riêng</strong> (chặn gói Broadcast)</td></tr>
                <tr><td><strong>Access Point (AP)</strong></td><td>Tầng 2 (Data Link)</td><td>MAC (802.11 ↔ 802.3)</td><td>Điểm truy cập phát sóng Wi-Fi, cầu nối thiết bị không dây vào mạng LAN có dây</td></tr>
              </tbody>
            </table>
          </div>

          <div class="callout callout-trap">
            <div class="callout-title">⚠️ Bẫy trắc nghiệm hay gặp</div>
            <ul>
              <li>Switch Layer 2 (chưa chia VLAN) <strong>chia nhỏ miền va chạm (Collision Domain)</strong> nhưng <strong>KHÔNG chia miền quảng bá (Broadcast Domain)</strong>. Muốn chia Broadcast Domain cần <strong>Router</strong> hoặc <strong>VLAN</strong>.</li>
              <li>Một Switch 24 cổng nối 24 PC (không VLAN) tạo ra: <strong>24 Collision Domain</strong> và <strong>1 Broadcast Domain</strong>. Còn Hub 24 cổng chỉ có <strong>1 Collision Domain</strong> và <strong>1 Broadcast Domain</strong>.</li>
            </ul>
          </div>
        `
      },
      {
        id: "ch1-s2",
        title: "1.2 Môi trường truyền dẫn: Cáp đồng (UTP/STP) & Cáp quang",
        badge: "Tầng vật lý",
        html: `
          <p><strong>Cáp xoắn đôi (Twisted Pair)</strong> gồm 4 cặp (8 sợi) dây đồng xoắn chặt theo cặp để triệt tiêu nhiễu điện từ (EMI) và nhiễu xuyên âm (Crosstalk), bấm đầu nối chuẩn <strong>RJ-45</strong>. Có 2 loại: <strong>UTP</strong> (Unshielded – không vỏ bọc chống nhiễu, rẻ, phổ biến nhất trong văn phòng) và <strong>STP</strong> (Shielded – có lớp bọc kim loại chống nhiễu cho nhà xưởng/môi trường nhiễu mạnh).</p>

          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng so sánh cáp Cat5e Cat6 Cat6a">
            <table class="data-table">
              <thead><tr><th>Chuẩn cáp</th><th>Tốc độ tối đa</th><th>Cự ly tối đa</th><th>Băng thông</th><th>Đặc điểm cấu tạo</th></tr></thead>
              <tbody>
                <tr><td><strong>Cat5e</strong></td><td>1 Gbps</td><td>100 m</td><td>100 MHz</td><td>Phổ biến trong LAN văn phòng 1 Gbps, giá rẻ</td></tr>
                <tr><td><strong>Cat6</strong></td><td>1 Gbps (100m) / <strong>10 Gbps (55m)</strong></td><td>100 m (1G) / 55 m (10G)</td><td>250 MHz</td><td>Có <strong>lõi nhựa chữ thập</strong> tách 4 cặp dây giảm xuyên âm</td></tr>
                <tr><td><strong>Cat6a</strong></td><td><strong>10 Gbps</strong></td><td><strong>100 m</strong></td><td>500 MHz</td><td>Chạy 10 Gbps đủ 100 m, dày hơn, dùng cho backbone/server</td></tr>
              </tbody>
            </table>
          </div>

          <div class="callout callout-formula">
            <div class="callout-title">📌 Chuẩn bấm cáp RJ-45 (T568A &amp; T568B)</div>
            <ul>
              <li><strong>Cáp thẳng (Straight-through):</strong> 2 đầu cùng chuẩn (T568B–T568B phổ biến nhất). Dùng nối thiết bị <strong>khác loại</strong>: PC–Switch, Switch–Router.</li>
              <li><strong>Cáp chéo (Crossover):</strong> 1 đầu T568A, 1 đầu T568B (đảo cặp chân 1-2 và 3-6). Dùng nối thiết bị <strong>cùng loại</strong>: Switch–Switch, Router–Router, PC–PC, PC–Router (thiết bị đời mới có <em>Auto-MDIX</em> tự đảo).</li>
            </ul>
          </div>

          <h3 class="sub-title">Cáp quang (Fiber Optic): Single Mode vs Multi Mode</h3>
          <p>Truyền dữ liệu bằng <strong>xung ánh sáng</strong> qua lõi thủy tinh/nhựa nên miễn nhiễm hoàn toàn với nhiễu điện từ (EMI), bảo mật cao, tốc độ rất lớn và cự ly xa vượt trội cáp đồng.</p>
          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng so sánh cáp quang Single Mode và Multi Mode">
            <table class="data-table">
              <thead><tr><th>Tiêu chí</th><th>Single Mode (SMF – Đơn mốt)</th><th>Multi Mode (MMF – Đa mốt)</th></tr></thead>
              <tbody>
                <tr><td>Đường kính lõi</td><td>Rất nhỏ (<strong>~9 µm</strong>)</td><td>Lớn hơn (<strong>50 µm hoặc 62.5 µm</strong>)</td></tr>
                <tr><td>Nguồn phát sáng</td><td><strong>Laser</strong> (chi phí cao)</td><td><strong>LED / VCSEL</strong> (chi phí rẻ hơn)</td></tr>
                <tr><td>Số tia sáng truyền</td><td>Chỉ <strong>1 đường truyền (1 mode)</strong> thẳng</td><td><strong>Nhiều tia (nhiều mode)</strong> phản xạ trong lõi</td></tr>
                <tr><td>Khoảng cách truyền</td><td>Rất xa: <strong>hàng chục đến hàng trăm km</strong></td><td>Ngắn hơn: <strong>vài trăm mét đến ~2 km</strong></td></tr>
                <tr><td>Màu vỏ phổ biến</td><td><strong>Màu vàng</strong></td><td><strong>Màu cam (OM1/OM2)</strong> hoặc <strong>xanh ngọc Aqua (OM3/OM4)</strong></td></tr>
                <tr><td>Ứng dụng</td><td>Đường trục ISP, WAN, liên kết thành phố</td><td>Trục đứng (backbone) trong tòa nhà, trung tâm dữ liệu</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "ch1-s3",
        title: "1.3 Mô hình phân tầng OSI (7 tầng) ↔ TCP/IP (4 tầng) & Đóng gói PDU",
        badge: "Trọng tâm",
        diagram: "osi_tcpip",
        html: `
          <p>Phân tầng giúp chuẩn hóa kiến trúc mạng, tách biệt chức năng để thiết bị của nhiều hãng giao tiếp được với nhau và dễ khoanh vùng xử lý sự cố.</p>
          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng chi tiết 7 tầng OSI và 4 tầng TCP/IP">
            <table class="data-table">
              <thead><tr><th>Tầng OSI</th><th>Tầng TCP/IP tương ứng</th><th>PDU (Đơn vị dữ liệu)</th><th>Chức năng chính &amp; Giao thức / Thiết bị tiêu biểu</th></tr></thead>
              <tbody>
                <tr><td><strong>7. Application</strong></td><td rowspan="3"><strong>4. Application</strong></td><td rowspan="3"><strong>Data</strong> (Dữ liệu)</td><td>Giao tiếp trực tiếp người dùng/ứng dụng: HTTP/HTTPS, DNS, DHCP, FTP, SMTP, POP3, IMAP</td></tr>
                <tr><td><strong>6. Presentation</strong></td><td>Định dạng dữ liệu, mã hóa/giải mã (TLS/SSL), nén (JPEG, UTF-8, ASCII)</td></tr>
                <tr><td><strong>5. Session</strong></td><td>Thiết lập, duy trì, đồng bộ và kết thúc phiên làm việc giữa 2 tiến trình</td></tr>
                <tr><td><strong>4. Transport</strong></td><td><strong>3. Transport</strong></td><td><strong>Segment</strong> (TCP) / <strong>Datagram</strong> (UDP)</td><td>Truyền tiến trình–tiến trình (cổng <strong>Port</strong>), phân mảnh, kiểm soát lỗi &amp; luồng (TCP, UDP)</td></tr>
                <tr><td><strong>3. Network</strong></td><td><strong>2. Internet</strong></td><td><strong>Packet</strong> (Gói tin)</td><td>Định địa chỉ logic (<strong>IP</strong>) và định tuyến (Routing) giữa các mạng (IPv4/IPv6, ICMP, OSPF, RIP · Router)</td></tr>
                <tr><td><strong>2. Data Link</strong></td><td rowspan="2"><strong>1. Network Access</strong></td><td><strong>Frame</strong> (Khung)</td><td>Địa chỉ vật lý <strong>MAC</strong>, đóng khung, kiểm lỗi <strong>FCS/CRC</strong>, điều khiển truy cập đường truyền (Ethernet, Wi-Fi · Switch, NIC)</td></tr>
                <tr><td><strong>1. Physical</strong></td><td><strong>Bit</strong> (0/1)</td><td>Truyền chuỗi bit dưới dạng tín hiệu điện, ánh sáng hoặc sóng vô tuyến (Cáp đồng, quang, Hub)</td></tr>
              </tbody>
            </table>
          </div>

          <div class="callout callout-example">
            <div class="callout-title">💡 Quy trình Đóng gói (Encapsulation) &amp; Giải đóng gói (Decapsulation)</div>
            <p><strong>Máy gửi (từ trên xuống – Tầng 7 → Tầng 1):</strong> <code>Data</code> → thêm Header TCP/UDP thành <code>Segment</code> → thêm Header IP thành <code>Packet</code> → thêm Header MAC + Trailer FCS thành <code>Frame</code> → chuyển thành dòng <code>Bit</code> đưa lên cáp.<br>
            <strong>Máy nhận (từ dưới lên – Tầng 1 → Tầng 7):</strong> nhận <code>Bit</code> → kiểm tra FCS &amp; MAC, bóc Header L2 → kiểm tra IP, bóc Header L3 → kiểm tra Port, bóc Header L4 → giao <code>Data</code> lên ứng dụng.</p>
          </div>
        `
      },
      {
        id: "ch1-s4",
        title: "1.4 Giao thức tầng Giao vận: So sánh chi tiết TCP vs UDP",
        badge: "Hay ra thi",
        html: `
          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng so sánh giao thức TCP và UDP">
            <table class="data-table">
              <thead><tr><th>Tiêu chí</th><th>TCP (Transmission Control Protocol)</th><th>UDP (User Datagram Protocol)</th></tr></thead>
              <tbody>
                <tr><td>Kết nối</td><td><strong>Hướng kết nối (Connection-oriented)</strong>: Bắt tay 3 bước <code>SYN → SYN-ACK → ACK</code> trước khi gửi, đóng bằng <code>FIN</code></td><td><strong>Phi kết nối (Connectionless)</strong>: Gửi thẳng dữ liệu không cần thiết lập phiên</td></tr>
                <tr><td>Độ tin cậy</td><td><strong>Tin cậy cao</strong>: Đánh số thứ tự (Sequence), có xác nhận <strong>ACK</strong>, tự gửi lại gói mất (Retransmission)</td><td><strong>Không đảm bảo (Best-effort)</strong>: Không ACK, không truyền lại, gói có thể mất hoặc sai thứ tự</td></tr>
                <tr><td>Kiểm soát luồng &amp; tắc nghẽn</td><td><strong>Có</strong> (Flow Control bằng Window Size &amp; Congestion Control)</td><td><strong>Không có</strong></td></tr>
                <tr><td>Kích thước Header</td><td><strong>Tối thiểu 20 byte</strong> (nặng hơn)</td><td><strong>Cố định 8 byte</strong> (rất nhẹ, độ trễ cực thấp)</td></tr>
                <tr><td>PDU gọi là</td><td><strong>Segment</strong></td><td><strong>Datagram</strong></td></tr>
                <tr><td>Ứng dụng tiêu biểu</td><td>Web (<strong>HTTP/HTTPS</strong>), <strong>FTP</strong>, Email (<strong>SMTP, POP3, IMAP</strong>), SSH, Telnet</td><td><strong>Live Stream, VoIP, Video Call, Game online, DNS (truy vấn thường), DHCP, TFTP</strong></td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout callout-trap">
            <div class="callout-title">⚠️ Lưu ý quan trọng</div>
            <p>TCP <strong>chậm hơn UDP về độ trễ</strong> vì tốn bước bắt tay, header lớn và phải chờ truyền lại gói mất — do đó các ứng dụng thời gian thực (thoại VoIP, họp trực tuyến, game bắn súng) chọn <strong>UDP</strong> để ưu tiên tốc độ thay vì khựng hình chờ gửi lại.</p>
          </div>
        `
      },
      {
        id: "ch1-s5",
        title: "1.5 Ethernet IEEE 802.3, Địa chỉ MAC, CSMA/CD & Giao thức ARP",
        badge: "Tầng 2",
        diagram: "csmacd_arp",
        html: `
          <h3 class="sub-title">Ethernet (IEEE 802.3) &amp; Địa chỉ MAC</h3>
          <ul>
            <li><strong>Ethernet (IEEE 802.3)</strong> hoạt động ở <strong>Tầng 1 (Physical)</strong> và <strong>Tầng 2 (Data Link)</strong>.</li>
            <li><strong>Địa chỉ MAC</strong> dài <strong>48 bit (6 byte)</strong>, viết dưới dạng <strong>12 chữ số Hex</strong> (VD: <code>00:1A:2B:3C:4D:5E</code>): 24 bit đầu là <strong>OUI</strong> (mã nhà sản xuất), 24 bit sau là số định danh duy nhất của card mạng (NIC).</li>
            <li><strong>Địa chỉ Broadcast tầng 2:</strong> <code>FF:FF:FF:FF:FF:FF</code> (gửi đến mọi thiết bị trong cùng LAN).</li>
            <li><strong>Cấu trúc Khung Ethernet chuẩn:</strong> <code>Preamble (7B) + SFD (1B) | Dst MAC (6B) | Src MAC (6B) | Type/Length (2B) | Payload (46–1500 byte) | FCS/CRC (4B)</code>. (Kích thước khung chuẩn tối thiểu 64 byte, tối đa 1518 byte chưa tính tag VLAN).</li>
          </ul>

          <h3 class="sub-title">Cơ chế CSMA/CD (Ethernet Half-Duplex trên Hub)</h3>
          <ol>
            <li><strong>CS (Carrier Sense):</strong> Nghe đường truyền xem có bận không.</li>
            <li>Đường truyền rảnh → bắt đầu truyền khung dữ liệu (MA – Multiple Access).</li>
            <li><strong>CD (Collision Detection):</strong> Vừa truyền vừa lắng nghe điện áp để phát hiện xung đột (2 máy cùng gửi).</li>
            <li>Nếu có va chạm → lập tức ngừng truyền dữ liệu và phát tín hiệu gây nhiễu <strong>Jamming (32 bit)</strong> để mọi máy trên mạng biết.</li>
            <li>Chạy thuật toán <strong>Truncated Binary Exponential Backoff:</strong> sau lần va chạm thứ <em>n</em>, chọn ngẫu nhiên số nguyên <code>k ∈ [0, 2ⁿ − 1]</code> (tối đa n=10 → [0, 1023]), chờ <code>k × Slot Time</code> rồi thử gửi lại.</li>
            <li>Nếu va chạm vượt quá <strong>16 lần liên tiếp</strong> → hủy khung và báo lỗi lên tầng trên.</li>
          </ol>
          <p><strong>Thực tế hiện nay:</strong> Mạng dùng <strong>Switch hoạt động ở chế độ Full-Duplex</strong> (gửi và nhận trên cặp dây riêng, mỗi cổng 1 Collision Domain) nên <strong>không còn xảy ra va chạm</strong> và không cần kích hoạt CSMA/CD.</p>

          <h3 class="sub-title">Giao thức ARP (Address Resolution Protocol)</h3>
          <ul>
            <li>Là <strong>cầu nối giữa tầng 3 và tầng 2</strong>: dùng khi thiết bị đã biết <strong>IP đích (trong cùng LAN)</strong> nhưng chưa biết <strong>MAC đích</strong> để đóng khung Ethernet.</li>
            <li><strong>ARP Request:</strong> Gửi dạng <strong>Broadcast</strong> (<code>FF:FF:FF:FF:FF:FF</code>) hỏi <em>"Ai có IP X thì báo cho tôi biết MAC?"</em>.</li>
            <li><strong>ARP Reply:</strong> Chỉ máy có đúng IP X trả lời lại dạng <strong>Unicast</strong> gửi trực tiếp cho máy hỏi.</li>
            <li>Kết quả được lưu tạm trong <strong>ARP Cache</strong> (kiểm tra bằng lệnh <code>arp -a</code>) để tái sử dụng, tránh hỏi lại liên tục.</li>
          </ul>
        `
      },
      {
        id: "ch1-s6",
        title: "1.6 Mạng không dây WLAN (IEEE 802.11) & CSMA/CA",
        badge: "Wi-Fi",
        html: `
          <ul>
            <li><strong>Chuẩn WLAN:</strong> <strong>IEEE 802.11</strong> (các thế hệ Wi-Fi 4: 802.11n, Wi-Fi 5: 802.11ac, Wi-Fi 6/6E: 802.11ax, Wi-Fi 7: 802.11be).</li>
            <li><strong>Tại sao Wi-Fi KHÔNG dùng CSMA/CD mà dùng CSMA/CA?</strong> Vì trên môi trường sóng vô tuyến, máy phát không thể vừa phát sóng mạnh vừa nghe đồng thời tín hiệu yếu để phát hiện va chạm (và gặp bài toán <em>nút ẩn – Hidden Node</em>). Do đó Wi-Fi dùng <strong>CSMA/CA (Collision Avoidance – Tránh va chạm)</strong>: nghe kênh rảnh, chờ khoảng ngẫu nhiên, có thể bắt tay <strong>RTS / CTS</strong> (Request/Clear to Send) và bắt buộc có <strong>ACK</strong> xác nhận ở tầng 2.</li>
            <li><strong>Kiến trúc BSS vs ESS:</strong>
              <ul>
                <li><strong>BSS (Basic Service Set):</strong> Vùng phủ sóng của <strong>1 Access Point</strong> (định danh bởi BSSID = MAC của AP).</li>
                <li><strong>ESS (Extended Service Set):</strong> <strong>Nhiều AP</strong> nối qua mạng xương sống (Distribution System) dùng <strong>chung một tên mạng SSID</strong> giúp thiết bị di chuyển (roaming) liền mạch giữa các phòng/tầng.</li>
              </ul>
            </li>
            <li><strong>Băng tần sóng Wi-Fi:</strong>
              <ul>
                <li><strong>2.4 GHz:</strong> Phủ sóng xa, xuyên tường tốt, nhưng tốc độ thấp hơn và dễ nhiễu (chỉ có 3 kênh không chồng lấn: 1, 6, 11).</li>
                <li><strong>5 GHz:</strong> Tốc độ cao, nhiều kênh ít nhiễu, nhưng xuyên tường kém và tầm phủ ngắn hơn 2.4 GHz.</li>
                <li><strong>6 GHz (Wi-Fi 6E / 7):</strong> Băng thông cực rộng, siêu tốc độ, ít nhiễu nhất, phạm vi phủ ngắn nhất.</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        id: "ch1-s7",
        title: "1.7 Quy trình truyền gói tin Hop-by-Hop (Cùng LAN vs Khác LAN)",
        badge: "Cực quan trọng",
        diagram: "hop_by_hop",
        html: `
          <p>Trước khi gửi gói tin đến IP đích, máy nguồn thực hiện phép <strong>AND</strong> giữa IP nguồn/đích với Subnet Mask của mình để biết đích nằm <strong>cùng mạng LAN</strong> hay <strong>khác mạng LAN</strong>:</p>
          <ul>
            <li><strong>Trường hợp 1 – Cùng LAN:</strong> Máy nguồn hỏi <strong>ARP trực tiếp cho IP máy đích</strong>, đóng khung với <code>Dst MAC = MAC máy đích</code> rồi gửi qua Switch.</li>
            <li><strong>Trường hợp 2 – Khác LAN:</strong> Máy nguồn <strong>KHÔNG hỏi ARP máy đích</strong> (vì gói ARP Broadcast bị Router chặn lại!). Thay vào đó, máy nguồn hỏi <strong>ARP cho Default Gateway</strong>, đặt <code>Dst MAC = MAC cổng Router</code> nhưng giữ <code>Dst IP = IP máy đích</code>.</li>
          </ul>

          <div class="callout callout-formula">
            <div class="callout-title">🔑 Quy tắc vàng đi thi (Thuộc lòng 100%)</div>
            <p>Khi gói tin đi từ PC nguồn sang PC đích qua nhiều Router:<br>
            • <strong>Địa chỉ IP nguồn &amp; IP đích: GIỮ NGUYÊN</strong> xuyên suốt hành trình (khi không dùng NAT).<br>
            • <strong>Địa chỉ MAC nguồn &amp; MAC đích: THAY ĐỔI ở mỗi chặng (qua mỗi Router)</strong> vì Router bóc khung L2 cũ và đóng khung L2 mới cho chặng tiếp theo.<br>
            • <strong>Switch Layer 2</strong> khi chuyển tiếp khung sẽ <strong>KHÔNG thay đổi cả IP lẫn MAC</strong>.</p>
          </div>
        `
      }
    ]
  },

  /* ========================================================================
     CHƯƠNG 2: ĐỊA CHỈ IP – IPv4, SUBNET, VLSM & IPv6 (113 SLIDES)
     ======================================================================== */
  {
    id: 2,
    shortTitle: "Địa chỉ IP (v4 & v6)",
    title: "Chương 2: Địa chỉ IP (IPv4, NAT, FLSM, VLSM & IPv6)",
    slides: "113 slides",
    banner: "assets/ch2.jpg",
    video: {
      src: "assets/videos/ch2.mp4?v=20261228",
      title: "Video minh họa Chương 2: Chia mạng VLSM, NAT/PAT & Thuật toán IPv6 EUI-64",
      highlights: ["Phân lớp IPv4 & Private NAT/PAT", "Chia khối FLSM & VLSM không chồng lấn", "Rút gọn IPv6 2 quy tắc", "Đảo bit 7 EUI-64"]
    },
    summary: "Làm chủ tuyệt đối IPv4 32-bit, phân lớp A–E, IP Private & NAT/PAT, chia mạng con FLSM, VLSM, gộp mạng CIDR/Supernetting, và trọn bộ IPv6 (rút gọn, thuật toán EUI-64 đảo bit 7, phân loại địa chỉ).",
    tags: ["Phân lớp A–E", "IP Private & NAT", "Subnetting FLSM", "VLSM & CIDR", "IPv6 rút gọn", "EUI-64"],
    sections: [
      {
        id: "ch2-s1",
        title: "2.1 Cấu trúc IPv4, Hệ nhị phân, Phân lớp A–E & Địa chỉ đặc biệt",
        badge: "Nền tảng",
        html: `
          <p><strong>IPv4</strong> dài <strong>32 bit</strong> (<code>2³² ≈ 4.3 tỷ</code> địa chỉ), chia thành <strong>4 octet (4 byte)</strong> viết dạng thập phân chấm (VD: <code>192.168.1.10</code>). Mỗi octet gồm 8 bit có trọng số lần lượt là: <strong><code>128 · 64 · 32 · 16 · 8 · 4 · 2 · 1</code></strong> (giá trị từ <code>0</code> đến <code>255</code>).</p>

          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng phân lớp IPv4 A B C D E">
            <table class="data-table">
              <thead><tr><th>Lớp</th><th>Bit đầu</th><th>Octet đầu</th><th>Mask mặc định</th><th>Số mạng</th><th>Số Host/mạng</th><th>Mục đích</th></tr></thead>
              <tbody>
                <tr><td><strong>A</strong></td><td><code>0</code></td><td><strong>1 – 126</strong></td><td><code>/8</code> (255.0.0.0)</td><td><code>2⁷ − 2 = 126</code></td><td><code>2²⁴ − 2 = 16.777.214</code></td><td>Mạng rất lớn (trừ 0.0.0.0/8 &amp; 127.0.0.0/8)</td></tr>
                <tr><td><strong>B</strong></td><td><code>10</code></td><td><strong>128 – 191</strong></td><td><code>/16</code> (255.255.0.0)</td><td><code>2¹⁴ = 16.384</code></td><td><code>2¹⁶ − 2 = 65.534</code></td><td>Mạng trung bình – lớn</td></tr>
                <tr><td><strong>C</strong></td><td><code>110</code></td><td><strong>192 – 223</strong></td><td><code>/24</code> (255.255.255.0)</td><td><code>2²¹ = 2.097.152</code></td><td><code>2⁸ − 2 = 254</code></td><td>Mạng nhỏ (LAN phổ biến)</td></tr>
                <tr><td><strong>D</strong></td><td><code>1110</code></td><td><strong>224 – 239</strong></td><td>Không chia host</td><td colspan="2"><strong>Multicast</strong> (gửi theo nhóm)</td><td><code>.1</code> all hosts, <code>.2</code> all routers, <code>.5/.6</code> OSPF, <code>.9</code> RIPv2, <code>.10</code> EIGRP</td></tr>
                <tr><td><strong>E</strong></td><td><code>1111</code></td><td><strong>240 – 255</strong></td><td>Không chia host</td><td colspan="2">Dự phòng / Nghiên cứu</td><td><code>255.255.255.255</code> = Limited Broadcast</td></tr>
              </tbody>
            </table>
          </div>

          <h3 class="sub-title">Các địa chỉ IPv4 đặc biệt không gán cho Host</h3>
          <ul>
            <li><strong>Địa chỉ mạng (Network ID):</strong> Toàn bộ bit phần Host bằng <code>0</code> — đại diện cho cả mạng con.</li>
            <li><strong>Địa chỉ quảng bá (Broadcast):</strong> Toàn bộ bit phần Host bằng <code>1</code> — gửi đến mọi máy trong mạng con đó.</li>
            <li><strong>Loopback <code>127.0.0.0/8</code></strong> (thường dùng <code>127.0.0.1</code>): Tự kiểm tra chồng giao thức TCP/IP trên chính máy mình (gói tin không đi ra card mạng).</li>
            <li><strong>APIPA <code>169.254.0.0/16</code>:</strong> Windows tự cấp khi máy đặt nhận IP động nhưng <strong>không liên hệ được DHCP Server</strong>.</li>
            <li><strong><code>0.0.0.0</code>:</strong> Địa chỉ chưa xác định (client mới xin DHCP) hoặc biểu diễn tuyến mặc định (<code>0.0.0.0/0</code>).</li>
          </ul>
        `
      },
      {
        id: "ch2-s2",
        title: "2.2 IP Private (RFC 1918), IP Public, NAT / PAT & CGNAT",
        badge: "Hay ra thi",
        diagram: "nat_pat_private",
        html: `
          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng 3 dải IP Private RFC 1918 và CGNAT">
            <table class="data-table">
              <thead><tr><th>Loại</th><th>Dải địa chỉ</th><th>CIDR</th><th>Phạm vi đầy đủ</th></tr></thead>
              <tbody>
                <tr><td><strong>Private Lớp A</strong></td><td>1 mạng /8</td><td><code>10.0.0.0/8</code></td><td><code>10.0.0.0</code> – <code>10.255.255.255</code></td></tr>
                <tr><td><strong>Private Lớp B</strong></td><td>16 mạng /16</td><td><code>172.16.0.0/12</code></td><td><code>172.16.0.0</code> – <strong><code>172.31.255.255</code></strong></td></tr>
                <tr><td><strong>Private Lớp C</strong></td><td>256 mạng /24</td><td><code>192.168.0.0/16</code></td><td><code>192.168.0.0</code> – <code>192.168.255.255</code></td></tr>
                <tr><td><strong>CGNAT (RFC 6598)</strong></td><td>Dành riêng cho ISP</td><td><code>100.64.0.0/10</code></td><td><code>100.64.0.0</code> – <code>100.127.255.255</code> (NAT cấp nhà mạng)</td></tr>
              </tbody>
            </table>
          </div>

          <ul>
            <li><strong>IP Private</strong> dùng tự do trong mạng nội bộ, <strong>không thể định tuyến trực tiếp trên Internet</strong>. Muốn ra Internet phải qua <strong>NAT (Network Address Translation)</strong> trên Router biên.</li>
            <li><strong>3 kiểu NAT:</strong>
              <ul>
                <li><strong>Static NAT:</strong> Ánh xạ cố định <strong>1 Private ↔ 1 Public</strong> (dùng công bố Web/Mail Server nội bộ ra ngoài).</li>
                <li><strong>Dynamic NAT:</strong> Ánh xạ động nhiều Private ↔ 1 nhóm (pool) IP Public.</li>
                <li><strong>PAT (NAT Overload):</strong> Phổ biến nhất! Cho phép <strong>hàng trăm thiết bị Private dùng chung 1 IP Public</strong> bằng cách phân biệt qua số hiệu <strong>Port nguồn</strong>.</li>
              </ul>
            </li>
          </ul>

          <div class="callout callout-trap">
            <div class="callout-title">⚠️ Bẫy trắc nghiệm RFC 1918</div>
            <p><code>172.32.0.1</code> hay <code>172.15.1.1</code> đều là <strong>IP Public</strong> (KHÔNG phải Private)! Dải Private lớp B chỉ chạy từ <strong>172.16 đến 172.31</strong> (prefix <code>/12</code>, không phải <code>/16</code>).</p>
          </div>
        `
      },
      {
        id: "ch2-s3",
        title: "2.3 Chia mạng con cố định (FLSM / Subnetting) & Bảng tra nhanh",
        badge: "Tính toán",
        html: `
          <div class="callout callout-formula">
            <div class="callout-title">📐 5 Công thức Subnetting bất biến</div>
            <ul>
              <li><strong>Network ID</strong> = <code>IP AND Subnet Mask</code> (tính theo từng bit: <code>1 AND 1 = 1</code>, còn lại bằng <code>0</code>).</li>
              <li>Mượn <code>n</code> bit từ phần Host → tạo ra <strong><code>2ⁿ</code> mạng con</strong>.</li>
              <li>Còn lại <code>h</code> bit phần Host (<code>h = 32 − prefix</code>) → mỗi mạng con có <strong><code>2ʰ − 2</code> host dùng được</strong> (trừ 1 Network &amp; 1 Broadcast).</li>
              <li><strong>Bước nhảy (Block Size / Magic Number):</strong> <code>B = 256 − giá_trị_octet_mask_thay_đổi = 2^(số bit 0 trong octet đó)</code>.</li>
              <li><strong>Điều kiện chia được mạng:</strong> Mượn <code>n</code> bit đủ số mạng con và giữ lại <code>h</code> bit đủ host sao cho <strong><code>n + h ≤ tổng số bit host gốc</code></strong>.</li>
            </ul>
          </div>

          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng tra nhanh Subnet Mask từ /24 đến /30">
            <table class="data-table">
              <thead><tr><th>Prefix</th><th>Subnet Mask</th><th>Bit mượn (từ /24)</th><th>Bit Host (h)</th><th>Block Size</th><th>Host dùng được (2ʰ − 2)</th></tr></thead>
              <tbody>
                <tr><td><code>/24</code></td><td><code>255.255.255.0</code></td><td>0</td><td>8</td><td>256</td><td><strong>254</strong></td></tr>
                <tr><td><code>/25</code></td><td><code>255.255.255.128</code></td><td>1</td><td>7</td><td>128</td><td><strong>126</strong></td></tr>
                <tr><td><code>/26</code></td><td><code>255.255.255.192</code></td><td>2</td><td>6</td><td>64</td><td><strong>62</strong></td></tr>
                <tr><td><code>/27</code></td><td><code>255.255.255.224</code></td><td>3</td><td>5</td><td>32</td><td><strong>30</strong></td></tr>
                <tr><td><code>/28</code></td><td><code>255.255.255.240</code></td><td>4</td><td>4</td><td>16</td><td><strong>14</strong></td></tr>
                <tr><td><code>/29</code></td><td><code>255.255.255.248</code></td><td>5</td><td>3</td><td>8</td><td><strong>6</strong></td></tr>
                <tr><td><code>/30</code></td><td><code>255.255.255.252</code></td><td>6</td><td>2</td><td>4</td><td><strong>2</strong> (chuẩn liên kết WAN P2P!)</td></tr>
              </tbody>
            </table>
          </div>

          <div class="callout callout-example">
            <div class="callout-title">✅ Ví dụ giải nhanh: Tìm Network, Broadcast &amp; kiểm tra 2 IP cùng subnet</div>
            <p><strong>Đề:</strong> Cho IP <code>192.168.10.75/26</code>. Tìm địa chỉ mạng, broadcast, dải host và xem <code>192.168.10.120/26</code> có cùng subnet không?<br>
            <strong>Giải:</strong><br>
            1. <code>/26</code> → Subnet Mask là <code>255.255.255.192</code> → <strong>Block Size = 256 − 192 = 64</strong>.<br>
            2. Các bội số của 64 là: <code>0, 64, 128, 192</code>. Vì <code>64 ≤ 75 &lt; 128</code> nên:<br>
            • <strong>Network ID:</strong> <code>192.168.10.64</code><br>
            • <strong>Broadcast:</strong> <code>192.168.10.127</code> (trước bội kế tiếp 128)<br>
            • <strong>Dải Host dùng được:</strong> <code>192.168.10.65</code> → <code>192.168.10.126</code> (62 host).<br>
            3. Kiểm tra <code>.120</code>: cũng nằm trong <code>[64 .. 127]</code> → <strong>CÙNG SUBNET</strong> (giao tiếp trực tiếp qua Switch, không cần Router).</p>
          </div>
        `
      },
      {
        id: "ch2-s4",
        title: "2.4 Chia mạng VLSM, CIDR & Gộp mạng (Supernetting)",
        badge: "Tính toán",
        diagram: "subnet_vlsm",
        html: `
          <ul>
            <li><strong>FLSM (Fixed-Length Subnet Mask):</strong> Mọi mạng con dùng <strong>cùng 1 subnet mask</strong> → lãng phí IP lớn khi các phòng ban có quy mô khác nhau (ví dụ link WAN chỉ cần 2 IP mà phải cấp cả /26).</li>
            <li><strong>VLSM (Variable-Length Subnet Mask):</strong> Chia nhỏ mạng con với <strong>các độ dài prefix khác nhau</strong> vừa khít nhu cầu từng phòng → tiết kiệm tối đa IPv4.</li>
            <li><strong>Classful vs Classless:</strong> Giao thức <strong>Classful</strong> (RIPv1, IGRP) <em>không gửi kèm Subnet Mask</em> nên <strong>không hỗ trợ VLSM/CIDR</strong>. Giao thức <strong>Classless</strong> (RIPv2, OSPF, EIGRP, BGP-4) <em>gửi kèm Subnet Mask</em> → hỗ trợ đầy đủ VLSM &amp; CIDR.</li>
          </ul>

          <div class="callout callout-example">
            <div class="callout-title">✅ Ví dụ chuẩn: Gộp mạng (Route Summarization / Supernetting)</div>
            <p><strong>Đề:</strong> Gộp 4 mạng liền kề <code>192.168.4.0/24</code>, <code>192.168.5.0/24</code>, <code>192.168.6.0/24</code>, <code>192.168.7.0/24</code> thành 1 tuyến tổng hợp duy nhất.<br>
            <strong>Giải:</strong> Đổi octet thứ 3 sang nhị phân:<br>
            <code>4 = 000001|00</code> · <code>5 = 000001|01</code> · <code>6 = 000001|10</code> · <code>7 = 000001|11</code><br>
            → Giống nhau 6 bit đầu ở octet 3 ⇒ tổng số bit giống = <code>8 + 8 + 6 = 22</code> ⇒ Tuyến gộp là <strong><code>192.168.4.0/22</code></strong> (Mask <code>255.255.252.0</code>).<br>
            <em>Mẹo kiểm tra nhanh:</em> Gộp <code>2ᵏ</code> mạng /24 liên tiếp → prefix giảm <code>k</code> bit, và octet bắt đầu PHẢI chia hết cho <code>2ᵏ</code> (ở đây 4 chia hết cho 4 ✓; còn <code>.5</code>–<code>.8</code> KHÔNG gộp thành 1 mạng /22 được!).</p>
          </div>
        `
      },
      {
        id: "ch2-s5",
        title: "2.5 Địa chỉ IPv6: Cấu trúc 128-bit, Rút gọn, EUI-64 & Phân loại",
        badge: "Cuối kỳ có thi!",
        diagram: "ipv6_eui64",
        html: `
          <h3 class="sub-title">IPv4 vs IPv6 (Những điểm thay đổi cốt lõi)</h3>
          <ul>
            <li><strong>Độ dài:</strong> IPv6 dài <strong>128 bit</strong> (<code>2¹²⁸ ≈ 3.4 × 10³⁸</code> địa chỉ), viết thành <strong>8 nhóm × 4 chữ số thập lục phân (Hex)</strong> phân cách bằng dấu hai chấm <code>:</code>.</li>
            <li><strong>Cấu trúc chuẩn Unicast:</strong> <code>64 bit Network Prefix</code> (gồm 48 bit Global Routing Prefix + 16 bit Subnet ID) + <code>64 bit Interface ID</code>.</li>
            <li><strong>Khác biệt lớn:</strong> IPv6 <strong>KHÔNG cần NAT</strong> (đủ địa chỉ công cộng cho mọi thiết bị), <strong>KHÔNG có địa chỉ Broadcast</strong> (thay bằng Multicast &amp; Anycast), Header đơn giản cố định 40 byte, hỗ trợ tự cấu hình không trạng thái <strong>SLAAC</strong>.</li>
          </ul>

          <h3 class="sub-title">2 Quy tắc rút gọn IPv6 (Thuộc để làm trắc nghiệm 100%)</h3>
          <ol>
            <li><strong>Bỏ các số 0 đứng đầu (leading zeros)</strong> trong mỗi nhóm 4 ký tự (VD: <code>00ab → ab</code>, <code>0000 → 0</code>). <em>KHÔNG bao giờ bỏ số 0 ở cuối nhóm!</em> (<code>0a00 → a00</code>, cấm viết <code>a</code>).</li>
            <li><strong>Thay thế 1 chuỗi các nhóm <code>0000</code> liên tiếp bằng <code>::</code></strong> — chỉ được dùng <strong>DUY NHẤT 1 LẦN</strong> trong cả địa chỉ (ưu tiên chuỗi dài nhất; nếu dài bằng nhau thì ưu tiên chuỗi bên trái theo RFC 5952).</li>
          </ol>

          <div class="callout callout-example">
            <div class="callout-title">✅ Ví dụ Rút gọn &amp; Khai triển IPv6 + Tính EUI-64</div>
            <p><strong>1. Rút gọn:</strong> <code>2001:0db8:0000:0000:0000:ff00:0042:8329</code> → bỏ 0 đầu: <code>2001:db8:0:0:0:ff00:42:8329</code> → gộp chuỗi 0: <strong><code>2001:db8::ff00:42:8329</code></strong>.<br>
            <strong>2. Tính EUI-64 từ MAC <code>5C:26:0A:11:22:33</code> với prefix <code>FE80::/64</code>:</strong><br>
            • Tách đôi + chèn <code>FFFE</code>: <code>5C26:0AFF:FE11:2233</code>.<br>
            • Đảo bit thứ 7 (U/L, trọng số 2) của byte đầu <code>5C₁₆</code>: <code>C = 1100₂</code> → đảo bit trọng số 2 thành <code>1110₂ = E</code> ⇒ <code>5C → 5E</code>.<br>
            • Kết quả Link-Local: <strong><code>FE80::5E26:AFF:FE11:2233</code></strong>.</p>
          </div>

          <h3 class="sub-title">Phân loại các địa chỉ IPv6 quan trọng</h3>
          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng phân loại địa chỉ IPv6">
            <table class="data-table">
              <thead><tr><th>Loại địa chỉ IPv6</th><th>Prefix / Dạng</th><th>Tương đương IPv4 &amp; Ý nghĩa</th></tr></thead>
              <tbody>
                <tr><td><strong>Global Unicast (GUA)</strong></td><td><code>2000::/3</code> (thường <code>2001:</code>, <code>2400:</code>)</td><td>Tương đương <strong>IP Public</strong>, định tuyến toàn cầu trên Internet</td></tr>
                <tr><td><strong>Link-Local</strong></td><td><code>FE80::/10</code></td><td>Giao tiếp nội bộ trong 1 liên kết/LAN (không qua Router); mọi cổng IPv6 bắt buộc có</td></tr>
                <tr><td><strong>Unique Local (ULA)</strong></td><td><code>FC00::/7</code> (<code>FD00::/8</code>)</td><td>Tương đương <strong>IP Private</strong> (RFC 1918), dùng nội bộ doanh nghiệp</td></tr>
                <tr><td><strong>Loopback</strong></td><td><code>::1/128</code></td><td>Tương đương <code>127.0.0.1</code></td></tr>
                <tr><td><strong>Unspecified</strong></td><td><code>::/128</code></td><td>Tương đương <code>0.0.0.0</code> (chưa có IP; default route IPv6 là <code>::/0</code>)</td></tr>
                <tr><td><strong>Multicast</strong></td><td><code>FF00::/8</code></td><td>Thay thế Broadcast (VD: <code>FF02::1</code> all nodes, <code>FF02::2</code> all routers)</td></tr>
                <tr><td><strong>Anycast</strong></td><td>Lấy từ dải Unicast</td><td>Nhiều máy dùng chung 1 IP, gói tin tự đến <strong>thiết bị gần nhất</strong> theo bảng định tuyến</td></tr>
              </tbody>
            </table>
          </div>
        `
      }
    ]
  },

  /* ========================================================================
     CHƯƠNG 3: CÁC KỸ THUẬT PHỔ BIẾN TRÊN HẠ TẦNG MẠNG (221 SLIDES)
     ======================================================================== */
  {
    id: 3,
    shortTitle: "Hạ tầng mạng",
    title: "Chương 3: Kỹ thuật hạ tầng mạng (Routing, RIP, OSPF, VLAN, STP)",
    slides: "221 slides",
    banner: "assets/ch3.jpg",
    video: {
      src: "assets/videos/ch3.mp4?v=20261228",
      title: "Video minh họa Chương 3: Longest Prefix Match, OSPF, Trunk 802.1Q & Vòng STP",
      highlights: ["LPM thắng AD thế nào?", "OSPF 7 trạng thái & DR/BDR", "VLAN & Thẻ 802.1Q 4 byte", "Vòng 3 Switch bầu Root & Block"]
    },
    summary: "Chương dài và nặng điểm nhất: Nguyên lý định tuyến, Longest Prefix Match & AD, Static Route, CLI Cisco IOS, RIPv1/v2, OSPFv2, EIGRP, BGP, VLAN, Trunk 802.1Q, Native VLAN, Inter-VLAN Routing và STP/RSTP.",
    tags: ["LPM & AD", "Static Route", "RIPv2", "OSPFv2", "EIGRP & BGP", "VLAN & 802.1Q", "Inter-VLAN", "STP & RSTP"],
    sections: [
      {
        id: "ch3-s1",
        title: "3.1 Nguyên lý định tuyến, show ip route, Longest Prefix Match & AD",
        badge: "Cốt lõi",
        diagram: "routing_lpm",
        html: `
          <h3 class="sub-title">Khác biệt khi gặp đích lạ: Switch vs Router</h3>
          <ul>
            <li><strong>Switch L2:</strong> Nếu MAC đích chưa có trong bảng MAC → <strong>Flood</strong> khung ra mọi cổng (trừ cổng nhận).</li>
            <li><strong>Router L3:</strong> Nếu IP đích không khớp bất kỳ tuyến nào (và không có Default Route <code>0.0.0.0/0</code>) → <strong>Hủy gói tin (Drop)</strong> và gửi lại thông báo lỗi <strong>ICMP Destination Unreachable</strong>.</li>
          </ul>

          <h3 class="sub-title">7 bước Router xử lý 1 gói tin &amp; Ký hiệu bảng định tuyến</h3>
          <ol>
            <li>Kiểm tra <strong>FCS</strong> (lỗi thì hủy).</li>
            <li>Bóc bỏ Header/Trailer lớp 2 (Ethernet).</li>
            <li>Kiểm tra &amp; giảm <strong>TTL đi 1</strong> (nếu <code>TTL = 0</code> → hủy gói và trả <strong>ICMP Time Exceeded</strong>, cơ chế chống vòng lặp lớp 3).</li>
            <li>Tra bảng định tuyến theo quy tắc <strong>Longest Prefix Match</strong> (khớp số bit prefix dài nhất).</li>
            <li>Kiểm tra kích thước gói với <strong>MTU</strong> cổng ra (phân mảnh nếu cần).</li>
            <li>Tìm MAC của Next-Hop (hoặc đích nếu nối trực tiếp) bằng <strong>ARP</strong>.</li>
            <li>Đóng khung lớp 2 mới (Src MAC = cổng ra Router, Dst MAC = Next-Hop) và đẩy ra cổng.</li>
          </ol>

          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng ký hiệu show ip route và chỉ số AD mặc định">
            <table class="data-table">
              <thead><tr><th>Ký hiệu</th><th>Nguồn tuyến đường</th><th>AD mặc định</th><th>Ghi chú</th></tr></thead>
              <tbody>
                <tr><td><code>C</code> / <code>L</code></td><td>Connected / Local (cổng cắm trực tiếp)</td><td><strong>0</strong></td><td><code>L</code> là IP chính xác <code>/32</code> của cổng Router</td></tr>
                <tr><td><code>S</code> / <code>S*</code></td><td>Static Route / Default Static</td><td><strong>1</strong></td><td><code>*</code> = Candidate Default (ứng viên tuyến mặc định)</td></tr>
                <tr><td><code>D</code></td><td>EIGRP nội bộ (Summary = 5; ngoại vùng = 170)</td><td><strong>90</strong></td><td>Độc quyền Cisco (chuẩn mở hóa một phần RFC 7868)</td></tr>
                <tr><td><code>B</code></td><td>eBGP (<strong>20</strong>) / iBGP (<strong>200</strong>)</td><td><strong>20 / 200</strong></td><td>Định tuyến giữa các hệ tự trị AS (Internet)</td></tr>
                <tr><td><code>O</code></td><td>OSPF (Open Shortest Path First)</td><td><strong>110</strong></td><td>Link-State chuẩn mở (IS-IS có AD = <strong>115</strong>)</td></tr>
                <tr><td><code>R</code></td><td>RIP (Routing Information Protocol)</td><td><strong>120</strong></td><td>Distance Vector; AD = <strong>255</strong> là hoàn toàn không tin cậy</td></tr>
              </tbody>
            </table>
          </div>

          <div class="callout callout-trap">
            <div class="callout-title">⚠️ Bẫy kinh điển: AD vs Longest Prefix Match</div>
            <p>• <strong>AD và Metric</strong> chỉ dùng để so sánh khi 2 tuyến học về <strong>CÙNG MỘT MẠNG ĐÍCH &amp; CÙNG PREFIX</strong> (AD nhỏ hơn được nạp vào bảng định tuyến; cùng giao thức thì so Metric nhỏ hơn; bằng cả hai thì chạy cân bằng tải <strong>ECMP</strong>).<br>
            • Khi <strong>chuyển tiếp gói tin</strong>, <strong>Longest Prefix Match THẮNG TUYỆT ĐỐI</strong>! Ví dụ tuyến RIP <code>/26</code> (AD 120) <strong>luôn thắng</strong> Static Route <code>/24</code> (AD 1) nếu cả hai cùng khớp IP đích!</p>
          </div>
        `
      },
      {
        id: "ch3-s2",
        title: "3.2 Định tuyến tĩnh (Static Route), Cấu tạo Router & Cisco IOS CLI",
        badge: "Thực hành",
        html: `
          <h3 class="sub-title">4 loại Định tuyến tĩnh (Static Route)</h3>
          <ul>
            <li><strong>Standard Static Route:</strong> <code>ip route 192.168.2.0 255.255.255.0 10.0.0.2</code> (trỏ tới 1 mạng cụ thể).</li>
            <li><strong>Default Static Route:</strong> <code>ip route 0.0.0.0 0.0.0.0 203.0.113.1</code> — "tuyến cứu cánh cuối cùng" khớp mọi địa chỉ chưa có trong bảng (thường dùng cho mạng Stub đi ra Internet).</li>
            <li><strong>Summary Static Route:</strong> Gom nhiều mạng con liền kề thành 1 dòng ngắn gọn (VD 4 mạng <code>/24</code> thành <code>/22</code>) giúp giảm kích thước bảng định tuyến.</li>
            <li><strong>Floating Static Route (Tĩnh dự phòng):</strong> Gán <strong>AD lớn hơn tuyến chính</strong> (VD tuyến chính OSPF AD=110 thì đặt dự phòng <code>ip route ... 120</code> hoặc sau Static AD=1 thì đặt AD=5). Tuyến này nằm ẩn, chỉ bật lên khi tuyến chính rớt. <em>Lưu ý:</em> nếu sự cố xảy ra xa hơn cổng trực tiếp (Next-Hop không rớt), tuyến tĩnh có thể không tự chuyển đổi được nếu thiếu theo dõi (IP SLA).</li>
          </ul>

          <h3 class="sub-title">Bộ nhớ Router Cisco &amp; 6 Chế độ CLI</h3>
          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng 4 loại bộ nhớ Router Cisco">
            <table class="data-table">
              <thead><tr><th>Bộ nhớ</th><th>Dữ liệu lưu trữ</th><th>Tắt nguồn có mất không?</th></tr></thead>
              <tbody>
                <tr><td><strong>RAM</strong></td><td><code>running-config</code>, bảng định tuyến, bảng ARP, bộ đệm gói</td><td><strong>CÓ MẤT</strong> (Volatile)</td></tr>
                <tr><td><strong>NVRAM</strong></td><td><code>startup-config</code> (lưu bằng <code>copy run start</code> hoặc <code>write mem</code>)</td><td><strong>KHÔNG MẤT</strong></td></tr>
                <tr><td><strong>Flash</strong></td><td>Hệ điều hành <strong>Cisco IOS</strong> (và file <code>vlan.dat</code> trên Switch)</td><td><strong>KHÔNG MẤT</strong></td></tr>
                <tr><td><strong>ROM</strong></td><td>Chương trình kiểm tra khởi động <strong>POST</strong>, Bootstrap, chế độ cứu hộ <strong>ROMMON</strong></td><td><strong>KHÔNG MẤT</strong></td></tr>
              </tbody>
            </table>
          </div>

          <div class="callout callout-cli">
            <div class="callout-title">⌨️ Mẹo lệnh Cisco IOS CLI hay hỏi</div>
            <ul>
              <li><code>Router&gt;</code> (User EXEC) → <code>enable</code> → <code>Router#</code> (Privileged EXEC) → <code>configure terminal</code> → <code>Router(config)#</code> (Global Config) → <code>Router(config-if)#</code> / <code>(config-router)#</code> / <code>(config-line)#</code>.</li>
              <li><code>no ip domain-lookup</code>: Tắt tra DNS mỗi khi gõ nhầm lệnh; <code>Ctrl+Shift+6</code>: Hủy tra DNS/ping đang treo; <code>do show ip route</code>: Chạy lệnh show ngay trong chế độ config; <code>copy running-config startup-config</code> (<code>wr</code>): Lưu cấu hình vào NVRAM.</li>
            </ul>
          </div>
        `
      },
      {
        id: "ch3-s3",
        title: "3.3 Định tuyến động (IGP / EGP, BGP) & Giao thức RIPv1 / RIPv2",
        badge: "Định tuyến động",
        html: `
          <h3 class="sub-title">Phân loại Giao thức định tuyến động</h3>
          <ul>
            <li><strong>Hệ tự trị (AS – Autonomous System):</strong> Tập hợp các mạng dưới cùng một quyền quản trị kỹ thuật (như 1 ISP hay tập đoàn lớn).</li>
            <li><strong>IGP (Interior Gateway Protocol – trong cùng 1 AS):</strong>
              <ul>
                <li><strong>Distance Vector:</strong> RIPv1/v2 (chỉ trao đổi bảng định tuyến với láng giềng trực tiếp, "nghe đồn").</li>
                <li><strong>Advanced DV / Hybrid:</strong> EIGRP.</li>
                <li><strong>Link State:</strong> OSPFv2/v3, IS-IS (xây bản đồ toàn mạng LSDB, chạy thuật toán Dijkstra).</li>
              </ul>
            </li>
            <li><strong>EGP (Exterior Gateway Protocol – giữa các AS khác nhau):</strong> Duy nhất hiện dùng là <strong>BGP-4</strong> — thuộc loại <strong>Path Vector</strong>, chạy trên <strong>TCP port 179</strong>, dùng thuộc tính <strong><code>AS_PATH</code></strong> để chống vòng lặp (gồm <strong>eBGP</strong> khác AS có AD=20 và <strong>iBGP</strong> cùng AS có AD=200).</li>
          </ul>

          <h3 class="sub-title">Giao thức RIP (RIPv1 vs RIPv2)</h3>
          <ul>
            <li><strong>Giao vận &amp; Metric:</strong> Chạy trên <strong>UDP port 520</strong>; <strong>AD = 120</strong>; Metric = <strong>Hop Count</strong> (tối đa <strong>15 hop</strong>, <strong>16 hop = không thể tới được / unreachable</strong> → chỉ hợp mạng nhỏ).</li>
            <li><strong>RIPv1 vs RIPv2:</strong>
              <ul>
                <li><strong>RIPv1:</strong> Classful (không gửi mask → không hỗ trợ VLSM/CIDR), gửi quảng bá <strong>Broadcast <code>255.255.255.255</code></strong>, không xác thực.</li>
                <li><strong>RIPv2:</strong> Classless (hỗ trợ VLSM/CIDR), gửi <strong>Multicast <code>224.0.0.9</code></strong>, hỗ trợ xác thực văn bản rõ và <strong>MD5</strong> (dùng <code>key chain</code>).</li>
              </ul>
            </li>
            <li><strong>4 bộ đếm thời gian RIP:</strong> Update = <strong>30 giây</strong> · Invalid = <strong>180 giây</strong> · Holddown = <strong>180 giây</strong> · Flush = <strong>240 giây</strong>.</li>
            <li><strong>6 cơ chế chống vòng lặp RIP:</strong> (1) Giới hạn tối đa 15 hop (16 = vô cực), (2) <strong>Split Horizon</strong> (không quảng bá tuyến ngược lại cổng vừa học được nó), (3) <strong>Route Poisoning</strong> (gắn metric = 16 khi mạng đứt), (4) <strong>Poison Reverse</strong> (trả ngược metric 16 để xác nhận), (5) <strong>Triggered Update</strong> (gửi cập nhật ngay khi có sự cố không chờ 30s), (6) <strong>Holddown Timer</strong> (tạm đóng băng tuyến vừa đứt 180s).</li>
          </ul>
          <pre><code>router rip
 version 2
 no auto-summary             ! Bắt buộc tắt để chạy VLSM/mạng không liên tục
 network 192.168.1.0
 passive-interface g0/0      ! Chặn gửi bản tin RIP về phía LAN người dùng
 default-information originate ! Phân phối tuyến mặc định cho các router RIP khác</code></pre>
        `
      },
      {
        id: "ch3-s4",
        title: "3.4 Giao thức OSPFv2 (Link-State) & Tổng quan EIGRP",
        badge: "Trọng tâm thi",
        diagram: "ospf_states",
        html: `
          <h3 class="sub-title">OSPFv2 (Open Shortest Path First – AD = 110)</h3>
          <ul>
            <li><strong>Đặc điểm:</strong> Chuẩn mở (RFC 2328), Link-State, Classless, chạy thuật toán đường đi ngắn nhất <strong>SPF (Dijkstra)</strong> trên cơ sở dữ liệu toàn vùng <strong>LSDB</strong> (xây từ các bản tin <strong>LSA</strong>). Mọi vùng (Area) đều phải kết nối về vùng xương sống <strong>Area 0 (Backbone)</strong>.</li>
            <li><strong>Metric = Cost = <code>Reference Bandwidth / Interface Bandwidth</code></strong> (mặc định RefBW = <code>100 Mbps</code> → nhược điểm: cổng 100M, 1G và 10G đều ra Cost = 1! Khắc phục bằng lệnh <code>auto-cost reference-bandwidth 10000</code> đồng bộ trên mọi router).</li>
            <li><strong>Thứ tự chọn Router-ID (32-bit dạng IPv4):</strong> (1) Lệnh thủ công <code>router-id X.X.X.X</code> → (2) IP cao nhất trên cổng <strong>Loopback</strong> đang hoạt động → (3) IP cao nhất trên cổng <strong>vật lý</strong> đang up/up.</li>
            <li><strong>5 gói tin OSPF:</strong> <code>Hello</code> (10s/Dead 40s trên Broadcast), <code>DBD</code> (Database Description), <code>LSR</code> (Request), <code>LSU</code> (Update), <code>LSAck</code> (Ack). Gửi tới Multicast <code>224.0.0.5</code> (AllSPFRouters) &amp; <code>224.0.0.6</code> (AllDRouters).</li>
            <li><strong>7 trạng thái:</strong> <code>Down → Init → 2-Way → ExStart → Exchange → Loading → Full</code>.</li>
            <li><strong>Bầu DR / BDR (giảm bùng nổ quan hệ láng giềng trên Ethernet):</strong> Priority cao nhất (<code>0–255</code>, mặc định <code>1</code>; đặt <code>0</code> = không bao giờ tham gia bầu), hòa thì Router-ID cao nhất thắng. <strong>Không chiếm quyền (non-preemptive)</strong>: thêm router Priority cao hơn cũng không cướp ngôi DR đang chạy trừ khi chạy <code>clear ip ospf process</code>. Hai router <strong>DROTHER</strong> với nhau chỉ dừng ở trạng thái <strong><code>2-Way</code></strong> (là hoàn toàn bình thường!).</li>
            <li><strong>Wildcard Mask:</strong> <code>255.255.255.255 − Subnet Mask</code> (VD <code>/24 → 0.0.0.255</code>; <code>/30 → 0.0.0.3</code>). Lưu ý: <strong>Process ID</strong> trong <code>router ospf 1</code> chỉ có ý nghĩa cục bộ (hai router khác Process ID vẫn kết bạn bình thường, nhưng <strong>Area ID, Hello/Dead timer, Subnet, xác thực</strong> PHẢI khớp!). Xác thực MD5 OSPF cấu hình trực tiếp trên cổng bằng <code>ip ospf message-digest-key</code>.</li>
          </ul>

          <h3 class="sub-title">EIGRP (Enhanced Interior Gateway Routing Protocol – AD = 90)</h3>
          <ul>
            <li>Hoạt động dựa trên thuật toán <strong>DUAL</strong> hội tụ cực nhanh, dùng Metric tổng hợp chủ yếu từ <strong>Bandwidth + Delay</strong>.</li>
            <li>Quản lý <strong>3 bảng:</strong> Neighbor Table, Topology Table, Routing Table.</li>
            <li>Thuật ngữ DUAL: <strong>FD</strong> (Feasible Distance – tổng chi phí từ mình tới đích), <strong>RD / AD</strong> (Reported Distance – chi phí hàng xóm báo tới đích), <strong>Successor</strong> (tuyến chính tốt nhất), <strong>Feasible Successor</strong> (tuyến dự phòng sẵn sàng chuyển ngay, thỏa điều kiện chống lặp <code>RD &lt; FD</code>).</li>
          </ul>
        `
      },
      {
        id: "ch3-s5",
        title: "3.5 VLAN, Trunk IEEE 802.1Q, Native VLAN & Định tuyến liên VLAN",
        badge: "Rất hay ra thi",
        diagram: "vlan_trunk_8021q",
        html: `
          <h3 class="sub-title">VLAN &amp; Dải VLAN ID (12 bit → 4096 giá trị)</h3>
          <ul>
            <li><strong>VLAN (Virtual LAN)</strong> chia 1 Switch vật lý thành nhiều mạng logic độc lập → <strong>chia nhỏ Broadcast Domain</strong>, tăng bảo mật, gom nhóm theo phòng ban bất kể vị trí địa lý.</li>
            <li><strong>Dải VLAN ID:</strong> <code>VLAN 1</code> (mặc định, không xóa/đổi tên được); <code>2–1001</code> (Normal Range – lưu trong <code>flash:vlan.dat</code>, muốn xóa sạch khi reset Switch phải chạy <code>delete flash:vlan.dat</code>); <code>1002–1005</code> (dành sẵn FDDI/Token Ring); <code>1006–4094</code> (Extended Range).</li>
            <li><strong>Các loại VLAN:</strong> Default VLAN (VLAN 1), Data VLAN, Voice VLAN (ưu tiên điện thoại IP), Management VLAN (quản trị từ xa SSH/SVI), Native VLAN.</li>
          </ul>

          <h3 class="sub-title">Trunk 802.1Q, DTP &amp; Bảo mật Native VLAN</h3>
          <ul>
            <li><strong>IEEE 802.1Q</strong> là chuẩn mở chèn thêm <strong>thẻ Tag 4 byte</strong> vào giữa khung Ethernet (thay thế hoàn toàn chuẩn cũ độc quyền <strong>ISL</strong> của Cisco vốn đóng gói thêm 26B Header + 4B Trailer).</li>
            <li><strong>Native VLAN</strong> (mặc định VLAN 1) là VLAN duy nhất truyền qua đường Trunk <strong>KHÔNG gắn thẻ (untagged)</strong>. Nếu 2 đầu Trunk đặt Native VLAN khác nhau → lỗi <strong>Native VLAN Mismatch</strong> gây trộn lẫn lưu lượng giữa 2 VLAN!</li>
            <li><strong>An toàn Trunk:</strong> Tắt thương lượng tự động DTP bằng <code>switchport nonegotiate</code>; đổi Native VLAN sang VLAN riêng không dùng cho user (VD VLAN 99) để chống tấn công <strong>VLAN Hopping (Double Tagging)</strong>; các cổng trống gán vào VLAN chết (Blackhole) và <code>shutdown</code>.</li>
            <li><strong>Cẩn thận lệnh:</strong> <code>switchport trunk allowed vlan 10,20</code> sẽ <strong>GHI ĐÈ</strong> danh sách cũ; muốn thêm/bớt phải dùng từ khóa <code>add</code> / <code>remove</code>!</li>
          </ul>

          <h3 class="sub-title">3 phương pháp Định tuyến liên VLAN (Inter-VLAN Routing)</h3>
          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng so sánh 3 cách Inter-VLAN Routing">
            <table class="data-table">
              <thead><tr><th>Phương pháp</th><th>Cơ chế cấu hình</th><th>Ưu / Nhược điểm</th></tr></thead>
              <tbody>
                <tr><td><strong>1. Legacy (Cổ điển)</strong></td><td>Mỗi VLAN kéo 1 dây cáp vật lý riêng cắm vào 1 cổng Router</td><td>Tốn cổng Router, không mở rộng được</td></tr>
                <tr><td><strong>2. Router-on-a-Stick (ROAS)</strong></td><td>1 cổng vật lý Router nối Trunk với Switch; chia nhiều cổng con <code>g0/0.10</code> gắn <code>encapsulation dot1Q 10</code> (thêm <code>native</code> nếu là Native VLAN); cổng cha <code>g0/0</code> phải <code>no shutdown</code></td><td>Tiết kiệm cổng Router; phù hợp doanh nghiệp vừa/nhỏ (tốc độ chia sẻ chung 1 cổng Trunk)</td></tr>
                <tr><td><strong>3. Switch Layer 3 (SVI)</strong></td><td>Bật <code>ip routing</code>, tạo VLAN, tạo cổng ảo <code>interface vlan 10</code> gán IP Gateway + <code>no shutdown</code> (cổng Trunk trên SW L3 Cisco đời cũ cần <code>switchport trunk encapsulation dot1q</code> trước <code>mode trunk</code>)</td><td><strong>Nhanh nhất</strong> (chuyển mạch bằng phần cứng ASIC), dùng ở tầng Core/Distribution doanh nghiệp lớn</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "ch3-s6",
        title: "3.6 Chống vòng lặp lớp 2: STP (802.1D), RSTP (802.1w) & PVST+",
        badge: "Bẫy nhiều!",
        diagram: "stp_rstp",
        html: `
          <p><strong>Vì sao vòng lặp L2 làm sập mạng trong vài giây?</strong> Vì khung Ethernet <strong>KHÔNG có trường TTL</strong> (khác IP tầng 3) → sinh ra 3 thảm họa: <strong>Broadcast Storm</strong> (bão quảng bá), <strong>Duplicate Frames</strong> (nhân bản khung) và <strong>MAC Table Flapping</strong> (bảng MAC đảo cổng liên tục). <strong>STP</strong> giải quyết bằng cách tự động chặn logic các đường dự phòng tạo thành cây không vòng lặp, và mở lại khi đường chính đứt.</p>

          <h3 class="sub-title">Thành phần &amp; 3 bước bầu chọn STP</h3>
          <ul>
            <li><strong>Bridge ID (BID = 8 byte):</strong> <code>4-bit Priority</code> (0–61440, bước nhảy <strong>4096</strong>, mặc định <strong><code>32768</code></strong>) + <code>12-bit Extended System ID</code> (chính là <strong>VLAN ID</strong> → VD mặc định VLAN 1 là <code>32769</code>) + <code>48-bit MAC</code>.</li>
            <li><strong>Path Cost chuẩn 802.1D:</strong> <code>10 Mbps = 100</code> · <code>100 Mbps = 19</code> · <code>1 Gbps = 4</code> · <code>10 Gbps = 2</code>.</li>
            <li><strong>Bản tin BPDU:</strong> Gửi định kỳ mỗi <strong>2 giây</strong>.</li>
            <li><strong>3 bước bầu chọn:</strong>
              <ol>
                <li><strong>Chọn 1 Root Bridge duy nhất:</strong> Switch có <strong>BID nhỏ nhất</strong> (so Priority trước, hòa so MAC nhỏ nhất). Mọi cổng của Root Bridge đều là <strong>Designated Port (DP)</strong>.</li>
                <li><strong>Chọn 1 Root Port (RP) trên mỗi Non-Root Switch:</strong> Cổng có đường về Root tốt nhất theo 3 tiêu chí ưu tiên: <em>(a) Tổng Root Path Cost nhỏ nhất → (b) Sender BID nhỏ nhất → (c) Sender Port ID nhỏ nhất (VD 128.1 &lt; 128.2)</em>.</li>
                <li><strong>Chọn 1 Designated Port (DP) trên mỗi đoạn cáp:</strong> Đầu có đường về Root tốt hơn là DP; các cổng còn lại chuyển sang <strong>Blocked / Alternate (BLK)</strong>.</li>
              </ol>
            </li>
          </ul>

          <h3 class="sub-title">Trạng thái cổng &amp; Các biến thể STP</h3>
          <ul>
            <li><strong>STP 802.1D (hội tụ chậm ~30–50 giây):</strong> 5 trạng thái: <code>Disabled</code> → <code>Blocking</code> (Max Age <strong>20s</strong>) → <code>Listening</code> (Forward Delay <strong>15s</strong>) → <code>Learning</code> (Forward Delay <strong>15s</strong>: <strong>đã học MAC nhưng chưa chuyển dữ liệu</strong>) → <code>Forwarding</code>.</li>
            <li><strong>RSTP 802.1w (hội tụ nhanh 1–2 giây):</strong> Rút gọn còn <strong>3 trạng thái</strong>: <code>Discarding</code> (gộp Disabled+Blocking+Listening), <code>Learning</code>, <code>Forwarding</code>; phát hiện đứt sau 3 BPDU = <strong>6 giây</strong>; có <strong>5 vai trò cổng</strong>: Root, Designated, Alternate (dự phòng RP), Backup (dự phòng DP), và <strong>Edge Port (PortFast)</strong> nối trực tiếp PC để vào Forwarding ngay lập tức.</li>
            <li><strong>Các biến thể:</strong> <strong>PVST+</strong> (mỗi VLAN 1 cây STP riêng của Cisco), <strong>Rapid PVST+</strong> (mỗi VLAN 1 cây RSTP), <strong>MSTP (802.1s)</strong> (gom nhiều VLAN vào 1 instance tiết kiệm CPU).</li>
            <li><strong>Lệnh Cisco:</strong> <code>spanning-tree vlan 10 root primary</code> (hạ priority thành 24576 hoặc thấp hơn Root hiện tại 4096); <code>root secondary</code> (đặt priority <strong>28672</strong>). Giải pháp thay thế/bổ sung STP trong mạng hiện đại: <strong>EtherChannel</strong> (gộp nhiều dây vật lý thành 1 kênh logic), Switch Stacking, VXLAN EVPN.</li>
          </ul>
        `
      }
    ]
  },

  /* ========================================================================
     CHƯƠNG 4: DỊCH VỤ MẠNG – DHCP, DNS, WEB, FTP, EMAIL (59 SLIDES)
     ======================================================================== */
  {
    id: 4,
    shortTitle: "Dịch vụ mạng",
    title: "Chương 4: Dịch vụ mạng (DHCP, DNS, Web, FTP & Email)",
    slides: "59 slides",
    banner: "assets/ch4.jpg",
    video: {
      src: "assets/videos/ch4.mp4?v=20261228",
      title: "Video minh họa Chương 4: DHCP DORA, Phân giải DNS, FTP Active/Passive & Email",
      highlights: ["4 bước DORA & DHCP Relay", "DNS Đệ quy vs Tương tác", "FTP Active vs Passive vượt NAT", "Đường đi Email SMTP/MX/IMAP"]
    },
    summary: "Kiến trúc Client–Server, Socket & toàn bộ bảng Port bắt buộc thuộc, cơ chế DHCP (DORA, T1/T2, Relay, Snooping), phân giải DNS (8 bản ghi, đệ quy/tương tác), HTTP/HTTPS (URL, Status Code), FTP Active/Passive và Email (SMTP/POP3/IMAP, SPF/DKIM/DMARC).",
    tags: ["Bảng Port", "DHCP DORA", "DNS 8 bản ghi", "HTTP/HTTPS", "FTP Active/Passive", "Email & SPF/DKIM"],
    sections: [
      {
        id: "ch4-s1",
        title: "4.1 Mô hình Client–Server, Socket & Bảng tổng hợp Port bắt buộc thuộc",
        badge: "Thuộc lòng",
        html: `
          <ul>
            <li><strong>Socket = <code>Địa chỉ IP + Số hiệu cổng (Port)</code></strong> — định danh duy nhất 1 tiến trình ứng dụng đang giao tiếp trên mạng.</li>
            <li><strong>Port dài 16 bit (0 – 65535)</strong> chia 3 dải: <strong>Well-Known (<code>0–1023</code>)</strong> cho dịch vụ hệ thống chuẩn; <strong>Registered (<code>1024–49151</code>)</strong> cho ứng dụng đăng ký; <strong>Dynamic/Ephemeral (<code>49152–65535</code>)</strong> cấp tạm cho client.</li>
          </ul>
          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng tổng hợp các cổng dịch vụ mạng quan trọng">
            <table class="data-table">
              <thead><tr><th>Dịch vụ / Giao thức</th><th>Giao vận</th><th>Port chuẩn</th><th>Phiên bản bảo mật (Port)</th></tr></thead>
              <tbody>
                <tr><td><strong>DHCP</strong></td><td>UDP</td><td>Server <strong>67</strong> · Client <strong>68</strong></td><td>DHCP Snooping (bảo vệ trên Switch)</td></tr>
                <tr><td><strong>DNS</strong></td><td><strong>UDP</strong> (truy vấn) / <strong>TCP</strong> (Zone Transfer)</td><td><strong>53</strong></td><td>DoT (853), DoH (443), DNSSEC</td></tr>
                <tr><td><strong>Web (HTTP)</strong></td><td>TCP</td><td><strong>80</strong></td><td><strong>HTTPS (TCP 443)</strong> qua TLS</td></tr>
                <tr><td><strong>FTP</strong></td><td>TCP</td><td>Control <strong>21</strong> · Data <strong>20</strong> (Active)</td><td><strong>FTPS (21/990)</strong> · <strong>SFTP (SSH TCP 22)</strong> · TFTP (<strong>UDP 69</strong>)</td></tr>
                <tr><td><strong>SMTP (Gửi Email)</strong></td><td>TCP</td><td><strong>25</strong> (server–server), <strong>587</strong> (submission)</td><td><strong>SMTPS (465)</strong> / STARTTLS (587)</td></tr>
                <tr><td><strong>POP3 (Nhận Email)</strong></td><td>TCP</td><td><strong>110</strong></td><td><strong>POP3S (995)</strong></td></tr>
                <tr><td><strong>IMAP (Nhận Email)</strong></td><td>TCP</td><td><strong>143</strong></td><td><strong>IMAPS (993)</strong></td></tr>
                <tr><td><strong>LDAP / BGP / RIP</strong></td><td>TCP / UDP</td><td>LDAP <strong>389</strong> · BGP TCP <strong>179</strong> · RIP UDP <strong>520</strong></td><td>LDAPS (<strong>636</strong>)</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "ch4-s2",
        title: "4.2 Dịch vụ DHCP (DORA, Gia hạn T1/T2, Relay & Bảo mật)",
        badge: "Hay ra thi",
        diagram: "dhcp_dns",
        html: `
          <ul>
            <li><strong>Chức năng:</strong> Cấp tự động cấu hình mạng cho client: IP, Subnet Mask, Default Gateway, DNS Server, thời hạn thuê (<strong>Lease Time</strong> – mặc định Windows Server là <strong>8 ngày</strong>).</li>
            <li><strong>Các khái niệm quản trị:</strong> <strong>Scope</strong> (dải IP cấp phát), <strong>Exclusion</strong> (loại trừ IP tĩnh của Router/Server khỏi Scope), <strong>Reservation</strong> (gắn cố định 1 IP cho 1 <strong>địa chỉ MAC</strong> cụ thể, VD máy in/camera).</li>
            <li><strong>4 bước cấp IP — DORA:</strong> <strong>D</strong>iscover (Broadcast) → <strong>O</strong>ffer → <strong>R</strong>equest (Broadcast để báo các DHCP Server khác biết mình đã chọn ai) → <strong>A</strong>CK.</li>
            <li><strong>Gia hạn Lease:</strong>
              <ul>
                <li>Mốc <strong>T1 = 50%</strong> thời hạn thuê: Client gửi <code>DHCPREQUEST</code> dạng <strong>Unicast</strong> tới đúng DHCP Server đã cấp.</li>
                <li>Mốc <strong>T2 = 87.5%</strong> (nếu T1 thất bại): Client gửi <code>DHCPREQUEST</code> dạng <strong>Broadcast</strong> tìm bất kỳ DHCP Server nào.</li>
                <li>Khác: <code>DHCPRELEASE</code> (trả IP trước hạn bằng <code>ipconfig /release</code>), <code>DHCPNAK</code> (Server từ chối yêu cầu).</li>
              </ul>
            </li>
            <li><strong>Sự cố &amp; Mở rộng:</strong> Không gặp DHCP Server → máy Windows tự gán <strong>APIPA <code>169.254.x.x/16</code></strong>. Khi DHCP Server đặt ở <strong>subnet/VLAN khác</strong> (Broadcast bị Router chặn) → cấu hình <strong>DHCP Relay Agent</strong> trên cổng Router bằng lệnh <code>ip helper-address &lt;IP_DHCP_Server&gt;</code> (chuyển Broadcast thành Unicast gửi tới Server).</li>
            <li><strong>Bảo mật DHCP:</strong> Chống <strong>Rogue DHCP</strong> (DHCP giả mạo) &amp; <strong>DHCP Starvation</strong> (gửi hàng loạt MAC giả cạn kiệt pool IP) bằng <strong>DHCP Snooping</strong> (chỉ cho cổng <code>Trusted</code> phát Offer/ACK) kết hợp <strong>Port Security</strong>.</li>
          </ul>
        `
      },
      {
        id: "ch4-s3",
        title: "4.3 Dịch vụ DNS (Phân cấp, Truy vấn Đệ quy/Tương tác & 8 Bản ghi)",
        badge: "Trọng tâm",
        html: `
          <ul>
            <li><strong>DNS (Domain Name System)</strong> phân giải tên miền dễ nhớ ↔ địa chỉ IP, dùng <strong>UDP 53</strong> cho truy vấn thường và <strong>TCP 53</strong> cho đồng bộ vùng (<strong>Zone Transfer</strong>) hoặc gói tin lớn.</li>
            <li><strong>Cấu trúc phân cấp (đọc từ phải sang trái):</strong> <strong>Root (<code>.</code>)</strong> gồm <strong>13 cụm máy chủ gốc (A–M)</strong> toàn cầu → <strong>TLD</strong> (<code>ccTLD</code> quốc gia như <code>.vn</code>, <code>gTLD</code> chung như <code>.com</code>, <code>.edu</code>) → Tên miền cấp 2 (<code>hcmute</code>) → Cấp 3 / Host (<code>www</code>).</li>
            <li><strong>Thứ tự tra cứu trên Client:</strong> <code>1. Cache trình duyệt → 2. Cache hệ điều hành → 3. File hosts (C:\Windows\System32\drivers\etc\hosts) → 4. DNS Resolver</code> (VD <code>8.8.8.8</code>, <code>1.1.1.1</code>).</li>
            <li><strong>2 kiểu truy vấn:</strong>
              <ul>
                <li><strong>Đệ quy (Recursive):</strong> Client hỏi Resolver; Resolver chịu trách nhiệm đi hỏi giùm tới cùng và trả kết quả cuối.</li>
                <li><strong>Tương tác / Lặp (Iterative):</strong> Resolver lần lượt hỏi Root → TLD → Authoritative; mỗi cấp chỉ trả về địa chỉ máy chủ cấp thấp hơn kế tiếp.</li>
              </ul>
            </li>
          </ul>

          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng 8 loại bản ghi DNS bắt buộc thuộc">
            <table class="data-table">
              <thead><tr><th>Bản ghi</th><th>Chức năng chính</th><th>Ví dụ / Ghi chú hay thi</th></tr></thead>
              <tbody>
                <tr><td><strong><code>A</code></strong></td><td>Ánh xạ tên miền → <strong>IPv4</strong> (32-bit)</td><td><code>www.ute.edu.vn → 203.162.x.x</code></td></tr>
                <tr><td><strong><code>AAAA</code></strong></td><td>Ánh xạ tên miền → <strong>IPv6</strong> (128-bit)</td><td>4 chữ A (128 = 4 × 32 bit)</td></tr>
                <tr><td><strong><code>CNAME</code></strong></td><td>Bí danh (Alias): tên miền → tên miền chuẩn khác</td><td><code>blog.abc.com → abc.com</code></td></tr>
                <tr><td><strong><code>MX</code></strong></td><td>Chỉ định <strong>Mail Server</strong> nhận thư cho miền</td><td>Có chỉ số ưu tiên (Priority): <strong>số nhỏ ưu tiên trước!</strong></td></tr>
                <tr><td><strong><code>NS</code></strong></td><td>Chỉ định máy chủ DNS có thẩm quyền (Authoritative) của vùng</td><td><code>ns1.abc.vn</code></td></tr>
                <tr><td><strong><code>PTR</code></strong></td><td>Phân giải ngược (<strong>IP → Tên miền</strong>)</td><td>Nằm trong vùng ngược <code>in-addr.arpa</code></td></tr>
                <tr><td><strong><code>SOA</code></strong></td><td>Start of Authority: thông số quản trị vùng (Primary NS, Serial, Refresh)</td><td><strong>Luôn là bản ghi đầu tiên</strong> trong mỗi DNS Zone</td></tr>
                <tr><td><strong><code>TXT</code></strong></td><td>Văn bản tùy ý: xác minh chủ sở hữu &amp; bảo mật email</td><td>Chứa <strong>SPF, DKIM, DMARC</strong></td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Bảo mật &amp; Lệnh kiểm tra:</strong> Chống <em>DNS Spoofing / Cache Poisoning</em> bằng <strong>DNSSEC</strong> (ký số xác thực), <strong>DoH / DoT</strong> (mã hóa truy vấn). Lệnh Windows: <code>nslookup -type=mx domain.com</code>, <code>ipconfig /displaydns</code>, <code>ipconfig /flushdns</code>.</p>
        `
      },
      {
        id: "ch4-s4",
        title: "4.4 Dịch vụ Web (HTTP / HTTPS, Cấu trúc URL, Methods & Status Code)",
        badge: "Web",
        html: `
          <ul>
            <li><strong>HTTP (TCP 80)</strong> truyền văn bản rõ; <strong>HTTPS (TCP 443)</strong> bọc thêm lớp mã hóa <strong>TLS</strong> và dùng <strong>Chứng chỉ số (Digital Certificate) do CA cấp</strong> để đảm bảo: <em>Bí mật, Toàn vẹn và Xác thực máy chủ</em>. Web Server phổ biến: <strong>Apache, Nginx, Microsoft IIS</strong>.</li>
            <li><strong>6 thành phần của 1 URL:</strong> <code>https://shop.ute.vn:8443/products/item?id=10#reviews</code> → <code>Scheme (https)</code> · <code>Host (shop.ute.vn)</code> · <code>Port (8443)</code> · <code>Path (/products/item)</code> · <code>Query (?id=10)</code> · <strong><code>Fragment (#reviews)</code></strong>.</li>
          </ul>
          <div class="callout callout-trap">
            <div class="callout-title">⚠️ Bẫy cực hay gặp về URL</div>
            <p>Thành phần <strong>Fragment (<code>#section</code>) KHÔNG BAO GIỜ được gửi lên Web Server</strong> trong HTTP Request — nó chỉ được trình duyệt xử lý cục bộ để cuộn tới đúng vị trí trên trang!</p>
          </div>

          <h3 class="sub-title">HTTP Methods &amp; Mã trạng thái (Status Codes)</h3>
          <ul>
            <li><strong>Methods:</strong> <code>GET</code> (lấy tài nguyên), <code>POST</code> (gửi dữ liệu/tạo mới), <code>PUT</code> (thay thế toàn bộ), <code>PATCH</code> (cập nhật một phần), <code>DELETE</code> (xóa), <code>HEAD</code> (chỉ lấy Header, không lấy Body).</li>
            <li><strong>5 nhóm mã trạng thái:</strong>
              <ul>
                <li><strong>1xx (Thông tin):</strong> <code>101</code> Switching Protocols.</li>
                <li><strong>2xx (Thành công):</strong> <code>200 OK</code>, <code>201 Created</code>.</li>
                <li><strong>3xx (Chuyển hướng):</strong> <code>301 Moved Permanently</code> (vĩnh viễn), <code>302 Found</code> (tạm thời), <code>304 Not Modified</code> (dùng cache).</li>
                <li><strong>4xx (Lỗi phía Client):</strong> <code>400 Bad Request</code>, <strong><code>401 Unauthorized</code></strong> (chưa xác thực/đăng nhập), <strong><code>403 Forbidden</code></strong> (đã xác thực nhưng bị cấm quyền), <code>404 Not Found</code>.</li>
                <li><strong>5xx (Lỗi phía Server):</strong> <code>500 Internal Server Error</code>, <code>502 Bad Gateway</code>, <code>503 Service Unavailable</code>.</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        id: "ch4-s5",
        title: "4.5 Dịch vụ FTP (Active vs Passive) & Email (SMTP, POP3, IMAP)",
        badge: "Hay ra thi",
        diagram: "ftp_email",
        html: `
          <h3 class="sub-title">FTP (File Transfer Protocol)</h3>
          <ul>
            <li>Dùng <strong>2 kết nối TCP tách biệt</strong>: <strong>Control Connection (Port 21)</strong> giữ suốt phiên để gửi lệnh/xác thực, và <strong>Data Connection</strong> mở riêng cho từng lần truyền file/liệt kê thư mục rồi đóng lại.</li>
            <li><strong>Active Mode (lệnh <code>PORT</code>):</strong> Server dùng <strong>Port 20</strong> chủ động kết nối ngược về cổng động của Client → <strong>dễ bị Firewall/NAT phía Client chặn</strong>.</li>
            <li><strong>Passive Mode (lệnh <code>PASV</code>):</strong> Server mở 1 cổng động và báo lại; <strong>Client chủ động kết nối cả 2 kênh tới Server</strong> → vượt NAT/Firewall dễ dàng, phổ biến nhất hiện nay.</li>
            <li><strong>Lệnh FTP cơ bản:</strong> <code>open, user, pass, ls, cd, pwd, get/mget</code> (tải về), <code>put/mput</code> (tải lên), <code>binary</code> (file ảnh/exe/zip), <code>ascii</code> (văn bản), <code>bye</code>.</li>
            <li><strong>Thay thế an toàn cho FTP (vốn gửi mật khẩu plaintext):</strong> <strong>FTPS</strong> (FTP + TLS trên cổng 21/990) hoặc <strong>SFTP</strong> (chạy trong hầm mã hóa <strong>SSH – TCP 22</strong>). Khác với <strong>TFTP</strong> (chạy trên <strong>UDP 69</strong>, cực nhẹ, không xác thực, dùng nạp IOS/khởi động mạng).</li>
          </ul>

          <h3 class="sub-title">Dịch vụ Email</h3>
          <ul>
            <li><strong>Thành phần:</strong> <strong>MUA</strong> (Outlook, Thunderbird, Webmail) → <strong>MTA</strong> (gửi/chuyển tiếp thư bằng SMTP) → <strong>MDA</strong> (bỏ vào <strong>Mailbox</strong> người nhận) → nhận về bằng POP3/IMAP.</li>
            <li><strong>So sánh POP3 vs IMAP:</strong>
              <ul>
                <li><strong>POP3 (110 / 995):</strong> Tải thư về máy cục bộ và mặc định xóa trên server → xem <strong>offline</strong> tốt, phù hợp dùng <strong>1 thiết bị</strong>.</li>
                <li><strong>IMAP (143 / 993):</strong> Giữ thư trên server, <strong>đồng bộ trạng thái đã đọc/thư mục trên nhiều thiết bị</strong> (PC + điện thoại + tablet).</li>
              </ul>
            </li>
            <li><strong>Chuẩn mở rộng &amp; Bảo mật:</strong> <strong>MIME</strong> cho phép đính kèm file ảnh/PDF/tiếng Việt có dấu; <strong>Cc</strong> (thấy nhau) vs <strong>Bcc</strong> (ẩn danh sách người nhận); 3 cơ chế chống spam/giả mạo Email khai báo bằng bản ghi <code>DNS TXT</code>: <strong>SPF</strong> (liệt kê IP được phép gửi), <strong>DKIM</strong> (chữ ký số tiêu đề/nội dung), <strong>DMARC</strong> (chính sách xử lý khi SPF/DKIM sai).</li>
          </ul>
        `
      }
    ]
  },

  /* ========================================================================
     CHƯƠNG 5: CÁC MÔ HÌNH QUẢN TRỊ HỆ THỐNG MẠNG (44 SLIDES)
     ======================================================================== */
  {
    id: 5,
    shortTitle: "Quản trị mạng (AD/GPO)",
    title: "Chương 5: Các mô hình quản trị hệ thống mạng (Workgroup, AD & GPO)",
    slides: "44 slides",
    banner: "assets/ch5.jpg",
    video: {
      src: "assets/videos/ch5.mp4?v=20261228",
      title: "Video minh họa Chương 5: Active Directory, Kerberos SSO, AGDLP & GPO LSDOU",
      highlights: ["Workgroup vs Domain & Kerberos", "Cây Forest/OU & 5 FSMO", "Phân quyền AGDLP & Share ∩ NTFS", "GPO LSDOU & Enforced thắng Block"]
    },
    summary: "So sánh Workgroup (SAM/NTLM) vs Domain (Active Directory, NTDS.dit, LDAP, Kerberos SSO), cấu trúc Logic (Forest/Tree/Domain/OU) & Vật lý (DC/GC/Site), 5 vai trò FSMO, AGDLP, tính quyền Share ∩ NTFS và chính sách nhóm GPO (LSDOU, Block Inheritance vs Enforced).",
    tags: ["Workgroup vs Domain", "AD & Kerberos", "Forest/OU/Site", "5 FSMO", "AGDLP", "Share ∩ NTFS", "GPO LSDOU"],
    sections: [
      {
        id: "ch5-s1",
        title: "5.1 Mô hình Peer-to-Peer (Workgroup) vs Client–Server (Domain)",
        badge: "So sánh",
        html: `
          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng so sánh mô hình Workgroup và Domain">
            <table class="data-table">
              <thead><tr><th>Tiêu chí</th><th>Workgroup (Peer-to-Peer)</th><th>Domain (Client–Server · AD DS)</th></tr></thead>
              <tbody>
                <tr><td>Quy mô phù hợp</td><td>Nhỏ (<strong>&lt; 10–20 máy</strong>), tên mặc định <code>WORKGROUP</code></td><td>Vừa &amp; lớn (từ chục đến hàng trăm nghìn máy)</td></tr>
                <tr><td>Nơi lưu tài khoản</td><td>Phân tán trên từng máy trong <strong>SAM</strong> (<code>%SystemRoot%\System32\config\SAM</code>)</td><td>Tập trung trên <strong>Domain Controller (DC)</strong> trong CSDL <strong><code>NTDS.dit</code></strong> (<code>C:\Windows\NTDS</code>)</td></tr>
                <tr><td>Giao thức xác thực</td><td><strong>NTLM</strong> (cục bộ từng máy)</td><td><strong>Kerberos</strong> (cấp vé TGT → Service Ticket → <strong>Single Sign-On</strong>)</td></tr>
                <tr><td>Quản trị chính sách</td><td>Chỉnh tay từng máy (<code>gpedit.msc</code>, <code>secpol.msc</code>)</td><td>Triển khai tập trung toàn hệ thống qua <strong>GPO</strong></td></tr>
                <tr><td>Phiên bản Windows</td><td>Mọi bản (Home, Pro, Enterprise)</td><td><strong>Windows Home KHÔNG join được Domain</strong> (cần Pro / Enterprise / Education)</td></tr>
              </tbody>
            </table>
          </div>

          <div class="callout callout-example">
            <div class="callout-title">🧮 Bài toán kinh điển trong slide: Vì sao Workgroup vỡ trận khi mở rộng?</div>
            <p>Một công ty có <strong>150 nhân viên</strong>, mỗi người dùng 1 máy tính cá nhân và cần truy cập thêm <strong>5 máy dùng chung</strong> (máy in/file server). Nếu dùng Workgroup, số tài khoản phải tạo và quản lý bằng tay là: <code>150 × (1 + 5) = 900 tài khoản cục bộ</code>! Đổi mật khẩu là ác mộng. Với Domain, chỉ cần <strong>150 tài khoản duy nhất</strong> trên DC.<br>
            <em>Công cụ quản trị Workgroup:</em> <code>sysdm.cpl</code> (đổi tên máy/Workgroup), <code>lusrmgr.msc</code> (tài khoản/nhóm cục bộ: Administrators, Users, Guests, Remote Desktop Users, Backup Operators), <code>net user</code>, <code>net localgroup</code>, <code>net share</code>, <code>net use Z: \\PC02\Data</code>.</p>
          </div>
        `
      },
      {
        id: "ch5-s2",
        title: "5.2 Active Directory (AD DS), DNS SRV, LDAP & Xác thực Kerberos",
        badge: "Cốt lõi",
        html: `
          <ul>
            <li><strong>Active Directory Domain Services (AD DS):</strong> Dịch vụ thư mục trung tâm của Windows Server, lưu toàn bộ đối tượng (User, Computer, Group, OU, Printer) trong tệp <strong><code>NTDS.dit</code></strong>. Luôn nên có <strong>tối thiểu 2 DC</strong> chạy sao chép đa chủ (<strong>Multi-Master Replication</strong>) để dự phòng.</li>
            <li><strong>LDAP (Port 389 / LDAPS 636):</strong> Giao thức truy vấn thư mục AD. Mỗi đối tượng có tên phân biệt duy nhất <strong>DN (Distinguished Name)</strong>, VD: <code>CN=Nguyen Van An,OU=KeToan,DC=abc,DC=local</code>.</li>
            <li><strong>Mối quan hệ sống còn giữa AD và DNS:</strong> Active Directory <strong>BẮT BUỘC phải có DNS nội bộ</strong> hỗ trợ bản ghi dịch vụ <strong><code>SRV</code></strong> (VD <code>_ldap._tcp.dc._msdcs.abc.local</code>) để máy trạm tìm thấy Domain Controller.</li>
            <li><strong>Cơ chế Kerberos (SSO – Đăng nhập 1 lần):</strong> Máy trạm gửi yêu cầu xác thực tới <strong>KDC</strong> (chạy trên DC) → nhận <strong>TGT (Ticket Granting Ticket)</strong> → khi truy cập File/Print Server, máy dùng TGT xin <strong>Service Ticket</strong> mà người dùng không phải nhập lại mật khẩu.</li>
          </ul>

          <div class="callout callout-trap">
            <div class="callout-title">⚠️ Lỗi kinh điển khi Join Domain (Rất hay hỏi tình huống!)</div>
            <p>Máy Windows 11 Pro ping thấy IP của DC nhưng khi bấm Join Domain lại báo <em>"An Active Directory Domain Controller for the domain could not be contacted"</em> → Nguyên nhân số 1 là card mạng máy trạm đang trỏ <strong>DNS ra ngoài (như <code>8.8.8.8</code>)</strong> thay vì trỏ về <strong>IP của DNS nội bộ / DC</strong>! Ngoài ra Kerberos yêu cầu lệch giờ giữa client và DC <strong>không quá 5 phút</strong>.</p>
          </div>
        `
      },
      {
        id: "ch5-s3",
        title: "5.3 Cấu trúc Logic (Forest/Tree/Domain/OU), Vật lý (GC/Site) & 5 vai trò FSMO",
        badge: "Trọng tâm",
        diagram: "ad_forest_hierarchy",
        html: `
          <h3 class="sub-title">Cấu trúc Logic vs Cấu trúc Vật lý</h3>
          <ul>
            <li><strong>Forest (Rừng):</strong> Cấp cao nhất &amp; là <strong>ranh giới bảo mật (Security Boundary)</strong> của AD; mọi Domain trong Forest dùng chung <strong>Schema</strong>, <strong>Configuration</strong> và <strong>Global Catalog</strong>.</li>
            <li><strong>Tree (Cây):</strong> Tập hợp các Domain có <strong>không gian tên DNS liên tục</strong> (VD <code>abc.local</code> → <code>hn.abc.local</code>). Mọi Domain trong cùng Forest tự động thiết lập quan hệ tin cậy <strong>Trust 2 chiều, có tính bắc cầu (Two-way Transitive Trust)</strong>.</li>
            <li><strong>OU (Organizational Unit):</strong> Thùng chứa bên trong Domain, là đơn vị nhỏ nhất để <strong>tổ chức đối tượng, ủy quyền quản trị (Delegation) và gắn chính sách GPO</strong>.</li>
            <li><strong>Global Catalog (GC):</strong> DC chứa bản sao toàn bộ đối tượng trong Domain của nó + tập thuộc tính tìm kiếm chính của <strong>mọi đối tượng trong toàn Forest</strong> (phục vụ tìm kiếm toàn Forest &amp; kiểm tra thành viên Universal Group lúc đăng nhập; DC đầu tiên mặc định là GC).</li>
            <li><strong>Site (Vật lý):</strong> Đại diện cho 1 hoặc nhiều subnet nối nhau bằng mạng tốc độ cao (LAN). Giúp client xác thực với <strong>DC gần nhất</strong> và tối ưu hóa lịch sao chép dữ liệu qua đường WAN chậm. <em>Lưu ý:</em> Cấu trúc Site <strong>độc lập</strong> với cấu trúc Domain (1 Domain có thể trải nhiều Site và 1 Site có thể chứa nhiều Domain).</li>
          </ul>

          <h3 class="sub-title">5 vai trò FSMO (Kiểm tra bằng lệnh <code>netdom query fsmo</code>)</h3>
          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng 5 vai trò FSMO trong Active Directory">
            <table class="data-table">
              <thead><tr><th>Phạm vi</th><th>Vai trò FSMO</th><th>Nhiệm vụ chính</th></tr></thead>
              <tbody>
                <tr><td rowspan="2"><strong>Forest-wide</strong><br>(2 vai trò / Forest)</td><td><strong>Schema Master</strong></td><td>Kiểm soát mọi thay đổi cấu trúc/thuộc tính đối tượng trong AD</td></tr>
                <tr><td><strong>Domain Naming Master</strong></td><td>Kiểm soát việc thêm mới hoặc xóa Domain khỏi Forest</td></tr>
                <tr><td rowspan="3"><strong>Domain-wide</strong><br>(3 vai trò / Domain)</td><td><strong>RID Master</strong></td><td>Cấp dải mã RID cho các DC để tạo <strong>SID</strong> duy nhất khi tạo đối tượng mới</td></tr>
                <tr><td><strong>PDC Emulator</strong></td><td><strong>Đồng bộ thời gian</strong> toàn Domain, ưu tiên cập nhật đổi mật khẩu &amp; khóa tài khoản, xử lý xác thực cũ</td></tr>
                <tr><td><strong>Infrastructure Master</strong></td><td>Cập nhật tham chiếu đối tượng giữa các Domain khác nhau (không nên đặt chung với GC nếu Forest có nhiều Domain mà không phải mọi DC đều là GC)</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "ch5-s4",
        title: "5.4 Quản lý User/Group, Chiến lược AGDLP & Phân quyền Share ∩ NTFS",
        badge: "Rất hay ra bài tập",
        diagram: "ad_agdlp_gpo",
        html: `
          <h3 class="sub-title">Phân loại Group &amp; Chiến lược AGDLP</h3>
          <ul>
            <li><strong>Tài khoản Built-in đặc biệt:</strong> <code>Administrator</code>, <code>Guest</code>, và <strong><code>krbtgt</code></strong> (tài khoản dịch vụ lõi của Kerberos — luôn ở trạng thái Disabled, không xóa được).</li>
            <li><strong>Loại nhóm (Group Type):</strong> <strong>Security Group</strong> (có SID, dùng cấp quyền tài nguyên &amp; có thể gửi mail) vs <strong>Distribution Group</strong> (không có SID, <strong>chỉ dùng cho danh sách Email</strong>, không cấp quyền NTFS/Share được).</li>
            <li><strong>Phạm vi nhóm (Group Scope):</strong> <strong>Global (G)</strong> (gom người dùng trong cùng Domain theo vai trò "ai là ai"), <strong>Domain Local (DL)</strong> (đại diện quyền trên tài nguyên trong Domain), <strong>Universal (U)</strong> (gom nhóm Global từ nhiều Domain trong Forest).</li>
            <li><strong>Quy tắc chuẩn Microsoft — AGDLP:</strong> <code>Account (User) → Global Group → Domain Local Group → Permission (trên tài nguyên)</code> (đa Domain dùng <strong>AGUDLP</strong>).</li>
          </ul>

          <div class="callout callout-example">
            <div class="callout-title">✅ Bài tập tính quyền thực tế Share ∩ NTFS (Chắc chắn có trong đề thi!)</div>
            <p><strong>Đề:</strong> Thư mục <code>D:\DuAn</code> được chia sẻ với quyền <strong>Share = Change</strong> cho nhóm <code>Everyone</code>. User <code>Minh</code> thuộc 2 nhóm: <code>GG_Dev</code> (được cấp <strong>NTFS Read</strong>) và <code>GG_Lead</code> (được cấp <strong>NTFS Full Control</strong>). Hỏi quyền thực tế của <code>Minh</code> khi:<br>
            (a) Ngồi đăng nhập <strong>trực tiếp tại máy chủ</strong>?<br>
            (b) Truy cập <strong>qua mạng</strong> <code>\\Server\DuAn</code>?<br>
            (c) Nếu có thêm 1 nhóm gán <strong>NTFS Deny Write</strong> cho <code>Minh</code>?</p>
            <p><strong>Giải:</strong><br>
            • Tổng quyền NTFS (cộng dồn giữa các nhóm): <code>Read + Full Control = Full Control</code>.<br>
            • <strong>(a) Trực tiếp tại máy:</strong> Quyền Share không áp dụng → Minh có <strong>Full Control</strong>.<br>
            • <strong>(b) Qua mạng:</strong> Lấy <strong>giao (quyền chặt hơn)</strong> giữa Share (<code>Change</code>) và NTFS (<code>Full Control</code>) → Minh chỉ có <strong>Change (Modify)</strong>.<br>
            • <strong>(c) Thêm Deny Write:</strong> <strong>Explicit Deny luôn thắng mọi Allow</strong> → Minh bị cấm ghi, chỉ còn quyền <strong>Read</strong>!</p>
          </div>
          <p><strong>PowerShell AD &amp; Ủy quyền:</strong> Giao diện <code>dsa.msc</code> (AD Users and Computers), ủy quyền quản trị bằng <strong>Delegation of Control</strong> trên OU (VD chỉ cho IT hỗ trợ reset mật khẩu OU Sales). Lệnh PowerShell: <code>New-ADOrganizationalUnit</code>, <code>New-ADUser</code>, <code>New-ADGroup</code>, <code>Add-ADGroupMember</code>, <code>Disable-ADAccount</code>.</p>
        `
      },
      {
        id: "ch5-s5",
        title: "5.5 Chính sách nhóm GPO (LSDOU, Block Inheritance vs Enforced & Lệnh kiểm tra)",
        badge: "Trọng tâm thi",
        html: `
          <ul>
            <li><strong>2 nhánh cấu hình GPO:</strong> <strong>Computer Configuration</strong> (áp dụng cho máy tính lúc <strong>khởi động máy</strong>) và <strong>User Configuration</strong> (áp dụng cho người dùng lúc <strong>đăng nhập</strong>).</li>
            <li><strong>Policies vs Preferences:</strong> <strong>Policies</strong> mang tính <em>bắt buộc</em> (người dùng không sửa được); <strong>Preferences</strong> mang tính <em>gợi ý/cấu hình sẵn</em> (người dùng có thể đổi lại, VD ánh xạ ổ đĩa, máy in).</li>
            <li><strong>2 GPO mặc định:</strong> <strong>Default Domain Policy</strong> (cấu hình chính sách mật khẩu &amp; khóa tài khoản toàn Domain) và <strong>Default Domain Controllers Policy</strong> (chỉ áp cho OU Domain Controllers).</li>
          </ul>

          <h3 class="sub-title">Thứ tự ưu tiên GPO: LSDOU &amp; Ngoại lệ</h3>
          <ol>
            <li>Áp dụng lần lượt theo thứ tự: <strong><code>Local → Site → Domain → OU cha → OU con</code> (LSDOU)</strong>.</li>
            <li><strong>Nguyên tắc xung đột:</strong> Chính sách <strong>áp dụng SAU sẽ GHI ĐÈ</strong> chính sách áp dụng trước (OU con thắng Domain).</li>
            <li>Trong cùng 1 cấp (VD cùng 1 OU gắn nhiều GPO): GPO có <strong>Link Order nhỏ nhất (số 1)</strong> có độ ưu tiên cao nhất (áp cuối cùng để thắng các số lớn hơn).</li>
            <li><strong>Block Inheritance (Chặn kế thừa – đặt trên OU):</strong> Ngăn OU đó nhận các GPO từ cấp trên (Site/Domain/OU cha).</li>
            <li><strong>Enforced / No Override (Cưỡng bức – đặt trên Link GPO cấp trên):</strong> <strong>VƯỢT QUA cả Block Inheritance lẫn mọi GPO ở OU con!</strong> (Tóm tắt: <em>Enforced luôn thắng Block Inheritance!</em>).</li>
            <li><strong>Lọc phạm vi GPO:</strong> <strong>Security Filtering</strong> (mặc định áp cho <code>Authenticated Users</code>) và <strong>WMI Filtering</strong> (lọc theo cấu hình phần cứng/phiên bản OS).</li>
          </ol>

          <div class="callout callout-cli">
            <div class="callout-title">⌨️ Lệnh GPO &amp; Các bẫy cấu hình thực tế hay hỏi</div>
            <ul>
              <li><strong>Chu kỳ làm mới nền tự động:</strong> Mặc định cứ mỗi <strong>90 phút ± 30 phút</strong> (đối với DC là 5 phút). Muốn áp dụng ngay lập tức chạy <strong><code>gpupdate /force</code></strong>.</li>
              <li><strong>Kiểm tra GPO thực tế đang áp dụng:</strong> <code>gpresult /r</code> (xem nhanh trong CMD), <code>gpresult /h report.html</code> (xuất báo cáo HTML chi tiết), <code>rsop.msc</code> (Resultant Set of Policy).</li>
              <li><strong>Các GPO phổ biến:</strong> Password &amp; Account Lockout Policy (chỉ có hiệu lực ở cấp Domain!), cấm Control Panel, chặn USB (Removable Storage), ánh xạ ổ mạng (Drive Maps), đổi hình nền (Wallpaper), triển khai phần mềm tự động file <strong><code>.msi</code></strong> (Software Installation), Folder Redirection.</li>
              <li><strong>2 lỗi kinh điển khiến GPO "không ăn":</strong> (1) Chỉnh nhánh <strong>User Configuration</strong> nhưng lại gắn GPO vào <strong>OU chỉ chứa Computer</strong> (hoặc ngược lại); (2) Để User/Computer nằm trong thư mục mặc định <strong><code>Users</code> hoặc <code>Computers</code></strong> — đó là <strong>Container (không phải OU)</strong> nên <strong>KHÔNG gắn được GPO!</strong></li>
            </ul>
          </div>
        `
      }
    ]
  },

  /* ========================================================================
     CHƯƠNG 6: AN NINH MẠNG (46 SLIDES)
     ======================================================================== */
  {
    id: 6,
    shortTitle: "An ninh mạng",
    title: "Chương 6: An ninh mạng (CIA, AAA, Tấn công, Firewall/IDS & SIEM/SOC)",
    slides: "46 slides",
    banner: "assets/ch6.jpg",
    video: {
      src: "assets/videos/ch6.mp4?v=20261228",
      title: "Video minh họa Chương 6: CIA/AAA, Tấn công mạng, Firewall DMZ, IDS/IPS & SIEM/SOC",
      highlights: ["Bộ ba CIA & Mô hình AAA", "Tấn công Tầng 2–7 & Kill Chain", "Firewall 3 cổng, DMZ & IDS vs IPS", "SIEM tương quan log & SOC 3 tầng"]
    },
    summary: "Trọn bộ Chương 6 An ninh mạng: Bộ ba CIA, AAA, 8 nguyên tắc thiết kế an toàn (Zero Trust, Defense in Depth), Malware, Social Engineering, 11 kiểu tấn công theo tầng 2–7, Cyber Kill Chain, Firewall & DMZ, IDS/IPS, VPN/LAN Security, Sao lưu 3-2-1, NSM, SIEM và SOC 3 tầng.",
    tags: ["CIA & AAA", "8 Nguyên tắc", "Malware & Phishing", "Tấn công L2–L7", "Firewall & DMZ", "IDS vs IPS", "SIEM & SOC"],
    sections: [
      {
        id: "ch6-s1",
        title: "6.1 Các nguyên lý an toàn: Khái niệm, Bộ ba CIA, AAA & 8 Nguyên tắc thiết kế",
        badge: "Nền tảng",
        html: `
          <h3 class="sub-title">5 khái niệm cơ bản về an toàn thông tin</h3>
          <ul>
            <li><strong>Tài sản (Asset):</strong> Thứ có giá trị cần bảo vệ — dữ liệu, máy chủ, thiết bị mạng, uy tín tổ chức.</li>
            <li><strong>Lỗ hổng (Vulnerability):</strong> Điểm yếu có thể bị lợi dụng — mật khẩu mặc định, phần mềm chưa vá, cấu hình sai.</li>
            <li><strong>Mối đe dọa (Threat):</strong> Khả năng một tác nhân lợi dụng lỗ hổng để gây hại.</li>
            <li><strong>Tấn công (Attack):</strong> Hành động cụ thể hiện thực hóa mối đe dọa.</li>
            <li><strong>Rủi ro (Risk) = Khả năng xảy ra × Mức độ tác động.</strong> Nếu không có lỗ hổng hoặc không có mối đe dọa thì rủi ro gần như bằng 0.</li>
          </ul>

          <h3 class="sub-title">Bộ ba CIA (+ Xác thực &amp; Chống chối bỏ)</h3>
          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng Bộ ba CIA">
            <table class="data-table">
              <thead><tr><th>Thuộc tính</th><th>Ý nghĩa cốt lõi</th><th>Ví dụ vi phạm</th><th>Cơ chế bảo vệ điển hình</th></tr></thead>
              <tbody>
                <tr><td><strong>Bảo mật (Confidentiality)</strong></td><td>Chỉ người được phép mới đọc được thông tin</td><td>Nghe lén Wi-Fi, lộ bảng điểm 2.000 sinh viên</td><td>Mã hóa, kiểm soát truy cập, đặc quyền tối thiểu</td></tr>
                <tr><td><strong>Toàn vẹn (Integrity)</strong></td><td>Thông tin không bị sửa trái phép</td><td>Sinh viên sửa điểm D lên A, sửa gói tin trên đường truyền</td><td>Hàm băm (Hash), chữ ký số, phân quyền ghi, ghi log</td></tr>
                <tr><td><strong>Sẵn sàng (Availability)</strong></td><td>Người dùng hợp lệ truy cập được khi cần</td><td>DDoS làm sập trang đăng ký môn 3 giờ, Ransomware, mất điện</td><td>Dự phòng (Redundancy), sao lưu, chống DDoS, phòng thủ nhiều lớp</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Mở rộng CIA:</strong> <strong>Tính xác thực (Authenticity)</strong> và <strong>Chống chối bỏ (Non-repudiation)</strong> — người gửi không thể phủ nhận đã gửi, thực hiện nhờ <strong>chữ ký số</strong> và <strong>nhật ký (log)</strong>.</p>

          <h3 class="sub-title">Mô hình AAA &amp; 8 Nguyên tắc thiết kế an toàn</h3>
          <ul>
            <li><strong>AAA:</strong> <strong>Authentication</strong> (Xác thực: <em>"Bạn là ai?"</em> — mật khẩu, thẻ, sinh trắc học; <strong>MFA</strong> kết hợp ít nhất 2 loại yếu tố) · <strong>Authorization</strong> (Phân quyền: <em>"Bạn được làm gì?"</em> — ACL, RBAC theo vai trò) · <strong>Accounting</strong> (Kiểm toán: <em>"Bạn đã làm gì?"</em> — ghi nhật ký truy vết). Giao thức triển khai AAA phổ biến: <strong>RADIUS</strong> và <strong>TACACS+</strong>.</li>
            <li><strong>8 Nguyên tắc thiết kế an toàn bắt buộc thuộc:</strong>
              <ol>
                <li><strong>Đặc quyền tối thiểu (Least Privilege):</strong> Chỉ cấp đúng quyền cần thiết.</li>
                <li><strong>Phòng thủ nhiều lớp (Defense in Depth):</strong> Vượt qua 1 lớp vẫn còn các lớp sau bảo vệ.</li>
                <li><strong>Mặc định từ chối (Default Deny):</strong> Cái gì không cho phép rõ ràng thì chặn hết.</li>
                <li><strong>Phân tách nhiệm vụ (Separation of Duties):</strong> Không để 1 người nắm trọn quy trình quan trọng.</li>
                <li><strong>Giảm bề mặt tấn công:</strong> Tắt dịch vụ, cổng, tài khoản không dùng.</li>
                <li><strong>An toàn khi lỗi (Fail-Safe):</strong> Hệ thống lỗi thì tự rơi về trạng thái an toàn (chặn thay vì mở toang).</li>
                <li><strong>Không dựa vào sự che giấu (No Security through Obscurity):</strong> An toàn phải dựa vào thiết kế &amp; khóa mạnh, không chỉ giấu cổng/giấu thuật toán.</li>
                <li><strong>Không tin mặc định (Zero Trust):</strong> Không tin thiết bị chỉ vì nó nằm trong mạng LAN nội bộ — mọi truy cập đều phải xác thực &amp; kiểm tra.</li>
              </ol>
            </li>
          </ul>
        `
      },
      {
        id: "ch6-s2",
        title: "6.2 Mối đe dọa, Malware, Social Engineering, Tấn công Tầng 2–7 & Cyber Kill Chain",
        badge: "Hay ra thi",
        html: `
          <ul>
            <li><strong>Phân loại mối đe dọa:</strong>
              <ul>
                <li><em>Theo nguồn:</em> Bên ngoài vs <strong>Bên trong</strong> (nhân viên bất mãn, bất cẩn — <strong>khó phát hiện hơn</strong> vì đã có quyền truy cập hợp lệ!).</li>
                <li><em>Theo cách thức:</em> <strong>Tấn công thụ động</strong> (nghe lén, phân tích lưu lượng — khó phát hiện, vi phạm <em>Bảo mật</em>) vs <strong>Tấn công chủ động</strong> (sửa, giả mạo, gián đoạn — vi phạm <em>Toàn vẹn, Sẵn sàng</em>).</li>
                <li><em>Theo mục đích:</em> Tài chính (Ransomware, lừa đảo), gián điệp (<strong>APT</strong> – tấn công có chủ đích, kéo dài nhiều tháng), phá hoại, "thể hiện".</li>
              </ul>
            </li>
            <li><strong>6 loại Phần mềm độc hại (Malware):</strong> <strong>Virus</strong> (gắn vào tệp, cần người chạy để lây) · <strong>Worm / Sâu</strong> (tự lây lan qua mạng, không cần người dùng) · <strong>Trojan</strong> (giả phần mềm hợp lệ, mở backdoor) · <strong>Ransomware</strong> (mã hóa dữ liệu đòi tiền chuộc) · <strong>Botnet</strong> (mạng máy bị chiếm quyền, điều khiển bởi <strong>máy chủ C&amp;C</strong> để DDoS/spam) · <strong>Spyware / Keylogger</strong> (âm thầm thu thập thông tin/gõ phím).</li>
            <li><strong>Tấn công phi kỹ thuật (Social Engineering):</strong> Lợi dụng con người (<em>mắt xích yếu nhất</em>): <strong>Phishing</strong> (email giả), <strong>Spear Phishing</strong> (nhắm 1 người cụ thể), <strong>Smishing</strong> (tin nhắn SMS), <strong>Vishing</strong> (điện thoại), <strong>Pretexting</strong> (giả danh để xin thông tin).</li>
          </ul>

          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng 11 kiểu tấn công theo tầng OSI">
            <table class="data-table">
              <thead><tr><th>Tấn công</th><th>Tầng</th><th>Cơ chế ngắn gọn</th><th>Vi phạm CIA</th></tr></thead>
              <tbody>
                <tr><td><strong>MAC Flooding</strong></td><td>2</td><td>Làm tràn bảng CAM → Switch phát mọi khung ra mọi cổng như Hub</td><td>Bảo mật</td></tr>
                <tr><td><strong>ARP Spoofing</strong></td><td>2</td><td>Gửi ARP Reply giả để đứng giữa (MITM) nạn nhân và Gateway</td><td>Bảo mật, Toàn vẹn</td></tr>
                <tr><td><strong>DHCP Starvation / Rogue DHCP</strong></td><td>2–7</td><td>Vét hết dải IP thật rồi dựng DHCP giả cấp Gateway &amp; DNS độc</td><td>Sẵn sàng, Toàn vẹn</td></tr>
                <tr><td><strong>VLAN Hopping</strong></td><td>2</td><td>Lợi dụng Trunk tự động (DTP) hoặc gắn 2 thẻ 802.1Q nhảy sang VLAN khác</td><td>Bảo mật</td></tr>
                <tr><td><strong>IP Spoofing</strong></td><td>3</td><td>Giả địa chỉ IP nguồn để che giấu danh tính hoặc tấn công phản xạ</td><td>Toàn vẹn</td></tr>
                <tr><td><strong>ICMP Flood, Smurf</strong></td><td>3</td><td>Dội gói ICMP hoặc gửi ping tới địa chỉ Broadcast với IP nguồn giả</td><td>Sẵn sàng</td></tr>
                <tr><td><strong>Port Scan (Quét cổng)</strong></td><td>4</td><td>Gửi SYN tới nhiều cổng tìm dịch vụ đang mở</td><td><em>(Bước Trinh sát)</em></td></tr>
                <tr><td><strong>SYN Flood</strong></td><td>4</td><td>Gửi SYN liên tục không hoàn tất bắt tay 3 bước, cạn hàng đợi <code>SYN_RECV</code></td><td>Sẵn sàng</td></tr>
                <tr><td><strong>DNS Spoofing / Cache Poisoning</strong></td><td>7</td><td>Trả lời DNS giả, chuyển hướng người dùng sang trang lừa đảo</td><td>Toàn vẹn</td></tr>
                <tr><td><strong>Brute Force (Dò mật khẩu)</strong></td><td>7</td><td>Thử hàng loạt mật khẩu vào SSH, RDP, Web</td><td>Bảo mật</td></tr>
                <tr><td><strong>SQL Injection, XSS</strong></td><td>7</td><td>Chèn mã độc vào dữ liệu đầu vào của ứng dụng Web</td><td>Bảo mật, Toàn vẹn</td></tr>
              </tbody>
            </table>
          </div>

          <div class="callout callout-formula">
            <div class="callout-title">🔗 7 bước Cyber Kill Chain &amp; Tấn công tổng hợp (MITM / DoS / DDoS / APT)</div>
            <p><strong>1. Trinh sát</strong> (quét mạng) → <strong>2. Vũ khí hóa</strong> (tạo mã/tài liệu độc) → <strong>3. Phát tán</strong> (gửi email phishing, USB, web độc) → <strong>4. Khai thác</strong> (lợi dụng lỗ hổng chạy mã) → <strong>5. Cài đặt</strong> (cài backdoor duy trì) → <strong>6. Điều khiển C&amp;C</strong> (kết nối về máy chủ kẻ tấn công) → <strong>7. Hành động</strong> (đánh cắp, mã hóa, phá hoại).<br>
            <em>Lưu ý:</em> <strong>MITM</strong> thường dựa trên ARP spoofing, DNS spoofing hoặc Wi-Fi giả; <strong>DDoS</strong> dùng Botnet phân tán nên rất khó chặn chỉ bằng vài IP đơn lẻ; Email phishing giả Phòng Đào tạo (<code>daotao.support@gmail-edu.net</code>, tạo áp lực "khóa trong 24h") ứng với bước <strong>3. Phát tán</strong>.</p>
          </div>
        `
      },
      {
        id: "ch6-s3",
        title: "6.3 Giải pháp Phòng chống & Phát hiện: Firewall, Vùng DMZ & IDS/IPS",
        badge: "Trọng tâm thi",
        diagram: "sec_dmz_ids",
        html: `
          <p><strong>Phòng chống (Prevention)</strong> chặn tấn công trước khi thành công; <strong>Phát hiện (Detection)</strong> nhận ra tấn công đang hoặc đã xảy ra. Vì không biện pháp nào chặn được 100% nên phải kết hợp <strong>7 lớp phòng thủ nhiều lớp</strong>: <code>Chính sách → Vật lý → Vành đai → Mạng nội bộ → Máy chủ → Ứng dụng → Dữ liệu</code>.</p>

          <h3 class="sub-title">5 loại Tường lửa (Firewall) – Mặc định từ chối (Default Deny)</h3>
          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng phân loại 5 kiểu Tường lửa">
            <table class="data-table">
              <thead><tr><th>Loại Tường lửa</th><th>Tầng</th><th>Cách quyết định</th><th>Ưu / Nhược điểm</th></tr></thead>
              <tbody>
                <tr><td><strong>Lọc gói (Packet Filter / ACL)</strong></td><td>3–4</td><td>Xét từng gói độc lập theo IP, cổng, giao thức</td><td>Nhanh, rẻ; <strong>không biết ngữ cảnh kết nối</strong></td></tr>
                <tr><td><strong>Trạng thái (Stateful)</strong></td><td>3–4</td><td>Theo dõi bảng trạng thái kết nối, tự cho gói trả lời hợp lệ đi qua</td><td>Chặt hơn ACL; vẫn chưa hiểu nội dung ứng dụng</td></tr>
                <tr><td><strong>Ứng dụng / Proxy</strong></td><td>7</td><td>Hiểu giao thức ứng dụng (HTTP, DNS...)</td><td>Kiểm soát sâu; xử lý chậm hơn</td></tr>
                <tr><td><strong>Thế hệ mới (NGFW)</strong></td><td>3–7</td><td>Kết hợp Stateful + nhận diện ứng dụng, người dùng + <strong>IPS tích hợp</strong></td><td>Rất mạnh; chi phí cao</td></tr>
                <tr><td><strong>WAF (Web Application Firewall)</strong></td><td>7</td><td>Chuyên lọc tấn công Web: <strong>SQLi, XSS</strong></td><td>Bảo vệ Web tốt; chỉ xử lý HTTP/HTTPS</td></tr>
              </tbody>
            </table>
          </div>

          <h3 class="sub-title">Hệ thống Phát hiện (IDS) &amp; Ngăn chặn (IPS) Xâm nhập</h3>
          <ul>
            <li><strong>Theo vị trí:</strong> <strong>NIDS</strong> giám sát lưu lượng mạng (đặt song song ở cổng <strong>SPAN</strong> hoặc <strong>TAP</strong>); <strong>HIDS</strong> cài trên từng máy chủ, theo dõi log, tệp hệ thống, tiến trình.</li>
            <li><strong>Theo phương pháp:</strong> <strong>Chữ ký (Signature)</strong> — so khớp mẫu tấn công đã biết (chính xác cao nhưng <em>không phát hiện tấn công mới/zero-day</em>); <strong>Bất thường (Anomaly)</strong> — học hành vi bình thường rồi cảnh báo khi lệch (phát hiện được tấn công mới nhưng <em>nhiều cảnh báo nhầm</em>).</li>
            <li><strong>Hai loại sai số quan trọng:</strong> <strong>Dương tính giả (False Positive)</strong> = báo động nhầm; <strong>Âm tính giả (False Negative)</strong> = bỏ sót tấn công thật (<strong>nguy hiểm hơn</strong>, nhưng quá nhiều False Positive lại khiến vận hành viên bỏ qua cảnh báo!).</li>
            <li><strong>Công cụ mã nguồn mở nổi tiếng:</strong> <strong>Snort, Suricata</strong> (NIDS/NIPS), <strong>Wazuh</strong> (HIDS).</li>
          </ul>

          <div class="table-wrapper" tabindex="0" role="region" aria-label="Bảng so sánh Tường lửa IDS và IPS">
            <table class="data-table">
              <thead><tr><th>Tiêu chí</th><th>Tường lửa (Firewall)</th><th>IDS</th><th>IPS</th></tr></thead>
              <tbody>
                <tr><td><strong>Vị trí đặt</strong></td><td>Nối tiếp (Inline), ranh giới vùng</td><td><strong>Song song</strong>, nhận bản sao (SPAN/TAP)</td><td><strong>Nối tiếp (Inline)</strong> trên đường đi gói</td></tr>
                <tr><td><strong>Chức năng</strong></td><td>Cho phép / chặn theo tập luật</td><td>Phát hiện và <strong>chỉ cảnh báo</strong></td><td>Phát hiện và <strong>chặn ngay lập tức</strong></td></tr>
                <tr><td><strong>Xem nội dung gói</strong></td><td>Thường không (trừ NGFW, WAF)</td><td>Có</td><td>Có</td></tr>
                <tr><td><strong>Ảnh hưởng khi thiết bị lỗi</strong></td><td>Mất kết nối</td><td><strong>Không ảnh hưởng lưu lượng</strong></td><td>Có thể gây mất kết nối / chặn nhầm</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "ch6-s4",
        title: "6.4 Mã hóa, VPN, Bảo vệ LAN, Sao lưu 3-2-1 & Tình huống Web/SSH thực tế",
        badge: "Thực tế",
        html: `
          <ul>
            <li><strong>Mã hóa &amp; VPN:</strong> Dùng <strong>TLS</strong> bảo vệ Web (HTTPS) và Mail; dùng <strong>SSH</strong> thay Telnet khi quản trị thiết bị; dùng <strong>IPsec VPN</strong> hoặc <strong>SSL VPN</strong> để nối chi nhánh hoặc cho nhân viên làm việc từ xa vào mạng nội bộ an toàn.</li>
            <li><strong>Kiểm soát truy cập &amp; Bảo vệ hạ tầng LAN (Ghép cặp tấn công ↔ phòng thủ!):</strong>
              <ul>
                <li><strong>MFA</strong> → vô hiệu phần lớn mật khẩu bị lộ do phishing.</li>
                <li><strong>IEEE 802.1X / NAC</strong> → thiết bị phải xác thực trước khi được cấp quyền cắm vào mạng.</li>
                <li><strong>Port Security</strong> (giới hạn số MAC trên cổng Switch) → chống <strong>MAC Flooding</strong>.</li>
                <li><strong>DHCP Snooping</strong> → chống <strong>Rogue DHCP / DHCP Starvation</strong>.</li>
                <li><strong>DAI (Dynamic ARP Inspection)</strong> → chống <strong>ARP Spoofing</strong>.</li>
                <li><strong>Tắt DTP (<code>nonegotiate</code>) + đổi Native VLAN khỏi VLAN 1</strong> → chống <strong>VLAN Hopping</strong>.</li>
                <li>Phân đoạn mạng bằng <strong>VLAN</strong> và <strong>ACL</strong> giữa các VLAN.</li>
              </ul>
            </li>
            <li><strong>Bảo vệ máy chủ, máy trạm &amp; con người:</strong> Cập nhật bản vá, cài <strong>EDR</strong>/chống mã độc, tắt dịch vụ thừa &amp; đổi mật khẩu mặc định, đào tạo nhận thức người dùng, và <strong>Sao lưu quy tắc 3-2-1</strong> (<strong>3</strong> bản sao · trên <strong>2</strong> loại phương tiện khác nhau · ít nhất <strong>1</strong> bản lưu ở nơi khác / offline) để phục hồi trước <strong>Ransomware</strong>.</li>
          </ul>

          <div class="callout callout-example">
            <div class="callout-title">✅ Bài tập tình huống trong slide: Xử lý máy chủ Web + SSH của khoa bị tấn công</div>
            <p><strong>Hiện tượng:</strong> Web chậm, <code>netstat</code> báo hàng nghìn kết nối <code>SYN_RECV</code>; log SSH ghi hàng chục nghìn lần đăng nhập sai từ IP nước ngoài; Web server lại đặt chung LAN với máy giảng viên.<br>
            <strong>Chẩn đoán &amp; Giải pháp chuẩn:</strong><br>
            1. <strong>Hàng nghìn <code>SYN_RECV</code> → SYN Flood (DoS/DDoS tầng 4):</strong> Bật <strong>SYN Cookies</strong> trên máy chủ, giới hạn tốc độ SYN trên Firewall vành đai (DDoS lớn cần dịch vụ chống DDoS của ISP).<br>
            2. <strong>Dò mật khẩu SSH → Brute Force (tầng 7):</strong> Chỉ cho SSH từ mạng quản trị hoặc qua <strong>VPN</strong>, đăng nhập bằng <strong>SSH Key</strong> thay mật khẩu, cài <strong><code>fail2ban</code></strong> / bật IPS.<br>
            3. <strong>Web &amp; LAN giảng viên chung mạng → Lỗi kiến trúc:</strong> Tách máy chủ Web sang vùng <strong>DMZ</strong> riêng để cô lập!</p>
          </div>
        `
      },
      {
        id: "ch6-s5",
        title: "6.5 Giám sát An ninh mạng (NSM), SIEM, SOC 3 tầng & 4 Bước Ứng phó sự cố",
        badge: "SIEM & SOC",
        diagram: "sec_siem_soc",
        html: `
          <ul>
            <li><strong>Giám sát an ninh mạng (NSM):</strong> Thu thập, phân tích liên tục dựa trên giả định thực tế <em>"sớm muộn sẽ có lúc bị xâm nhập"</em>. Hai chỉ số đo hiệu quả cốt lõi: <strong>MTTD</strong> (Mean Time To Detect – thời gian trung bình để phát hiện) và <strong>MTTR</strong> (Mean Time To Respond – thời gian trung bình để ứng phó) — <strong>càng ngắn thiệt hại càng nhỏ</strong>.</li>
            <li><strong>7 nguồn dữ liệu giám sát chính:</strong>
              <ul>
                <li><strong>Log hệ thống:</strong> <code>Syslog</code> (Linux, Router/Switch), <code>Windows Event Log</code> (ai đăng nhập, thay đổi cấu hình).</li>
                <li><strong>Log thiết bị an ninh:</strong> Firewall, cảnh báo IDS/IPS, VPN.</li>
                <li><strong>Log ứng dụng:</strong> Web server, DNS, Mail, CSDL.</li>
                <li><strong>Luồng mạng (Flow):</strong> <strong>NetFlow, IPFIX, sFlow</strong> — biết <em>ai nói chuyện với ai, bao nhiêu byte, bao lâu</em> nhưng <strong>KHÔNG có nội dung gói tin</strong>.</li>
                <li><strong>Bắt gói đầy đủ:</strong> <strong>PCAP</strong> (Wireshark, <code>tcpdump</code>) — chi tiết nhất (có toàn bộ nội dung) nhưng rất tốn dung lượng.</li>
                <li><strong>Trạng thái thiết bị:</strong> <strong>SNMP</strong> (CPU, băng thông tăng đột biến).</li>
                <li><strong>Đầu cuối:</strong> Agent <strong>EDR / HIDS</strong> (tiến trình lạ, tệp bị mã hóa/đổi).</li>
              </ul>
            </li>
            <li><strong>SIEM (Security Information and Event Management):</strong> Nền tảng gom log tập trung → chuẩn hóa → lưu trữ &amp; đánh chỉ mục → <strong>tương quan sự kiện (correlation)</strong> → cảnh báo/dashboard. <em>Sức mạnh lớn nhất của SIEM nằm ở tương quan:</em> VD 1 IP đăng nhập sai &gt;20 lần trong 5 phút rồi sau đó đăng nhập thành công → cảnh báo mức cao <em>"có thể đã dò trúng mật khẩu"</em>!
              <br><em>Công cụ:</em> Mã nguồn mở: <strong>Wazuh, Elastic Stack (ELK), Security Onion</strong> · Thương mại: <strong>Splunk, IBM QRadar, Microsoft Sentinel</strong>.</li>
            <li><strong>SOC (Security Operations Center) = Con người + Quy trình + Công nghệ (24/7):</strong>
              <ul>
                <li><strong>Tier 1 (Phân loại cảnh báo):</strong> Xem cảnh báo, lọc bỏ báo động nhầm (False Positive), chuyển tiếp sự cố thật.</li>
                <li><strong>Tier 2 (Điều tra):</strong> Phân tích sâu, khoanh vùng phạm vi lây nhiễm, đề xuất biện pháp ngăn chặn.</li>
                <li><strong>Tier 3 (Chuyên gia):</strong> Săn tìm mối đe dọa chủ động (<strong>Threat Hunting</strong>), phân tích mã độc, viết luật phát hiện mới cập nhật ngược lại SIEM.</li>
                <li><em>Tổ chức nhỏ có thể thuê ngoài:</em> <strong>Managed SOC / MSSP</strong>.</li>
              </ul>
            </li>
            <li><strong>4 bước Quy trình Ứng phó Sự cố (Incident Response):</strong> <strong>1. Chuẩn bị</strong> (kế hoạch, bật log &amp; sao lưu từ trước) → <strong>2. Phát hiện và phân tích</strong> (xác nhận sự cố thật, đánh giá phạm vi) → <strong>3. Ngăn chặn, loại bỏ và khôi phục</strong> (cô lập máy nhiễm, xóa mã độc, vá lỗi, khôi phục từ backup) → <strong>4. Hoạt động sau sự cố</strong> (rút kinh nghiệm, cập nhật luật phát hiện &amp; quy trình).</li>
          </ul>
        `
      }
    ]
  }
];
