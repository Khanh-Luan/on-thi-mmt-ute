/* ==========================================================================
   12 Sơ đồ kỹ thuật SVG sắc nét (tự thích ứng Light / Dark mode qua CSS vars)
   ========================================================================== */

window.MMT_DIAGRAMS = {
  osi_tcpip: {
    caption: "Hình 1.1: Đối chiếu mô hình 7 tầng OSI ↔ 4 tầng TCP/IP, đơn vị dữ liệu (PDU) & Quá trình đóng gói",
    svg: `<svg viewBox="0 0 820 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ đối chiếu 7 tầng OSI và 4 tầng TCP/IP">
      <defs>
        <marker id="arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L9,5 L0,9 z" fill="var(--primary)"/>
        </marker>
      </defs>
      <text x="145" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="var(--svg-text)">MÔ HÌNH OSI (7 Tầng)</text>
      <text x="415" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="var(--svg-text)">MÔ HÌNH TCP/IP (4 Tầng)</text>
      <text x="675" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="var(--svg-text)">PDU &amp; ĐÓNG GÓI</text>

      <!-- OSI Layers -->
      <rect x="25" y="38" width="240" height="34" rx="6" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb"/>
      <text x="38" y="60" font-size="12.5" font-weight="700" fill="var(--svg-text)">7. Application (Ứng dụng)</text>

      <rect x="25" y="78" width="240" height="34" rx="6" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb"/>
      <text x="38" y="100" font-size="12.5" font-weight="700" fill="var(--svg-text)">6. Presentation (Trình diễn)</text>

      <rect x="25" y="118" width="240" height="34" rx="6" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb"/>
      <text x="38" y="140" font-size="12.5" font-weight="700" fill="var(--svg-text)">5. Session (Phiên)</text>

      <rect x="25" y="158" width="240" height="36" rx="6" fill="#0d9488" fill-opacity="0.18" stroke="#0d9488"/>
      <text x="38" y="181" font-size="12.5" font-weight="700" fill="var(--svg-text)">4. Transport (Giao vận)</text>

      <rect x="25" y="200" width="240" height="36" rx="6" fill="#7c3aed" fill-opacity="0.18" stroke="#7c3aed"/>
      <text x="38" y="223" font-size="12.5" font-weight="700" fill="var(--svg-text)">3. Network (Mạng)</text>

      <rect x="25" y="242" width="240" height="36" rx="6" fill="#d97706" fill-opacity="0.18" stroke="#d97706"/>
      <text x="38" y="265" font-size="12.5" font-weight="700" fill="var(--svg-text)">2. Data Link (Liên kết dữ liệu)</text>

      <rect x="25" y="284" width="240" height="36" rx="6" fill="#dc2626" fill-opacity="0.16" stroke="#dc2626"/>
      <text x="38" y="307" font-size="12.5" font-weight="700" fill="var(--svg-text)">1. Physical (Vật lý)</text>

      <!-- TCP/IP Layers -->
      <rect x="305" y="38" width="220" height="114" rx="8" fill="#2563eb" fill-opacity="0.18" stroke="#2563eb" stroke-width="1.5"/>
      <text x="415" y="88" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-text)">4. Application</text>
      <text x="415" y="109" text-anchor="middle" font-size="11.5" fill="var(--svg-muted)">HTTP/S, DNS, DHCP, FTP, SMTP</text>

      <rect x="305" y="158" width="220" height="36" rx="6" fill="#0d9488" fill-opacity="0.18" stroke="#0d9488" stroke-width="1.5"/>
      <text x="415" y="180" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">3. Transport (TCP / UDP)</text>

      <rect x="305" y="200" width="220" height="36" rx="6" fill="#7c3aed" fill-opacity="0.18" stroke="#7c3aed" stroke-width="1.5"/>
      <text x="415" y="222" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">2. Internet (IP, ICMP, ARP)</text>

      <rect x="305" y="242" width="220" height="78" rx="8" fill="#d97706" fill-opacity="0.18" stroke="#d97706" stroke-width="1.5"/>
      <text x="415" y="275" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-text)">1. Network Access</text>
      <text x="415" y="296" text-anchor="middle" font-size="11.5" fill="var(--svg-muted)">Ethernet 802.3 · Wi-Fi 802.11 · Cáp</text>

      <!-- Connectors -->
      <line x1="265" y1="95" x2="305" y2="95" stroke="var(--svg-line)" stroke-dasharray="4 3"/>
      <line x1="265" y1="176" x2="305" y2="176" stroke="var(--svg-line)" stroke-dasharray="4 3"/>
      <line x1="265" y1="218" x2="305" y2="218" stroke="var(--svg-line)" stroke-dasharray="4 3"/>
      <line x1="265" y1="281" x2="305" y2="281" stroke="var(--svg-line)" stroke-dasharray="4 3"/>

      <!-- PDU Encapsulation Stack -->
      <rect x="610" y="75" width="130" height="32" rx="6" fill="#2563eb" fill-opacity="0.22" stroke="#2563eb"/>
      <text x="675" y="96" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-text)">Data (Dữ liệu)</text>

      <rect x="572" y="158" width="206" height="34" rx="6" fill="var(--svg-card)" stroke="#0d9488"/>
      <rect x="572" y="158" width="66" height="34" rx="6" fill="#0d9488" fill-opacity="0.25"/>
      <text x="605" y="179" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">TCP/UDP</text>
      <text x="706" y="179" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">Segment / Datagram</text>

      <rect x="556" y="200" width="238" height="34" rx="6" fill="var(--svg-card)" stroke="#7c3aed"/>
      <rect x="556" y="200" width="54" height="34" rx="6" fill="#7c3aed" fill-opacity="0.25"/>
      <text x="583" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">IP Hdr</text>
      <text x="700" y="221" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">Packet (Gói tin · Router)</text>

      <rect x="542" y="242" width="264" height="34" rx="6" fill="var(--svg-card)" stroke="#d97706"/>
      <rect x="542" y="242" width="52" height="34" rx="6" fill="#d97706" fill-opacity="0.25"/>
      <rect x="766" y="242" width="40" height="34" rx="6" fill="#d97706" fill-opacity="0.25"/>
      <text x="568" y="263" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-text)">MAC</text>
      <text x="680" y="263" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">Frame (Khung · Switch)</text>
      <text x="786" y="263" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-text)">FCS</text>

      <rect x="562" y="286" width="226" height="32" rx="6" fill="#dc2626" fill-opacity="0.16" stroke="#dc2626"/>
      <text x="675" y="307" text-anchor="middle" font-size="12" font-weight="700" font-family="monospace" fill="var(--svg-text)">10110010 01101001 ... (Bit)</text>

      <!-- Downward encapsulation arrow -->
      <line x1="675" y1="110" x2="675" y2="152" stroke="var(--primary)" stroke-width="2" marker-end="url(#arr-b)"/>
      <text x="752" y="136" font-size="11" font-weight="700" fill="var(--primary)">Đóng gói ↓</text>
    </svg>`
  },

  hop_by_hop: {
    caption: "Hình 1.2: Quy tắc vàng Hop-by-Hop — IP nguồn/đích GIỮ NGUYÊN, địa chỉ MAC nguồn/đích ĐỔI qua mỗi Router",
    svg: `<svg viewBox="0 0 820 265" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ đổi địa chỉ MAC qua mỗi Router trong khi IP giữ nguyên">
      <defs>
        <marker id="arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 z" fill="#0d9488"/>
        </marker>
      </defs>
      <!-- LAN A & LAN B backgrounds -->
      <rect x="16" y="14" width="335" height="122" rx="12" fill="#2563eb" fill-opacity="0.07" stroke="#2563eb" stroke-dasharray="5 4"/>
      <text x="32" y="34" font-size="12" font-weight="700" fill="#2563eb">LAN A: 192.168.1.0/24</text>

      <rect x="468" y="14" width="336" height="122" rx="12" fill="#0d9488" fill-opacity="0.07" stroke="#0d9488" stroke-dasharray="5 4"/>
      <text x="484" y="34" font-size="12" font-weight="700" fill="#0d9488">LAN B: 10.0.0.0/24</text>

      <!-- Devices -->
      <rect x="30" y="52" width="118" height="66" rx="9" fill="var(--svg-card)" stroke="#2563eb" stroke-width="1.8"/>
      <text x="89" y="75" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-text)">PC-A (Nguồn)</text>
      <text x="89" y="93" text-anchor="middle" font-size="11" font-family="monospace" fill="var(--svg-muted)">192.168.1.10</text>
      <text x="89" y="109" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#d97706">MAC: AA:AA</text>

      <rect x="195" y="60" width="96" height="50" rx="8" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
      <text x="243" y="83" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">Switch L2</text>
      <text x="243" y="100" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Giữ nguyên MAC</text>

      <rect x="348" y="45" width="124" height="80" rx="12" fill="#7c3aed" fill-opacity="0.16" stroke="#7c3aed" stroke-width="2"/>
      <text x="410" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">ROUTER (L3)</text>
      <text x="410" y="86" text-anchor="middle" font-size="10.2" font-family="monospace" fill="var(--svg-muted)">G0/0: .1.1 (R1)</text>
      <text x="410" y="102" text-anchor="middle" font-size="10.2" font-family="monospace" fill="var(--svg-muted)">G0/1: 10..1 (R2)</text>
      <text x="410" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#7c3aed">Thay khung L2 mới!</text>

      <rect x="530" y="60" width="96" height="50" rx="8" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
      <text x="578" y="83" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">Switch L2</text>
      <text x="578" y="100" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Giữ nguyên MAC</text>

      <rect x="670" y="52" width="120" height="66" rx="9" fill="var(--svg-card)" stroke="#0d9488" stroke-width="1.8"/>
      <text x="730" y="75" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-text)">PC-B (Đích)</text>
      <text x="730" y="93" text-anchor="middle" font-size="11" font-family="monospace" fill="var(--svg-muted)">10.0.0.20</text>
      <text x="730" y="109" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#d97706">MAC: BB:BB</text>

      <!-- Cables -->
      <line x1="148" y1="85" x2="195" y2="85" stroke="var(--svg-line)" stroke-width="2"/>
      <line x1="291" y1="85" x2="348" y2="85" stroke="var(--svg-line)" stroke-width="2"/>
      <line x1="472" y1="85" x2="530" y2="85" stroke="var(--svg-line)" stroke-width="2"/>
      <line x1="626" y1="85" x2="670" y2="85" stroke="var(--svg-line)" stroke-width="2"/>

      <!-- Chặng 1 Packet Box -->
      <rect x="30" y="154" width="335" height="92" rx="10" fill="var(--svg-card)" stroke="#2563eb" stroke-width="1.5"/>
      <text x="44" y="176" font-size="12" font-weight="800" fill="#2563eb">Chặng 1: PC-A → Gateway (hỏi ARP cho .1.1)</text>
      <text x="44" y="198" font-size="11.5" font-family="monospace" fill="#d97706">L2 MAC: Src = AA:AA → Dst = R1 (Gateway)</text>
      <text x="44" y="218" font-size="11.5" font-family="monospace" fill="#15803d">L3 IP : Src = 192.168.1.10 → Dst = 10.0.0.20</text>
      <text x="44" y="236" font-size="10.8" fill="var(--svg-muted)">(Khác subnet nên KHÔNG hỏi ARP máy PC-B!)</text>

      <!-- Arrow between hops -->
      <line x1="372" y1="200" x2="448" y2="200" stroke="#0d9488" stroke-width="2.5" marker-end="url(#arr-g)"/>
      <text x="410" y="192" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0d9488">TTL − 1</text>

      <!-- Chặng 2 Packet Box -->
      <rect x="456" y="154" width="335" height="92" rx="10" fill="var(--svg-card)" stroke="#0d9488" stroke-width="1.5"/>
      <text x="470" y="176" font-size="12" font-weight="800" fill="#0d9488">Chặng 2: Router → PC-B (hỏi ARP cho 10.0.0.20)</text>
      <text x="470" y="198" font-size="11.5" font-family="monospace" fill="#d97706">L2 MAC: Src = R2 → Dst = BB:BB  (ĐÃ ĐỔI!)</text>
      <text x="470" y="218" font-size="11.5" font-family="monospace" fill="#15803d">L3 IP : Src = 192.168.1.10 → Dst = 10.0.0.20</text>
      <text x="470" y="236" font-size="10.8" fill="var(--svg-muted)">(IP nguồn &amp; đích giữ nguyên xuyên suốt!)</text>
    </svg>`
  },

  csmacd_arp: {
    caption: "Hình 1.3: Chu trình CSMA/CD (Ethernet bán song công) & Cơ chế phân giải địa chỉ ARP",
    svg: `<svg viewBox="0 0 820 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ CSMA/CD và ARP">
      <!-- Left: CSMA/CD -->
      <rect x="14" y="14" width="388" height="218" rx="12" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="208" y="38" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-text)">CSMA/CD (Half-Duplex · Hub)</text>

      <rect x="34" y="52" width="160" height="34" rx="7" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb"/>
      <text x="114" y="73" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">1. Nghe đường truyền (CS)</text>

      <rect x="224" y="52" width="160" height="34" rx="7" fill="#0d9488" fill-opacity="0.16" stroke="#0d9488"/>
      <text x="304" y="73" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">2. Rảnh → Truyền &amp; Nghe</text>

      <rect x="34" y="106" width="160" height="44" rx="7" fill="#dc2626" fill-opacity="0.16" stroke="#dc2626"/>
      <text x="114" y="125" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">3. Có va chạm (CD)?</text>
      <text x="114" y="142" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Gửi Jamming 32 bit</text>

      <rect x="224" y="106" width="160" height="44" rx="7" fill="#d97706" fill-opacity="0.16" stroke="#d97706"/>
      <text x="304" y="125" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">4. Backoff ngẫu nhiên</text>
      <text x="304" y="142" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">k ∈ [0, 2ⁿ−1] · Max 16 lần</text>

      <line x1="194" y1="69" x2="224" y2="69" stroke="var(--svg-line)" stroke-width="1.8"/>
      <line x1="304" y1="86" x2="304" y2="96" stroke="var(--svg-line)" stroke-width="1.5"/>
      <line x1="304" y1="96" x2="114" y2="96" stroke="var(--svg-line)" stroke-width="1.5"/>
      <line x1="114" y1="96" x2="114" y2="106" stroke="var(--svg-line)" stroke-width="1.5"/>
      <line x1="194" y1="128" x2="224" y2="128" stroke="var(--svg-line)" stroke-width="1.8"/>

      <rect x="34" y="168" width="350" height="48" rx="8" fill="#15803d" fill-opacity="0.12" stroke="#15803d"/>
      <text x="209" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">Switch Full-Duplex → Không còn va chạm (mỗi cổng = 1 CD)</text>
      <text x="209" y="206" text-anchor="middle" font-size="11" fill="var(--svg-muted)">Wi-Fi 802.11 dùng CSMA/CA (Tránh va chạm: RTS/CTS + ACK)</text>

      <!-- Right: ARP -->
      <rect x="418" y="14" width="388" height="218" rx="12" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="612" y="38" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-text)">ARP: Tìm MAC khi đã biết IP (Cầu L3–L2)</text>

      <rect x="438" y="56" width="96" height="44" rx="8" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb"/>
      <text x="486" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-text)">PC-A</text>
      <text x="486" y="92" text-anchor="middle" font-size="10.5" font-family="monospace" fill="var(--svg-muted)">.1.10</text>

      <rect x="690" y="56" width="96" height="44" rx="8" fill="#0d9488" fill-opacity="0.16" stroke="#0d9488"/>
      <text x="738" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-text)">PC-B</text>
      <text x="738" y="92" text-anchor="middle" font-size="10.5" font-family="monospace" fill="var(--svg-muted)">.1.20</text>

      <!-- Request -->
      <line x1="536" y1="68" x2="686" y2="68" stroke="#d97706" stroke-width="2.2"/>
      <polygon points="688,68 680,63 680,73" fill="#d97706"/>
      <text x="612" y="61" text-anchor="middle" font-size="11" font-weight="800" fill="#d97706">1. ARP Request (BROADCAST)</text>
      <text x="612" y="83" text-anchor="middle" font-size="10" font-family="monospace" fill="var(--svg-muted)">Dst MAC = FF:FF:FF:FF:FF:FF</text>

      <!-- Reply -->
      <line x1="686" y1="128" x2="536" y2="128" stroke="#15803d" stroke-width="2.2"/>
      <polygon points="534,128 542,123 542,133" fill="#15803d"/>
      <text x="612" y="121" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">2. ARP Reply (UNICAST)</text>
      <text x="612" y="143" text-anchor="middle" font-size="10" font-family="monospace" fill="var(--svg-muted)">"Tôi là .1.20, MAC là BB:BB!"</text>

      <rect x="438" y="168" width="348" height="48" rx="8" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed"/>
      <text x="612" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">Lưu vào ARP Cache (xem bằng lệnh arp -a)</text>
      <text x="612" y="206" text-anchor="middle" font-size="10.8" fill="var(--svg-muted)">Gói ARP chỉ sống trong cùng LAN (không vượt qua Router)</text>
    </svg>`
  },

  subnet_vlsm: {
    caption: "Hình 2.2: Chia mạng VLSM không chồng lấn từ 192.168.1.0/24 — Luôn xếp phòng lớn nhất trước!",
    svg: `<svg viewBox="0 0 820 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ chia mạng VLSM từ 192.168.1.0/24">
      <text x="410" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="var(--svg-text)">Không gian gốc: 192.168.1.0 /24 (256 địa chỉ: .0 → .255)</text>

      <!-- Bar scale: total width 760px from x=30 to x=790 (256 IPs) -->
      <!-- /25: 128 IPs = 380px -->
      <rect x="30" y="48" width="380" height="72" rx="8" fill="#2563eb" fill-opacity="0.22" stroke="#2563eb" stroke-width="2"/>
      <text x="220" y="76" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-text)">Phòng A (100 host) → /25</text>
      <text x="220" y="96" text-anchor="middle" font-size="11.5" font-family="monospace" fill="var(--svg-text)">.0 → .127 (126 host dùng được)</text>
      <text x="220" y="112" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Block = 128 · Mask .128</text>

      <!-- /26: 64 IPs = 190px -->
      <rect x="414" y="48" width="186" height="72" rx="8" fill="#0d9488" fill-opacity="0.22" stroke="#0d9488" stroke-width="2"/>
      <text x="507" y="76" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-text)">Phòng B (50) → /26</text>
      <text x="507" y="96" text-anchor="middle" font-size="11" font-family="monospace" fill="var(--svg-text)">.128 → .191</text>
      <text x="507" y="112" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Block = 64 · 62 host</text>

      <!-- /27: 32 IPs = 95px -->
      <rect x="604" y="48" width="92" height="72" rx="8" fill="#d97706" fill-opacity="0.22" stroke="#d97706" stroke-width="2"/>
      <text x="650" y="74" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--svg-text)">C (20) /27</text>
      <text x="650" y="93" text-anchor="middle" font-size="10.5" font-family="monospace" fill="var(--svg-text)">.192→.223</text>
      <text x="650" y="110" text-anchor="middle" font-size="10" fill="var(--svg-muted)">30 host</text>

      <!-- /30 + Free: 32 IPs = 90px -->
      <rect x="700" y="48" width="42" height="72" rx="6" fill="#7c3aed" fill-opacity="0.24" stroke="#7c3aed" stroke-width="2"/>
      <text x="721" y="76" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--svg-text)">WAN</text>
      <text x="721" y="93" text-anchor="middle" font-size="10" font-family="monospace" fill="var(--svg-text)">/30</text>
      <text x="721" y="109" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">.224-227</text>

      <rect x="746" y="48" width="44" height="72" rx="6" fill="var(--svg-card)" stroke="var(--svg-stroke)" stroke-dasharray="4 3"/>
      <text x="768" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-muted)">Dư</text>

      <!-- Formula cards below -->
      <rect x="30" y="140" width="242" height="64" rx="9" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="44" y="162" font-size="12" font-weight="800" fill="#2563eb">Bước 1: Sắp xếp giảm dần</text>
      <text x="44" y="180" font-size="11" fill="var(--svg-muted)">Luôn cấp mạng lớn nhất trước để</text>
      <text x="44" y="195" font-size="11" fill="var(--svg-muted)">Network ID chia hết cho Block Size.</text>

      <rect x="289" y="140" width="242" height="64" rx="9" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="303" y="162" font-size="12" font-weight="800" fill="#0d9488">Bước 2: Chọn số bit host h</text>
      <text x="303" y="180" font-size="11" fill="var(--svg-muted)">Tìm h nhỏ nhất sao cho 2ʰ − 2 ≥ cần</text>
      <text x="303" y="195" font-size="11" fill="var(--svg-muted)">Prefix mới = 32 − h · Block = 2ʰ</text>

      <rect x="548" y="140" width="242" height="64" rx="9" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="562" y="162" font-size="12" font-weight="800" fill="#d97706">Bước 3: Xác định 4 mốc</text>
      <text x="562" y="180" font-size="11" fill="var(--svg-muted)">Net = đầu khối · Broad = Net + B − 1</text>
      <text x="562" y="195" font-size="11" fill="var(--svg-muted)">Host = [Net+1 .. Broad−1]</text>
    </svg>`
  },

  ipv6_eui64: {
    caption: "Hình 2.3: Cấu trúc địa chỉ IPv6 (128 bit) & Quy trình tạo Interface ID bằng EUI-64 (đảo bit thứ 7)",
    svg: `<svg viewBox="0 0 820 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ cấu trúc IPv6 và thuật toán EUI-64">
      <text x="410" y="22" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-text)">Cấu trúc IPv6 Global Unicast (128 bit = 8 nhóm × 4 ký tự Hex)</text>

      <rect x="30" y="34" width="280" height="44" rx="8" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb" stroke-width="1.6"/>
      <text x="170" y="54" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-text)">Global Routing Prefix (48 bit)</text>
      <text x="170" y="70" text-anchor="middle" font-size="10.5" font-family="monospace" fill="var(--svg-muted)">VD: 2001:0DB8:ACAD</text>

      <rect x="316" y="34" width="110" height="44" rx="8" fill="#0d9488" fill-opacity="0.2" stroke="#0d9488" stroke-width="1.6"/>
      <text x="371" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-text)">Subnet (16b)</text>
      <text x="371" y="70" text-anchor="middle" font-size="10.5" font-family="monospace" fill="var(--svg-muted)">:0001</text>

      <rect x="432" y="34" width="358" height="44" rx="8" fill="#7c3aed" fill-opacity="0.2" stroke="#7c3aed" stroke-width="1.6"/>
      <text x="611" y="54" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-text)">Interface ID (64 bit — giống phần Host)</text>
      <text x="611" y="70" text-anchor="middle" font-size="10.5" font-family="monospace" fill="var(--svg-muted)">Thủ công / Ngẫu nhiên / EUI-64</text>

      <rect x="30" y="96" width="760" height="140" rx="12" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="410" y="118" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">3 bước EUI-64 từ MAC 48-bit: 00:1A:2B : 3C:4D:5E</text>

      <rect x="48" y="132" width="215" height="86" rx="8" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb"/>
      <text x="155" y="152" text-anchor="middle" font-size="12" font-weight="800" fill="#2563eb">B1. Tách đôi + Chèn FFFE</text>
      <text x="155" y="174" text-anchor="middle" font-size="12" font-family="monospace" font-weight="700" fill="var(--svg-text)">001A:2B<tspan fill="#dc2626">FF:FE</tspan>3C:4D5E</text>
      <text x="155" y="196" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">48 bit + 16 bit = 64 bit</text>

      <text x="278" y="178" text-anchor="middle" font-size="18" font-weight="800" fill="var(--svg-line)">→</text>

      <rect x="292" y="132" width="236" height="86" rx="8" fill="#d97706" fill-opacity="0.14" stroke="#d97706"/>
      <text x="410" y="152" text-anchor="middle" font-size="12" font-weight="800" fill="#d97706">B2. Đảo bit thứ 7 (U/L, trọng số 2)</text>
      <text x="410" y="174" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="700" fill="var(--svg-text)">00₁₆ = 0000 00<tspan fill="#dc2626">0</tspan>0₂</text>
      <text x="410" y="194" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="700" fill="var(--svg-text)">Đảo → 0000 00<tspan fill="#15803d">1</tspan>0₂ = 02₁₆</text>

      <text x="543" y="178" text-anchor="middle" font-size="18" font-weight="800" fill="var(--svg-line)">→</text>

      <rect x="558" y="132" width="214" height="86" rx="8" fill="#15803d" fill-opacity="0.14" stroke="#15803d"/>
      <text x="665" y="152" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">B3. Kết quả (bỏ 0 đầu)</text>
      <text x="665" y="176" text-anchor="middle" font-size="12" font-family="monospace" font-weight="800" fill="var(--svg-text)">21A:2BFF:FE3C:4D5E</text>
      <text x="665" y="198" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Mẹo: Byte đầu XOR 02₁₆</text>
    </svg>`
  },

  routing_lpm: {
    caption: "Hình 3.1: Quy tắc chọn đường của Router — Longest Prefix Match (khi chuyển gói) vs AD & Metric (khi nạp bảng)",
    svg: `<svg viewBox="0 0 820 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ Longest Prefix Match và AD">
      <!-- Left: LPM -->
      <rect x="14" y="14" width="446" height="222" rx="12" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="237" y="38" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-text)">Khi chuyển gói: Longest Prefix Match THẮNG TUYỆT ĐỐI</text>
      <text x="237" y="58" text-anchor="middle" font-size="11.5" font-family="monospace" fill="#2563eb">Gói tin có IP đích = 172.16.10.25</text>

      <rect x="32" y="72" width="410" height="32" rx="6" fill="var(--svg-bg)" stroke="var(--svg-stroke)"/>
      <text x="44" y="92" font-size="11.5" font-family="monospace" fill="var(--svg-muted)">S* 0.0.0.0/0       [AD 1]   → Khớp 0 bit (Default)</text>

      <rect x="32" y="110" width="410" height="32" rx="6" fill="var(--svg-bg)" stroke="var(--svg-stroke)"/>
      <text x="44" y="130" font-size="11.5" font-family="monospace" fill="var(--svg-muted)">S  172.16.0.0/16   [AD 1]   → Khớp 16 bit (Static)</text>

      <rect x="32" y="148" width="410" height="32" rx="6" fill="var(--svg-bg)" stroke="var(--svg-stroke)"/>
      <text x="44" y="168" font-size="11.5" font-family="monospace" fill="var(--svg-muted)">O  172.16.10.0/24  [AD 110] → Khớp 24 bit (OSPF)</text>

      <rect x="32" y="186" width="410" height="36" rx="7" fill="#15803d" fill-opacity="0.18" stroke="#15803d" stroke-width="2"/>
      <text x="44" y="209" font-size="11.8" font-family="monospace" font-weight="800" fill="#15803d">R  172.16.10.0/26  [AD 120] → KHỚP 26 BIT → ĐƯỢC CHỌN! ✓</text>

      <!-- Right: AD Scale -->
      <rect x="476" y="14" width="330" height="222" rx="12" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="641" y="38" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-text)">Bảng AD (Cùng prefix: AD nhỏ thắng)</text>

      <text x="496" y="66" font-size="11.8" font-weight="700" fill="#15803d">0   — Connected (C)</text>
      <text x="496" y="88" font-size="11.8" font-weight="700" fill="#2563eb">1   — Static Route (S)</text>
      <text x="496" y="110" font-size="11.8" font-weight="700" fill="#0d9488">20  — eBGP</text>
      <text x="496" y="132" font-size="11.8" font-weight="700" fill="#7c3aed">90  — EIGRP nội bộ (D)</text>
      <text x="496" y="154" font-size="11.8" font-weight="700" fill="#d97706">110 — OSPF (O)</text>
      <text x="496" y="176" font-size="11.8" font-weight="700" fill="#ea580c">120 — RIP (R)</text>
      <text x="496" y="198" font-size="11.8" font-weight="700" fill="#dc2626">170 — EIGRP ngoại · 200 iBGP</text>
      <text x="496" y="220" font-size="11" fill="var(--svg-muted)">Cùng giao thức → so Metric · Bằng nhau → ECMP</text>
    </svg>`
  },

  ospf_states: {
    caption: "Hình 3.2: 7 trạng thái láng giềng OSPFv2, 5 loại gói tin & Cơ chế bầu DR / BDR",
    svg: `<svg viewBox="0 0 820 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ 7 trạng thái OSPF và 5 loại gói tin">
      <text x="410" y="22" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-text)">Chu trình thiết lập láng giềng OSPFv2 (Hello 10s · Dead 40s · Area 0 Backbone)</text>

      <!-- 7 States row -->
      <rect x="16" y="42" width="88" height="44" rx="8" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="60" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">1. Down</text>

      <text x="114" y="69" text-anchor="middle" font-size="14" fill="var(--svg-line)">→</text>

      <rect x="124" y="42" width="84" height="44" rx="8" fill="var(--svg-card)" stroke="#2563eb"/>
      <text x="166" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">2. Init</text>

      <text x="218" y="69" text-anchor="middle" font-size="14" fill="var(--svg-line)">→</text>

      <rect x="228" y="38" width="114" height="52" rx="8" fill="#d97706" fill-opacity="0.18" stroke="#d97706" stroke-width="1.8"/>
      <text x="285" y="60" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-text)">3. 2-Way</text>
      <text x="285" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706">Bầu DR / BDR!</text>

      <text x="352" y="69" text-anchor="middle" font-size="14" fill="var(--svg-line)">→</text>

      <rect x="362" y="42" width="96" height="44" rx="8" fill="var(--svg-card)" stroke="#7c3aed"/>
      <text x="410" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">4. ExStart</text>

      <text x="468" y="69" text-anchor="middle" font-size="14" fill="var(--svg-line)">→</text>

      <rect x="478" y="42" width="102" height="44" rx="8" fill="var(--svg-card)" stroke="#7c3aed"/>
      <text x="529" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">5. Exchange</text>

      <text x="590" y="69" text-anchor="middle" font-size="14" fill="var(--svg-line)">→</text>

      <rect x="600" y="42" width="94" height="44" rx="8" fill="var(--svg-card)" stroke="#0d9488"/>
      <text x="647" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">6. Loading</text>

      <text x="704" y="69" text-anchor="middle" font-size="14" fill="var(--svg-line)">→</text>

      <rect x="714" y="38" width="90" height="52" rx="8" fill="#15803d" fill-opacity="0.22" stroke="#15803d" stroke-width="2"/>
      <text x="759" y="62" text-anchor="middle" font-size="12.5" font-weight="800" fill="#15803d">7. FULL</text>
      <text x="759" y="78" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Đồng bộ LSDB</text>

      <!-- 5 Packets & DR/BDR rules -->
      <rect x="16" y="110" width="440" height="100" rx="10" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="32" y="132" font-size="12.5" font-weight="800" fill="#2563eb">5 loại gói tin OSPF (IP Protocol 89 · Multicast 224.0.0.5 / .6):</text>
      <text x="32" y="153" font-size="11.2" fill="var(--svg-text)">• 1. Hello: tìm &amp; giữ láng giềng  ·  2. DBD: tóm tắt LSDB (Exchange)</text>
      <text x="32" y="173" font-size="11.2" fill="var(--svg-text)">• 3. LSR: xin bản ghi thiếu (Loading) · 4. LSU: gửi chi tiết LSA</text>
      <text x="32" y="193" font-size="11.2" fill="var(--svg-text)">• 5. LSAck: xác nhận đã nhận LSU (tin cậy dù không dùng TCP)</text>

      <rect x="472" y="110" width="332" height="100" rx="10" fill="var(--svg-card)" stroke="#d97706"/>
      <text x="488" y="132" font-size="12.5" font-weight="800" fill="#d97706">Bầu DR / BDR (Mạng Broadcast/Ethernet):</text>
      <text x="488" y="153" font-size="11.2" fill="var(--svg-text)">1. Priority cao nhất (0–255, mặc định 1; 0 = loại)</text>
      <text x="488" y="173" font-size="11.2" fill="var(--svg-text)">2. Hòa → Router-ID cao nhất thắng</text>
      <text x="488" y="193" font-size="11.2" fill="var(--svg-muted)">Không chiếm quyền! DROTHER–DROTHER dừng ở 2-Way.</text>
    </svg>`
  },

  vlan_trunk_8021q: {
    caption: "Hình 3.3: Khung Ethernet gắn thẻ IEEE 802.1Q (4 byte) trên đường Trunk & Ngoại lệ Native VLAN (không gắn thẻ)",
    svg: `<svg viewBox="0 0 820 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ khung Ethernet 802.1Q và Native VLAN">
      <text x="410" y="22" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-text)">Cấu trúc Khung Ethernet 802.1Q trên cổng Trunk (Chèn Tag 4 byte)</text>

      <!-- Standard Frame vs 802.1Q Frame -->
      <rect x="24" y="42" width="110" height="44" rx="5" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="79" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">Dst MAC (6B)</text>

      <rect x="138" y="42" width="110" height="44" rx="5" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="193" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">Src MAC (6B)</text>

      <!-- 4-byte 802.1Q tag -->
      <rect x="252" y="36" width="218" height="56" rx="7" fill="#d97706" fill-opacity="0.22" stroke="#d97706" stroke-width="2.2"/>
      <text x="361" y="57" text-anchor="middle" font-size="12" font-weight="800" fill="#d97706">802.1Q TAG (4 BYTE)</text>
      <text x="361" y="78" text-anchor="middle" font-size="10.5" font-family="monospace" fill="var(--svg-text)">TPID 0x8100 (2B) | PCP+DEI | VID 12b</text>

      <rect x="474" y="42" width="90" height="44" rx="5" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="519" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">Type (2B)</text>

      <rect x="568" y="42" width="146" height="44" rx="5" fill="#2563eb" fill-opacity="0.14" stroke="#2563eb"/>
      <text x="641" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">Payload (46–1500B)</text>

      <rect x="718" y="42" width="78" height="44" rx="5" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="757" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">FCS (4B)</text>

      <!-- Bottom comparison: Access vs Trunk vs Native -->
      <rect x="24" y="114" width="244" height="90" rx="10" fill="var(--svg-card)" stroke="#2563eb"/>
      <text x="38" y="136" font-size="12" font-weight="800" fill="#2563eb">Cổng Access (nối PC/Server)</text>
      <text x="38" y="156" font-size="11" fill="var(--svg-text)">• Chỉ thuộc 1 VLAN dữ liệu</text>
      <text x="38" y="174" font-size="11" fill="var(--svg-text)">• Frame đi ra KHÔNG gắn thẻ</text>
      <text x="38" y="192" font-size="10.8" fill="var(--svg-muted)">(PC không biết gì về VLAN)</text>

      <rect x="288" y="114" width="244" height="90" rx="10" fill="var(--svg-card)" stroke="#0d9488"/>
      <text x="302" y="136" font-size="12" font-weight="800" fill="#0d9488">Cổng Trunk (SW–SW, SW–Router)</text>
      <text x="302" y="156" font-size="11" fill="var(--svg-text)">• Chở nhiều VLAN trên 1 cáp</text>
      <text x="302" y="174" font-size="11" fill="var(--svg-text)">• Gắn Tag 4B (12 bit → 4094 VLAN)</text>
      <text x="302" y="192" font-size="10.8" fill="var(--svg-muted)">• 802.1Q chuẩn mở thay ISL cũ</text>

      <rect x="552" y="114" width="244" height="90" rx="10" fill="var(--svg-card)" stroke="#dc2626"/>
      <text x="566" y="136" font-size="12" font-weight="800" fill="#dc2626">Native VLAN (Mặc định VLAN 1)</text>
      <text x="566" y="156" font-size="11" fill="var(--svg-text)">• Đi qua Trunk KHÔNG gắn Tag</text>
      <text x="566" y="174" font-size="11" fill="var(--svg-text)">• Phải khớp 2 đầu (tránh Mismatch)</text>
      <text x="566" y="192" font-size="10.8" fill="var(--svg-muted)">• Đổi sang VLAN riêng chống Hopping</text>
    </svg>`
  },

  stp_rstp: {
    caption: "Hình 3.4: Vòng 3 Switch chạy STP (Root / RP / DP / BLK) & Đối chiếu 5 trạng thái 802.1D → 3 trạng thái RSTP 802.1w",
    svg: `<svg viewBox="0 0 820 265" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ STP 3 Switch và trạng thái RSTP">
      <!-- Left: 3-Switch Triangle -->
      <rect x="14" y="14" width="398" height="238" rx="12" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="213" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">Bầu chọn STP trên vòng 3 Switch (100M = Cost 19)</text>

      <!-- Links -->
      <line x1="178" y1="92" x2="105" y2="178" stroke="#15803d" stroke-width="2.6"/>
      <line x1="248" y1="92" x2="320" y2="178" stroke="#15803d" stroke-width="2.6"/>
      <line x1="145" y1="200" x2="280" y2="200" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="6 4"/>

      <!-- Root Bridge -->
      <rect x="135" y="48" width="156" height="48" rx="9" fill="#15803d" fill-opacity="0.2" stroke="#15803d" stroke-width="2"/>
      <text x="213" y="69" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">SW1 (ROOT BRIDGE)</text>
      <text x="213" y="86" text-anchor="middle" font-size="10.2" font-family="monospace" fill="var(--svg-text)">Pri 4096 · Mọi cổng = DP</text>

      <!-- SW2 -->
      <rect x="30" y="176" width="128" height="50" rx="9" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb" stroke-width="1.8"/>
      <text x="94" y="197" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-text)">SW2 (Non-Root)</text>
      <text x="94" y="214" text-anchor="middle" font-size="10.2" font-family="monospace" fill="var(--svg-muted)">Pri 32768 · MAC nhỏ</text>

      <!-- SW3 -->
      <rect x="268" y="176" width="128" height="50" rx="9" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb" stroke-width="1.8"/>
      <text x="332" y="197" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-text)">SW3 (Non-Root)</text>
      <text x="332" y="214" text-anchor="middle" font-size="10.2" font-family="monospace" fill="var(--svg-muted)">Pri 32768 · MAC lớn</text>

      <!-- Port badges -->
      <rect x="128" y="100" width="30" height="18" rx="4" fill="#15803d"/><text x="143" y="113" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">DP</text>
      <rect x="266" y="100" width="30" height="18" rx="4" fill="#15803d"/><text x="281" y="113" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">DP</text>
      <rect x="92" y="150" width="30" height="18" rx="4" fill="#2563eb"/><text x="107" y="163" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">RP</text>
      <rect x="302" y="150" width="30" height="18" rx="4" fill="#2563eb"/><text x="317" y="163" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">RP</text>
      <rect x="163" y="182" width="30" height="18" rx="4" fill="#15803d"/><text x="178" y="195" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">DP</text>
      <rect x="228" y="182" width="36" height="18" rx="4" fill="#dc2626"/><text x="246" y="195" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">BLK</text>
      <text x="213" y="242" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">SW3 MAC lớn hơn → cổng về SW2 bị BLOCK (chặn vòng lặp)</text>

      <!-- Right: STP vs RSTP States -->
      <rect x="428" y="14" width="378" height="238" rx="12" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="617" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">Đối chiếu STP (802.1D) → RSTP (802.1w)</text>

      <rect x="444" y="52" width="150" height="32" rx="6" fill="#dc2626" fill-opacity="0.14" stroke="#dc2626"/>
      <text x="519" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">Disabled</text>

      <rect x="444" y="90" width="150" height="32" rx="6" fill="#dc2626" fill-opacity="0.14" stroke="#dc2626"/>
      <text x="519" y="110" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">Blocking (20s)</text>

      <rect x="444" y="128" width="150" height="32" rx="6" fill="#d97706" fill-opacity="0.14" stroke="#d97706"/>
      <text x="519" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">Listening (15s)</text>

      <rect x="630" y="52" width="160" height="108" rx="8" fill="#dc2626" fill-opacity="0.16" stroke="#dc2626" stroke-width="1.8"/>
      <text x="710" y="102" text-anchor="middle" font-size="13" font-weight="800" fill="#dc2626">Discarding</text>
      <text x="710" y="122" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Gộp 3 trạng thái cũ</text>

      <rect x="444" y="168" width="150" height="32" rx="6" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb"/>
      <text x="519" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">Learning (15s · học MAC)</text>

      <rect x="630" y="168" width="160" height="32" rx="6" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb"/>
      <text x="710" y="188" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-text)">Learning</text>

      <rect x="444" y="208" width="150" height="32" rx="6" fill="#15803d" fill-opacity="0.18" stroke="#15803d"/>
      <text x="519" y="228" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">Forwarding</text>

      <rect x="630" y="208" width="160" height="32" rx="6" fill="#15803d" fill-opacity="0.18" stroke="#15803d"/>
      <text x="710" y="228" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">Forwarding</text>

      <text x="612" y="110" text-anchor="middle" font-size="15" font-weight="800" fill="var(--svg-line)">→</text>
      <text x="612" y="189" text-anchor="middle" font-size="15" font-weight="800" fill="var(--svg-line)">→</text>
      <text x="612" y="229" text-anchor="middle" font-size="15" font-weight="800" fill="var(--svg-line)">→</text>
    </svg>`
  },

  dhcp_dns: {
    caption: "Hình 4.1: Chu trình cấp IP động DHCP (DORA + T1/T2) & Thứ tự phân giải tên miền DNS",
    svg: `<svg viewBox="0 0 820 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ DHCP DORA và DNS">
      <!-- Left: DHCP DORA -->
      <rect x="14" y="14" width="388" height="222" rx="12" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="208" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">DHCP DORA (Client UDP 68 ↔ Server UDP 67)</text>

      <rect x="30" y="50" width="84" height="30" rx="6" fill="#2563eb" fill-opacity="0.18" stroke="#2563eb"/>
      <text x="72" y="70" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--svg-text)">Client (:68)</text>
      <line x1="72" y1="80" x2="72" y2="188" stroke="var(--svg-stroke)" stroke-dasharray="4 3"/>

      <rect x="300" y="50" width="86" height="30" rx="6" fill="#0d9488" fill-opacity="0.18" stroke="#0d9488"/>
      <text x="343" y="70" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--svg-text)">Server (:67)</text>
      <line x1="343" y1="80" x2="343" y2="188" stroke="var(--svg-stroke)" stroke-dasharray="4 3"/>

      <line x1="76" y1="100" x2="338" y2="100" stroke="#2563eb" stroke-width="2"/>
      <polygon points="340,100 332,95 332,105" fill="#2563eb"/>
      <text x="208" y="95" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">1. DISCOVER (Broadcast 255.255.255.255)</text>

      <line x1="338" y1="126" x2="76" y2="126" stroke="#0d9488" stroke-width="2"/>
      <polygon points="74,126 82,121 82,131" fill="#0d9488"/>
      <text x="208" y="121" text-anchor="middle" font-size="11" font-weight="700" fill="#0d9488">2. OFFER (Đề nghị IP, Mask, GW, DNS, Lease)</text>

      <line x1="76" y1="152" x2="338" y2="152" stroke="#d97706" stroke-width="2"/>
      <polygon points="340,152 332,147 332,157" fill="#d97706"/>
      <text x="208" y="147" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">3. REQUEST (Broadcast xác nhận chọn Server)</text>

      <line x1="338" y1="178" x2="76" y2="178" stroke="#15803d" stroke-width="2"/>
      <polygon points="74,178 82,173 82,183" fill="#15803d"/>
      <text x="208" y="173" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">4. ACK (Chốt cấp IP chính thức)</text>

      <rect x="28" y="195" width="360" height="30" rx="6" fill="#d97706" fill-opacity="0.14" stroke="#d97706"/>
      <text x="208" y="214" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--svg-text)">T1 50% (Unicast) · T2 87.5% (Broadcast) · Lỗi → APIPA 169.254.x.x</text>

      <!-- Right: DNS Lookup -->
      <rect x="418" y="14" width="388" height="222" rx="12" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="612" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">DNS (Port 53: UDP truy vấn · TCP Zone Transfer)</text>

      <rect x="434" y="48" width="356" height="36" rx="7" fill="#7c3aed" fill-opacity="0.14" stroke="#7c3aed"/>
      <text x="612" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#7c3aed">Thứ tự kiểm tra trên máy Client:</text>
      <text x="612" y="79" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">1. Cache Trình duyệt → 2. Cache OS → 3. File hosts → 4. DNS Resolver</text>

      <!-- Iterative flow -->
      <rect x="436" y="102" width="106" height="48" rx="8" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb"/>
      <text x="489" y="123" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--svg-text)">Resolver</text>
      <text x="489" y="140" text-anchor="middle" font-size="10" fill="var(--svg-muted)">(Đệ quy cho PC)</text>

      <rect x="576" y="96" width="212" height="28" rx="6" fill="var(--svg-bg)" stroke="var(--svg-stroke)"/>
      <text x="682" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">① Root Server (.) — 13 cụm A–M</text>

      <rect x="576" y="132" width="212" height="28" rx="6" fill="var(--svg-bg)" stroke="var(--svg-stroke)"/>
      <text x="682" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">② TLD Server (.vn, .com, .edu)</text>

      <rect x="576" y="168" width="212" height="28" rx="6" fill="#15803d" fill-opacity="0.16" stroke="#15803d"/>
      <text x="682" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">③ Authoritative (hcmute.edu.vn)</text>

      <line x1="542" y1="115" x2="574" y2="110" stroke="var(--svg-line)" stroke-width="1.6"/>
      <line x1="542" y1="128" x2="574" y2="146" stroke="var(--svg-line)" stroke-width="1.6"/>
      <line x1="542" y1="142" x2="574" y2="182" stroke="#15803d" stroke-width="1.8"/>

      <text x="612" y="218" text-anchor="middle" font-size="10.8" fill="var(--svg-muted)">Resolver hỏi Root/TLD/Auth theo kiểu Tương tác (Iterative)</text>
    </svg>`
  },

  ftp_email: {
    caption: "Hình 4.2: So sánh FTP Active vs Passive & Đường đi của một bức Email (SMTP / MX / POP3 / IMAP)",
    svg: `<svg viewBox="0 0 820 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ FTP Active/Passive và Email">
      <!-- Left: FTP -->
      <rect x="14" y="14" width="388" height="218" rx="12" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="208" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">FTP: 2 kênh TCP tách biệt (Control 21 &amp; Data)</text>

      <rect x="28" y="50" width="360" height="72" rx="8" fill="#dc2626" fill-opacity="0.1" stroke="#dc2626"/>
      <text x="42" y="70" font-size="11.8" font-weight="800" fill="#dc2626">Active Mode (lệnh PORT) — Hay bị NAT/Firewall chặn</text>
      <text x="42" y="90" font-size="11" fill="var(--svg-text)">• Control: Client (động) ──────────► Server :21</text>
      <text x="42" y="109" font-size="11" font-weight="700" fill="#dc2626">• Data   : Client (động) ◄────────── Server :20 (Server chủ động)</text>

      <rect x="28" y="132" width="360" height="72" rx="8" fill="#15803d" fill-opacity="0.12" stroke="#15803d"/>
      <text x="42" y="152" font-size="11.8" font-weight="800" fill="#15803d">Passive Mode (lệnh PASV) — Khuyên dùng sau NAT</text>
      <text x="42" y="172" font-size="11" fill="var(--svg-text)">• Control: Client (động) ──────────► Server :21</text>
      <text x="42" y="191" font-size="11" font-weight="700" fill="#15803d">• Data   : Client (động) ──────────► Server (cổng động P)</text>

      <text x="208" y="222" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Bảo mật: FTPS (TLS 21/990) · SFTP (SSH TCP 22) · TFTP (UDP 69)</text>

      <!-- Right: Email -->
      <rect x="418" y="14" width="388" height="218" rx="12" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="612" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">Hành trình Email (MUA → MTA → Mailbox → MUA)</text>

      <rect x="434" y="64" width="76" height="52" rx="8" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb"/>
      <text x="472" y="87" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--svg-text)">Người gửi</text>
      <text x="472" y="104" text-anchor="middle" font-size="10" fill="var(--svg-muted)">MUA</text>

      <rect x="536" y="64" width="70" height="52" rx="8" fill="#7c3aed" fill-opacity="0.16" stroke="#7c3aed"/>
      <text x="571" y="87" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-text)">Mail A</text>
      <text x="571" y="104" text-anchor="middle" font-size="10" fill="var(--svg-muted)">MTA gửi</text>

      <rect x="632" y="64" width="70" height="52" rx="8" fill="#0d9488" fill-opacity="0.16" stroke="#0d9488"/>
      <text x="667" y="87" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-text)">Mail B</text>
      <text x="667" y="104" text-anchor="middle" font-size="10" fill="var(--svg-muted)">MDA/Box</text>

      <rect x="724" y="64" width="68" height="52" rx="8" fill="#15803d" fill-opacity="0.16" stroke="#15803d"/>
      <text x="758" y="87" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-text)">Người nhận</text>
      <text x="758" y="104" text-anchor="middle" font-size="10" fill="var(--svg-muted)">MUA</text>

      <line x1="510" y1="90" x2="534" y2="90" stroke="#2563eb" stroke-width="2"/>
      <line x1="606" y1="90" x2="630" y2="90" stroke="#7c3aed" stroke-width="2"/>
      <line x1="702" y1="90" x2="722" y2="90" stroke="#15803d" stroke-width="2"/>

      <text x="522" y="56" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563eb">587/465</text>
      <text x="618" y="56" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7c3aed">SMTP 25</text>
      <text x="712" y="56" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">POP/IMAP</text>

      <rect x="434" y="132" width="358" height="86" rx="8" fill="var(--svg-bg)" stroke="var(--svg-stroke)"/>
      <text x="446" y="152" font-size="11" fill="var(--svg-text)">• <tspan font-weight="700">SMTP</tspan> (gửi đi): 25 / 587 / 465 — hỏi bản ghi <tspan font-weight="700">DNS MX</tspan> để tìm Mail B</text>
      <text x="446" y="172" font-size="11" fill="var(--svg-text)">• <tspan font-weight="700">POP3</tspan> (110/995): tải về 1 máy &amp; thường xóa trên server (offline)</text>
      <text x="446" y="192" font-size="11" fill="var(--svg-text)">• <tspan font-weight="700">IMAP</tspan> (143/993): giữ &amp; đồng bộ nhiều thiết bị (PC + ĐT)</text>
      <text x="446" y="210" font-size="10.5" fill="var(--svg-muted)">• Chống giả mạo qua DNS TXT: <tspan font-weight="700">SPF + DKIM + DMARC</tspan></text>
    </svg>`
  },

  ad_agdlp_gpo: {
    caption: "Hình 5.1: Chiến lược phân quyền AGDLP, Quy tắc giao Share ∩ NTFS & Thứ tự áp dụng GPO (LSDOU)",
    svg: `<svg viewBox="0 0 820 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ AGDLP và GPO LSDOU">
      <!-- Top: AGDLP -->
      <rect x="14" y="14" width="792" height="104" rx="12" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="410" y="36" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-text)">Quy tắc vàng phân quyền Active Directory: A → G → DL → P (AGDLP)</text>

      <rect x="30" y="50" width="150" height="52" rx="8" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb"/>
      <text x="105" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-text)">A (Account)</text>
      <text x="105" y="90" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">User: lan.nt, minh.nv</text>

      <text x="196" y="81" text-anchor="middle" font-size="17" font-weight="800" fill="var(--svg-line)">→</text>

      <rect x="212" y="50" width="176" height="52" rx="8" fill="#0d9488" fill-opacity="0.16" stroke="#0d9488"/>
      <text x="300" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-text)">G (Global Group)</text>
      <text x="300" y="90" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">"Ai là ai": GG_KeToan</text>

      <text x="404" y="81" text-anchor="middle" font-size="17" font-weight="800" fill="var(--svg-line)">→</text>

      <rect x="420" y="50" width="186" height="52" rx="8" fill="#7c3aed" fill-opacity="0.16" stroke="#7c3aed"/>
      <text x="513" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-text)">DL (Domain Local)</text>
      <text x="513" y="90" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">"Quyền tài nguyên": DL_KT_RW</text>

      <text x="622" y="81" text-anchor="middle" font-size="17" font-weight="800" fill="var(--svg-line)">→</text>

      <rect x="638" y="50" width="152" height="52" rx="8" fill="#15803d" fill-opacity="0.18" stroke="#15803d"/>
      <text x="714" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">P (Permission)</text>
      <text x="714" y="90" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">NTFS Modify trên Folder</text>

      <!-- Bottom Left: Share vs NTFS -->
      <rect x="14" y="130" width="374" height="106" rx="12" fill="var(--svg-card)" stroke="#d97706"/>
      <text x="201" y="152" text-anchor="middle" font-size="12.5" font-weight="800" fill="#d97706">Tính quyền thực tế qua mạng (Share ∩ NTFS)</text>
      <text x="30" y="174" font-size="11.2" fill="var(--svg-text)">1. Trong cùng NTFS (nhiều nhóm): <tspan font-weight="700">Cộng dồn Allow</tspan></text>
      <text x="30" y="194" font-size="11.2" fill="var(--svg-text)">2. Có <tspan font-weight="700" fill="#dc2626">Explicit Deny</tspan> → <tspan font-weight="700" fill="#dc2626">Thắng mọi Allow!</tspan></text>
      <text x="30" y="214" font-size="11.2" fill="var(--svg-text)">3. Share vs NTFS qua mạng → <tspan font-weight="700">Lấy quyền CHẶT HƠN (Giao)</tspan></text>

      <!-- Bottom Right: GPO LSDOU -->
      <rect x="404" y="130" width="402" height="106" rx="12" fill="var(--svg-card)" stroke="#2563eb"/>
      <text x="605" y="152" text-anchor="middle" font-size="12.5" font-weight="800" fill="#2563eb">Thứ tự áp dụng GPO: L → S → D → OU (Áp sau GHI ĐÈ)</text>

      <rect x="420" y="164" width="60" height="30" rx="6" fill="var(--svg-bg)" stroke="var(--svg-stroke)"/>
      <text x="450" y="183" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">Local</text>
      <text x="490" y="183" text-anchor="middle" font-size="12" fill="var(--svg-line)">→</text>

      <rect x="500" y="164" width="56" height="30" rx="6" fill="var(--svg-bg)" stroke="var(--svg-stroke)"/>
      <text x="528" y="183" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">Site</text>
      <text x="566" y="183" text-anchor="middle" font-size="12" fill="var(--svg-line)">→</text>

      <rect x="576" y="164" width="70" height="30" rx="6" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb"/>
      <text x="611" y="183" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">Domain</text>
      <text x="656" y="183" text-anchor="middle" font-size="12" fill="var(--svg-line)">→</text>

      <rect x="666" y="164" width="56" height="30" rx="6" fill="#0d9488" fill-opacity="0.16" stroke="#0d9488"/>
      <text x="694" y="183" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">OU cha</text>
      <text x="731" y="183" text-anchor="middle" font-size="12" fill="var(--svg-line)">→</text>

      <rect x="740" y="164" width="54" height="30" rx="6" fill="#15803d" fill-opacity="0.2" stroke="#15803d"/>
      <text x="767" y="183" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">OU con</text>

      <text x="605" y="218" text-anchor="middle" font-size="9.8" fill="#dc2626" font-weight="700">Ngoại lệ: Enforced (No Override) thắng cả Block Inheritance &amp; OU con!</text>
    </svg>`
  },

  nat_pat_private: {
    caption: "Hình 2.1: Ba dải IP Private (RFC 1918) đi ra Internet qua cơ chế PAT / NAT Overload (biên dịch IP + Port)",
    svg: `<svg viewBox="0 0 820 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ NAT PAT từ IP Private ra Public">
      <rect x="16" y="16" width="246" height="172" rx="12" fill="#2563eb" fill-opacity="0.08" stroke="#2563eb" stroke-dasharray="5 4"/>
      <text x="139" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#2563eb">Mạng nội bộ (IP Private – RFC 1918)</text>
      <rect x="32" y="52" width="214" height="36" rx="7" fill="var(--svg-card)" stroke="#2563eb"/>
      <text x="139" y="74" text-anchor="middle" font-size="11.2" font-family="monospace" font-weight="700" fill="var(--svg-text)">PC1: 192.168.1.10 : 51001</text>
      <rect x="32" y="96" width="214" height="36" rx="7" fill="var(--svg-card)" stroke="#2563eb"/>
      <text x="139" y="118" text-anchor="middle" font-size="11.2" font-family="monospace" font-weight="700" fill="var(--svg-text)">PC2: 192.168.1.20 : 51001</text>
      <text x="139" y="156" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">10.0.0.0/8 · 172.16–31.x.x/12</text>
      <text x="139" y="173" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">192.168.0.0/16 (không định tuyến Internet)</text>

      <!-- NAT Router -->
      <rect x="304" y="36" width="212" height="132" rx="12" fill="#d97706" fill-opacity="0.14" stroke="#d97706" stroke-width="2"/>
      <text x="410" y="60" text-anchor="middle" font-size="13" font-weight="800" fill="#d97706">Router NAT / PAT</text>
      <text x="410" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">Bảng ánh xạ (NAT Table):</text>
      <text x="410" y="102" text-anchor="middle" font-size="10.5" font-family="monospace" fill="var(--svg-text)">.1.10:51001 ↔ 203.0.113.5:40001</text>
      <text x="410" y="122" text-anchor="middle" font-size="10.5" font-family="monospace" fill="var(--svg-text)">.1.20:51001 ↔ 203.0.113.5:40002</text>
      <text x="410" y="150" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Nhiều Private → 1 IP Public (khác Port)</text>

      <!-- Internet -->
      <rect x="558" y="36" width="246" height="132" rx="12" fill="#0d9488" fill-opacity="0.1" stroke="#0d9488" stroke-width="1.8"/>
      <text x="681" y="62" text-anchor="middle" font-size="13" font-weight="800" fill="#0d9488">INTERNET (IP Public)</text>
      <text x="681" y="88" text-anchor="middle" font-size="11.2" font-family="monospace" font-weight="700" fill="var(--svg-text)">IP công cộng: 203.0.113.5</text>
      <text x="681" y="114" text-anchor="middle" font-size="11" fill="var(--svg-text)">• Static NAT: 1 Private ↔ 1 Public</text>
      <text x="681" y="133" text-anchor="middle" font-size="11" fill="var(--svg-text)">• Dynamic NAT: nhiều ↔ pool Public</text>
      <text x="681" y="152" text-anchor="middle" font-size="11" fill="var(--svg-muted)">• CGNAT (ISP): 100.64.0.0/10</text>

      <line x1="262" y1="102" x2="304" y2="102" stroke="var(--svg-line)" stroke-width="2.2"/>
      <line x1="516" y1="102" x2="558" y2="102" stroke="var(--svg-line)" stroke-width="2.2"/>
    </svg>`
  },

  ad_forest_hierarchy: {
    caption: "Hình 5.2: Cấu trúc Logic Active Directory (Forest → Tree → Domain → OU) & 5 vai trò FSMO",
    svg: `<svg viewBox="0 0 820 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ cấu trúc Forest Tree Domain OU và 5 FSMO">
      <!-- Left: Forest -> Tree -> Domain -> OU -->
      <rect x="14" y="14" width="430" height="206" rx="12" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="229" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">FOREST (Ranh giới bảo mật · Chung Schema &amp; GC)</text>

      <!-- Tree 1 -->
      <polygon points="122,52 62,102 182,102" fill="#2563eb" fill-opacity="0.18" stroke="#2563eb" stroke-width="1.8"/>
      <text x="122" y="91" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-text)">abc.local</text>

      <!-- Child Domain -->
      <polygon points="78,122 34,162 122,162" fill="#0d9488" fill-opacity="0.18" stroke="#0d9488" stroke-width="1.6"/>
      <text x="78" y="153" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-text)">hn.abc.local</text>

      <!-- OU boxes -->
      <rect x="138" y="124" width="96" height="36" rx="7" fill="#7c3aed" fill-opacity="0.16" stroke="#7c3aed"/>
      <text x="186" y="146" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-text)">OU: KeToan / IT</text>

      <line x1="100" y1="102" x2="78" y2="122" stroke="var(--svg-line)" stroke-width="1.6"/>
      <line x1="145" y1="102" x2="180" y2="124" stroke="var(--svg-line)" stroke-width="1.6"/>

      <!-- Tree 2 -->
      <polygon points="336,52 276,102 396,102" fill="#d97706" fill-opacity="0.18" stroke="#d97706" stroke-width="1.8"/>
      <text x="336" y="91" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-text)">xyz.local</text>

      <!-- Two-way trust arrow -->
      <line x1="184" y1="80" x2="274" y2="80" stroke="#15803d" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="229" y="72" text-anchor="middle" font-size="9.8" font-weight="800" fill="#15803d">Trust 2 chiều bắc cầu</text>

      <text x="229" y="186" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">• Tree: DNS liên tục (abc.local → hn.abc.local)</text>
      <text x="229" y="204" text-anchor="middle" font-size="10.8" fill="var(--svg-muted)">• OU: Đơn vị nhỏ nhất để Ủy quyền &amp; Gắn GPO</text>

      <!-- Right: 5 FSMO + Kerberos -->
      <rect x="460" y="14" width="346" height="206" rx="12" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="633" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">5 vai trò FSMO (netdom query fsmo)</text>

      <rect x="476" y="48" width="314" height="58" rx="8" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb"/>
      <text x="490" y="67" font-size="11.5" font-weight="800" fill="#2563eb">2 vai trò cấp FOREST (duy nhất toàn Forest):</text>
      <text x="490" y="85" font-size="11" fill="var(--svg-text)">1. Schema Master (cấu trúc đối tượng)</text>
      <text x="490" y="100" font-size="11" fill="var(--svg-text)">2. Domain Naming Master (thêm/xóa Domain)</text>

      <rect x="476" y="114" width="314" height="94" rx="8" fill="#0d9488" fill-opacity="0.12" stroke="#0d9488"/>
      <text x="490" y="133" font-size="11.5" font-weight="800" fill="#0d9488">3 vai trò cấp DOMAIN (mỗi Domain 1 bộ):</text>
      <text x="490" y="152" font-size="11" fill="var(--svg-text)">3. RID Master (cấp dải RID tạo SID duy nhất)</text>
      <text x="490" y="170" font-size="11" fill="var(--svg-text)">4. PDC Emulator (đồng bộ giờ, đổi pass, khóa TK)</text>
      <text x="490" y="188" font-size="11" fill="var(--svg-text)">5. Infrastructure Master (tham chiếu liên Domain)</text>
    </svg>`
  },

  sec_dmz_ids: {
    caption: "Hình 6.1: Kiến trúc phòng thủ nhiều lớp — Tường lửa 3 cổng (Default Deny), vùng DMZ, LAN nội bộ & Cảm biến IDS (SPAN)",
    svg: `<svg viewBox="0 0 820 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ Firewall 3 cổng DMZ LAN và IDS SPAN">
      <defs>
        <marker id="arr-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 z" fill="var(--svg-line)"/>
        </marker>
      </defs>
      <!-- Internet -->
      <rect x="24" y="34" width="190" height="72" rx="12" fill="#dc2626" fill-opacity="0.12" stroke="#dc2626" stroke-width="1.8"/>
      <text x="119" y="64" text-anchor="middle" font-size="13.5" font-weight="800" fill="#dc2626">INTERNET</text>
      <text x="119" y="85" text-anchor="middle" font-size="11" fill="var(--svg-muted)">Vùng không tin cậy</text>

      <!-- Firewall 3 ports -->
      <rect x="292" y="28" width="218" height="84" rx="12" fill="#2563eb" fill-opacity="0.18" stroke="#2563eb" stroke-width="2.2"/>
      <text x="401" y="56" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-text)">TƯỜNG LỬA (FIREWALL)</text>
      <text x="401" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">3 cổng · Mặc định từ chối</text>
      <text x="401" y="95" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">(Default Deny · Nối tiếp / Inline)</text>

      <!-- DMZ -->
      <rect x="580" y="16" width="216" height="114" rx="12" fill="#d97706" fill-opacity="0.12" stroke="#d97706" stroke-width="1.8"/>
      <text x="688" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="#d97706">VÙNG DMZ (Vùng đệm)</text>
      <rect x="598" y="48" width="180" height="30" rx="6" fill="var(--svg-card)" stroke="#d97706"/>
      <text x="688" y="67" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--svg-text)">Máy chủ Web (HTTP/HTTPS)</text>
      <rect x="598" y="86" width="180" height="30" rx="6" fill="var(--svg-card)" stroke="#d97706"/>
      <text x="688" y="105" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--svg-text)">Máy chủ Mail, DNS công khai</text>

      <!-- Switch LAN -->
      <rect x="292" y="148" width="218" height="50" rx="10" fill="#15803d" fill-opacity="0.14" stroke="#15803d" stroke-width="1.8"/>
      <text x="401" y="170" text-anchor="middle" font-size="12.5" font-weight="800" fill="#15803d">Switch mạng nội bộ (LAN)</text>
      <text x="401" y="187" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Vùng tin cậy cao (tách khỏi DMZ)</text>

      <!-- IDS Sensor via SPAN -->
      <rect x="24" y="146" width="190" height="54" rx="10" fill="#7c3aed" fill-opacity="0.14" stroke="#7c3aed" stroke-width="1.8"/>
      <text x="119" y="169" text-anchor="middle" font-size="12.5" font-weight="800" fill="#7c3aed">Cảm biến NIDS</text>
      <text x="119" y="187" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Đặt song song · nhận bản sao SPAN</text>

      <!-- Internal Hosts -->
      <rect x="240" y="218" width="146" height="30" rx="7" fill="var(--svg-card)" stroke="#15803d"/>
      <text x="313" y="237" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">Máy trạm nhân viên</text>

      <rect x="416" y="218" width="146" height="30" rx="7" fill="var(--svg-card)" stroke="#15803d"/>
      <text x="489" y="237" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">Máy chủ tệp / CSDL nội bộ</text>

      <!-- Arrows -->
      <line x1="214" y1="70" x2="288" y2="70" stroke="var(--svg-line)" stroke-width="2" marker-end="url(#arr-s)"/>
      <line x1="510" y1="70" x2="576" y2="70" stroke="var(--svg-line)" stroke-width="2" marker-end="url(#arr-s)"/>
      <line x1="401" y1="112" x2="401" y2="144" stroke="var(--svg-line)" stroke-width="2" marker-end="url(#arr-s)"/>
      <line x1="292" y1="173" x2="218" y2="173" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arr-s)"/>
      <text x="255" y="165" text-anchor="middle" font-size="9.8" font-weight="700" fill="#7c3aed">SPAN / TAP</text>
      <line x1="355" y1="198" x2="313" y2="218" stroke="var(--svg-line)" stroke-width="1.6"/>
      <line x1="447" y1="198" x2="489" y2="218" stroke="var(--svg-line)" stroke-width="1.6"/>

      <rect x="580" y="148" width="216" height="100" rx="10" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="594" y="170" font-size="11.5" font-weight="800" fill="var(--svg-text)">Lưu ý phân biệt nhanh:</text>
      <text x="594" y="190" font-size="10.8" fill="var(--svg-text)">• <tspan font-weight="700" fill="#7c3aed">IDS</tspan>: song song → chỉ cảnh báo</text>
      <text x="594" y="210" font-size="10.8" fill="var(--svg-text)">• <tspan font-weight="700" fill="#dc2626">IPS</tspan>: nối tiếp → phát hiện &amp; chặn</text>
      <text x="594" y="230" font-size="10.8" fill="var(--svg-text)">• <tspan font-weight="700" fill="#d97706">DMZ</tspan>: cô lập Web/Mail bị chiếm</text>
    </svg>`
  },

  sec_siem_soc: {
    caption: "Hình 6.2: Kiến trúc Giám sát An ninh mạng — Thu thập Log → SIEM tương quan → SOC 3 tầng → Ứng phó sự cố",
    svg: `<svg viewBox="0 0 820 265" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ kiến trúc SIEM và SOC 3 cấp">
      <!-- Top Row: 4 Data Sources -->
      <rect x="20" y="14" width="166" height="44" rx="8" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="103" y="33" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-text)">Thiết bị mạng</text>
      <text x="103" y="49" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Syslog, SNMP</text>

      <rect x="202" y="14" width="166" height="44" rx="8" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="285" y="33" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-text)">Tường lửa, IDS/IPS</text>
      <text x="285" y="49" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Log chặn/qua, cảnh báo</text>

      <rect x="384" y="14" width="166" height="44" rx="8" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="467" y="33" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-text)">Máy chủ &amp; Máy trạm</text>
      <text x="467" y="49" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Event Log, Agent EDR</text>

      <rect x="566" y="14" width="166" height="44" rx="8" fill="var(--svg-card)" stroke="var(--svg-stroke)"/>
      <text x="649" y="33" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-text)">Luồng &amp; Gói mạng</text>
      <text x="649" y="49" text-anchor="middle" font-size="10" fill="var(--svg-muted)">NetFlow/IPFIX, PCAP</text>

      <!-- Step 1 -->
      <rect x="20" y="74" width="712" height="32" rx="8" fill="#0d9488" fill-opacity="0.14" stroke="#0d9488"/>
      <text x="376" y="95" text-anchor="middle" font-size="11.8" font-weight="800" fill="var(--svg-text)">1. Thu thập &amp; Chuẩn hóa về cùng định dạng (Agent, Syslog, Cảm biến)</text>

      <!-- Step 2-3: SIEM -->
      <rect x="20" y="118" width="712" height="40" rx="9" fill="#2563eb" fill-opacity="0.18" stroke="#2563eb" stroke-width="2"/>
      <text x="376" y="135" text-anchor="middle" font-size="12.5" font-weight="800" fill="#2563eb">SIEM (Wazuh · ELK · Security Onion · Splunk · QRadar · Sentinel)</text>
      <text x="376" y="151" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">2. Lưu trữ, đánh chỉ mục  ·  3. Tương quan sự kiện &amp; 4. Cảnh báo / Dashboard</text>

      <!-- Step 5: SOC -->
      <rect x="20" y="170" width="712" height="40" rx="9" fill="#7c3aed" fill-opacity="0.14" stroke="#7c3aed" stroke-width="1.6"/>
      <text x="376" y="187" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">SOC – Trung tâm điều hành an ninh 24/7 (Con người + Quy trình + Công nghệ)</text>
      <text x="376" y="203" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">Tier 1: Phân loại cảnh báo  ·  Tier 2: Điều tra phạm vi  ·  Tier 3: Săn mối đe dọa &amp; viết luật</text>

      <!-- Step 6: Incident Response -->
      <rect x="20" y="222" width="712" height="32" rx="8" fill="#15803d" fill-opacity="0.16" stroke="#15803d"/>
      <text x="376" y="243" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">Ứng phó sự cố: Chuẩn bị → Phát hiện/Phân tích → Ngăn chặn/Loại bỏ/Khôi phục → Rút kinh nghiệm (Giảm MTTD &amp; MTTR)</text>

      <!-- Feedback arrow SOC -> SIEM -->
      <path d="M732 190 L778 190 L778 138 L736 138" fill="none" stroke="#d97706" stroke-width="2.2"/>
      <polygon points="733,138 742,133 742,143" fill="#d97706"/>
      <text x="786" y="162" font-size="9.8" font-weight="800" fill="#d97706" transform="rotate(90 786 162)" text-anchor="middle">Cập nhật luật</text>
    </svg>`
  }
};
