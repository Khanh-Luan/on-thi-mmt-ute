/* ==========================================================================
   Ngân hàng 368 câu Trắc nghiệm Cuối Kỳ – Mạng Máy Tính Căn Bản (NEES330380)
   Phủ kín 6 Chương + 78 câu sát đề thi thật HCM-UTE (đã đính chính & kiểm chứng toán học)
   ========================================================================== */

window.MMT_QUESTIONS = [
  {
    "id": "c1-01",
    "chapter": 1,
    "topic": "Phân loại mạng",
    "tag": "Lý thuyết",
    "prompt": "Mạng kết nối các thiết bị cá nhân trong phạm vi vài mét như tai nghe Bluetooth nối với điện thoại thuộc loại mạng nào?",
    "options": [
      "MAN (Metropolitan Area Network)",
      "LAN (Local Area Network)",
      "WAN (Wide Area Network)",
      "PAN (Personal Area Network)"
    ],
    "answer": 3,
    "explanation": "PAN là mạng cá nhân phạm vi vài mét (Bluetooth, NFC, USB tethering). LAN là quy mô phòng/tòa nhà, MAN quy mô đô thị, WAN quy mô quốc gia/toàn cầu."
  },
  {
    "id": "c1-02",
    "chapter": 1,
    "topic": "Phân loại mạng",
    "tag": "Lý thuyết",
    "prompt": "Hệ thống mạng kết nối nhiều chi nhánh của một trường đại học nằm rải rác trong cùng một thành phố thường được xếp vào loại nào?",
    "options": [
      "MAN",
      "LAN",
      "SAN",
      "PAN"
    ],
    "answer": 0,
    "explanation": "MAN (Metropolitan Area Network) bao phủ phạm vi một đô thị hoặc thành phố, lớn hơn LAN và nhỏ hơn WAN."
  },
  {
    "id": "c1-03",
    "chapter": 1,
    "topic": "Phân loại mạng",
    "tag": "Lý thuyết",
    "prompt": "Mạng Internet toàn cầu là ví dụ điển hình nhất của loại hình mạng nào?",
    "options": [
      "WAN",
      "LAN",
      "MAN",
      "PAN"
    ],
    "answer": 0,
    "explanation": "WAN (Wide Area Network) kết nối các mạng LAN/MAN trên phạm vi quốc gia, lục địa và toàn cầu; Internet là mạng WAN lớn nhất."
  },
  {
    "id": "c1-04",
    "chapter": 1,
    "topic": "Thiết bị mạng",
    "tag": "Lý thuyết",
    "prompt": "Thiết bị nào hoạt động ở tầng 1 (Physical) của mô hình OSI và phát lại tín hiệu ra tất cả các cổng còn lại?",
    "options": [
      "Switch Layer 2",
      "Access Point",
      "Hub / Repeater",
      "Router"
    ],
    "answer": 2,
    "explanation": "Hub và Repeater hoạt động ở tầng 1 (Physical), không đọc MAC hay IP mà lặp lại tín hiệu điện ra mọi cổng."
  },
  {
    "id": "c1-05",
    "chapter": 1,
    "topic": "Thiết bị mạng",
    "tag": "Lý thuyết",
    "prompt": "Switch Layer 2 sử dụng loại địa chỉ nào để quyết định cổng chuyển tiếp khung dữ liệu (Frame)?",
    "options": [
      "Số hiệu Port (16-bit)",
      "Địa chỉ MAC (48-bit)",
      "Địa chỉ IP (32-bit)",
      "Tên miền DNS"
    ],
    "answer": 1,
    "explanation": "Switch Layer 2 hoạt động ở tầng Data Link, học và tra cứu địa chỉ MAC nguồn/đích trong bảng MAC Table."
  },
  {
    "id": "c1-06",
    "chapter": 1,
    "topic": "Miền va chạm & Quảng bá",
    "tag": "Tình huống",
    "prompt": "Một Switch 24 cổng (chưa chia VLAN) kết nối tới 24 máy tính sẽ tạo ra bao nhiêu Collision Domain và Broadcast Domain?",
    "options": [
      "1 Collision Domain và 24 Broadcast Domain",
      "24 Collision Domain và 24 Broadcast Domain",
      "24 Collision Domain và 1 Broadcast Domain",
      "1 Collision Domain và 1 Broadcast Domain"
    ],
    "answer": 2,
    "explanation": "Trên Switch L2, mỗi cổng là một Collision Domain độc lập (24 CD), nhưng tất cả các cổng vẫn nằm chung 1 Broadcast Domain khi chưa chia VLAN."
  },
  {
    "id": "c1-07",
    "chapter": 1,
    "topic": "Miền va chạm & Quảng bá",
    "tag": "Tình huống",
    "prompt": "Một Hub 16 cổng kết nối 16 máy tính tạo ra bao nhiêu Collision Domain và Broadcast Domain?",
    "options": [
      "1 Collision Domain và 1 Broadcast Domain",
      "1 Collision Domain và 16 Broadcast Domain",
      "16 Collision Domain và 1 Broadcast Domain",
      "16 Collision Domain và 16 Broadcast Domain"
    ],
    "answer": 0,
    "explanation": "Toàn bộ các cổng trên Hub chia sẻ chung đường truyền vật lý nên chỉ có 1 Collision Domain và 1 Broadcast Domain."
  },
  {
    "id": "c1-08",
    "chapter": 1,
    "topic": "Miền va chạm & Quảng bá",
    "tag": "Tình huống",
    "prompt": "Một Router có 3 cổng Ethernet đang hoạt động, mỗi cổng nối tới một Switch 8 cổng (không chia VLAN). Toàn hệ thống có bao nhiêu Broadcast Domain?",
    "options": [
      "3 Broadcast Domain",
      "24 Broadcast Domain",
      "1 Broadcast Domain",
      "27 Broadcast Domain"
    ],
    "answer": 0,
    "explanation": "Router chặn gói Broadcast tầng 2/3, vì vậy mỗi cổng của Router tạo thành một Broadcast Domain riêng biệt → 3 cổng = 3 Broadcast Domain."
  },
  {
    "id": "c1-09",
    "chapter": 1,
    "topic": "Thiết bị mạng",
    "tag": "Lý thuyết",
    "prompt": "Thiết bị nào làm cầu nối chuyển đổi khung giữa mạng không dây (IEEE 802.11) và mạng LAN có dây (IEEE 802.3)?",
    "options": [
      "Repeater",
      "Hub",
      "Access Point (AP)",
      "Modem quay số"
    ],
    "answer": 2,
    "explanation": "Access Point (AP) hoạt động ở tầng 2, cung cấp điểm truy cập Wi-Fi và nối thiết bị không dây vào hạ tầng LAN có dây."
  },
  {
    "id": "c1-10",
    "chapter": 1,
    "topic": "Môi trường truyền dẫn",
    "tag": "Lý thuyết",
    "prompt": "Vì sao các sợi dây đồng trong cáp mạng UTP/STP được xoắn lại thành từng cặp?",
    "options": [
      "Để tăng điện áp truyền tải",
      "Để tăng độ bền cơ học chống đứt",
      "Để triệt tiêu nhiễu điện từ (EMI) và nhiễu xuyên âm (Crosstalk)",
      "Để giảm chiều dài sợi đồng bên trong"
    ],
    "answer": 2,
    "explanation": "Việc xoắn đôi (Twisted Pair) giúp từ trường nhiễu tác động đều lên cả hai dây và tự triệt tiêu nhau, giảm EMI và Crosstalk."
  },
  {
    "id": "c1-11",
    "chapter": 1,
    "topic": "Môi trường truyền dẫn",
    "tag": "Lý thuyết",
    "prompt": "Điểm khác biệt chính giữa cáp STP và cáp UTP là gì?",
    "options": [
      "STP có lõi bằng sợi thủy tinh, UTP bằng đồng",
      "UTP truyền xa hơn STP gấp 10 lần",
      "STP chỉ có 2 cặp dây còn UTP có 4 cặp dây",
      "STP có thêm lớp vỏ bọc kim loại chống nhiễu, còn UTP không có"
    ],
    "answer": 3,
    "explanation": "STP (Shielded Twisted Pair) có lớp lá chắn kim loại chống nhiễu phù hợp môi trường công nghiệp nhiễu mạnh; UTP (Unshielded) không có lớp bọc, giá rẻ và phổ biến trong văn phòng."
  },
  {
    "id": "c1-12",
    "chapter": 1,
    "topic": "Môi trường truyền dẫn",
    "tag": "Lý thuyết",
    "prompt": "Chuẩn cáp đồng xoắn đôi nào có lõi nhựa hình chữ thập tách 4 cặp dây, hỗ trợ 10 Gbps ở cự ly tối đa 55 m (hoặc 1 Gbps ở 100 m)?",
    "options": [
      "Cat6",
      "Cat3",
      "Cat5",
      "Cat5e"
    ],
    "answer": 0,
    "explanation": "Cat6 có băng thông 250 MHz, lõi nhựa chữ thập giảm xuyên âm, chạy 1 Gbps tới 100 m và 10 Gbps tối đa 55 m. Muốn 10 Gbps đủ 100 m cần Cat6a (500 MHz)."
  },
  {
    "id": "c1-13",
    "chapter": 1,
    "topic": "Môi trường truyền dẫn",
    "tag": "Lý thuyết",
    "prompt": "Chuẩn cáp đồng nào hỗ trợ tốc độ 10 Gbps ở đủ khoảng cách chuẩn 100 mét với băng thông 500 MHz?",
    "options": [
      "RG-6",
      "Cat6",
      "Cat5e",
      "Cat6a"
    ],
    "answer": 3,
    "explanation": "Cat6a (Augmented Category 6) nâng băng thông lên 500 MHz, đảm bảo tốc độ 10 Gbps trên trọn vẹn cự ly 100 mét."
  },
  {
    "id": "c1-14",
    "chapter": 1,
    "topic": "Môi trường truyền dẫn",
    "tag": "Lý thuyết",
    "prompt": "Theo chuẩn bấm cáp mạng RJ-45 cổ điển (chưa xét Auto-MDIX), loại cáp nào dùng để nối trực tiếp từ PC tới Switch?",
    "options": [
      "Cáp thẳng (Straight-through: hai đầu cùng chuẩn T568B)",
      "Cáp chéo (Crossover: T568A – T568B)",
      "Cáp đồng trục BNC",
      "Cáp Console Rollover"
    ],
    "answer": 0,
    "explanation": "Nối thiết bị khác loại (PC–Switch, Switch–Router) dùng cáp thẳng; nối thiết bị cùng loại (PC–PC, Switch–Switch, Router–Router) dùng cáp chéo."
  },
  {
    "id": "c1-15",
    "chapter": 1,
    "topic": "Môi trường truyền dẫn",
    "tag": "Lý thuyết",
    "prompt": "Cáp quang Single Mode (đơn mốt) khác với Multi Mode (đa mốt) ở đặc điểm nào sau đây?",
    "options": [
      "Truyền bằng xung điện nên dễ bị nhiễu điện từ",
      "Thường có vỏ màu cam hoặc xanh ngọc Aqua",
      "Lõi lớn 50–62.5 µm, dùng đèn LED, truyền tối đa vài trăm mét",
      "Lõi rất nhỏ (~9 µm), dùng nguồn Laser, truyền xa hàng chục đến hàng trăm km"
    ],
    "answer": 3,
    "explanation": "Single Mode có lõi ~9 µm chỉ cho 1 tia sáng đi thẳng nhờ nguồn Laser, ít tán sắc, truyền hàng chục–trăm km, vỏ thường màu vàng."
  },
  {
    "id": "c1-16",
    "chapter": 1,
    "topic": "Môi trường truyền dẫn",
    "tag": "Lý thuyết",
    "prompt": "Cáp quang Multi Mode (MMF) thường được sử dụng phổ biến nhất trong trường hợp nào?",
    "options": [
      "Nối trực tiếp giữa chuột máy tính và PC",
      "Truyền tín hiệu truyền hình cáp đồng trục",
      "Kéo tuyến cáp biển xuyên đại dương",
      "Nối trục đứng (backbone) trong tòa nhà hoặc trung tâm dữ liệu cự ly vài trăm mét"
    ],
    "answer": 3,
    "explanation": "Multi Mode (lõi 50/62.5 µm, nguồn LED/VCSEL) rẻ hơn Single Mode về thiết bị thu phát, lý tưởng cho cự ly vài trăm mét trong tòa nhà/datacenter."
  },
  {
    "id": "c1-17",
    "chapter": 1,
    "topic": "Mô hình OSI & TCP/IP",
    "tag": "Lý thuyết",
    "prompt": "Trong mô hình OSI 7 tầng, thứ tự đúng từ tầng 1 (thấp nhất) lên tầng 7 (cao nhất) là gì?",
    "options": [
      "Physical → Data Link → Network → Transport → Session → Presentation → Application",
      "Application → Presentation → Session → Transport → Network → Data Link → Physical",
      "Physical → Network → Data Link → Transport → Presentation → Session → Application",
      "Data Link → Physical → Network → Transport → Session → Presentation → Application"
    ],
    "answer": 0,
    "explanation": "Thứ tự 7 tầng OSI từ dưới lên (1→7): Physical, Data Link, Network, Transport, Session, Presentation, Application."
  },
  {
    "id": "c1-18",
    "chapter": 1,
    "topic": "Mô hình OSI & TCP/IP",
    "tag": "Lý thuyết",
    "prompt": "Ba tầng Application, Presentation và Session của mô hình OSI được gộp thành tầng nào trong mô hình TCP/IP 4 tầng?",
    "options": [
      "Transport",
      "Application",
      "Network Access",
      "Internet"
    ],
    "answer": 1,
    "explanation": "Trong mô hình TCP/IP 4 tầng, tầng Application đảm nhận toàn bộ vai trò của 3 tầng trên cùng (5, 6, 7) trong OSI."
  },
  {
    "id": "c1-19",
    "chapter": 1,
    "topic": "Mô hình OSI & TCP/IP",
    "tag": "Lý thuyết",
    "prompt": "Hai tầng Physical và Data Link của mô hình OSI tương ứng với tầng nào trong mô hình TCP/IP 4 tầng?",
    "options": [
      "Internet",
      "Network Access (Link)",
      "Application",
      "Transport"
    ],
    "answer": 1,
    "explanation": "Tầng Network Access của TCP/IP gộp cả tầng 1 (Physical) và tầng 2 (Data Link) của mô hình OSI."
  },
  {
    "id": "c1-20",
    "chapter": 1,
    "topic": "Mô hình OSI & TCP/IP",
    "tag": "Lý thuyết",
    "prompt": "Tầng nào trong mô hình OSI chịu trách nhiệm mã hóa, nén dữ liệu và định dạng dữ liệu (như JPEG, UTF-8)?",
    "options": [
      "Session (Tầng 5)",
      "Transport (Tầng 4)",
      "Network (Tầng 3)",
      "Presentation (Tầng 6)"
    ],
    "answer": 3,
    "explanation": "Tầng 6 (Presentation – Trình diễn) xử lý định dạng, mã hóa/giải mã và nén dữ liệu trước khi đưa lên tầng Application hoặc xuống tầng Session."
  },
  {
    "id": "c1-21",
    "chapter": 1,
    "topic": "PDU & Đóng gói",
    "tag": "Lý thuyết",
    "prompt": "Đơn vị dữ liệu giao thức (PDU) lần lượt tại các tầng Transport (TCP), Network, Data Link và Physical là gì?",
    "options": [
      "Frame → Packet → Segment → Bit",
      "Segment → Packet → Frame → Bit",
      "Data → Frame → Packet → Bit",
      "Packet → Segment → Frame → Bit"
    ],
    "answer": 1,
    "explanation": "Thứ tự PDU từ tầng 4 xuống tầng 1: Segment (TCP)/Datagram (UDP) → Packet (L3) → Frame (L2) → Bit (L1)."
  },
  {
    "id": "c1-22",
    "chapter": 1,
    "topic": "PDU & Đóng gói",
    "tag": "Lý thuyết",
    "prompt": "Quá trình thiết bị gửi thêm lần lượt các tiêu đề (Header) từ tầng trên xuống tầng dưới gọi là gì?",
    "options": [
      "Multiplexing (Ghép kênh)",
      "Fragmentation (Phân mảnh)",
      "Decapsulation (Giải đóng gói)",
      "Encapsulation (Đóng gói)"
    ],
    "answer": 3,
    "explanation": "Encapsulation là quá trình đóng gói dữ liệu từ tầng 7 xuống tầng 1 ở máy gửi; Decapsulation là quá trình bóc tách từ tầng 1 lên tầng 7 ở máy nhận."
  },
  {
    "id": "c1-23",
    "chapter": 1,
    "topic": "PDU & Đóng gói",
    "tag": "Lý thuyết",
    "prompt": "Tầng nào trong mô hình OSI gắn thêm cả phần đầu (Header) và phần đuôi (Trailer – FCS/CRC) vào dữ liệu?",
    "options": [
      "Tầng 3 (Network)",
      "Tầng 2 (Data Link)",
      "Tầng 4 (Transport)",
      "Tầng 7 (Application)"
    ],
    "answer": 1,
    "explanation": "Chỉ tầng 2 (Data Link) gắn thêm cả Header (chứa MAC nguồn/đích) và Trailer (chứa trường kiểm lỗi FCS/CRC) để tạo thành Frame."
  },
  {
    "id": "c1-24",
    "chapter": 1,
    "topic": "TCP vs UDP",
    "tag": "Lý thuyết",
    "prompt": "Giao thức TCP thiết lập kết nối tin cậy trước khi truyền dữ liệu bằng cơ chế nào?",
    "options": [
      "Bắt tay 2 bước (SYN → ACK)",
      "Bắt tay 4 bước (FIN → ACK → FIN → ACK)",
      "Không cần bắt tay, gửi thẳng dữ liệu",
      "Bắt tay 3 bước (SYN → SYN-ACK → ACK)"
    ],
    "answer": 3,
    "explanation": "TCP dùng cơ chế 3-Way Handshake: Client gửi SYN → Server trả SYN-ACK → Client xác nhận ACK. Đóng kết nối dùng cờ FIN."
  },
  {
    "id": "c1-25",
    "chapter": 1,
    "topic": "TCP vs UDP",
    "tag": "Lý thuyết",
    "prompt": "Kích thước phần Header cố định của giao thức UDP và kích thước Header tối thiểu của giao thức TCP lần lượt là bao nhiêu?",
    "options": [
      "UDP 20 byte; TCP 8 byte",
      "Cả hai đều cố định 20 byte",
      "UDP 4 byte; TCP 40 byte",
      "UDP 8 byte; TCP tối thiểu 20 byte"
    ],
    "answer": 3,
    "explanation": "UDP có Header cực gọn cố định 8 byte (Src Port, Dst Port, Length, Checksum); TCP có Header tối thiểu 20 byte để hỗ trợ số thứ tự, ACK, Window Size."
  },
  {
    "id": "c1-26",
    "chapter": 1,
    "topic": "TCP vs UDP",
    "tag": "Tình huống",
    "prompt": "Nhóm ứng dụng nào sau đây thường ưu tiên sử dụng giao thức UDP thay vì TCP?",
    "options": [
      "Sao lưu cơ sở dữ liệu ngân hàng yêu cầu không mất byte nào",
      "Truyền tệp FTP, gửi thư SMTP và duyệt web HTTPS",
      "Gọi thoại VoIP, phát trực tiếp Live Stream, Game online, DHCP và truy vấn DNS",
      "Truy cập từ xa SSH và nhận thư IMAP"
    ],
    "answer": 2,
    "explanation": "VoIP, Live Stream, Game online cần độ trễ cực thấp (chấp nhận mất vài gói nhỏ hơn là dừng hình chờ gửi lại); DHCP và DNS thường cần gói tin nhẹ, nhanh nên dùng UDP."
  },
  {
    "id": "c1-27",
    "chapter": 1,
    "topic": "TCP vs UDP",
    "tag": "Lý thuyết",
    "prompt": "Chức năng nào sau đây CÓ ở TCP nhưng KHÔNG CÓ ở UDP?",
    "options": [
      "Xác nhận ACK, truyền lại gói mất và kiểm soát luồng / tắc nghẽn",
      "Sử dụng số hiệu cổng nguồn và cổng đích (16-bit)",
      "Đóng gói bên trong gói tin IP",
      "Truyền dữ liệu giữa các tiến trình ứng dụng"
    ],
    "answer": 0,
    "explanation": "Cả TCP và UDP đều dùng số cổng 16-bit và chạy trên IP, nhưng chỉ TCP có ACK, Retransmission, Flow Control và Congestion Control."
  },
  {
    "id": "c1-28",
    "chapter": 1,
    "topic": "Ethernet & MAC",
    "tag": "Lý thuyết",
    "prompt": "Chuẩn mạng LAN có dây Ethernet (IEEE 802.3) hoạt động ở những tầng nào của mô hình OSI?",
    "options": [
      "Tầng 2 và Tầng 3",
      "Tầng 1 (Physical) và Tầng 2 (Data Link)",
      "Tầng 3 và Tầng 4",
      "Chỉ ở Tầng 1"
    ],
    "answer": 1,
    "explanation": "Chuẩn IEEE 802.3 (Ethernet) định nghĩa cả chuẩn cáp/tín hiệu ở tầng 1 và định dạng khung MAC/CSMA-CD ở tầng 2."
  },
  {
    "id": "c1-29",
    "chapter": 1,
    "topic": "Ethernet & MAC",
    "tag": "Lý thuyết",
    "prompt": "Một địa chỉ MAC chuẩn Ethernet dài bao nhiêu bit và gồm hai phần gì?",
    "options": [
      "48 bit (24 bit OUI mã nhà sản xuất + 24 bit định danh thiết bị)",
      "32 bit (Network ID + Host ID)",
      "16 bit (số hiệu cổng)",
      "64 bit (8 byte)"
    ],
    "answer": 0,
    "explanation": "Địa chỉ MAC dài 48 bit (6 byte = 12 ký tự Hex), trong đó 24 bit đầu là OUI do IEEE cấp cho nhà sản xuất card mạng."
  },
  {
    "id": "c1-30",
    "chapter": 1,
    "topic": "Ethernet & MAC",
    "tag": "Lý thuyết",
    "prompt": "Kích thước phần dữ liệu (Payload) hợp lệ của một khung Ethernet chuẩn IEEE 802.3 nằm trong khoảng nào?",
    "options": [
      "100 – 9000 byte",
      "64 – 1518 byte",
      "8 – 512 byte",
      "46 – 1500 byte"
    ],
    "answer": 3,
    "explanation": "Payload của khung Ethernet từ 46 đến 1500 byte (MTU chuẩn = 1500 byte). Cộng 18 byte Header+FCS sẽ ra tổng kích thước khung 64–1518 byte."
  },
  {
    "id": "c1-31",
    "chapter": 1,
    "topic": "CSMA/CD",
    "tag": "Lý thuyết",
    "prompt": "Trong cơ chế CSMA/CD của Ethernet bán song công (Half-Duplex), khi phát hiện va chạm, trạm truyền sẽ gửi tín hiệu gì để báo cho mọi trạm khác biết?",
    "options": [
      "Tín hiệu gây nhiễu Jamming dài 32 bit",
      "Gói ICMP Echo Reply",
      "Gói ARP Request",
      "Khung RTS/CTS"
    ],
    "answer": 0,
    "explanation": "Khi xảy ra va chạm, trạm dừng gửi dữ liệu và phát tín hiệu Jamming 32 bit đảm bảo mọi máy trên đường truyền đều nhận biết va chạm."
  },
  {
    "id": "c1-32",
    "chapter": 1,
    "topic": "CSMA/CD",
    "tag": "Lý thuyết",
    "prompt": "Trong thuật toán lùi mũ nhị phân (Truncated Binary Exponential Backoff) của CSMA/CD, nếu số lần va chạm liên tiếp vượt quá bao nhiêu lần thì trạm sẽ hủy bỏ khung?",
    "options": [
      "16 lần",
      "4 lần",
      "8 lần",
      "32 lần"
    ],
    "answer": 0,
    "explanation": "Sau mỗi lần va chạm n, trạm chọn ngẫu nhiên k ∈ [0, 2ⁿ−1] slot time; nếu va chạm quá 16 lần liên tiếp sẽ hủy khung và báo lỗi lên tầng trên."
  },
  {
    "id": "c1-33",
    "chapter": 1,
    "topic": "CSMA/CD",
    "tag": "Lý thuyết",
    "prompt": "Vì sao trong mạng LAN hiện đại sử dụng Switch hoạt động ở chế độ Full-Duplex, cơ chế CSMA/CD không còn cần kích hoạt nữa?",
    "options": [
      "Vì Switch hoạt động bằng sóng vô tuyến",
      "Vì mỗi cổng Switch là một miền va chạm riêng và đường gửi/nhận tách biệt nên không thể xảy ra va chạm",
      "Vì Switch mã hóa toàn bộ gói tin",
      "Vì Switch thay thế CSMA/CD bằng định tuyến OSPF"
    ],
    "answer": 1,
    "explanation": "Switch Full-Duplex cho phép truyền và nhận đồng thời trên hai cặp dây riêng biệt trên liên kết điểm–điểm tới mỗi máy, loại bỏ hoàn toàn va chạm."
  },
  {
    "id": "c1-34",
    "chapter": 1,
    "topic": "ARP",
    "tag": "Lý thuyết",
    "prompt": "Giao thức ARP (Address Resolution Protocol) được dùng để thực hiện nhiệm vụ gì?",
    "options": [
      "Cấp phát địa chỉ IP động tự động cho máy trạm",
      "Phân giải tên miền sang địa chỉ IP",
      "Tìm đường đi ngắn nhất giữa các Router",
      "Tìm địa chỉ MAC tương ứng khi đã biết địa chỉ IP trong cùng mạng LAN"
    ],
    "answer": 3,
    "explanation": "ARP đóng vai trò cầu nối tầng 3–tầng 2: phân giải IP đích (trong cùng LAN) thành địa chỉ MAC để đóng khung Ethernet."
  },
  {
    "id": "c1-35",
    "chapter": 1,
    "topic": "ARP",
    "tag": "Lý thuyết",
    "prompt": "Hai bản tin ARP Request và ARP Reply được truyền lần lượt theo phương thức nào?",
    "options": [
      "Cả hai đều gửi Multicast",
      "Cả hai đều gửi Broadcast",
      "ARP Request: Broadcast (FF:FF:FF:FF:FF:FF) · ARP Reply: Unicast",
      "ARP Request: Unicast · ARP Reply: Broadcast"
    ],
    "answer": 2,
    "explanation": "Máy hỏi chưa biết MAC đích nên phải gửi ARP Request dạng Broadcast tới cả LAN; chỉ máy có IP khớp mới trả lời trực tiếp ARP Reply dạng Unicast."
  },
  {
    "id": "c1-36",
    "chapter": 1,
    "topic": "WLAN 802.11",
    "tag": "Lý thuyết",
    "prompt": "Mạng không dây Wi-Fi chuẩn IEEE 802.11 sử dụng cơ chế truy cập đường truyền nào thay cho CSMA/CD?",
    "options": [
      "CSMA/CA (Collision Avoidance) kết hợp ACK và tùy chọn RTS/CTS",
      "Spanning Tree Protocol",
      "ALOHA thuần túy",
      "Token Ring"
    ],
    "answer": 0,
    "explanation": "Trên sóng vô tuyến không thể vừa phát vừa phát hiện va chạm hiệu quả (và có bài toán nút ẩn), nên 802.11 dùng CSMA/CA để phòng tránh va chạm."
  },
  {
    "id": "c1-37",
    "chapter": 1,
    "topic": "WLAN 802.11",
    "tag": "Lý thuyết",
    "prompt": "Khi một công ty triển khai 5 Access Point ở các tầng khác nhau nhưng dùng chung một tên Wi-Fi (SSID) để nhân viên di chuyển không bị ngắt kết nối, kiến trúc đó gọi là gì?",
    "options": [
      "VLAN Native",
      "BSS (Basic Service Set)",
      "ESS (Extended Service Set)",
      "IBSS (Ad-hoc)"
    ],
    "answer": 2,
    "explanation": "BSS chỉ là vùng phủ của 1 AP đơn lẻ; nhiều AP liên kết qua hệ thống phân phối chung SSID tạo thành ESS (Extended Service Set)."
  },
  {
    "id": "c1-38",
    "chapter": 1,
    "topic": "WLAN 802.11",
    "tag": "Lý thuyết",
    "prompt": "So sánh băng tần Wi-Fi 2.4 GHz và 5 GHz, nhận định nào sau đây là ĐÚNG?",
    "options": [
      "5 GHz chỉ có 3 kênh không chồng lấn giống 2.4 GHz",
      "2.4 GHz phủ sóng xa và xuyên tường tốt hơn, nhưng tốc độ thấp hơn và dễ nhiễu hơn 5 GHz",
      "5 GHz xuyên tường tốt hơn 2.4 GHz",
      "2.4 GHz có tốc độ cao hơn nhưng xuyên tường kém hơn 5 GHz"
    ],
    "answer": 1,
    "explanation": "Tần số thấp (2.4 GHz) bước sóng dài nên truyền xa và xuyên tường tốt hơn nhưng ít kênh (chỉ kênh 1, 6, 11 không chồng lấn) và dễ nhiễu hơn 5 GHz."
  },
  {
    "id": "c1-39",
    "chapter": 1,
    "topic": "Truyền gói Hop-by-Hop",
    "tag": "Tình huống",
    "prompt": "PC-A (192.168.1.10/24) muốn gửi gói tin tới Server-B (10.0.0.50/24) đi qua Default Gateway R1 (192.168.1.1). Khi đóng khung rời khỏi PC-A, địa chỉ IP đích và MAC đích trong khung là gì?",
    "options": [
      "Dst IP = 10.0.0.50 · Dst MAC = MAC của Server-B",
      "Dst IP = 192.168.1.1 · Dst MAC = FF:FF:FF:FF:FF:FF",
      "Dst IP = 192.168.1.1 · Dst MAC = MAC của Server-B",
      "Dst IP = 10.0.0.50 · Dst MAC = MAC cổng 192.168.1.1 của Router R1"
    ],
    "answer": 3,
    "explanation": "Vì khác subnet, PC-A vẫn giữ Dst IP là Server-B (10.0.0.50), nhưng hỏi ARP cho Default Gateway để điền Dst MAC là MAC cổng R1."
  },
  {
    "id": "c1-40",
    "chapter": 1,
    "topic": "Truyền gói Hop-by-Hop",
    "tag": "Tình huống",
    "prompt": "Khi một gói tin IP đi từ PC nguồn sang PC đích xuyên qua 3 Router (không chạy NAT), điều gì xảy ra với địa chỉ IP và địa chỉ MAC của gói tin?",
    "options": [
      "Cả IP và MAC đều bị thay đổi bởi Switch Layer 2",
      "IP nguồn và IP đích giữ nguyên; MAC nguồn và MAC đích thay đổi ở mỗi chặng qua từng Router",
      "IP thay đổi qua mỗi Router, còn MAC giữ nguyên",
      "Cả IP và MAC đều giữ nguyên từ đầu đến cuối"
    ],
    "answer": 1,
    "explanation": "Quy tắc vàng Hop-by-Hop: IP đầu-cuối (End-to-End) giữ nguyên; mỗi Router bóc khung L2 cũ và đóng khung L2 mới nên MAC nguồn/đích đổi theo từng chặng."
  },
  {
    "id": "c1-41",
    "chapter": 1,
    "topic": "Môi trường truyền dẫn",
    "tag": "Lý thuyết",
    "prompt": "Khi bấm cáp chéo (Crossover: một đầu T568A, một đầu T568B) trên chuẩn Ethernet 10/100 Mbps, hai cặp chân tín hiệu nào bị hoán đổi vị trí cho nhau?",
    "options": [
      "Tất cả 8 sợi đều đảo ngược từ 1 sang 8",
      "Cặp 4–5 và cặp 7–8",
      "Cặp 1–8 và cặp 2–7",
      "Cặp 1–2 (Truyền) và cặp 3–6 (Nhận)"
    ],
    "answer": 3,
    "explanation": "Trong Ethernet 100BASE-TX, chân 1–2 dùng để phát (TX) và chân 3–6 dùng để thu (RX). Bấm chéo T568A–T568B hoán đổi đúng cặp 1–2 sang 3–6 để 2 thiết bị cùng loại giao tiếp được."
  },
  {
    "id": "c1-42",
    "chapter": 1,
    "topic": "Truyền thông mạng",
    "tag": "Lý thuyết",
    "prompt": "Chế độ truyền dẫn Full-Duplex (song công toàn phần) khác với Half-Duplex (bán song công) ở điểm nào?",
    "options": [
      "Full-Duplex cho phép gửi và nhận dữ liệu ĐỒNG THỜI trên cùng một liên kết; Half-Duplex tại một thời điểm chỉ gửi HOẶC nhận",
      "Full-Duplex bắt buộc dùng giao thức CSMA/CD",
      "Half-Duplex nhanh gấp đôi Full-Duplex",
      "Full-Duplex chỉ chạy trên Hub, Half-Duplex chỉ chạy trên Switch"
    ],
    "answer": 0,
    "explanation": "Full-Duplex gửi và nhận đồng thời nên gấp đôi hiệu suất truyền và triệt tiêu va chạm; Half-Duplex (Hub) chia sẻ đường truyền nên cần CSMA/CD."
  },
  {
    "id": "c1-43",
    "chapter": 1,
    "topic": "Độ trễ chuyển mạch gói",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Trong mạng chuyển mạch gói (Packet-Switching), **4 dạng độ trễ (delay)** cơ bản gồm những loại nào?",
    "options": [
      "Processing, Queueing, Transmission, Propagation",
      "Processing, Waiting, Transmission, Propagation",
      "Processing, Delay, Transmission, Propagation",
      "Buffering, Queueing, Switching, Routing"
    ],
    "answer": 0,
    "explanation": "4 thành phần độ trễ chuẩn trong Packet-Switching: **Processing** (xử lý header), **Queueing** (chờ hàng đợi), **Transmission** (đẩy gói lên liên kết, L/R) và **Propagation** (lan truyền vật lý trên đường dây, d/s)."
  },
  {
    "id": "c1-44",
    "chapter": 1,
    "topic": "Độ trễ chuyển mạch gói",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Thời gian cần thiết để **đẩy toàn bộ các bit của gói tin lên đường truyền (liên kết)** gọi là dạng độ trễ nào?",
    "options": [
      "Propagation delay",
      "Transmission delay",
      "Queueing delay",
      "Processing delay"
    ],
    "answer": 1,
    "explanation": "**Transmission delay** = L / R (kích thước gói chia tốc độ đường truyền) là thời gian đưa hết các bit lên liên kết. Đừng nhầm với **Propagation delay** (d / s — thời gian tín hiệu chạy vật lý từ đầu này đến đầu kia)."
  },
  {
    "id": "c1-45",
    "chapter": 1,
    "topic": "Độ trễ chuyển mạch gói",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Thời gian cần để **tín hiệu vật lý lan truyền từ điểm bắt đầu của liên kết đến Router tiếp theo** là dạng độ trễ nào?",
    "options": [
      "Transmission delay",
      "Queueing delay",
      "Propagation delay",
      "Processing delay"
    ],
    "answer": 2,
    "explanation": "**Propagation delay** = khoảng cách (d) / tốc độ lan truyền tín hiệu (s), phụ thuộc vào độ dài vật lý của cáp/môi trường truyền dẫn chứ không phụ thuộc kích thước gói."
  },
  {
    "id": "c1-46",
    "chapter": 1,
    "topic": "Kỹ thuật dồn kênh",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Kỹ thuật dồn kênh **FDM (Frequency-Division Multiplexing)** chia kênh theo tần số thường được sử dụng để truyền loại tín hiệu nào?",
    "options": [
      "Tín hiệu số (Digital)",
      "Tín hiệu tương tự (Analog), như radio, truyền hình cáp và mạng điện thoại truyền thống",
      "Chỉ dùng cho sợi cáp quang bước sóng laser",
      "Chỉ dùng trong mạng Ethernet 1000BASE-T"
    ],
    "answer": 1,
    "explanation": "**FDM** phân chia dải tần cho tín hiệu **Analog** (radio, TV cáp, mạng điện thoại truyền thống). **TDM** dùng cho tín hiệu **Digital**; **WDM** dùng bước sóng ánh sáng trên cáp quang."
  },
  {
    "id": "c1-47",
    "chapter": 1,
    "topic": "Kỹ thuật dồn kênh",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Kỹ thuật dồn kênh nào dùng để truyền **tín hiệu số (Digital)** và có thể truyền chung các kênh có **băng thông không bằng nhau** theo từng khe thời gian?",
    "options": [
      "FDM (Frequency-Division Multiplexing)",
      "TDM (Time-Division Multiplexing)",
      "CSMA/CD",
      "ARP"
    ],
    "answer": 1,
    "explanation": "**TDM** chia kênh truyền thành các khe thời gian nhỏ phục vụ tín hiệu số (Digital) và linh hoạt cấp khe cho các kênh có băng thông khác nhau trên cùng đường truyền."
  },
  {
    "id": "c1-48",
    "chapter": 1,
    "topic": "Đơn vị tốc độ mạng",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Trong truyền thông mạng, tốc độ truyền dẫn dữ liệu **2 Kbps** có ý nghĩa chính xác là gì?",
    "options": [
      "Trong 1 giây truyền được 2 × 1024 bit dữ liệu",
      "Trong 1 giây truyền được 2 × 1000 byte dữ liệu",
      "Trong 1 giây truyền được 2 × 1000 bit dữ liệu",
      "Trong 1 giây truyền được 2 × 1024 byte dữ liệu"
    ],
    "answer": 2,
    "explanation": "Đơn vị đo tốc độ mạng (thông lượng) là **bit/s (bps)** và luôn dùng hệ thập phân **1000** (KHÔNG dùng 1024 như dung lượng RAM/ổ cứng): `1 Kbps = 1000 bit/s`, `2 Kbps = 2 × 1000 bit/s`, `1 Mbps = 10⁶ bit/s`."
  },
  {
    "id": "c1-49",
    "chapter": 1,
    "topic": "Chuẩn IEEE 802",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Cặp ghép nào sau đây **ĐÚNG** hoàn toàn giữa công nghệ mạng và bộ tiêu chuẩn **IEEE 802** tương ứng?",
    "options": [
      "Ethernet → 802.5 · Trunk → 802.1X · Wi-Fi 6 → 802.3 · RADIUS → 802.1Q",
      "Ethernet → 802.3 · Trunk → 802.1Q · Wi-Fi 6 → 802.11ax · Token Ring → 802.5 · RADIUS → 802.1X",
      "Ethernet → 802.11 · Trunk → 802.3 · Wi-Fi 6 → 802.1Q · Token Ring → 802.1X",
      "Ethernet → 802.1Q · Trunk → 802.3 · Wi-Fi 6 → 802.5 · RADIUS → 802.11ax"
    ],
    "answer": 1,
    "explanation": "5 chuẩn IEEE 802 ra thi ghép cột liên tục ở UTE: **802.3** (Ethernet), **802.1Q** (VLAN Trunk), **802.11ax** (Wi-Fi 6), **802.5** (Token Ring), **802.1X** (xác thực truy cập mạng qua RADIUS)."
  },
  {
    "id": "c1-50",
    "chapter": 1,
    "topic": "Chuẩn cáp & Ethernet",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Chuẩn cáp mạng nào hỗ trợ tốc độ **1 Gbps** bằng **4 cặp dây đồng Cat5e** (tối đa 100 m), và chuẩn nào sử dụng **cáp quang**?",
    "options": [
      "1000BASE-FX (cáp đồng) và 1000BASE-T (cáp quang)",
      "1000BASE-T (4 cặp Cat5e) và 1000BASE-FX / 1000BASE-LX (cáp quang)",
      "10BASE2 (4 cặp Cat5e) và 100BASE-TX (cáp quang)",
      "1000BASE-SX (cáp đồng) và 10BASE-T (cáp quang)"
    ],
    "answer": 1,
    "explanation": "Mẹo đọc chuẩn Ethernet IEEE: hậu tố **`T`** (Twisted-pair) là cáp đồng xoắn đôi (`10BASE-T`, `100BASE-TX`, `1000BASE-T` dùng 4 cặp Cat5e, tối đa 100 m); hậu tố **`FX / LX / SX / X`** là **cáp quang** (miễn nhiễm EMI)."
  },
  {
    "id": "c1-51",
    "chapter": 1,
    "topic": "Bấm cáp RJ-45",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Loại cáp có thứ tự chân 2 đầu đảo ngược hoàn toàn **`1-2-3-4-5-6-7-8` ↔ `8-7-6-5-4-3-2-1`** gọi là cáp gì và dùng vào việc gì?",
    "options": [
      "Cáp thẳng (Straight-through) — nối PC với Switch",
      "Cáp chéo (Crossover) — nối 2 PC trực tiếp",
      "Cáp đảo ngược (Rollover / Console) — nối PC vào cổng Console để cấu hình Switch/Router",
      "Cáp đồng trục (Coaxial) — nối Router với ISP"
    ],
    "answer": 2,
    "explanation": "**Rollover** (cáp Console) đảo ngược hoàn toàn thứ tự chân 1↔8, 2↔7, 3↔6, 4↔5 để cấu hình thiết bị mạng. Cáp thẳng (Straight) giữ nguyên 1–8; cáp chéo (Cross) chỉ đảo cặp 1-2 và 3-6."
  },
  {
    "id": "c1-52",
    "chapter": 1,
    "topic": "Wi-Fi & Công nghệ LAN",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Khi hai máy laptop kết nối trực tiếp với nhau qua card Wi-Fi mà **không cần Access Point**, mô hình đó gọi là gì? Còn khi nhiều BSS nối qua mạng phân phối (DS) dùng chung SSID thì gọi là gì?",
    "options": [
      "BSS và Ad-hoc",
      "Ad-hoc (IBSS) và ESS (Extended Service Set)",
      "DS và BSS",
      "ESS và Token Bus"
    ],
    "answer": 1,
    "explanation": "**Ad-hoc** kết nối trực tiếp thiết bị–thiết bị không cần AP; **BSS** gồm 1 AP + các thiết bị; **ESS** gồm nhiều BSS nối qua mạng phân phối **DS** giúp chuyển vùng (roaming) cùng 1 SSID."
  },
  {
    "id": "c1-53",
    "chapter": 1,
    "topic": "Công nghệ LAN & Đồ hình",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Công nghệ mạng vòng cáp quang nào sử dụng **vòng tròn phụ dự phòng** tự động hoạt động khi vòng chính bị đứt để sửa lỗi? Và đồ hình mạng nào tối đa hóa **tính dự phòng**?",
    "options": [
      "Ethernet và Bus",
      "Token Ring và Star",
      "FDDI và Mesh (dạng lưới)",
      "Token Bus và Ring"
    ],
    "answer": 2,
    "explanation": "**FDDI** (Fiber Distributed Data Interface) dùng vòng quang kép (vòng phụ tự kích hoạt khi đứt). Đồ hình **Mesh** nối trực tiếp nhiều cặp nút tăng tối đa tính dự phòng; **Bus** rẻ nhất; **Star** mỗi trạm có 1 dây riêng tới nút trung tâm."
  },
  {
    "id": "c1-54",
    "chapter": 1,
    "topic": "Kích thước Header",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Kích thước phần tiêu đề (Header) chuẩn của **UDP, TCP (mặc định), IPv4 và IPv6** lần lượt là bao nhiêu?",
    "options": [
      "UDP: 8 bytes · TCP: 20 bytes · IPv4: 20–60 bytes · IPv6: 40 bytes (cố định)",
      "UDP: 20 bytes · TCP: 8 bytes · IPv4: 40 bytes · IPv6: 20–60 bytes",
      "UDP: 16 bytes · TCP: 32 bytes · IPv4: 20 bytes · IPv6: 128 bytes",
      "UDP: 8 bytes · TCP: 40 bytes · IPv4: 32 bytes · IPv6: 60 bytes"
    ],
    "answer": 0,
    "explanation": "Thuộc lòng 4 con số vàng hay thi ghép cột: **UDP = 8 B** cố định; **TCP = 20 B** (tối đa 60 B khi có Options); **IPv4 = 20–60 B**; **IPv6 = 40 B** cố định (lưu ý: 128 *bit* là độ dài địa chỉ IPv6, còn Header IPv6 là **40 bytes**!)."
  },
  {
    "id": "c1-55",
    "chapter": 1,
    "topic": "TCP & UDP chi tiết",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Hai trường thông tin nào **cùng xuất hiện trong CẢ TCP Header và UDP Header**?",
    "options": [
      "Window size và Flags (SYN/ACK/FIN)",
      "Source Port / Destination Port và Checksum",
      "Sequence number và Length",
      "TTL và Fragment Offset"
    ],
    "answer": 1,
    "explanation": "Cả TCP và UDP đều có **Source Port, Destination Port** (định danh tiến trình) và **Checksum** (kiểm tra lỗi). Các trường Window Size, Sequence, ACK, Flags chỉ riêng TCP mới có."
  },
  {
    "id": "c1-56",
    "chapter": 1,
    "topic": "TCP & UDP chi tiết",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Trong hệ thống thoại **VoIP dùng UDP**, khi mạng bị nghẽn khiến một số datagram **đến đích không đúng thứ tự**, UDP sẽ xử lý thế nào?",
    "options": [
      "UDP tự động hủy bỏ mọi datagram đến sai thứ tự",
      "UDP dùng số thứ tự (Sequence Number) trong header để sắp xếp lại",
      "UDP gửi gói tin ICMP yêu cầu máy nguồn phát lại",
      "UDP chuyển thẳng dữ liệu trong các datagram lên tầng trên theo đúng thứ tự mà chúng đến"
    ],
    "answer": 3,
    "explanation": "UDP là giao thức phi kết nối, không có Sequence Number nên **chuyển thẳng dữ liệu lên tầng ứng dụng theo đúng thứ tự nhận được** (việc xử lý jitter/bù âm do tầng ứng dụng VoIP đảm nhiệm)."
  },
  {
    "id": "c1-57",
    "chapter": 1,
    "topic": "TCP Flow Control & Cờ",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Gói tin TCP khởi tạo kết nối có giá trị cờ như thế nào, và **3 cơ chế kiểm soát luồng (Flow Control)** phổ biến là gì?",
    "options": [
      "SYN = 1, ACK = 0 · 3 cơ chế: Buffering, Windowing, Congestion avoidance",
      "SYN = 1, ACK = 1 · 3 cơ chế: Cut-through, VLANs, ARP",
      "FIN = 1, SYN = 0 · 3 cơ chế: CSMA/CD, CSMA/CA, Token Passing",
      "RST = 1, SYN = 1 · 3 cơ chế: Routing, Switching, NAT"
    ],
    "answer": 0,
    "explanation": "Gói yêu cầu mở kết nối TCP đầu tiên bật **`SYN=1, ACK=0`** (gói thứ hai SYN-ACK mới có `SYN=1, ACK=1`; khi nhận `FIN` đóng kết nối thì đáp trả `ACK`). 3 kỹ thuật kiểm soát luồng là **Buffering, Windowing, Congestion avoidance**."
  },
  {
    "id": "c1-58",
    "chapter": 1,
    "topic": "MAC & Đổi cơ số",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Địa chỉ MAC nào sau đây **HỢP LỆ**, và số nhị phân 8-bit **`10011101`** tương ứng với giá trị thập phân và thập lục phân (Hex) nào?",
    "options": [
      "AQ-ED-5C-DF-5A-97 · 10011101₂ = 159 = 0xD9",
      "AC-ED-5C-DF-5A-97 · 10011101₂ = 157 = 0x9D",
      "00-4G-43-26-0D-11 · 10011101₂ = 185 = 0x9D",
      "AS-ED-5C-DF-5A-97 · 10011101₂ = 157 = 0xD9"
    ],
    "answer": 1,
    "explanation": "MAC chỉ gồm 6 cặp ký tự **Hex (`0–9, A–F`)** → loại ngay `Q, G, S` ⇒ `AC-ED-5C-DF-5A-97` hợp lệ. Đổi `1001 1101₂`: thập phân = `128+16+8+4+1 = 157`; Hex: `1001 = 9`, `1101 = 13 (D)` ⇒ **`0x9D`**."
  },
  {
    "id": "c1-59",
    "chapter": 1,
    "topic": "Chế độ Switch & Full-Duplex",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Chế độ chuyển mạch Switch nào kiểm tra toàn bộ lỗi khung (FCS) nhằm đảm bảo truyền tải **không lỗi**, và chế độ nào chờ hết **cửa sổ va chạm 64 byte** trước khi chuyển tiếp?",
    "options": [
      "Cut-through (không lỗi) và Store-and-forward (64 byte)",
      "Store-and-forward (kiểm lỗi FCS, không lỗi) và FragmentFree (chờ 64 byte cửa sổ va chạm)",
      "FragmentFree (không lỗi) và Cut-through (64 byte)",
      "Half-duplex và Full-duplex"
    ],
    "answer": 1,
    "explanation": "**Store-and-forward** nhận đủ khung và kiểm FCS → lọc sạch khung lỗi (ưu tiên tin cậy). **FragmentFree** đọc 64 byte đầu (vượt Collision Window) rồi mới tra MAC. **Cut-through** nhanh nhất nhưng không lọc khung lỗi."
  },
  {
    "id": "c1-60",
    "chapter": 1,
    "topic": "Bảng MAC Switch",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Cho bảng MAC trên Switch: **Port 1** nối với `Client A, B, E`; **Port 2** nối với `Client C, D, F`. Switch sẽ thực hiện hành động gì khi nhận khung từ **A gửi E** và từ **A gửi D**?",
    "options": [
      "A → E: Flood · A → D: Filter",
      "A → E: Filter (lọc bỏ vì cùng Port 1) · A → D: Forward (chuyển sang Port 2)",
      "A → E: Forward · A → D: Flood",
      "Cả hai trường hợp đều Flood ra mọi cổng"
    ],
    "answer": 1,
    "explanation": "Switch **Learn** dựa trên **MAC nguồn** và **Filter/Forward** dựa trên **MAC đích**: vì A và E cùng nằm ở **Port 1** nên Switch **Filter** (không đẩy sang Port 2); vì D ở **Port 2** (đã biết trong bảng MAC) nên Switch **Forward** sang Port 2."
  },
  {
    "id": "c1-61",
    "chapter": 1,
    "topic": "Full-Duplex & Collision Domain",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Một mạng gồm **88 máy tính nối qua 10 Hub và 2 Repeater** có bao nhiêu miền va chạm (Collision Domain)? Và kết nối nào sau đây **CHẠY ĐƯỢC Full-Duplex**?",
    "options": [
      "12 miền va chạm · Hub–Hub, Switch–Hub",
      "100 miền va chạm · Chỉ Router–Hub",
      "1 miền va chạm duy nhất · Switch–Switch, Switch–Host, Host–Host",
      "10 miền va chạm · Mọi kết nối kể cả có Hub"
    ],
    "answer": 2,
    "explanation": "Hub và Repeater đều là thiết bị tầng 1 nên KHÔNG chia miền va chạm → 88 PC + 10 Hub + 2 Repeater vẫn chỉ là **1 Collision Domain**. **Full-Duplex** (không va chạm, nhanh hơn) chỉ chạy được trên kết nối điểm–điểm không có Hub: **Switch–Switch, Switch–Host, Host–Host**."
  },
  {
    "id": "c1-62",
    "chapter": 1,
    "topic": "Hop-by-Hop & Proxy ARP",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Host A (`172.16.10.100`, MAC `...aa`) gửi gói tin qua Router (`Fa0: 172.16.10.99 / MAC ...ab`; `Fa1: 172.16.20.99 / MAC ...cd`) đến Host D (`172.16.20.200`, MAC `...dd`). Khi gói tin **rời cổng `Fa1` của Router đến Host D**, 4 địa chỉ trong PDU là gì?",
    "options": [
      "Src MAC: ...aa · Dst MAC: ...dd · Src IP: 172.16.20.99 · Dst IP: 172.16.20.200",
      "Src MAC: ...ab · Dst MAC: ...dd · Src IP: 172.16.10.100 · Dst IP: 172.16.20.200",
      "Src MAC: ...cd (cổng ra Fa1) · Dst MAC: ...dd (Host D) · Src IP: 172.16.10.100 · Dst IP: 172.16.20.200",
      "Src MAC: ...cd · Dst MAC: ...ab · Src IP: 172.16.10.99 · Dst IP: 172.16.20.200"
    ],
    "answer": 2,
    "explanation": "Quy tắc vàng Hop-by-Hop: **IP nguồn (`172.16.10.100`) và IP đích (`172.16.20.200`) GIỮ NGUYÊN**; trên chặng từ Router sang Host D, Router đóng khung L2 mới với **Src MAC = cổng ra `Fa1` (`...cd`)** và **Dst MAC = Host D (`...dd`)**!"
  },
  {
    "id": "c2-01",
    "chapter": 2,
    "topic": "Cấu trúc IPv4",
    "tag": "Tính toán",
    "prompt": "Giá trị thập phân của octet nhị phân 11001010 là bao nhiêu?",
    "options": [
      "198",
      "210",
      "202",
      "206"
    ],
    "answer": 2,
    "explanation": "11001010₂ = 128 + 64 + 8 + 2 = 202."
  },
  {
    "id": "c2-02",
    "chapter": 2,
    "topic": "Cấu trúc IPv4",
    "tag": "Tính toán",
    "prompt": "Dạng nhị phân 8 bit của số thập phân 192 là gì?",
    "options": [
      "11000001",
      "11000000",
      "11100000",
      "10100000"
    ],
    "answer": 1,
    "explanation": "192 = 128 + 64 = 11000000₂."
  },
  {
    "id": "c2-03",
    "chapter": 2,
    "topic": "Phân lớp IPv4",
    "tag": "Lý thuyết",
    "prompt": "Trong phân lớp địa chỉ IPv4 truyền thống (Classful), địa chỉ nào sau đây thuộc lớp B?",
    "options": [
      "192.168.1.1",
      "172.20.5.1",
      "127.0.0.1",
      "126.255.0.1"
    ],
    "answer": 1,
    "explanation": "Lớp A: 1–126 (127 dành riêng cho Loopback); Lớp B: 128–191 (bit đầu 10) → 172.20.5.1 thuộc lớp B; Lớp C: 192–223."
  },
  {
    "id": "c2-04",
    "chapter": 2,
    "topic": "Phân lớp IPv4",
    "tag": "Lý thuyết",
    "prompt": "Số bit đầu tiên đặc trưng của các lớp địa chỉ IPv4 A, B, C, D lần lượt là gì?",
    "options": [
      "1 · 01 · 001 · 0001",
      "0 · 11 · 110 · 1111",
      "00 · 01 · 10 · 11",
      "0 · 10 · 110 · 1110"
    ],
    "answer": 3,
    "explanation": "Quy ước bit đầu: Lớp A bắt đầu bằng 0; Lớp B: 10; Lớp C: 110; Lớp D (Multicast): 1110; Lớp E: 1111."
  },
  {
    "id": "c2-05",
    "chapter": 2,
    "topic": "Phân lớp IPv4",
    "tag": "Tính toán",
    "prompt": "Một mạng lớp B chuẩn (/16) có tối đa bao nhiêu địa chỉ host có thể gán cho thiết bị?",
    "options": [
      "254",
      "65.536",
      "16.384",
      "65.534"
    ],
    "answer": 3,
    "explanation": "Mạng lớp B (/16) còn 16 bit host → số host dùng được = 2¹⁶ − 2 = 65.536 − 2 = 65.534 (trừ Network và Broadcast)."
  },
  {
    "id": "c2-06",
    "chapter": 2,
    "topic": "Phân lớp IPv4",
    "tag": "Lý thuyết",
    "prompt": "Dải địa chỉ IPv4 từ 224.0.0.0 đến 239.255.255.255 (Lớp D) được sử dụng cho mục đích gì?",
    "options": [
      "Địa chỉ Loopback nội bộ máy",
      "Truyền thông theo nhóm Multicast (như OSPF 224.0.0.5, RIPv2 224.0.0.9)",
      "Cấp cho máy trạm trong mạng nội bộ doanh nghiệp",
      "Địa chỉ tự cấp APIPA khi mất DHCP"
    ],
    "answer": 1,
    "explanation": "Lớp D (224–239) dành cho Multicast — gửi đồng thời tới một nhóm thiết bị đã đăng ký nhận."
  },
  {
    "id": "c2-07",
    "chapter": 2,
    "topic": "Địa chỉ đặc biệt",
    "tag": "Lý thuyết",
    "prompt": "Khi một máy Windows để chế độ nhận IP tự động nhưng không liên hệ được DHCP Server, máy sẽ tự gán địa chỉ thuộc dải nào?",
    "options": [
      "127.0.0.0/8",
      "169.254.0.0/16 (APIPA)",
      "100.64.0.0/10",
      "192.168.0.0/16"
    ],
    "answer": 1,
    "explanation": "APIPA (Automatic Private IP Addressing) dùng dải 169.254.0.0/16 (169.254.0.1–169.254.255.254) khi máy không nhận được IP từ DHCP."
  },
  {
    "id": "c2-08",
    "chapter": 2,
    "topic": "Địa chỉ đặc biệt",
    "tag": "Lý thuyết",
    "prompt": "Mục đích của dải địa chỉ Loopback 127.0.0.0/8 (phổ biến là 127.0.0.1) là gì?",
    "options": [
      "Cấp cho máy chủ DNS gốc toàn cầu",
      "Tự kiểm tra chồng giao thức TCP/IP nội bộ trên chính máy tính (không đẩy gói ra card mạng)",
      "Quảng bá tới mọi máy trong mạng LAN",
      "Làm địa chỉ Default Gateway của mọi Router"
    ],
    "answer": 1,
    "explanation": "Ping 127.0.0.1 giúp kiểm tra TCP/IP stack trên chính máy cục bộ đang hoạt động bình thường hay không."
  },
  {
    "id": "c2-09",
    "chapter": 2,
    "topic": "Địa chỉ đặc biệt",
    "tag": "Lý thuyết",
    "prompt": "Trong phân lớp địa chỉ IPv4, vì sao lớp A chỉ có 126 mạng (1–126) thay vì 128 mạng (0–127)?",
    "options": [
      "Vì Router không đọc được số 0 và 127",
      "Vì mạng 10.0.0.0 và 126.0.0.0 bị loại bỏ",
      "Vì bit thứ 8 luôn bằng 1",
      "Vì mạng 0.0.0.0/8 dành cho địa chỉ chưa xác định và 127.0.0.0/8 dành cho Loopback"
    ],
    "answer": 3,
    "explanation": "Hai mạng đầu và cuối của dải 0–127 là 0.0.0.0/8 (unspecified/default) và 127.0.0.0/8 (loopback) được dành riêng nên còn 126 mạng lớp A."
  },
  {
    "id": "c2-10",
    "chapter": 2,
    "topic": "IP Private & NAT",
    "tag": "Lý thuyết",
    "prompt": "Địa chỉ nào sau đây KHÔNG phải là địa chỉ IP Private theo chuẩn RFC 1918?",
    "options": [
      "10.254.10.5",
      "172.32.0.1",
      "172.31.255.10",
      "192.168.100.25"
    ],
    "answer": 1,
    "explanation": "Bẫy RFC 1918: Dải Private lớp B là 172.16.0.0/12 (chỉ từ 172.16.x.x đến 172.31.x.x). Địa chỉ 172.32.0.1 là IP Public!"
  },
  {
    "id": "c2-11",
    "chapter": 2,
    "topic": "IP Private & NAT",
    "tag": "Lý thuyết",
    "prompt": "Dải địa chỉ Private lớp B theo RFC 1918 được viết chuẩn dưới dạng CIDR là gì?",
    "options": [
      "172.16.0.0/8",
      "172.16.0.0/12",
      "172.16.0.0/16",
      "172.0.0.0/12"
    ],
    "answer": 1,
    "explanation": "172.16.0.0 đến 172.31.255.255 gồm 16 mạng /16 liên tiếp → viết gọn là 172.16.0.0/12 (Mask 255.240.0.0)."
  },
  {
    "id": "c2-12",
    "chapter": 2,
    "topic": "IP Private & NAT",
    "tag": "Lý thuyết",
    "prompt": "Dải địa chỉ 100.64.0.0/10 (100.64.0.0 – 100.127.255.255) được dùng cho mục đích gì?",
    "options": [
      "Địa chỉ Loopback mở rộng",
      "Multicast của giao thức OSPF",
      "APIPA trên Windows",
      "CGNAT (Carrier-Grade NAT) của các nhà cung cấp dịch vụ ISP"
    ],
    "answer": 3,
    "explanation": "RFC 6598 quy định 100.64.0.0/10 làm không gian chia sẻ cho CGNAT tại nhà mạng ISP để tiết kiệm IPv4 Public."
  },
  {
    "id": "c2-13",
    "chapter": 2,
    "topic": "IP Private & NAT",
    "tag": "Lý thuyết",
    "prompt": "Kỹ thuật NAT nào cho phép hàng trăm máy tính dùng IP Private cùng chia sẻ duy nhất 1 địa chỉ IP Public để truy cập Internet?",
    "options": [
      "Proxy ARP",
      "Dynamic NAT không Overload",
      "Static NAT",
      "PAT (Port Address Translation / NAT Overload)"
    ],
    "answer": 3,
    "explanation": "PAT (NAT Overload) biên dịch đồng thời IP nguồn và số Port nguồn, cho phép nhiều thiết bị nội bộ dùng chung 1 IP Public."
  },
  {
    "id": "c2-14",
    "chapter": 2,
    "topic": "IP Private & NAT",
    "tag": "Tình huống",
    "prompt": "Doanh nghiệp muốn người dùng ngoài Internet truy cập được vào Web Server nội bộ (192.168.1.100) thông qua một IP Public cố định (203.0.113.10). Cần cấu hình kiểu NAT nào?",
    "options": [
      "APIPA",
      "Static NAT (ánh xạ cố định 1–1)",
      "PAT Overload chỉ chiều ra",
      "Dynamic NAT"
    ],
    "answer": 1,
    "explanation": "Static NAT ánh xạ cố định 1 IP Private ↔ 1 IP Public (hoặc Port Forwarding) để máy chủ bên trong luôn có địa chỉ công cộng cố định cho bên ngoài truy cập."
  },
  {
    "id": "c2-15",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Cho địa chỉ IP 192.168.10.75/26. Địa chỉ mạng (Network ID) và địa chỉ quảng bá (Broadcast) của mạng con này là gì?",
    "options": [
      "Network: 192.168.10.64 · Broadcast: 192.168.10.128",
      "Network: 192.168.10.0 · Broadcast: 192.168.10.63",
      "Network: 192.168.10.32 · Broadcast: 192.168.10.95",
      "Network: 192.168.10.64 · Broadcast: 192.168.10.127"
    ],
    "answer": 3,
    "explanation": "/26 → Mask 255.255.255.192 → Block Size = 256 − 192 = 64. Các khối: 0, 64, 128, 192. Vì 64 ≤ 75 < 128 nên Network = .64 và Broadcast = .127."
  },
  {
    "id": "c2-16",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Với địa chỉ 192.168.10.75/26, địa chỉ 192.168.10.120/26 có nằm cùng mạng con (subnet) với nó không?",
    "options": [
      "Có, vì cả hai đều thuộc subnet 192.168.10.64/26 (.64 → .127)",
      "Chỉ cùng subnet nếu đi qua Router",
      "Không, vì .120 thuộc subnet 192.168.10.128/26",
      "Không, vì một cái số lẻ một cái số chẵn"
    ],
    "answer": 0,
    "explanation": "Subnet chứa .75/26 là 192.168.10.64 – 192.168.10.127; .120 nằm trong dải host (.65–.126) nên cùng subnet."
  },
  {
    "id": "c2-17",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Subnet Mask 255.255.255.224 tương ứng với prefix nào và cho phép tối đa bao nhiêu host dùng được trong mỗi mạng con?",
    "options": [
      "/27 — 32 host",
      "/27 — 30 host",
      "/28 — 14 host",
      "/26 — 62 host"
    ],
    "answer": 1,
    "explanation": "224 = 11100000₂ (mượn 3 bit từ /24 → /27), còn 5 bit host → 2⁵ − 2 = 30 host sử dụng được."
  },
  {
    "id": "c2-18",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Cho địa chỉ IP 172.16.35.130/25. Địa chỉ Network ID và Broadcast của mạng con chứa IP này là gì?",
    "options": [
      "Network: 172.16.0.0 · Broadcast: 172.16.255.255",
      "Network: 172.16.35.128 · Broadcast: 172.16.35.191",
      "Network: 172.16.35.128 · Broadcast: 172.16.35.255",
      "Network: 172.16.35.0 · Broadcast: 172.16.35.127"
    ],
    "answer": 2,
    "explanation": "/25 có Block Size = 128 ở octet 4 (0–127 và 128–255). Vì 130 ≥ 128 → Network là 172.16.35.128, Broadcast là 172.16.35.255."
  },
  {
    "id": "c2-19",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Địa chỉ 192.168.5.100/27 nằm trong mạng con có dải host dùng được là bao nhiêu?",
    "options": [
      "192.168.5.65 – 192.168.5.94",
      "192.168.5.97 – 192.168.5.126",
      "192.168.5.96 – 192.168.5.127",
      "192.168.5.100 – 192.168.5.131"
    ],
    "answer": 1,
    "explanation": "/27 có Block Size = 32 (0, 32, 64, 96, 128...). 100 thuộc khối 96–127 → Network .96, Broadcast .127 → Host dùng được từ .97 đến .126."
  },
  {
    "id": "c2-20",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Tìm địa chỉ Network ID và Broadcast của địa chỉ 10.10.10.205/28.",
    "options": [
      "Network: 10.10.10.192 · Broadcast: 10.10.10.223",
      "Network: 10.10.10.200 · Broadcast: 10.10.10.215",
      "Network: 10.10.10.192 · Broadcast: 10.10.10.207",
      "Network: 10.10.10.204 · Broadcast: 10.10.10.207"
    ],
    "answer": 2,
    "explanation": "/28 có Block Size = 16 (..., 176, 192, 208). Vì 192 ≤ 205 < 208 → Network = 10.10.10.192, Broadcast = 10.10.10.207."
  },
  {
    "id": "c2-21",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Hai địa chỉ IP 192.168.1.50/28 và 192.168.1.65/28 có giao tiếp trực tiếp được với nhau không (không qua Router)?",
    "options": [
      "Có, vì cả hai đều có Subnet Mask /28",
      "Không, vì .65 là địa chỉ Broadcast",
      "Có, vì cùng mạng lớp C 192.168.1.0",
      "Không, vì .50 thuộc mạng 192.168.1.48/28 (.48–.63) còn .65 thuộc mạng 192.168.1.64/28 (.64–.79)"
    ],
    "answer": 3,
    "explanation": "Với /28 (Block = 16): các khối là 0–15, 16–31, 32–47, 48–63, 64–79. Hai IP nằm ở 2 subnet khác nhau nên bắt buộc phải đi qua Router."
  },
  {
    "id": "c2-22",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Cho địa chỉ 172.16.10.200/22. Địa chỉ mạng (Network ID) và Broadcast của mạng này là gì?",
    "options": [
      "Network: 172.16.10.0 · Broadcast: 172.16.10.255",
      "Network: 172.16.8.0 · Broadcast: 172.16.10.255",
      "Network: 172.16.0.0 · Broadcast: 172.16.15.255",
      "Network: 172.16.8.0 · Broadcast: 172.16.11.255"
    ],
    "answer": 3,
    "explanation": "/22 → Mask 255.255.252.0 → Block Size ở octet 3 là 256 − 252 = 4 (0, 4, 8, 12...). Vì 8 ≤ 10 < 12 → Network = 172.16.8.0, Broadcast = 172.16.11.255."
  },
  {
    "id": "c2-23",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Liên kết điểm–điểm (WAN Point-to-Point) giữa 2 Router chỉ cần đúng 2 địa chỉ IP cho 2 đầu cổng. Prefix tiết kiệm nhất (chuẩn giáo trình) là bao nhiêu?",
    "options": [
      "/29 (6 host)",
      "/30 (2 host, Mask 255.255.255.252)",
      "/32 (1 host)",
      "/28 (14 host)"
    ],
    "answer": 1,
    "explanation": "/30 còn 2 bit host → 2² − 2 = 2 địa chỉ host dùng được, tối ưu nhất cho đường nối giữa 2 Router."
  },
  {
    "id": "c2-24",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Bạn được cấp mạng 192.168.100.0/24 và cần chia thành ít nhất 6 mạng con bằng nhau (FLSM). Bạn phải mượn bao nhiêu bit, prefix mới là gì và mỗi mạng con còn bao nhiêu host dùng được?",
    "options": [
      "Mượn 6 bit → /30 → 2 host/mạng",
      "Mượn 4 bit → /28 → 14 host/mạng",
      "Mượn 2 bit → /26 → 62 host/mạng",
      "Mượn 3 bit → /27 → 30 host/mạng"
    ],
    "answer": 3,
    "explanation": "Cần ≥ 6 mạng → chọn n nhỏ nhất sao cho 2ⁿ ≥ 6 ⇒ n = 3 (2³ = 8 mạng). Prefix mới = 24 + 3 = /27, còn h = 5 bit → 2⁵ − 2 = 30 host."
  },
  {
    "id": "c2-25",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Với một mạng lớp C gốc (192.168.1.0/24), có thể chia bằng FLSM thành 6 mạng con mà MỖI mạng con có 50 host được không?",
    "options": [
      "Có, nếu tắt địa chỉ Broadcast",
      "Có, dùng /26 cho cả 6 mạng",
      "Có, dùng /27 cho cả 6 mạng",
      "Không thể, vì 6 mạng cần n = 3 bit, 50 host cần h = 6 bit ⇒ n + h = 9 > 8 bit host gốc của /24"
    ],
    "answer": 3,
    "explanation": "Điều kiện chia FLSM: n + h ≤ tổng bit host gốc. Ở đây 2³ = 8 ≥ 6 (n=3) và 2⁶ − 2 = 62 ≥ 50 (h=6); tổng n + h = 9 > 8 nên bất khả thi từ 1 mạng /24 (tối đa chỉ chứa 256 IP, trong khi 6×64 = 384 IP)."
  },
  {
    "id": "c2-26",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Địa chỉ 192.168.20.191/26 có gán được cho một máy tính (Host) không?",
    "options": [
      "Có, miễn là đặt Gateway là .190",
      "Không, vì đây là địa chỉ Network ID",
      "Có, đây là địa chỉ host hợp lệ",
      "Không, vì đây là địa chỉ Broadcast của mạng con 192.168.20.128/26"
    ],
    "answer": 3,
    "explanation": "/26 có Block Size = 64 → khối 128 chạy từ .128 (Network) đến .191 (Broadcast). Không thể gán địa chỉ Broadcast cho host."
  },
  {
    "id": "c2-27",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Địa chỉ 192.168.20.128/26 có gán được cho một máy tính (Host) không?",
    "options": [
      "Không, vì 128 là địa chỉ Broadcast",
      "Không, vì 128 chia hết cho 64 nên đây là địa chỉ Network ID của subnet 192.168.20.128/26",
      "Có, vì 128 là số chẵn ở giữa dải 0–255",
      "Có, nếu dùng cùng Switch Layer 2"
    ],
    "answer": 1,
    "explanation": "Với /26 (Block Size = 64), .128 có toàn bộ 6 bit host bằng 0 → là địa chỉ Network ID, không gán được cho host."
  },
  {
    "id": "c2-28",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Phép toán logic nào thiết bị mạng dùng giữa Địa chỉ IP và Subnet Mask để xác định Địa chỉ mạng (Network ID)?",
    "options": [
      "NOT từng bit",
      "XOR từng bit",
      "OR từng bit",
      "AND từng bit"
    ],
    "answer": 3,
    "explanation": "Network ID = IP AND Subnet Mask (1 AND 1 = 1; mọi trường hợp có 0 đều cho 0)."
  },
  {
    "id": "c2-29",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Một phòng ban cần cấp IP cho 110 máy tính (kể cả Default Gateway). Prefix nhỏ gọn nhất đáp ứng đủ là gì?",
    "options": [
      "/26 (62 host)",
      "/27 (30 host)",
      "/24 (254 host)",
      "/25 (126 host)"
    ],
    "answer": 3,
    "explanation": "Cần 110 địa chỉ → 2⁶ − 2 = 62 (thiếu), 2⁷ − 2 = 126 (đủ) ⇒ h = 7 → Prefix = 32 − 7 = /25."
  },
  {
    "id": "c2-30",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Một mạng con dùng prefix /29 có Subnet Mask và số lượng địa chỉ host sử dụng được là bao nhiêu?",
    "options": [
      "255.255.255.248 — 8 host",
      "255.255.255.252 — 2 host",
      "255.255.255.248 — 6 host",
      "255.255.255.240 — 14 host"
    ],
    "answer": 2,
    "explanation": "/29 còn h = 3 bit host → Block Size = 8, Mask = 256 − 8 = 248 (255.255.255.248), số host dùng được = 2³ − 2 = 6."
  },
  {
    "id": "c2-31",
    "chapter": 2,
    "topic": "VLSM",
    "tag": "Lý thuyết",
    "prompt": "Nguyên tắc bắt buộc đầu tiên khi phân bổ không gian địa chỉ bằng kỹ thuật VLSM là gì?",
    "options": [
      "Bắt đầu từ địa chỉ 255 đi ngược về 0",
      "Cấp cho các liên kết WAN /30 trước tiên",
      "Chia đều mọi phòng ban theo kích thước phòng lớn nhất",
      "Sắp xếp các mạng con theo số lượng host GIẢM DẦN (cấp mạng lớn nhất trước)"
    ],
    "answer": 3,
    "explanation": "Sắp xếp giảm dần theo nhu cầu host đảm bảo địa chỉ bắt đầu (Network ID) của mọi mạng con luôn chia hết cho Block Size của nó, tránh chồng lấn và phân mảnh."
  },
  {
    "id": "c2-32",
    "chapter": 2,
    "topic": "VLSM",
    "tag": "Tính toán",
    "prompt": "Từ 192.168.1.0/24 chia VLSM cho Phòng A (100 host), Phòng B (50 host), Phòng C (20 host) và 1 link WAN (2 host). Mạng con cấp cho Phòng C sẽ là gì?",
    "options": [
      "192.168.1.128/27",
      "192.168.1.224/27",
      "192.168.1.192/27",
      "192.168.1.192/26"
    ],
    "answer": 2,
    "explanation": "A (100 host) → /25: .0–.127; B (50 host) → /26: .128–.191; C (20 host, cần 30) → /27 bắt đầu tiếp tại 192.168.1.192/27 (.192–.223)."
  },
  {
    "id": "c2-33",
    "chapter": 2,
    "topic": "VLSM",
    "tag": "Tính toán",
    "prompt": "Tiếp nối bài VLSM trên (A: .0/25, B: .128/26, C: .192/27), liên kết WAN (2 host) sẽ nhận dải mạng con nào tiếp theo?",
    "options": [
      "192.168.1.228/30",
      "192.168.1.223/30",
      "192.168.1.224/30 (.224–.227)",
      "192.168.1.220/30"
    ],
    "answer": 2,
    "explanation": "Phòng C kết thúc tại .223 → mạng kế tiếp bắt đầu từ .224 (chia hết cho 4), cấp /30 là 192.168.1.224/30 (.224 Network, .225–.226 Host, .227 Broadcast)."
  },
  {
    "id": "c2-34",
    "chapter": 2,
    "topic": "VLSM",
    "tag": "Tình huống",
    "prompt": "Vì sao không thể gán địa chỉ mạng 192.168.1.32/26 làm một mạng con hợp lệ?",
    "options": [
      "Vì 192.168.1.x chỉ dùng cho /24",
      "Vì /26 có Block Size = 64 nên Network ID phải là bội số của 64 (0, 64, 128, 192), số 32 không chia hết cho 64",
      "Vì 32 là số quá nhỏ",
      "Vì /26 không tồn tại trong IPv4"
    ],
    "answer": 1,
    "explanation": "Địa chỉ mạng của một khối /26 bắt buộc 6 bit cuối bằng 0 (bội của 64). Giá trị .32 thực chất là một địa chỉ Host nằm trong mạng 192.168.1.0/26."
  },
  {
    "id": "c2-35",
    "chapter": 2,
    "topic": "Classful vs Classless",
    "tag": "Lý thuyết",
    "prompt": "Điểm khác biệt cốt lõi khiến các giao thức định tuyến Classless (RIPv2, OSPF, EIGRP) hỗ trợ VLSM còn Classful (RIPv1) thì không là gì?",
    "options": [
      "Classless gửi kèm thông tin Subnet Mask trong các bản tin cập nhật định tuyến, còn Classful không gửi",
      "Classless chỉ dùng cho mạng lớp A",
      "Classful có AD nhỏ hơn Classless",
      "Classless chạy trên cáp quang còn Classful chạy cáp đồng"
    ],
    "answer": 0,
    "explanation": "RIPv1 (Classful) không mang theo Subnet Mask trong gói tin quảng bá nên không thể hiểu các mạng con có độ dài mask khác nhau (VLSM)."
  },
  {
    "id": "c2-36",
    "chapter": 2,
    "topic": "Supernetting / CIDR",
    "tag": "Tính toán",
    "prompt": "Gộp (Summarize) 4 mạng liền kề 192.168.4.0/24, 192.168.5.0/24, 192.168.6.0/24 và 192.168.7.0/24 thành một tuyến duy nhất sẽ được mạng nào?",
    "options": [
      "192.168.0.0/22",
      "192.168.4.0/21",
      "192.168.4.0/22",
      "192.168.4.0/23"
    ],
    "answer": 2,
    "explanation": "4 mạng /24 liên tiếp (2²) giảm prefix đi 2 bit → /22; số 4 chia hết cho 4 nên khớp chính xác 192.168.4.0/22 (Mask 255.255.252.0)."
  },
  {
    "id": "c2-37",
    "chapter": 2,
    "topic": "Supernetting / CIDR",
    "tag": "Tính toán",
    "prompt": "Tuyến gộp chính xác cho 8 mạng liền kề từ 10.1.16.0/24 đến 10.1.23.0/24 là gì?",
    "options": [
      "10.1.16.0/22",
      "10.1.16.0/23",
      "10.1.16.0/21",
      "10.1.16.0/20"
    ],
    "answer": 2,
    "explanation": "8 mạng = 2³ mạng /24 liên tiếp (và 16 chia hết cho 8) → giảm 3 bit: 24 − 3 = /21 ⇒ 10.1.16.0/21 (Mask 255.255.248.0)."
  },
  {
    "id": "c2-38",
    "chapter": 2,
    "topic": "Supernetting / CIDR",
    "tag": "Tình huống",
    "prompt": "Có thể gộp chính xác 4 mạng 192.168.5.0/24, 192.168.6.0/24, 192.168.7.0/24 và 192.168.8.0/24 thành duy nhất một tuyến 192.168.5.0/22 không?",
    "options": [
      "Không, vì octet bắt đầu là 5 không chia hết cho 4 (các mạng /22 bắt đầu tại 4 và 8 nên 5–8 vắt ngang hai khối /22 khác nhau)",
      "Có, nếu đổi thành /23",
      "Có, vì đủ 4 mạng liên tiếp",
      "Có, nếu dùng RIPv1"
    ],
    "answer": 0,
    "explanation": "Muốn gộp 4 mạng /24 thành 1 mạng /22, octet thứ 3 đầu tiên PHẢI là bội của 4 (0, 4, 8, 12...). Dải 5..8 vắt qua khối 4..7 và khối 8..11."
  },
  {
    "id": "c2-39",
    "chapter": 2,
    "topic": "Cấu trúc IPv4",
    "tag": "Tính toán",
    "prompt": "Giá trị thập phân của octet nhị phân `10101100` (thường gặp ở đầu dải Private lớp B) là bao nhiêu?",
    "options": [
      "168",
      "192",
      "176",
      "172"
    ],
    "answer": 3,
    "explanation": "10101100₂ = 128 + 32 + 8 + 4 = 172 (octet đầu của dải Private 172.16.0.0/12)."
  },
  {
    "id": "c2-40",
    "chapter": 2,
    "topic": "Subnet Mask",
    "tag": "Lý thuyết",
    "prompt": "Vì sao chuỗi `255.255.255.200` KHÔNG THỂ là một Subnet Mask hợp lệ trong IPv4?",
    "options": [
      "Vì 200 = 11001000₂ có bit 1 và bit 0 xen kẽ nhau, vi phạm quy tắc Subnet Mask bắt buộc toàn bộ bit 1 nằm liên tiếp bên trái và toàn bộ bit 0 nằm liên tiếp bên phải",
      "Vì 200 là số chẵn",
      "Vì mạng lớp C chỉ dùng .0",
      "Vì Subnet Mask không được vượt quá 192"
    ],
    "answer": 0,
    "explanation": "Giá trị hợp lệ cho một octet Subnet Mask chỉ có 9 số: 0, 128, 192, 224, 240, 248, 252, 254, 255 (bit 1 liên tiếp từ trái sang phải)."
  },
  {
    "id": "c2-41",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Cho địa chỉ `192.168.50.140/27`. Địa chỉ mạng (Network ID), Broadcast và dải Host dùng được là gì?",
    "options": [
      "Network: .128 · Broadcast: .159 · Host: .129 – .158",
      "Network: .128 · Broadcast: .191 · Host: .129 – .190",
      "Network: .96 · Broadcast: .127 · Host: .97 – .126",
      "Network: .136 · Broadcast: .143 · Host: .137 – .142"
    ],
    "answer": 0,
    "explanation": "/27 có Block Size = 32 (0, 32, 64, 96, 128, 160...). Vì 128 ≤ 140 < 160 nên Network = 192.168.50.128, Broadcast = 192.168.50.159, Host từ .129 đến .158."
  },
  {
    "id": "c2-42",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Tìm địa chỉ Network ID và Broadcast của địa chỉ `10.20.30.99/29`.",
    "options": [
      "Network: 10.20.30.98 · Broadcast: 10.20.30.101",
      "Network: 10.20.30.64 · Broadcast: 10.20.30.127",
      "Network: 10.20.30.96 · Broadcast: 10.20.30.111",
      "Network: 10.20.30.96 · Broadcast: 10.20.30.103"
    ],
    "answer": 3,
    "explanation": "/29 có Block Size = 8 (..., 88, 96, 104). Vì 96 ≤ 99 < 104 → Network = 10.20.30.96, Broadcast = 10.20.30.103 (6 host: .97–.102)."
  },
  {
    "id": "c2-43",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Mạng `172.16.10.0/23` có Subnet Mask, tổng số host sử dụng được và địa chỉ Broadcast là bao nhiêu?",
    "options": [
      "255.255.255.0 — 254 host — Broadcast: 172.16.10.255",
      "255.255.252.0 — 1022 host — Broadcast: 172.16.11.255",
      "255.255.254.0 — 510 host — Broadcast: 172.16.11.255",
      "255.255.254.0 — 512 host — Broadcast: 172.16.10.255"
    ],
    "answer": 2,
    "explanation": "/23 còn h = 32 − 23 = 9 bit host → 2⁹ − 2 = 510 host dùng được; Block Size ở octet 3 = 2 (10 và 11) → Mask 255.255.254.0, Broadcast = 172.16.11.255."
  },
  {
    "id": "c2-44",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tình huống",
    "prompt": "Hai máy tính đặt địa chỉ `192.168.88.190/26` và `192.168.88.195/26` cắm chung vào một Switch Layer 2 (không có Router). Hai máy có ping thấy nhau không?",
    "options": [
      "Không, vì .190 là địa chỉ Broadcast",
      "Có, vì chênh nhau chỉ 5 đơn vị ở octet cuối",
      "Có, vì cùng lớp C 192.168.88.0",
      "Không, vì .190 thuộc subnet 192.168.88.128/26 (.128–.191) còn .195 thuộc subnet 192.168.88.192/26 (.192–.255)"
    ],
    "answer": 3,
    "explanation": "/26 có Block Size = 64 → ranh giới chia cắt nằm ngay tại .192 (khối .128–.191 và khối .192–.255). Khác subnet nên bắt buộc phải có Router định tuyến."
  },
  {
    "id": "c2-45",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tính toán",
    "prompt": "Từ mạng lớp B `172.16.0.0/16`, quản trị viên muốn chia thành các mạng con `/24` (Mask `255.255.255.0`). Số lượng mạng con tạo ra và số host dùng được trên mỗi mạng con là bao nhiêu?",
    "options": [
      "128 mạng con — 510 host/mạng",
      "256 mạng con — 254 host/mạng",
      "254 mạng con — 256 host/mạng",
      "64 mạng con — 1022 host/mạng"
    ],
    "answer": 1,
    "explanation": "Mượn n = 24 − 16 = 8 bit → 2⁸ = 256 mạng con; còn h = 8 bit → 2⁸ − 2 = 254 host/mạng."
  },
  {
    "id": "c2-46",
    "chapter": 2,
    "topic": "VLSM",
    "tag": "Tính toán",
    "prompt": "Một văn phòng có 3 phòng ban: Kinh doanh (25 máy), Kỹ thuật (12 máy), Kế toán (5 máy). Dùng VLSM từ `192.168.20.0/24`, bộ 3 prefix nhỏ gọn nhất cấp cho 3 phòng lần lượt là gì?",
    "options": [
      "/28 · /29 · /30",
      "/27 (30 host) · /28 (14 host) · /29 (6 host)",
      "/27 · /27 · /27",
      "/26 (62 host) · /27 (30 host) · /28 (14 host)"
    ],
    "answer": 1,
    "explanation": "25 máy cần 2⁵−2 = 30 (/27); 12 máy cần 2⁴−2 = 14 (/28); 5 máy cần 2³−2 = 6 (/29). Tổng cộng chỉ tốn 32 + 16 + 8 = 56 IP!"
  },
  {
    "id": "c2-47",
    "chapter": 2,
    "topic": "VLSM",
    "tag": "Tính toán",
    "prompt": "Một mạng con có tổng cộng 16 địa chỉ IP (bao gồm cả Network ID và Broadcast) sẽ ứng với prefix và Subnet Mask nào?",
    "options": [
      "/26 — 255.255.255.192",
      "/29 — 255.255.255.248",
      "/27 — 255.255.255.224",
      "/28 — 255.255.255.240"
    ],
    "answer": 3,
    "explanation": "16 = 2⁴ → cần h = 4 bit host → Prefix = 32 − 4 = /28; Mask = 256 − 16 = 240 (255.255.255.240), có 14 host dùng được."
  },
  {
    "id": "c2-48",
    "chapter": 2,
    "topic": "Supernetting / CIDR",
    "tag": "Tính toán",
    "prompt": "Tuyến gộp (Route Summary) chính xác nhất cho 4 mạng `172.16.8.0/24`, `172.16.9.0/24`, `172.16.10.0/24` và `172.16.11.0/24` là gì?",
    "options": [
      "172.16.0.0/20",
      "172.16.8.0/22",
      "172.16.8.0/23",
      "172.16.8.0/21"
    ],
    "answer": 1,
    "explanation": "4 = 2² mạng /24 liên tiếp và 8 chia hết cho 4 → giảm 2 bit: 24 − 2 = /22 ⇒ 172.16.8.0/22 (Mask 255.255.252.0)."
  },
  {
    "id": "c2-49",
    "chapter": 2,
    "topic": "Địa chỉ đặc biệt",
    "tag": "Lý thuyết",
    "prompt": "Các địa chỉ Multicast lớp D quen thuộc `224.0.0.5`, `224.0.0.9` và `224.0.0.10` lần lượt được sử dụng bởi những giao thức định tuyến nào?",
    "options": [
      "RIPv2 · OSPF · BGP",
      "DHCP · DNS · FTP",
      "EIGRP · RIPv1 · OSPF",
      "OSPF · RIPv2 · EIGRP"
    ],
    "answer": 3,
    "explanation": "Ghi nhớ các địa chỉ Multicast lớp D hay thi: `.1` all hosts, `.2` all routers, `.5/.6` OSPF, `.9` RIPv2, `.10` EIGRP."
  },
  {
    "id": "c2-50",
    "chapter": 2,
    "topic": "IP Private & NAT",
    "tag": "Tình huống",
    "prompt": "Hai máy tính nội bộ `192.168.1.10` và `192.168.1.20` cùng truy cập một trang Web trên Internet thông qua Router chạy PAT (1 IP Public `203.0.113.5`). Khi gói tin phản hồi quay về `203.0.113.5`, Router căn cứ vào thông tin gì để trả về đúng máy nguồn?",
    "options": [
      "Căn cứ vào địa chỉ MAC của Web Server",
      "Căn cứ vào bảng ánh xạ NAT/PAT dựa theo số hiệu cổng (Port) đã được Router gán riêng cho từng phiên kết nối",
      "Gửi Broadcast ra toàn bộ mạng nội bộ để cả hai máy tự lọc",
      "Chỉ trả về cho máy có IP nhỏ hơn"
    ],
    "answer": 1,
    "explanation": "PAT (NAT Overload) lưu bảng ánh xạ `(IP Private : Port nguồn) ↔ (IP Public : Port biên dịch)` nên khi gói trả về đúng Port biên dịch, Router chuyển chính xác về máy nội bộ tương ứng."
  },
  {
    "id": "c2-51",
    "chapter": 2,
    "topic": "Subnetting FLSM",
    "tag": "Tình huống",
    "prompt": "Một máy trạm được gán IP `192.168.10.70/26` và đặt Default Gateway là `192.168.10.1`. Vì sao máy này vẫn ping được các máy cùng phòng (như `.75/26`) nhưng KHÔNG THỂ truy cập Internet hay các mạng khác?",
    "options": [
      "Vì địa chỉ `.70` là địa chỉ Broadcast",
      "Vì mạng con của máy là `192.168.10.64/26` (.65–.126), còn Default Gateway `.1` nằm ở subnet khác (`192.168.10.0/26`) — Default Gateway BẮT BUỘC phải cùng subnet với host",
      "Vì thiếu địa chỉ Loopback 127.0.0.1",
      "Vì mạng lớp C không hỗ trợ Default Gateway"
    ],
    "answer": 1,
    "explanation": "Default Gateway luôn phải là một địa chỉ host hợp lệ nằm CÙNG subnet với thiết bị (ở đây phải nằm trong dải `.65`–`.126`, thường là `.65` hoặc `.126`)."
  },
  {
    "id": "c2-52",
    "chapter": 2,
    "topic": "Địa chỉ đặc biệt",
    "tag": "Lý thuyết",
    "prompt": "Sự khác biệt giữa Limited Broadcast (`255.255.255.255`) và Directed Broadcast (ví dụ `192.168.10.255/24`) là gì?",
    "options": [
      "Hai địa chỉ hoàn toàn giống nhau",
      "Limited Broadcast đi xuyên qua mọi Router trên Internet",
      "Limited Broadcast chỉ gửi tới mọi thiết bị trong mạng LAN nội bộ hiện tại (Router luôn chặn); Directed Broadcast nhắm tới toàn bộ host của một mạng đích cụ thể",
      "Directed Broadcast dùng để kiểm tra card mạng cục bộ như 127.0.0.1"
    ],
    "answer": 2,
    "explanation": "`255.255.255.255` là Limited Broadcast (hay dùng bởi DHCPDISCOVER), không bao giờ đi qua Router. Directed Broadcast (VD `.255` của `/24`) hướng tới tất cả host của mạng đích cụ thể."
  },
  {
    "id": "c2-53",
    "chapter": 2,
    "topic": "IPv6 Cấu trúc",
    "tag": "Lý thuyết",
    "prompt": "Địa chỉ IPv6 có độ dài bao nhiêu bit và được biểu diễn như thế nào?",
    "options": [
      "48 bit, gồm 6 nhóm Hex",
      "128 bit, gồm 4 nhóm thập phân ngăn cách bằng dấu chấm",
      "64 bit, gồm 4 nhóm thập phân",
      "128 bit, gồm 8 nhóm × 4 chữ số thập lục phân (Hex) ngăn cách bằng dấu hai chấm (:)"
    ],
    "answer": 3,
    "explanation": "IPv6 dài 128 bit (2¹²⁸ ≈ 3.4×10³⁸ địa chỉ), chia thành 8 nhóm 16-bit (mỗi nhóm 4 ký tự Hex)."
  },
  {
    "id": "c2-54",
    "chapter": 2,
    "topic": "IPv6 Cấu trúc",
    "tag": "Lý thuyết",
    "prompt": "Điểm khác biệt nổi bật giữa IPv6 và IPv4 về cách truyền thông quảng bá và chuyển dịch địa chỉ là gì?",
    "options": [
      "IPv6 không hỗ trợ địa chỉ Unicast",
      "IPv6 vẫn bắt buộc dùng NAT và Broadcast như IPv4",
      "IPv6 không còn địa chỉ Broadcast (thay bằng Multicast/Anycast) và không cần dùng NAT nhờ không gian địa chỉ khổng lồ",
      "IPv6 có kích thước Header thay đổi phức tạp hơn IPv4"
    ],
    "answer": 2,
    "explanation": "IPv6 bỏ hoàn toàn Broadcast (dùng Multicast thay thế), loại bỏ nhu cầu NAT và dùng Header cố định 40 byte tối ưu xử lý ở Router."
  },
  {
    "id": "c2-55",
    "chapter": 2,
    "topic": "IPv6 Cấu trúc",
    "tag": "Lý thuyết",
    "prompt": "Trong một địa chỉ IPv6 Global Unicast chuẩn (/64), 128 bit thường được phân chia thành những phần nào?",
    "options": [
      "96 bit Prefix + 32 bit MAC",
      "32 bit Network + 96 bit Host",
      "48 bit Global Routing Prefix + 16 bit Subnet ID + 64 bit Interface ID",
      "64 bit Global Routing Prefix + 64 bit Subnet ID"
    ],
    "answer": 2,
    "explanation": "Cấu trúc kinh điển của IPv6 Global Unicast: 48 bit Global Routing Prefix + 16 bit Subnet ID (= 64 bit Network Prefix) + 64 bit Interface ID."
  },
  {
    "id": "c2-56",
    "chapter": 2,
    "topic": "IPv6 Rút gọn",
    "tag": "Tính toán",
    "prompt": "Dạng rút gọn đúng chuẩn nhất của địa chỉ IPv6 `2001:0db8:0000:0000:0000:ff00:0042:8329` là gì?",
    "options": [
      "2001:db8::ff:42:8329",
      "2001:0db8::ff00:42:8329",
      "2001:db8::ff00:42:8329",
      "2001:db8:0::ff00:42:8329"
    ],
    "answer": 2,
    "explanation": "Bỏ 0 đầu mỗi nhóm (0db8→db8, 0042→42; GIỮ nguyên 00 ở cuối ff00!) và thay 3 nhóm 0000 liên tiếp bằng :: → 2001:db8::ff00:42:8329."
  },
  {
    "id": "c2-57",
    "chapter": 2,
    "topic": "IPv6 Rút gọn",
    "tag": "Tính toán",
    "prompt": "Rút gọn địa chỉ IPv6 `fe80:0000:0000:0000:020c:29ff:fe1a:00b0` thành dạng ngắn gọn nhất:",
    "options": [
      "fe80:0::20c:29ff:fe1a:b0",
      "fe8::20c:29ff:fe1a:b",
      "fe80::20c:29ff:fe1a:b0",
      "fe80::2c:29ff:fe1a:b0"
    ],
    "answer": 2,
    "explanation": "Chỉ bỏ số 0 ĐỨNG ĐẦU mỗi nhóm: 020c→20c (giữ 0 giữa), 00b0→b0 (giữ 0 cuối), fe80 giữ nguyên 0 cuối; 3 nhóm 0000 thành :: → fe80::20c:29ff:fe1a:b0."
  },
  {
    "id": "c2-58",
    "chapter": 2,
    "topic": "IPv6 Rút gọn",
    "tag": "Tình huống",
    "prompt": "Vì sao cách viết IPv6 `2001:db8::1::5` là KHÔNG HỢP LỆ?",
    "options": [
      "Vì ký hiệu :: chỉ được phép xuất hiện TỐI ĐA 1 LẦN trong một địa chỉ IPv6 (xuất hiện 2 lần sẽ không biết mỗi chỗ có bao nhiêu nhóm 0)",
      "Vì thiếu prefix /64",
      "Vì thiếu số 0 đứng đầu",
      "Vì IPv6 không cho phép chữ cái d và b"
    ],
    "answer": 0,
    "explanation": "Nếu có 2 dấu :: sẽ không thể khôi phục chính xác số lượng nhóm 0000 bị rút gọn ở từng vị trí, nên chuẩn cấm tuyệt đối dùng :: quá 1 lần."
  },
  {
    "id": "c2-59",
    "chapter": 2,
    "topic": "IPv6 Rút gọn",
    "tag": "Tính toán",
    "prompt": "Dạng đầy đủ (khai triển 8 nhóm) của địa chỉ IPv6 `2001:db8:0:a00::1` là gì?",
    "options": [
      "2001:0db8:0000:a000:0000:0000:0000:0001",
      "2001:0db8:0000:000a:0000:0000:0000:0001",
      "2001:0db8:0000:0a00:0000:0000:0000:0001",
      "2001:0db8:0000:0a00:0000:0000:0001"
    ],
    "answer": 2,
    "explanation": "Địa chỉ có sẵn 5 nhóm (2001, db8, 0, a00, 1) → dấu :: đại diện cho 8 − 5 = 3 nhóm 0000; nhóm a00 bù 0 vào bên trái thành 0a00."
  },
  {
    "id": "c2-60",
    "chapter": 2,
    "topic": "IPv6 EUI-64",
    "tag": "Tính toán",
    "prompt": "Áp dụng thuật toán EUI-64 cho địa chỉ MAC `00:1A:2B:3C:4D:5E`, phần Interface ID 64-bit thu được là gì?",
    "options": [
      "021a:2bfe:ff3c:4d5e",
      "001a:2bff:fe3c:4d5e",
      "21a:2bff:fe3c:4d5e (021a:2bff:fe3c:4d5e)",
      "011a:2bff:fe3c:4d5e"
    ],
    "answer": 2,
    "explanation": "B1: Tách đôi & chèn FFFE → 001A:2BFF:FE3C:4D5E. B2: Đảo bit thứ 7 (trọng số 2) của byte đầu 00₁₆ (0000 0000₂ → 0000 0010₂ = 02₁₆) → 021a:2bff:fe3c:4d5e = 21a:2bff:fe3c:4d5e."
  },
  {
    "id": "c2-61",
    "chapter": 2,
    "topic": "IPv6 EUI-64",
    "tag": "Tính toán",
    "prompt": "Cho địa chỉ MAC `5C:26:0A:11:22:33`. Sau khi chèn FFFE và đảo bit thứ 7 (U/L) theo EUI-64, byte đầu tiên `5C` sẽ biến đổi thành giá trị Hex nào?",
    "options": [
      "5A",
      "7C",
      "5D",
      "5E"
    ],
    "answer": 3,
    "explanation": "C₁₆ = 1100₂; bit thứ 7 (trọng số 2 từ phải sang) đang là 0 → đảo thành 1 → 1110₂ = E₁₆ ⇒ 5C → 5E (Mẹo: 5C XOR 02 = 5E)."
  },
  {
    "id": "c2-62",
    "chapter": 2,
    "topic": "IPv6 EUI-64",
    "tag": "Tính toán",
    "prompt": "Cho địa chỉ MAC `AA:BB:CC:11:22:33`. Kết quả Interface ID 64-bit tạo bởi EUI-64 là gì?",
    "options": [
      "acbb:ccff:fe11:2233",
      "aabb:ccff:fe11:2233",
      "abbb:ccff:fe11:2233",
      "a8bb:ccff:fe11:2233"
    ],
    "answer": 3,
    "explanation": "Byte đầu AA₁₆ có chữ số thứ hai là A = 1010₂ (bit trọng số 2 đang là 1) → đảo thành 0 → 1000₂ = 8 ⇒ AA → A8. Kết quả: a8bb:ccff:fe11:2233."
  },
  {
    "id": "c2-63",
    "chapter": 2,
    "topic": "Phân loại IPv6",
    "tag": "Lý thuyết",
    "prompt": "Ghép đúng prefix IPv6 tương ứng với 3 loại địa chỉ: Global Unicast, Link-Local và Unique Local (ULA):",
    "options": [
      "Global: FC00::/7 · Link-Local: ::1/128 · ULA: FE80::/10",
      "Global: FF00::/8 · Link-Local: FE80::/10 · ULA: 2000::/3",
      "Global: 2000::/3 · Link-Local: FE80::/10 · ULA: FC00::/7",
      "Global: FE80::/10 · Link-Local: 2000::/3 · ULA: FC00::/7"
    ],
    "answer": 2,
    "explanation": "Global Unicast (Public): 2000::/3; Link-Local (nội bộ liên kết, không qua Router): FE80::/10; Unique Local (Private): FC00::/7."
  },
  {
    "id": "c2-64",
    "chapter": 2,
    "topic": "Phân loại IPv6",
    "tag": "Lý thuyết",
    "prompt": "Trong IPv6, địa chỉ Loopback (tương đương 127.0.0.1), tiền tố Multicast và loại địa chỉ gửi tới nút gần nhất lần lượt là gì?",
    "options": [
      "::1/128 · FF00::/8 · Anycast",
      "::1/128 · FC00::/7 · Unicast",
      "::/128 · FE80::/10 · Broadcast",
      "2001::1 · 224::/4 · Multicast"
    ],
    "answer": 0,
    "explanation": "::1/128 là Loopback; FF00::/8 là Multicast; Anycast gán 1 IP cho nhiều nút để gói tin tự động đến nút gần nhất (như DNS Root Server)."
  },
  {
    "id": "c2-65",
    "chapter": 2,
    "topic": "NAT 4 thuật ngữ",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Trong cấu hình **NAT**, thuật ngữ địa chỉ **\"Inside Global\"** biểu diễn điều gì?",
    "options": [
      "Địa chỉ MAC của Router biên dùng để nối ra Internet",
      "Địa chỉ Private gắn cho máy tính bên trong mạng LAN",
      "Địa chỉ IP Public đã đăng ký đại diện cho một máy nội bộ khi giao tiếp với mạng bên ngoài",
      "Địa chỉ IP của máy chủ đích ngoài Internet"
    ],
    "answer": 2,
    "explanation": "Nhớ 4 thuật ngữ NAT: **Inside Local** = IP Private của máy trong LAN; **Inside Global** = IP Public đại diện cho máy nội bộ khi đi ra ngoài; **Outside Global** = IP Public thật của máy chủ ngoài Internet."
  },
  {
    "id": "c2-66",
    "chapter": 2,
    "topic": "Subnetting Lớp B",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Địa chỉ mạng lớp B **`172.16.0.0/19`** cung cấp bao nhiêu mạng con (subnet) và bao nhiêu host dùng được trong mỗi mạng con?",
    "options": [
      "8 subnets, mỗi subnet có 2046 hosts",
      "8 subnets, mỗi subnet có 8190 hosts",
      "7 subnets, mỗi subnet có 8190 hosts",
      "8 subnets, mỗi subnet có 30 hosts"
    ],
    "answer": 1,
    "explanation": "Lớp B gốc `/16` lên `/19` ⇒ mượn `n = 3` bit ⇒ `2³ = 8 subnets`. Số bit host còn lại `h = 32 − 19 = 13` bit ⇒ mỗi subnet có `2¹³ − 2 = 8192 − 2 = 8190 hosts`."
  },
  {
    "id": "c2-67",
    "chapter": 2,
    "topic": "Tìm Network ID",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Địa chỉ mạng con (Subnetwork address) của máy có địa chỉ IP **`172.16.66.0/21`** và máy có IP **`172.16.210.0/22`** lần lượt là bao nhiêu?",
    "options": [
      "172.16.64.0 và 172.16.208.0",
      "172.16.48.0 và 172.16.204.0",
      "172.16.64.0 và 172.16.210.0",
      "172.16.0.0 và 172.16.208.0"
    ],
    "answer": 0,
    "explanation": "• `/21` (Mask `.248.0`): bước nhảy octet 3 = `256 − 248 = 8` → bội gần nhất ≤ 66 là **64** ⇒ `172.16.64.0`.<br>• `/22` (Mask `.252.0`): bước nhảy octet 3 = `256 − 252 = 4` → bội gần nhất ≤ 210 là **208** (`52 × 4`) ⇒ `172.16.208.0`."
  },
  {
    "id": "c2-68",
    "chapter": 2,
    "topic": "Chọn Mask Lớp B",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Hệ thống dùng địa chỉ IP **Lớp B** cần chia thành khoảng **500 subnets**, mỗi subnet có khoảng **100 hosts**. Phải dùng Subnet Mask nào?",
    "options": [
      "255.255.254.0 (/23)",
      "255.255.255.0 (/24)",
      "255.255.255.128 (/25)",
      "255.255.255.252 (/30)"
    ],
    "answer": 2,
    "explanation": "Lớp B có 16 bit host gốc: cần 500 subnets ⇒ mượn `n = 9` bit (`2⁹ = 512 ≥ 500`); cần 100 hosts ⇒ giữ `h = 7` bit (`2⁷ − 2 = 126 ≥ 100`). Kiểm tra `9 + 7 = 16` vừa khít ⇒ Prefix `16 + 9 = /25` = **`255.255.255.128`**."
  },
  {
    "id": "c2-69",
    "chapter": 2,
    "topic": "Chọn Mask Lớp B",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Cho mạng Lớp B `172.16.0.0`, bạn cần khoảng **100 subnets**, mỗi subnet khoảng **500 hosts**. Subnet Mask nào phù hợp nhất?",
    "options": [
      "255.255.254.0 (/23)",
      "255.255.252.0 (/22)",
      "255.255.255.0 (/24)",
      "255.255.248.0 (/21)"
    ],
    "answer": 0,
    "explanation": "Cần 100 subnets ⇒ mượn `n = 7` bit (`2⁷ = 128 ≥ 100`); cần 500 hosts ⇒ giữ `h = 9` bit (`2⁹ − 2 = 510 ≥ 500`). Tổng `7 + 9 = 16` ⇒ Prefix `16 + 7 = /23` = **`255.255.254.0`** (nhị phân octet 3 là `11111110`)."
  },
  {
    "id": "c2-70",
    "chapter": 2,
    "topic": "Chọn Mask Lớp B",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Trên mạng Lớp B, cần **tối thiểu 300 subnets** và **tối đa 50 hosts mỗi subnet**. Cặp Subnet Mask nào sau đây **đều đáp ứng** yêu cầu?",
    "options": [
      "255.255.252.0 và 255.255.255.0",
      "255.255.255.128 (/25) và 255.255.255.192 (/26)",
      "255.255.248.0 và 255.255.255.224",
      "255.255.255.240 và 255.255.255.248"
    ],
    "answer": 1,
    "explanation": "Cần ≥ 300 subnets ⇒ mượn ≥ 9 bit (`2⁹ = 512`), tức prefix ≥ `/25`. Cần ≥ 50 hosts ⇒ giữ ≥ 6 bit (`2⁶ − 2 = 62 ≥ 50`), tức prefix ≤ `/26`. Vậy cả **`/25` (`.128`)** và **`/26` (`.192`)** đều thỏa mãn!"
  },
  {
    "id": "c2-71",
    "chapter": 2,
    "topic": "Số Host theo Prefix",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Cổng `Ethernet0` của Router được gán địa chỉ **`172.16.112.1/20`**. Đoạn mạng này chứa được tối đa bao nhiêu địa chỉ Host hợp lệ?",
    "options": [
      "2046",
      "4096",
      "4094",
      "8190"
    ],
    "answer": 2,
    "explanation": "Prefix `/20` ⇒ số bit host `h = 32 − 20 = 12` bit ⇒ số host dùng được = `2¹² − 2 = 4096 − 2 = 4094`."
  },
  {
    "id": "c2-72",
    "chapter": 2,
    "topic": "Khối CIDR",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Địa chỉ IP nào sau đây **NẰM TRONG** khối CIDR **`115.64.4.0/22`**?",
    "options": [
      "115.64.3.255",
      "115.64.8.32",
      "115.64.6.255",
      "115.64.12.128"
    ],
    "answer": 2,
    "explanation": "`/22` có bước nhảy octet 3 bằng `4` ⇒ khối `115.64.4.0/22` phủ từ `115.64.4.0` đến `115.64.7.255`. Vậy **`115.64.6.255`** nằm gọn bên trong khối (và thậm chí còn là IP Host hợp lệ vì không phải `.4.0` hay `.7.255`!)."
  },
  {
    "id": "c2-73",
    "chapter": 2,
    "topic": "Tuyến gộp Summary",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Bảng định tuyến Router có tuyến tổng hợp **`192.168.144.0/20`**. Địa chỉ đích nào sau đây sẽ được Router chuyển tiếp theo tuyến này?",
    "options": [
      "192.168.143.145",
      "192.168.151.254 và 192.168.159.2",
      "192.168.160.11",
      "192.168.138.41"
    ],
    "answer": 1,
    "explanation": "`/20` (Mask `255.255.240.0`) có bước nhảy octet 3 = `256 − 240 = 16` ⇒ khối `192.168.144.0/20` bao phủ từ **`192.168.144.0` đến `192.168.159.255`** ⇒ `.151.254` và `.159.2` đều khớp!"
  },
  {
    "id": "c2-74",
    "chapter": 2,
    "topic": "ip subnet-zero",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Lệnh cấu hình Cisco IOS nào cho phép sử dụng đủ cả **8 subnets** (kể cả subnet toàn 0 và toàn 1) khi chia mạng Lớp C với Subnet Mask `255.255.255.224` (`/27`)?",
    "options": [
      "Router(config)#ip all-nets",
      "Router(config)#ip subnet-zero",
      "Router(config)#ip unnumbered",
      "Router(config)#no ip classful"
    ],
    "answer": 1,
    "explanation": "Lệnh **`ip subnet-zero`** (mặc định bật trên các bản Cisco IOS hiện đại) cho phép dùng subnet đầu tiên (all-zeros) và cuối cùng (all-ones), giúp `n = 3` bit tạo đủ `2³ = 8` mạng con."
  },
  {
    "id": "c2-75",
    "chapter": 2,
    "topic": "Bẫy IP .0 và .255",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Địa chỉ nào sau đây là **địa chỉ Host hợp lệ** thuộc mạng con **`172.16.16.0/22`** (đừng bị bẫy đuôi `.255`!)?",
    "options": [
      "172.16.20.1 255.255.254.0",
      "172.16.16.0 255.255.252.0",
      "172.16.18.255 255.255.252.0",
      "172.16.19.255 255.255.252.0"
    ],
    "answer": 2,
    "explanation": "Mạng `172.16.16.0/22` (`255.255.252.0`) chạy từ Network `172.16.16.0` đến Broadcast `172.16.19.255`. Do đó **`172.16.18.255`** nằm giữa dải Host (`172.16.16.1 → 172.16.19.254`) nên hoàn toàn là **Host hợp lệ**!"
  },
  {
    "id": "c2-76",
    "chapter": 2,
    "topic": "Bẫy IP không đặt cho máy",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Trong 4 địa chỉ sau, địa chỉ nào **KHÔNG thể gán** cho một máy tính (Host)?",
    "options": [
      "10.0.0.0/8",
      "192.168.200.10/24",
      "10.10.10.0/16",
      "172.16.10.0/16"
    ],
    "answer": 0,
    "explanation": "`10.0.0.0/8` có toàn bộ 24 bit host bằng 0 nên là **Network ID** (không gán cho host được). Ngược lại, với `/16`, phần host của `10.10.10.0/16` là `10.0` (không toàn 0) nên vẫn là IP Host hoàn toàn hợp lệ!"
  },
  {
    "id": "c2-77",
    "chapter": 2,
    "topic": "Dải IP cùng mạng",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Xác định dải địa chỉ IP **Host hợp lệ** cùng mạng với máy tính có địa chỉ **`172.16.31.240/23`**?",
    "options": [
      "172.16.31.1/23 – 172.16.31.254/23",
      "172.16.30.0/23 – 172.16.31.255/23",
      "172.16.30.1/23 – 172.16.31.254/23",
      "172.16.30.1/23 – 172.16.30.254/23"
    ],
    "answer": 2,
    "explanation": "`/23` (Mask `255.255.254.0`) có bước nhảy octet 3 bằng `2` ⇒ `31` rơi vào khối `30..31`: Network = `172.16.30.0`, Broadcast = `172.16.31.255`, dải Host dùng được = **`172.16.30.1/23 – 172.16.31.254/23`**."
  },
  {
    "id": "c2-78",
    "chapter": 2,
    "topic": "Gán IP tĩnh Server",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Cho mạng **`172.16.20.24/29`**. Router được gán **địa chỉ Host đầu tiên**, còn Sale Server được gán **địa chỉ Host cuối cùng**. Cấu hình đúng cho Sale Server là gì?",
    "options": [
      "IP: 172.16.20.30 · Mask: 255.255.255.248 · Gateway: 172.16.20.25",
      "IP: 172.16.20.31 · Mask: 255.255.255.248 · Gateway: 172.16.20.25",
      "IP: 172.16.20.30 · Mask: 255.255.255.240 · Gateway: 172.16.20.25",
      "IP: 172.16.20.29 · Mask: 255.255.255.248 · Gateway: 172.16.20.24"
    ],
    "answer": 0,
    "explanation": "`/29` ⇒ Mask `255.255.255.248`, Block Size = `8` ⇒ Network `.24`, Broadcast `.31`, dải Host `.25 → .30`. Router lấy đầu tiên `.25` (làm Default Gateway), Sale Server lấy cuối cùng **`.30`**."
  },
  {
    "id": "c2-79",
    "chapter": 2,
    "topic": "Tìm IP sai trên sơ đồ",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Trong nhánh mạng Marketing dùng mặt nạ **`/29`**, cổng Router có IP `192.168.1.81`, Server A có IP `192.168.1.86`, Server B có IP `192.168.1.87`. Vì sao Server B không thể liên lạc được?",
    "options": [
      "Vì 192.168.1.81 là địa chỉ Broadcast",
      "Vì 192.168.1.86 nằm ở subnet khác",
      "Vì 192.168.1.87 là địa chỉ Broadcast của mạng 192.168.1.80/29 (không gán cho Host được)",
      "Vì 192.168.1.87 là địa chỉ Network ID"
    ],
    "answer": 2,
    "explanation": "Với `/29` (bước nhảy `8`), bội gần nhất ≤ 81 là `80` ⇒ mạng `192.168.1.80/29` có dải Host `.81–.86` và **Broadcast = `.87`**. Gán `.87` cho Server B là sai quy tắc!"
  },
  {
    "id": "c2-80",
    "chapter": 2,
    "topic": "Rút gọn IPv6",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Cho địa chỉ IPv6 **`fd15:0db8:0000:0000:0700:0003:400F:572B`**. Cách rút gọn nào sau đây là **CHÍNH XÁC**?",
    "options": [
      "fd15:db8::7:3:4F:572B",
      "fd15::db8::700:3:400F:572B",
      "fd15:db8::700:3:400F:572B",
      "fd15:0db8:0::700:3:4F:572B"
    ],
    "answer": 2,
    "explanation": "Áp 2 quy tắc rút gọn IPv6: (1) Bỏ số 0 **đứng đầu** mỗi nhóm (`0db8→db8`, `0700→700` giữ hai số 0 cuối!, `0003→3`, `400F` giữ nguyên); (2) Thay chuỗi `0000:0000` bằng `::` (tối đa 1 lần) ⇒ **`fd15:db8::700:3:400F:572B`**."
  },
  {
    "id": "c3-01",
    "chapter": 3,
    "topic": "Nguyên lý định tuyến",
    "tag": "Lý thuyết",
    "prompt": "Khi Router nhận được gói tin có địa chỉ IP đích KHÔNG khớp bất kỳ tuyến nào trong bảng định tuyến (và không có Default Route), Router sẽ làm gì?",
    "options": [
      "Chuyển về cho Switch Layer 2 tự xử lý",
      "Hủy gói tin (Drop) và gửi lại thông báo ICMP Destination Unreachable về nguồn",
      "Flood gói tin ra tất cả các cổng trừ cổng nhận",
      "Gửi ARP Broadcast để tìm IP đích"
    ],
    "answer": 1,
    "explanation": "Khác với Switch (Flood khi gặp MAC lạ), Router sẽ hủy gói không có đường đi và báo lỗi ICMP Destination Unreachable."
  },
  {
    "id": "c3-02",
    "chapter": 3,
    "topic": "Nguyên lý định tuyến",
    "tag": "Lý thuyết",
    "prompt": "Trong quá trình Router chuyển tiếp gói tin, trường TTL (Time To Live) trong Header IP giảm đi 1 ở mỗi chặng để làm gì? Khi TTL giảm về 0 điều gì xảy ra?",
    "options": [
      "Để đếm số Switch đã đi qua; TTL=0 thì Flood ra mọi cổng",
      "Để tính chi phí đường đi OSPF",
      "Để mã hóa gói tin; TTL=0 thì tăng lại thành 64",
      "Để chống vòng lặp gói tin ở lớp 3; TTL=0 thì Router hủy gói và gửi ICMP Time Exceeded về nguồn"
    ],
    "answer": 3,
    "explanation": "TTL ngăn gói tin IP chạy vòng lặp vô tận ở lớp 3. Khi TTL về 0, Router hủy gói và trả bản tin ICMP Time Exceeded (cơ sở hoạt động của lệnh traceroute)."
  },
  {
    "id": "c3-03",
    "chapter": 3,
    "topic": "Bảng định tuyến",
    "tag": "Lý thuyết",
    "prompt": "Trong kết quả lệnh `show ip route` trên Router Cisco, các ký hiệu `C`, `L`, `S*`, `O`, `R`, `D` lần lượt biểu thị điều gì?",
    "options": [
      "Cisco, LAN, Summary, Open, Router, Dynamic",
      "Connected, Local, Default Static, OSPF, RIP, EIGRP",
      "Core, Link, Switch, OSPF, RIP, DHCP",
      "Connected, Loopback, Static, OSPF, Redirect, Default"
    ],
    "answer": 1,
    "explanation": "C = Connected, L = Local (/32 của cổng), S* = Static Candidate Default, O = OSPF, R = RIP, D = EIGRP (Dual), B = BGP."
  },
  {
    "id": "c3-04",
    "chapter": 3,
    "topic": "Longest Prefix Match",
    "tag": "Tình huống",
    "prompt": "Bảng định tuyến của R1 có 4 tuyến: `S* 0.0.0.0/0` (AD 1), `S 172.16.0.0/16` (AD 1), `O 172.16.10.0/24` (AD 110) và `R 172.16.10.0/26` (AD 120). Gói tin có IP đích `172.16.10.25` sẽ đi theo tuyến nào?",
    "options": [
      "R 172.16.10.0/26 (vì khớp 26 bit dài nhất — Longest Prefix Match)",
      "O 172.16.10.0/24",
      "S* 0.0.0.0/0",
      "S 172.16.0.0/16 (vì AD = 1 nhỏ nhất)"
    ],
    "answer": 0,
    "explanation": "Bẫy cực hay ra thi! Khi CHUYỂN GÓI TIN, Longest Prefix Match luôn thắng tuyệt đối bất kể AD hay Metric. 172.16.10.25 nằm trong .0/26 (.0–.63) khớp 26 bit dài nhất nên chọn tuyến RIP /26."
  },
  {
    "id": "c3-05",
    "chapter": 3,
    "topic": "Longest Prefix Match",
    "tag": "Tình huống",
    "prompt": "Nếu gói tin có IP đích `172.16.10.100` đến cùng Router R1 ở câu trên (`0.0.0.0/0`, `172.16.0.0/16`, `172.16.10.0/24`, `172.16.10.0/26`), tuyến nào được chọn?",
    "options": [
      "R 172.16.10.0/26",
      "O 172.16.10.0/24",
      "S* 0.0.0.0/0",
      "S 172.16.0.0/16"
    ],
    "answer": 1,
    "explanation": "172.16.10.100 KHÔNG nằm trong 172.16.10.0/26 (.0–.63), nên tuyến khớp dài nhất tiếp theo là O 172.16.10.0/24 (khớp 24 bit)."
  },
  {
    "id": "c3-06",
    "chapter": 3,
    "topic": "AD & Metric",
    "tag": "Tình huống",
    "prompt": "Router R1 học được CÙNG MỘT mạng đích `10.5.0.0/24` từ ba nguồn: Static Route, OSPFv2 và RIPv2. Tuyến nào sẽ được nạp vào bảng định tuyến?",
    "options": [
      "OSPFv2 (AD = 110)",
      "Static Route (AD = 1)",
      "Cả ba tuyến cùng chạy cân bằng tải ECMP",
      "RIPv2 (AD = 120)"
    ],
    "answer": 1,
    "explanation": "Khi nhiều nguồn quảng bá CÙNG mạng đích và CÙNG prefix, Router chọn nguồn có Administrative Distance (AD) nhỏ nhất: Static (1) < OSPF (110) < RIP (120)."
  },
  {
    "id": "c3-07",
    "chapter": 3,
    "topic": "AD & Metric",
    "tag": "Lý thuyết",
    "prompt": "Thứ tự giá trị AD (Administrative Distance) mặc định từ đáng tin cậy nhất đến ít tin cậy nhất của các giao thức sau là gì?",
    "options": [
      "Connected (0) < Static (1) < OSPF (90) < EIGRP (110) < RIP (120) < eBGP (200)",
      "Static (0) < Connected (1) < RIP (90) < OSPF (110) < EIGRP (120)",
      "RIP (15) < eBGP (20) < OSPF (110) < EIGRP (170) < Static (1)",
      "Connected (0) < Static (1) < eBGP (20) < EIGRP nội bộ (90) < OSPF (110) < RIP (120)"
    ],
    "answer": 3,
    "explanation": "Bảng AD chuẩn Cisco: Connected 0, Static 1, EIGRP Summary 5, eBGP 20, EIGRP nội bộ 90, OSPF 110, IS-IS 115, RIP 120, EIGRP ngoại 170, iBGP 200, Không tin cậy 255."
  },
  {
    "id": "c3-08",
    "chapter": 3,
    "topic": "AD & Metric",
    "tag": "Lý thuyết",
    "prompt": "Khi một giao thức định tuyến (như OSPF) tìm thấy hai đường đi khác nhau tới cùng mạng đích có CÙNG giá trị AD và CÙNG Metric, Router xử lý thế nào?",
    "options": [
      "Báo lỗi vòng lặp và hủy cả hai tuyến",
      "Đưa cả hai vào bảng định tuyến để cân bằng tải (ECMP – Equal-Cost Multi-Path)",
      "Tự động tăng AD của tuyến thứ hai lên 255",
      "Chỉ chọn đường có IP Next-Hop lớn hơn"
    ],
    "answer": 1,
    "explanation": "ECMP cho phép Router tận dụng đồng thời nhiều đường đi có chi phí ngang nhau tới cùng đích."
  },
  {
    "id": "c3-09",
    "chapter": 3,
    "topic": "Định tuyến tĩnh",
    "tag": "Lệnh CLI",
    "prompt": "Lệnh nào trên Router Cisco dùng để cấu hình Default Static Route đẩy mọi lưu lượng chưa rõ đích tới Next-Hop `203.0.113.1`?",
    "options": [
      "ip default-network 203.0.113.1",
      "ip route 0.0.0.0 0.0.0.0 203.0.113.1",
      "route add default 203.0.113.1",
      "ip route 255.255.255.255 0.0.0.0 203.0.113.1"
    ],
    "answer": 1,
    "explanation": "Cú pháp Default Static Route chuẩn Cisco IOS là `ip route 0.0.0.0 0.0.0.0 <next-hop | exit-interface>`."
  },
  {
    "id": "c3-10",
    "chapter": 3,
    "topic": "Định tuyến tĩnh",
    "tag": "Tình huống",
    "prompt": "Một mạng chạy tuyến chính qua OSPF (AD 110). Quản trị viên muốn cấu hình một Floating Static Route dự phòng chỉ tự kích hoạt khi đường OSPF bị đứt. Giá trị AD cần gắn sau lệnh `ip route` phải là bao nhiêu?",
    "options": [
      "AD > 110 (ví dụ 120 hoặc 130)",
      "AD = 0",
      "AD = 90",
      "AD = 1 (mặc định)"
    ],
    "answer": 0,
    "explanation": "Floating Static Route phải có AD lớn hơn AD của tuyến chính (ở đây > 110) để ẩn ở trạng thái chờ và tự hiện lên bảng định tuyến khi tuyến OSPF mất."
  },
  {
    "id": "c3-11",
    "chapter": 3,
    "topic": "Bộ nhớ Router & CLI",
    "tag": "Lý thuyết",
    "prompt": "Trên Router Cisco, tệp cấu hình đang chạy (`running-config`) và tệp cấu hình khởi động (`startup-config`) lần lượt được lưu trong bộ nhớ nào?",
    "options": [
      "NVRAM và ROM",
      "ROM và Flash",
      "RAM (mất khi tắt điện) và NVRAM (không mất khi tắt điện)",
      "Flash và RAM"
    ],
    "answer": 2,
    "explanation": "RAM lưu running-config, bảng định tuyến, bảng ARP (mất khi mất điện); NVRAM lưu startup-config; Flash lưu Cisco IOS; ROM lưu POST/ROMMON."
  },
  {
    "id": "c3-12",
    "chapter": 3,
    "topic": "Bộ nhớ Router & CLI",
    "tag": "Lệnh CLI",
    "prompt": "Trên Cisco IOS, lệnh nào dùng để lưu cấu hình đang chạy từ RAM sang NVRAM để không bị mất khi khởi động lại thiết bị?",
    "options": [
      "save config",
      "copy running-config startup-config (hoặc write memory)",
      "copy startup-config running-config",
      "reload save"
    ],
    "answer": 1,
    "explanation": "`copy running-config startup-config` (viết tắt `copy run start` hoặc `wr`) ghi cấu hình hiện tại vào NVRAM."
  },
  {
    "id": "c3-13",
    "chapter": 3,
    "topic": "Bộ nhớ Router & CLI",
    "tag": "Lệnh CLI",
    "prompt": "Trong chế độ cấu hình toàn cục `Router(config)#`, tổ hợp phím nào ngắt quá trình tra DNS khi lỡ gõ sai lệnh, và từ khóa nào cho phép chạy lệnh `show` mà không cần thoát ra `Router#`?",
    "options": [
      "Ctrl+Shift+6 và tiền tố `do` (ví dụ `do show ip route`)",
      "Ctrl+Z và exec",
      "Ctrl+C và run",
      "Alt+F4 và sudo"
    ],
    "answer": 0,
    "explanation": "`Ctrl+Shift+6` hủy truy vấn DNS/ping đang treo (nên gõ `no ip domain-lookup` từ đầu); từ khóa `do` giúp thực thi lệnh Privileged EXEC ngay trong chế độ Config."
  },
  {
    "id": "c3-14",
    "chapter": 3,
    "topic": "IGP / EGP & BGP",
    "tag": "Lý thuyết",
    "prompt": "Giao thức định tuyến nào thuộc nhóm EGP (Path Vector), chạy giữa các Hệ tự trị (AS) khác nhau trên Internet, sử dụng TCP port 179 và thuộc tính `AS_PATH` để chống vòng lặp?",
    "options": [
      "BGP-4",
      "OSPFv2",
      "EIGRP",
      "RIPv2"
    ],
    "answer": 0,
    "explanation": "BGP-4 (Border Gateway Protocol) là giao thức EGP chuẩn của Internet, thuộc loại Path Vector, dùng TCP 179 và kiểm tra `AS_PATH` để tránh vòng lặp liên AS."
  },
  {
    "id": "c3-15",
    "chapter": 3,
    "topic": "IGP / EGP & BGP",
    "tag": "Lý thuyết",
    "prompt": "Phân loại đúng nhóm thuật toán của 3 giao thức IGP phổ biến: RIP, OSPF và EIGRP lần lượt là gì?",
    "options": [
      "Link-State · Distance Vector · Path Vector",
      "Distance Vector · Link-State · Advanced Distance Vector (Hybrid)",
      "Path Vector · Distance Vector · Link-State",
      "Cả ba đều là Link-State"
    ],
    "answer": 1,
    "explanation": "RIP = Distance Vector; OSPF & IS-IS = Link-State; EIGRP = Advanced Distance Vector (thường gọi là Hybrid)."
  },
  {
    "id": "c3-16",
    "chapter": 3,
    "topic": "RIPv1 & RIPv2",
    "tag": "Lý thuyết",
    "prompt": "Giao thức RIP sử dụng giao thức tầng giao vận, số cổng và giới hạn số bước nhảy (Hop Count) tối đa hợp lệ là bao nhiêu?",
    "options": [
      "UDP 520 — tối đa 15 hop (16 = không thể tới được)",
      "UDP 89 — tối đa 255 hop",
      "TCP 520 — tối đa 16 hop",
      "TCP 179 — không giới hạn hop"
    ],
    "answer": 0,
    "explanation": "RIP chạy trên UDP port 520; Metric là Hop Count tối đa 15 hop, giá trị 16 nghĩa là đích không thể tới được (unreachable)."
  },
  {
    "id": "c3-17",
    "chapter": 3,
    "topic": "RIPv1 & RIPv2",
    "tag": "Lý thuyết",
    "prompt": "Điểm nâng cấp quan trọng của RIPv2 so với RIPv1 là gì?",
    "options": [
      "Chuyển sang thuật toán Dijkstra như OSPF",
      "Hỗ trợ Classless (VLSM/CIDR), gửi Multicast 224.0.0.9 và hỗ trợ xác thực MD5",
      "Giảm AD từ 120 xuống 90",
      "Nâng giới hạn tối đa từ 15 lên 255 hop"
    ],
    "answer": 1,
    "explanation": "RIPv1 là Classful, gửi Broadcast 255.255.255.255 và không xác thực; RIPv2 là Classless, gửi Multicast 224.0.0.9 và hỗ trợ xác thực plaintext/MD5."
  },
  {
    "id": "c3-18",
    "chapter": 3,
    "topic": "RIPv1 & RIPv2",
    "tag": "Lý thuyết",
    "prompt": "Bốn bộ đếm thời gian (Timers) mặc định của RIP (Update · Invalid · Holddown · Flush) lần lượt là bao nhiêu giây?",
    "options": [
      "15s · 30s · 60s · 120s",
      "10s · 40s · 40s · 60s",
      "2s · 15s · 15s · 20s",
      "30s · 180s · 180s · 240s"
    ],
    "answer": 3,
    "explanation": "RIP gửi Update mỗi 30s; sau 180s không thấy cập nhật đánh dấu Invalid; giữ trạng thái Holddown 180s; và xóa hẳn khỏi bảng ở mốc Flush 240s."
  },
  {
    "id": "c3-19",
    "chapter": 3,
    "topic": "RIPv1 & RIPv2",
    "tag": "Lý thuyết",
    "prompt": "Cơ chế chống vòng lặp nào của RIP quy định: \"Router không được quảng bá thông tin về một mạng ngược trở ra chính cổng mà nó vừa học được mạng đó\"?",
    "options": [
      "Split Horizon",
      "Holddown Timer",
      "Triggered Update",
      "Route Poisoning"
    ],
    "answer": 0,
    "explanation": "Split Horizon cấm quảng bá tuyến ngược lại cổng đã học nó, giúp cắt vòng lặp định tuyến 2 bước giữa các router láng giềng."
  },
  {
    "id": "c3-20",
    "chapter": 3,
    "topic": "RIPv1 & RIPv2",
    "tag": "Lý thuyết",
    "prompt": "Trong RIP, khi một mạng trực tiếp bị đứt, Router ngay lập tức quảng bá mạng đó với Metric = 16 thay vì âm thầm xóa đi. Cơ chế này gọi là gì?",
    "options": [
      "Passive Interface",
      "Split Horizon",
      "Route Poisoning (Đầu độc tuyến)",
      "Auto-summary"
    ],
    "answer": 2,
    "explanation": "Route Poisoning gắn metric = 16 (vô cực) báo cho láng giềng biết ngay mạng đã hỏng; láng giềng phản hồi lại metric 16 gọi là Poison Reverse."
  },
  {
    "id": "c3-21",
    "chapter": 3,
    "topic": "RIPv1 & RIPv2",
    "tag": "Lệnh CLI",
    "prompt": "Khi cấu hình RIPv2 cho mạng có dùng VLSM hoặc các mạng con không liên tục, lệnh nào BẮT BUỘC phải cấu hình trong `router rip`?",
    "options": [
      "default-metric 16",
      "auto-summary",
      "no auto-summary",
      "ip routing off"
    ],
    "answer": 2,
    "explanation": "Mặc định RIPv2 vẫn tự động tóm tắt về ranh giới lớp mạng (auto-summary); phải gõ `no auto-summary` để quảng bá chính xác subnet mask của VLSM."
  },
  {
    "id": "c3-22",
    "chapter": 3,
    "topic": "RIPv1 & RIPv2",
    "tag": "Lệnh CLI",
    "prompt": "Lệnh `passive-interface g0/0` trong cấu hình RIP hoặc OSPF có tác dụng gì?",
    "options": [
      "Biến cổng g0/0 thành tuyến mặc định 0.0.0.0/0",
      "Xóa mật khẩu MD5 trên cổng g0/0",
      "Ngăn không gửi bản tin cập nhật định tuyến ra cổng nối về LAN người dùng, nhưng vẫn quảng bá mạng của cổng đó cho các router khác",
      "Tắt hoàn toàn cổng g0/0 giống lệnh shutdown"
    ],
    "answer": 2,
    "explanation": "`passive-interface` vừa tiết kiệm băng thông LAN vừa tăng bảo mật (tránh kẻ tấn công nghe lén/giả mạo bản tin định tuyến từ phía người dùng)."
  },
  {
    "id": "c3-23",
    "chapter": 3,
    "topic": "OSPFv2",
    "tag": "Lý thuyết",
    "prompt": "Giao thức OSPFv2 sử dụng thuật toán nào để tính cây đường đi ngắn nhất từ cơ sở dữ liệu trạng thái liên kết (LSDB)?",
    "options": [
      "DUAL",
      "Bellman-Ford",
      "Diffie-Hellman",
      "Dijkstra (SPF – Shortest Path First)"
    ],
    "answer": 3,
    "explanation": "OSPF là giao thức Link-State: mọi router trong cùng Area đồng bộ chung LSDB và tự chạy thuật toán SPF (Dijkstra) tính đường đi ngắn nhất không lặp."
  },
  {
    "id": "c3-24",
    "chapter": 3,
    "topic": "OSPFv2",
    "tag": "Tính toán",
    "prompt": "Mặc định Reference Bandwidth của OSPFv2 trên Cisco là 100 Mbps (`Cost = RefBW / BW`). Nếu không chỉnh lại, Cost của các cổng 100 Mbps, 1 Gbps và 10 Gbps sẽ lần lượt là bao nhiêu?",
    "options": [
      "19 · 4 · 2",
      "10 · 1 · 0.1",
      "1 · 1 · 1 (vì Cost OSPF tối thiểu là 1 nên không phân biệt được cổng 100M và 10G!)",
      "100 · 10 · 1"
    ],
    "answer": 2,
    "explanation": "Cost OSPF là số nguyên ≥ 1 nên với RefBW mặc định 100 Mbps, cổng 100M, 1G và 10G đều bị làm tròn thành 1! Cần chạy `auto-cost reference-bandwidth 10000` (hoặc cao hơn) trên MỌI router."
  },
  {
    "id": "c3-25",
    "chapter": 3,
    "topic": "OSPFv2",
    "tag": "Lý thuyết",
    "prompt": "Thứ tự ưu tiên từ cao xuống thấp để Router chọn OSPF Router-ID là gì?",
    "options": [
      "Lệnh cấu hình thủ công `router-id` → IP cao nhất trên cổng Loopback đang up → IP cao nhất trên cổng vật lý đang up/up",
      "Địa chỉ MAC nhỏ nhất → IP cổng G0/0",
      "Priority cao nhất → Process ID nhỏ nhất",
      "IP cổng vật lý cao nhất → IP Loopback cao nhất → lệnh `router-id`"
    ],
    "answer": 0,
    "explanation": "Ưu tiên chọn Router-ID: (1) Lệnh `router-id` thủ công → (2) IP cao nhất của Loopback → (3) IP cao nhất của cổng vật lý đang hoạt động."
  },
  {
    "id": "c3-26",
    "chapter": 3,
    "topic": "OSPFv2",
    "tag": "Lý thuyết",
    "prompt": "Trong kiến trúc OSPF đa vùng (Multi-Area), mọi vùng bình thường đều phải kết nối tới vùng xương sống (Backbone) có số hiệu là bao nhiêu?",
    "options": [
      "Area 1",
      "Area 255",
      "Area 110",
      "Area 0"
    ],
    "answer": 3,
    "explanation": "Area 0 là Backbone Area bắt buộc của OSPF; mọi lưu lượng liên vùng đều đi qua Area 0 để chống vòng lặp định tuyến."
  },
  {
    "id": "c3-27",
    "chapter": 3,
    "topic": "OSPFv2",
    "tag": "Lý thuyết",
    "prompt": "Năm (5) loại gói tin chính thức của giao thức OSPFv2 gồm những gói nào?",
    "options": [
      "Hello, DBD (Database Description), LSR (Link-State Request), LSU (Link-State Update), LSAck",
      "Query, Reply, Update, Hello, Ack",
      "Discover, Offer, Request, ACK, Release",
      "SYN, SYN-ACK, ACK, FIN, RST"
    ],
    "answer": 0,
    "explanation": "OSPF chạy trực tiếp trên IP (Protocol 89) và tự đảm bảo tin cậy nhờ 5 gói: Hello, DBD, LSR, LSU và LSAck."
  },
  {
    "id": "c3-28",
    "chapter": 3,
    "topic": "OSPFv2",
    "tag": "Lý thuyết",
    "prompt": "Thứ tự đúng của 7 trạng thái thiết lập quan hệ láng giềng OSPFv2 là gì?",
    "options": [
      "Blocking → Listening → Learning → Forwarding → Full",
      "Down → 2-Way → Init → Exchange → ExStart → Loading → Full",
      "Init → Down → Loading → Exchange → 2-Way → Full",
      "Down → Init → 2-Way → ExStart → Exchange → Loading → Full"
    ],
    "answer": 3,
    "explanation": "7 trạng thái OSPF: Down → Init → 2-Way (bầu DR/BDR tại đây) → ExStart → Exchange (trao đổi DBD) → Loading (LSR/LSU) → Full."
  },
  {
    "id": "c3-29",
    "chapter": 3,
    "topic": "OSPFv2",
    "tag": "Lý thuyết",
    "prompt": "Trên mạng Ethernet (Broadcast), thời gian Hello Timer và Dead Timer mặc định của OSPFv2 là bao nhiêu?",
    "options": [
      "Hello 2s · Dead 20s",
      "Hello 30s · Dead 180s",
      "Hello 5s · Dead 15s",
      "Hello 10s · Dead 40s"
    ],
    "answer": 3,
    "explanation": "Trên mạng Broadcast/Point-to-Point, OSPF gửi Hello mỗi 10 giây và Dead Timer bằng 4 lần Hello = 40 giây (cả hai đầu phải khớp nhau mới lên láng giềng!)."
  },
  {
    "id": "c3-30",
    "chapter": 3,
    "topic": "OSPFv2",
    "tag": "Tình huống",
    "prompt": "Trong mạng LAN có 4 Router chạy OSPF (R1 là DR, R2 là BDR, R3 và R4 là DROTHER). Trạng thái láng giềng giữa R3 và R4 sẽ dừng ở trạng thái nào?",
    "options": [
      "2-Way (hoàn toàn bình thường vì DROTHER chỉ lên Full với DR và BDR)",
      "ExStart",
      "Init",
      "Down (báo lỗi cấu hình)"
    ],
    "answer": 0,
    "explanation": "Đây là câu bẫy OSPF kinh điển: Hai router DROTHER chỉ thiết lập tới trạng thái `2-Way` với nhau để giảm số phiên đồng bộ LSDB, cả hai chỉ lên `Full` với DR và BDR."
  },
  {
    "id": "c3-31",
    "chapter": 3,
    "topic": "OSPFv2",
    "tag": "Tình huống",
    "prompt": "Router R1 đang làm DR (Priority = 1). Quản trị viên nối thêm Router R5 vào cùng mạng LAN và đặt Priority = 200. Điều gì sẽ xảy ra ngay lập tức?",
    "options": [
      "Cả R1 và R5 cùng làm DR",
      "Mạng OSPF bị sập do xung đột Priority",
      "R5 lập tức chiếm quyền trở thành DR mới",
      "R1 vẫn tiếp tục giữ vai trò DR vì quá trình bầu DR/BDR của OSPF KHÔNG chiếm quyền (non-preemptive), trừ khi khởi động lại tiến trình OSPF (`clear ip ospf process`)"
    ],
    "answer": 3,
    "explanation": "Bầu DR/BDR của OSPF là non-preemptive (không cướp ngôi khi DR/BDR hiện tại vẫn còn sống) để tránh xáo trộn mạng."
  },
  {
    "id": "c3-32",
    "chapter": 3,
    "topic": "OSPFv2",
    "tag": "Tình huống",
    "prompt": "Muốn đảm bảo một Router KHÔNG BAO GIỜ được bầu làm DR hay BDR trên cổng Ethernet đó, ta phải chỉnh OSPF Priority của cổng thành giá trị nào?",
    "options": [
      "255",
      "0",
      "1",
      "100"
    ],
    "answer": 1,
    "explanation": "Priority OSPF chạy từ 0 đến 255 (mặc định 1). Giá trị 0 mang ý nghĩa từ chối tham gia bầu DR/BDR (luôn làm DROTHER)."
  },
  {
    "id": "c3-33",
    "chapter": 3,
    "topic": "OSPFv2",
    "tag": "Tính toán",
    "prompt": "Wildcard Mask tương ứng để khai báo mạng `192.168.10.0/27` trong lệnh `network` của OSPFv2 là gì?",
    "options": [
      "255.255.255.224",
      "0.0.0.63",
      "0.0.0.255",
      "0.0.0.31"
    ],
    "answer": 3,
    "explanation": "Mask của /27 là 255.255.255.224 → Wildcard Mask = 255.255.255.255 − 255.255.255.224 = 0.0.0.31."
  },
  {
    "id": "c3-34",
    "chapter": 3,
    "topic": "OSPFv2",
    "tag": "Tính toán",
    "prompt": "Wildcard Mask tương ứng với mạng `172.16.0.0/22` là gì?",
    "options": [
      "0.0.7.255",
      "0.0.1.255",
      "0.0.252.0",
      "0.0.3.255"
    ],
    "answer": 3,
    "explanation": "Mask của /22 là 255.255.252.0 → Wildcard = 255.255.255.255 − 255.255.252.0 = 0.0.3.255."
  },
  {
    "id": "c3-35",
    "chapter": 3,
    "topic": "OSPFv2",
    "tag": "Tình huống",
    "prompt": "Router R1 cấu hình `router ospf 1` còn Router R2 nối trực tiếp với R1 cấu hình `router ospf 99` (cùng Area 0, cùng subnet, cùng timer). Hai router có thiết lập láng giềng OSPF được không?",
    "options": [
      "Có, vì Process ID trong OSPF chỉ có ý nghĩa CỤC BỘ trên từng Router (chỉ Area ID mới bắt buộc khớp)",
      "Chỉ được nếu đổi sang RIPv2",
      "Chỉ lên được trạng thái Init",
      "Không, vì Process ID bắt buộc phải giống nhau"
    ],
    "answer": 0,
    "explanation": "OSPF Process ID là cục bộ (locally significant) nên R1 dùng 1, R2 dùng 99 vẫn lên Full bình thường. Các thông số PHẢI khớp là: Area ID, Subnet/Mask, Hello/Dead timer, Stub flag và Xác thực."
  },
  {
    "id": "c3-36",
    "chapter": 3,
    "topic": "EIGRP",
    "tag": "Lý thuyết",
    "prompt": "Giao thức EIGRP sử dụng thuật toán nào, AD nội bộ bằng bao nhiêu và duy trì 3 bảng dữ liệu nào?",
    "options": [
      "DUAL · AD 170 · Port, VLAN, Routing",
      "Dijkstra · AD 110 · Neighbor, LSDB, Routing",
      "DUAL · AD 90 · Neighbor Table, Topology Table và Routing Table",
      "Bellman-Ford · AD 120 · ARP, MAC, Routing"
    ],
    "answer": 2,
    "explanation": "EIGRP có AD nội bộ = 90 (ngoại vùng 170), dùng thuật toán DUAL (FD/RD, Successor, Feasible Successor) và quản lý 3 bảng: Neighbor, Topology, Routing."
  },
  {
    "id": "c3-37",
    "chapter": 3,
    "topic": "VLAN",
    "tag": "Lý thuyết",
    "prompt": "Trên Switch Cisco, các VLAN thuộc dải Normal Range (2–1001) được lưu trong tệp nào và muốn xóa sạch VLAN khi reset Switch phải chạy lệnh gì?",
    "options": [
      "Lưu trong NVRAM (`startup-config`); chỉ cần `erase startup-config`",
      "Lưu trong `flash:vlan.dat`; phải chạy thêm `delete flash:vlan.dat` trước khi reload",
      "Lưu trong RAM; tắt nguồn là tự mất",
      "Lưu trong ROM"
    ],
    "answer": 1,
    "explanation": "Cấu hình VLAN Normal Range nằm riêng ở `flash:vlan.dat`, không nằm trong `startup-config` — nếu chỉ xóa startup-config thì VLAN cũ vẫn còn nguyên!"
  },
  {
    "id": "c3-38",
    "chapter": 3,
    "topic": "VLAN",
    "tag": "Lý thuyết",
    "prompt": "Nhận định nào sau đây là ĐÚNG về VLAN 1 trên Switch Cisco?",
    "options": [
      "Có thể đổi tên thành Management hoặc xóa đi cho gọn",
      "Là Default VLAN, mặc định chứa tất cả các cổng mới xuất xưởng, KHÔNG thể xóa hoặc đổi tên",
      "Là Extended VLAN thuộc dải 1006–4094",
      "Chỉ dùng riêng cho điện thoại VoIP"
    ],
    "answer": 1,
    "explanation": "VLAN 1 là VLAN mặc định (Default VLAN) không xóa và không đổi tên được; vì lý do bảo mật nên không dùng VLAN 1 cho người dùng và đổi Native VLAN sang VLAN khác."
  },
  {
    "id": "c3-39",
    "chapter": 3,
    "topic": "Trunk 802.1Q",
    "tag": "Lý thuyết",
    "prompt": "Chuẩn gắn thẻ VLAN mở IEEE 802.1Q chèn thêm thẻ Tag kích thước bao nhiêu byte vào khung Ethernet đi qua đường Trunk?",
    "options": [
      "2 byte",
      "20 byte",
      "4 byte (chứa TPID 0x8100 và 12-bit VLAN ID)",
      "26 byte Header + 4 byte Trailer"
    ],
    "answer": 2,
    "explanation": "802.1Q chèn 4 byte Tag vào khung Ethernet (12 bit VLAN ID → tối đa 4096 giá trị: 1–4094 dùng được). Chuẩn cũ độc quyền Cisco là ISL mới thêm 26+4 = 30 byte."
  },
  {
    "id": "c3-40",
    "chapter": 3,
    "topic": "Trunk 802.1Q",
    "tag": "Lý thuyết",
    "prompt": "Đặc điểm nào là ĐÚNG về Native VLAN trên một đường Trunk IEEE 802.1Q?",
    "options": [
      "Là VLAN duy nhất đi qua đường Trunk KHÔNG gắn thẻ Tag (untagged) và phải cấu hình giống nhau ở cả 2 đầu Trunk",
      "Được gắn 2 lớp thẻ Tag để ưu tiên",
      "Không thể thay đổi khỏi VLAN 1",
      "Chỉ chở dữ liệu của cổng Access"
    ],
    "answer": 0,
    "explanation": "Khung thuộc Native VLAN đi qua Trunk không gắn thẻ; nếu 2 đầu khai báo khác nhau (Native VLAN Mismatch) sẽ gây trộn lẫn lưu lượng giữa 2 VLAN và lỗ hổng VLAN Hopping."
  },
  {
    "id": "c3-41",
    "chapter": 3,
    "topic": "Trunk 802.1Q",
    "tag": "Lệnh CLI",
    "prompt": "Một cổng Trunk đang cho phép VLAN 10, 20, 30. Quản trị viên muốn bổ sung thêm VLAN 40 nhưng lại gõ lệnh `switchport trunk allowed vlan 40`. Hậu quả là gì?",
    "options": [
      "Switch báo lỗi cú pháp và bỏ qua",
      "Danh sách cũ bị GHI ĐÈ hoàn toàn — cổng Trunk giờ chỉ còn cho phép duy nhất VLAN 40 (mất kết nối VLAN 10, 20, 30!)",
      "VLAN 40 bị chặn lại",
      "VLAN 40 được cộng thêm vào cùng 10, 20, 30"
    ],
    "answer": 1,
    "explanation": "Phải luôn dùng từ khóa `add` (`switchport trunk allowed vlan add 40`) hoặc `remove` khi chỉnh sửa danh sách VLAN trên cổng Trunk đang chạy."
  },
  {
    "id": "c3-42",
    "chapter": 3,
    "topic": "Trunk 802.1Q",
    "tag": "Lệnh CLI",
    "prompt": "Lệnh nào trên cổng Trunk của Switch Cisco giúp tắt giao thức tự động thương lượng DTP để phòng chống tấn công giả mạo Trunk?",
    "options": [
      "no switchport",
      "switchport nonegotiate",
      "switchport access vlan 99",
      "spanning-tree portfast"
    ],
    "answer": 1,
    "explanation": "Kết hợp `switchport mode trunk` với `switchport nonegotiate` để khóa cứng cổng Trunk và ngừng phát bản tin DTP."
  },
  {
    "id": "c3-43",
    "chapter": 3,
    "topic": "Inter-VLAN Routing",
    "tag": "Lệnh CLI",
    "prompt": "Khi cấu hình Router-on-a-Stick cho VLAN 20 trên cổng con `g0/0.20`, bộ lệnh nào là BẮT BUỘC và ĐÚNG?",
    "options": [
      "Trên cổng cha g0/0 gán IP chung cho mọi VLAN",
      "Trên Switch nối với Router phải đặt cổng là `switchport mode access`",
      "Trên g0/0.20 chạy `encapsulation dot1Q 20` rồi gán `ip address ...`; đồng thời cổng vật lý cha `g0/0` PHẢI chạy `no shutdown`",
      "Chỉ cần gán IP trên g0/0.20, không cần `encapsulation dot1Q`"
    ],
    "answer": 2,
    "explanation": "Router-on-a-Stick yêu cầu cổng Switch là Trunk, cổng con trên Router khai báo `encapsulation dot1Q <VLAN_ID>` trước khi đặt IP, và cổng vật lý cha phải `no shutdown`."
  },
  {
    "id": "c3-44",
    "chapter": 3,
    "topic": "Inter-VLAN Routing",
    "tag": "Lệnh CLI",
    "prompt": "Để định tuyến giữa các VLAN bằng Switch Layer 3 thông qua cổng ảo SVI (`interface vlan 10`, `interface vlan 20`), lệnh toàn cục nào BẮT BUỘC phải bật trên Switch Layer 3?",
    "options": [
      "router vlan",
      "ip default-gateway",
      "ip routing",
      "spanning-tree mode rapid-pvst"
    ],
    "answer": 2,
    "explanation": "Switch Layer 3 mặc định tắt chức năng định tuyến L3 — phải bật `ip routing`, tạo VLAN trong database VLAN và đặt IP + `no shutdown` trên từng `interface vlan <id>`."
  },
  {
    "id": "c3-45",
    "chapter": 3,
    "topic": "STP / RSTP",
    "tag": "Lý thuyết",
    "prompt": "Vì sao một vòng lặp vật lý giữa các Switch Layer 2 (không bật STP) lại gây ra Broadcast Storm làm tê liệt mạng chỉ sau vài giây?",
    "options": [
      "Vì cáp xoắn đôi bị nóng chảy",
      "Vì Switch không đọc được địa chỉ IP",
      "Vì Switch tự xóa hết VLAN",
      "Vì khung Ethernet tầng 2 KHÔNG có trường TTL nên khung Broadcast bị nhân bản và xoay vòng vô tận"
    ],
    "answer": 3,
    "explanation": "Khác với gói IP có trường TTL, khung Ethernet không có TTL nên chỉ cần 1 gói Broadcast (như ARP Request) rơi vào vòng lặp L2 sẽ gây Broadcast Storm, Duplicate Frames và MAC Flapping."
  },
  {
    "id": "c3-46",
    "chapter": 3,
    "topic": "STP / RSTP",
    "tag": "Lý thuyết",
    "prompt": "Cấu trúc của Bridge ID (BID) trong chuẩn STP mở rộng (PVST+) gồm những thành phần nào và giá trị Priority mặc định (chưa cộng VLAN ID) là bao nhiêu?",
    "options": [
      "Chỉ gồm 48-bit MAC",
      "IP + MAC · mặc định 100",
      "4-bit Priority (mặc định 32768, bước nhảy 4096) + 12-bit Extended System ID (VLAN ID) + 48-bit MAC",
      "Port Cost + VLAN ID · mặc định 128"
    ],
    "answer": 2,
    "explanation": "BID = Priority (bội số của 4096, mặc định 32768) + VLAN ID (VD VLAN 1 → 32769) + MAC 48-bit. Switch có BID NHỎ NHẤT trở thành Root Bridge."
  },
  {
    "id": "c3-47",
    "chapter": 3,
    "topic": "STP / RSTP",
    "tag": "Lý thuyết",
    "prompt": "Theo chuẩn IEEE 802.1D, STP Path Cost tương ứng với các tốc độ cổng 10 Mbps, 100 Mbps, 1 Gbps và 10 Gbps lần lượt là bao nhiêu?",
    "options": [
      "20 · 15 · 15 · 2",
      "1 · 4 · 19 · 100",
      "100 · 19 · 4 · 2",
      "10 · 100 · 1000 · 10000"
    ],
    "answer": 2,
    "explanation": "Tốc độ càng cao Cost càng NHỎ: 10M = 100; 100M = 19; 1G = 4; 10G = 2."
  },
  {
    "id": "c3-48",
    "chapter": 3,
    "topic": "STP / RSTP",
    "tag": "Tình huống",
    "prompt": "Ba Switch nối thành vòng tam giác bằng cáp 100 Mbps (Cost = 19): SW1 (Pri 4096), SW2 (Pri 32768, MAC 0001.1111.1111), SW3 (Pri 32768, MAC 0002.2222.2222). Cổng nào sẽ bị STP chuyển sang trạng thái Blocked (BLK)?",
    "options": [
      "Cổng của SW2 nối trực tiếp lên SW1",
      "Cổng của SW3 nối sang SW2 (vì SW1 là Root, đoạn SW2–SW3 hòa Cost = 19 nên SW2 có MAC nhỏ hơn giữ DP, còn đầu bên SW3 bị BLK)",
      "Cổng của SW3 nối trực tiếp lên SW1",
      "Cả hai cổng trên SW1"
    ],
    "answer": 1,
    "explanation": "SW1 (Pri 4096 nhỏ nhất) là Root Bridge (mọi cổng = DP). Cổng trực tiếp về SW1 trên SW2 và SW3 là RP (Cost 19). Trên đoạn cáp SW2–SW3, cả hai có Root Path Cost = 19 bằng nhau → so Sender BID: MAC SW2 < MAC SW3 nên đầu SW2 là DP, đầu SW3 bị Block!"
  },
  {
    "id": "c3-49",
    "chapter": 3,
    "topic": "STP / RSTP",
    "tag": "Lý thuyết",
    "prompt": "Trong STP chuẩn 802.1D (5 trạng thái), trạng thái nào cổng Switch ĐÃ bắt đầu học địa chỉ MAC vào bảng MAC Table nhưng VẪN CHƯA chuyển tiếp khung dữ liệu người dùng?",
    "options": [
      "Learning (15 giây)",
      "Forwarding",
      "Blocking",
      "Listening"
    ],
    "answer": 0,
    "explanation": "Blocking (20s): chỉ nghe BPDU; Listening (15s): tham gia bầu chọn, chưa học MAC; Learning (15s): học MAC để giảm flood, chưa forward data; Forwarding: chuyển dữ liệu bình thường."
  },
  {
    "id": "c3-50",
    "chapter": 3,
    "topic": "STP / RSTP",
    "tag": "Lý thuyết",
    "prompt": "Chuẩn RSTP (IEEE 802.1w) rút gọn 5 trạng thái của 802.1D thành 3 trạng thái nào, và tính năng nào cho phép cổng nối thẳng PC vào ngay Forwarding không chờ 30 giây?",
    "options": [
      "Disabled, Learning, Active · dùng DTP",
      "Down, 2-Way, Full · dùng EtherChannel",
      "Blocking, Listening, Forwarding · dùng BPDU Guard",
      "Discarding, Learning, Forwarding · dùng Edge Port (PortFast)"
    ],
    "answer": 3,
    "explanation": "RSTP gộp Disabled+Blocking+Listening thành Discarding (còn Discarding, Learning, Forwarding), hội tụ trong 1–2s, phát hiện lỗi sau 3 BPDU = 6s, và dùng Edge Port (PortFast) cho cổng nối thiết bị đầu cuối."
  },
  {
    "id": "c3-51",
    "chapter": 3,
    "topic": "STP / RSTP",
    "tag": "Lệnh CLI",
    "prompt": "Khi cấu hình dự phòng Root Bridge bằng lệnh `spanning-tree vlan 10 root secondary` trên Switch Cisco, Switch sẽ tự động gán giá trị Priority (chưa cộng VLAN ID) bằng bao nhiêu?",
    "options": [
      "28672",
      "32768",
      "24576",
      "4096"
    ],
    "answer": 0,
    "explanation": "`root secondary` đặt Priority cố định = 28672 (nhỏ hơn mặc định 32768 đúng 1 bước 4096) để tự động lên làm Root Bridge nếu Root Primary (thường 24576 hoặc thấp hơn) gặp sự cố."
  },
  {
    "id": "c3-52",
    "chapter": 3,
    "topic": "OSPFv2",
    "tag": "Lệnh CLI",
    "prompt": "Điểm khác biệt về cách cấu hình xác thực MD5 giữa giao thức RIPv2 và giao thức OSPFv2 trên Router Cisco là gì?",
    "options": [
      "RIPv2 tự động bật MD5 mặc định",
      "Cả hai đều không hỗ trợ xác thực MD5",
      "RIPv2 cấu hình qua `key chain` rồi gắn lên cổng; OSPFv2 cấu hình trực tiếp khóa trên cổng bằng lệnh `ip ospf message-digest-key <id> md5 <pass>`",
      "OSPFv2 chỉ hỗ trợ xác thực ở chế độ User EXEC"
    ],
    "answer": 2,
    "explanation": "Slide Chương 3 nhấn mạnh: RIPv2 dùng đối tượng `key chain` toàn cục rồi gọi `ip rip authentication key-chain`; OSPFv2 khai báo trực tiếp `ip ospf message-digest-key` và `ip ospf authentication message-digest` trên cổng."
  },
  {
    "id": "c3-53",
    "chapter": 3,
    "topic": "Đọc bảng route print",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Kết xuất lệnh `route print` trên máy X có dòng `0.0.0.0 | Mask 0.0.0.0 | GW 172.16.9.1 | Interface 172.16.9.12` và dòng `172.16.9.12 | Mask 255.255.255.255 | GW 127.0.0.1`. Địa chỉ **IP của máy X** và **Default Gateway** lần lượt là gì?",
    "options": [
      "IP máy X: 127.0.0.1 · Gateway: 172.16.9.12",
      "IP máy X: 172.16.9.12 · Gateway: 172.16.9.1",
      "IP máy X: 172.16.9.0 · Gateway: 172.16.9.1",
      "IP máy X: 172.16.9.1 · Gateway: 172.16.9.12"
    ],
    "answer": 1,
    "explanation": "Trong `route print` Windows: dòng `0.0.0.0/0` chỉ ra **Default Gateway = `172.16.9.1`** và cổng ra (IP máy mình) = **`172.16.9.12`** (khớp luôn dòng host route `/32` trỏ `127.0.0.1`)."
  },
  {
    "id": "c3-54",
    "chapter": 3,
    "topic": "Chẩn đoán lỗi tracert",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Chạy `tracert Workstation1` thu được: `Hop 1: router1 [10.0.0.1] <10ms`, `Hop 2: router2 [10.0.1.2] <10ms`, `Hop 3: * * * Request timed out`. Nên bắt đầu kiểm tra lỗi định tuyến ở vị trí nào?",
    "options": [
      "Giữa máy đang ngồi và router1",
      "Giữa router1 và router2",
      "Sau router2 (giữa router2 và router3)",
      "Chắc chắn lỗi card mạng của máy đang ngồi"
    ],
    "answer": 2,
    "explanation": "Gói tin đã đi qua thành công tới tận `router2` (Hop 2 có phản hồi `<10ms`) và bắt đầu mất từ Hop 3 → điểm khoanh vùng lỗi là **sau `router2` (giữa `router2` và `router3`)**."
  },
  {
    "id": "c3-55",
    "chapter": 3,
    "topic": "Lệnh route add Linux",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Host1 (`192.168.100.1/24`) nối vào GW1 (`192.168.100.2/24` và `172.16.1.1/16`), GW1 nối trực tiếp GW2 (`172.16.1.2/16`, chưa có default gateway). Lệnh Linux trên **GW2** để định tuyến tới mạng của Host1 là gì?",
    "options": [
      "route add -net 192.168.100.0 netmask 255.255.255.0 gw 192.168.100.2",
      "route add -net 172.16.0.0 netmask 255.255.0.0 gw 172.16.1.2",
      "route add -net 192.168.100.0 netmask 255.255.255.0 gw 172.16.1.1",
      "route add -net 172.16.0.0 netmask 255.0.0.0 gw 172.16.1.1"
    ],
    "answer": 2,
    "explanation": "GW2 cần biết đường đến mạng đích **`192.168.100.0 / 255.255.255.0`**, và Next-Hop (`gw`) PHẢI là IP cổng của GW1 nằm **cùng mạng `172.16.0.0/16` với GW2**, tức **`172.16.1.1`**!"
  },
  {
    "id": "c3-56",
    "chapter": 3,
    "topic": "Đọc bảng show ip route",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Router chỉ có các tuyến tới `192.168.20.0`, `30.0`, `115.0`, `214.0`, `215.0` (`/24`) và **không có Default Route**. Khi nhận gói tin đích **`192.168.22.3`**, Router sẽ làm gì?",
    "options": [
      "Broadcast ra tất cả các cổng để tìm đích 192.168.22.3",
      "Đẩy gói tin ra cổng Serial0/0",
      "Hủy bỏ gói tin (discarded) và gửi ICMP Destination Unreachable",
      "Đẩy gói tin ra cổng FastEthernet0/0"
    ],
    "answer": 2,
    "explanation": "Khác Switch L2 (Flood khi lạ MAC), Router L3 gặp IP đích không khớp bất kỳ tuyến nào (và không có Default Route `0.0.0.0/0`) sẽ **hủy gói tin (Drop/Discard)** và báo ICMP Unreachable."
  },
  {
    "id": "c3-57",
    "chapter": 3,
    "topic": "RIP debug & Metric 16",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Chạy lệnh **`debug ip rip`** trên Router thấy mạng `172.16.10.0` được quảng bá với **metric 16**, đồng thời bảng định tuyến đang có mạng `10.0.0.0/8 [120/15]`. Nhận định nào **ĐÚNG**?",
    "options": [
      "Mạng 172.16.10.0 cách 16 hop và vẫn ping tới được bình thường",
      "Mạng 172.16.10.0 không thể truy cập (inaccessible), và mạng 10.0.0.0/8 (đã metric 15) sẽ KHÔNG được đưa vào bảng định tuyến router hàng xóm",
      "Metric 16 nghĩa là độ trễ đường truyền 16 mili-giây",
      "Lệnh xem cập nhật RIP theo thời gian thực là show protocols"
    ],
    "answer": 1,
    "explanation": "Trong RIP, giới hạn tối đa là **15 hop**, **metric = 16 = vô cực / không tới được (inaccessible)**. Do đó tuyến đang ở metric 15 khi truyền sang hàng xóm tăng thành 16 → bị loại bỏ!"
  },
  {
    "id": "c3-58",
    "chapter": 3,
    "topic": "RIP passive-interface",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Lệnh nào dùng để **ngăn Router gửi các bản tin cập nhật RIP đi ra cổng `s0`**, nhưng **vẫn cho phép nhận** bản tin RIP đi vào cổng này?",
    "options": [
      "Router(config-if)#passive-interface",
      "Router(config-router)#no routing updates",
      "Router(config-router)#passive-interface s0",
      "Router(config-if)#no routing"
    ],
    "answer": 2,
    "explanation": "Lệnh **`passive-interface <interface>`** đặt trong chế độ **`(config-router)#`** giúp dừng gửi bản tin quảng bá RIP ra ngoài cổng đó (tiết kiệm băng thông & tăng bảo mật) nhưng vẫn lắng nghe cập nhật đi vào."
  },
  {
    "id": "c3-59",
    "chapter": 3,
    "topic": "Static Route & Default Route",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Phát biểu nào sau đây **ĐÚNG** về lệnh `ip route 172.16.4.0 255.255.255.0 192.168.4.2` trên Router Cisco?",
    "options": [
      "Đây là lệnh cấu hình Default Route đi ra Internet",
      "Đây là lệnh thiết lập Static Route tới mạng 172.16.4.0/24 và sử dụng AD mặc định bằng 1",
      "255.255.255.0 là Subnet Mask của địa chỉ nguồn",
      "Lệnh này tạo tuyến động RIP có AD bằng 120"
    ],
    "answer": 1,
    "explanation": "Cú pháp `ip route <mạng_đích> <mask_đích> <next-hop>` thiết lập **Static Route**; khi không ghi số AD ở cuối thì Router dùng **AD mặc định = 1** (còn Default Route phải là `0.0.0.0 0.0.0.0`)."
  },
  {
    "id": "c3-60",
    "chapter": 3,
    "topic": "VTP (VLAN Trunking Protocol)",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Giao thức nào của Cisco dùng để **tự động phân phối cấu hình VLAN** tới các Switch khác trong cùng miền quản trị, và **chế độ mặc định** của mọi Switch Cisco là gì?",
    "options": [
      "STP · Chế độ mặc định là Client",
      "VTP · Chế độ mặc định là VTP Server (cho phép thêm, sửa, xóa VLAN)",
      "SNMP · Chế độ mặc định là Transparent",
      "802.1Q · Chế độ mặc định là Passive"
    ],
    "answer": 1,
    "explanation": "**VTP (VLAN Trunking Protocol)** đồng bộ cơ sở dữ liệu VLAN trong cùng một **VTP Domain**. Mặc định mọi Switch Cisco là **VTP Server** (có thể tạo/sửa/xóa VLAN); để 2 Switch đồng bộ VTP cần đặt **cùng VTP Domain Name** và ít nhất 1 Switch làm Server."
  },
  {
    "id": "c3-61",
    "chapter": 3,
    "topic": "Chuẩn Trunk & Chế độ Trunk",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Khi cấu hình mới một đường **Trunk** trên Switch Cisco IOS (`switchport mode trunk`), những VLAN nào được phép đi qua mặc định, và **3 chế độ hợp lệ** của cổng Trunk là gì?",
    "options": [
      "Chỉ VLAN 1 được đi qua · 3 chế độ: Blocking, Learning, Forwarding",
      "Mặc định TẤT CẢ các VLAN đều được phép đi qua · 3 chế độ: On, Auto, Desirable",
      "Không có VLAN nào cho đến khi khai báo VTP · 3 chế độ: Server, Client, Transparent",
      "Chỉ các VLAN chẵn · 3 chế độ: Access, Passive, Active"
    ],
    "answer": 1,
    "explanation": "Khi mới bật Trunk trên Cisco IOS, **tất cả các VLAN đều được phép đi qua mặc định** (trừ khi bạn lọc bằng `allowed vlan`). 3 chế độ cổng Trunk hợp lệ là **`On`**, **`Auto`**, **`Desirable`** (2 chuẩn đóng gói Trunk là **802.1Q** và **ISL**)."
  },
  {
    "id": "c3-62",
    "chapter": 3,
    "topic": "Lệnh kiểm tra Cisco IOS",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Để kiểm tra cổng `fa0/5` có thuộc **VLAN 10** không, kiểm tra `fa0/5` có đang chạy **Trunk** không, và xem **bảng định tuyến** trên Router, ta dùng lần lượt 3 lệnh nào?",
    "options": [
      "show vtp · show ip interface · show routing-table",
      "show vlan · show interfaces trunk · show ip route",
      "show interfaces trunk · show vlan · show protocols",
      "show ip route · show mac address-table · show vlan"
    ],
    "answer": 1,
    "explanation": "3 lệnh kiểm tra kinh điển nhất trong đề thi Cisco/UTE: **`show vlan`** (xem cổng thuộc VLAN nào), **`show interfaces trunk`** (xem cổng Trunk), **`show ip route`** (xem bảng định tuyến)."
  },
  {
    "id": "c3-63",
    "chapter": 3,
    "topic": "Router-on-a-Stick",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Router-on-a-Stick cấu hình: `fa0/1.1` (`encapsulation dot1q 10`, IP `192.168.1.65 255.255.255.192`) và `fa0/1.2` (`encapsulation dot1q 20`, IP `192.168.1.129 255.255.255.224`). Máy **HB** cắm vào VLAN 10, máy **HC** cắm vào VLAN 20. Thông số nào sau đây **ĐÚNG**?",
    "options": [
      "Subnet Mask của HA/HB là 255.255.255.224",
      "Địa chỉ IP của HC là 192.168.1.66",
      "Địa chỉ IP của HB có thể là 192.168.1.100 và Subnet Mask của HC là 255.255.255.224",
      "Địa chỉ IP của HB có thể là 192.168.1.128"
    ],
    "answer": 2,
    "explanation": "• VLAN 10 (`fa0/1.1`): `192.168.1.65/26` (`.192`) → dải Host `.65–.126` ⇒ **HB = `192.168.1.100`** hoàn toàn hợp lệ (còn `.128` thuộc mạng khác!).<br>• VLAN 20 (`fa0/1.2`): `192.168.1.129/27` (`.224`) ⇒ **Subnet Mask của HC = `255.255.255.224`**!"
  },
  {
    "id": "c3-64",
    "chapter": 3,
    "topic": "Router-on-a-Stick Gateway",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Trên Router có 3 subinterface: `fa0/1.1` (`dot1q 1`, `192.168.1.1/24`), `fa0/1.2` (`dot1q 2`, `192.168.2.1/24`), `fa0/1.3` (`dot1q 3`, `192.168.3.1/24`). Máy tính A cắm vào **VLAN 2** cần đặt **IP** và **Default Gateway** như thế nào?",
    "options": [
      "IP: 192.168.2.1 · Gateway: 192.168.1.1",
      "IP: 192.168.2.100 · Gateway: 192.168.2.1",
      "IP: 192.168.2.255 · Gateway: 192.168.2.1",
      "IP: 192.168.2.0 · Gateway: 192.168.3.1"
    ],
    "answer": 1,
    "explanation": "Máy A thuộc **VLAN 2** phải lấy IP của subinterface `dot1q 2` làm **Default Gateway (`192.168.2.1`)** và chọn 1 địa chỉ Host hợp lệ trong `192.168.2.2–.254` (như **`192.168.2.100`**; cấm lấy `.0` Network, `.1` trùng Router, `.255` Broadcast)."
  },
  {
    "id": "c3-65",
    "chapter": 3,
    "topic": "Đếm Broadcast Domain VLAN",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Hai Switch kết nối với nhau qua 1 đường **VLAN Trunk**, trên cả hai Switch đều cấu hình 3 VLAN là **`VLAN 1`, `VLAN 30`, `VLAN 40`**. Tổng cộng có bao nhiêu **Broadcast Domain** tồn tại trong sơ đồ này?",
    "options": [
      "1",
      "2",
      "3",
      "6"
    ],
    "answer": 2,
    "explanation": "Mỗi VLAN tương ứng với đúng **1 Broadcast Domain** (và 1 logical subnet). Đường Trunk chỉ nối dài VLAN đó qua Switch thứ 2 chứ KHÔNG tạo thêm Broadcast Domain mới ⇒ có đúng **3 Broadcast Domain**!"
  },
  {
    "id": "c3-66",
    "chapter": 3,
    "topic": "Đọc show spanning-tree",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Xem đầu ra `show spanning-tree` của 4 Switch nối vòng: `Vail` (Priority `32768`), `Breckenridge` (Priority `16384`), `Keystone` (Priority `8192`), `CopperMtn` (Priority `4096`). Switch nào được bầu làm **Root Bridge**?",
    "options": [
      "Vail (Priority lớn nhất 32768)",
      "CopperMtn (Priority nhỏ nhất 4096)",
      "Keystone",
      "Breckenridge"
    ],
    "answer": 1,
    "explanation": "STP bầu chọn Root Bridge dựa vào **Bridge ID (Priority + MAC) NHỎ NHẤT** — so Priority trước (`4096 < 8192 < 16384 < 32768`) ⇒ **`CopperMtn`** làm Root Bridge! Muốn ép 1 Switch làm Root chỉ cần hạ Priority nhỏ hơn `32768`."
  },
  {
    "id": "c3-67",
    "chapter": 3,
    "topic": "Hội tụ STP",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Phát biểu nào mô tả **ĐÚNG** về một mạng chuyển mạch chạy **STP 802.1D sau khi đã hội tụ (converged)**?",
    "options": [
      "Mọi cổng trên tất cả các Switch đều ở trạng thái Forwarding",
      "Mọi cổng trên Switch đều ở một trong hai trạng thái: Forwarding hoặc Blocking",
      "Mọi cổng đều được gán là Root Port hoặc Designated Port",
      "Tất cả các cổng đều ở trạng thái Listening và Learning"
    ],
    "answer": 1,
    "explanation": "Sau khi STP hội tụ ổn định, các cổng chuyển tiếp (RP và DP) nằm ở trạng thái **Forwarding**, còn các cổng dư thừa chặn vòng lặp nằm ở trạng thái **Blocking** (Listening/Learning chỉ là trạng thái chuyển tiếp tạm thời)."
  },
  {
    "id": "c4-01",
    "chapter": 4,
    "topic": "Socket & Port",
    "tag": "Lý thuyết",
    "prompt": "Trong mô hình Client–Server trên TCP/IP, một Socket được định danh duy nhất bởi cặp thông tin nào?",
    "options": [
      "Địa chỉ MAC + VLAN ID",
      "Địa chỉ IP + Số hiệu cổng (Port)",
      "Tên miền DNS + Subnet Mask",
      "Default Gateway + Lease Time"
    ],
    "answer": 1,
    "explanation": "Socket = IP + Port (VD 192.168.1.10:51234 ↔ 203.162.1.5:443), giúp xác định đúng tiến trình ứng dụng trên đúng máy chủ/máy khách."
  },
  {
    "id": "c4-02",
    "chapter": 4,
    "topic": "Socket & Port",
    "tag": "Lý thuyết",
    "prompt": "Dải số hiệu cổng (Port 16-bit) từ 0 đến 1023 được gọi là nhóm cổng nào?",
    "options": [
      "Well-Known Ports (cổng hệ thống chuẩn)",
      "Private Ports",
      "Registered Ports",
      "Dynamic / Ephemeral Ports"
    ],
    "answer": 0,
    "explanation": "0–1023: Well-Known Ports (HTTP 80, HTTPS 443, DNS 53, FTP 21...); 1024–49151: Registered; 49152–65535: Dynamic/Ephemeral."
  },
  {
    "id": "c4-03",
    "chapter": 4,
    "topic": "DHCP",
    "tag": "Lý thuyết",
    "prompt": "Dịch vụ DHCP sử dụng giao thức tầng giao vận và cặp cổng chuẩn nào cho Server và Client?",
    "options": [
      "UDP — Server 67, Client 68",
      "TCP — Server 67, Client 68",
      "TCP — Server 80, Client 443",
      "UDP — Server 53, Client 54"
    ],
    "answer": 0,
    "explanation": "DHCP chạy trên UDP: DHCP Server lắng nghe tại cổng 67, DHCP Client lắng nghe tại cổng 68."
  },
  {
    "id": "c4-04",
    "chapter": 4,
    "topic": "DHCP",
    "tag": "Lý thuyết",
    "prompt": "Thứ tự đúng của 4 bước cấp phát địa chỉ IP động (DORA) trong giao thức DHCP là gì?",
    "options": [
      "Discover → Request → Offer → ACK",
      "Discover → Offer → Request → ACK",
      "Request → Offer → Discover → ACK",
      "Offer → Discover → ACK → Request"
    ],
    "answer": 1,
    "explanation": "DORA: (1) Client gửi DHCPDISCOVER (Broadcast) → (2) Server trả DHCPOFFER → (3) Client gửi DHCPREQUEST (Broadcast chốt chọn) → (4) Server gửi DHCPACK."
  },
  {
    "id": "c4-05",
    "chapter": 4,
    "topic": "DHCP",
    "tag": "Lý thuyết",
    "prompt": "Vì sao bản tin bước 3 (`DHCPREQUEST`) khi mới xin IP lại được Client gửi ở dạng Broadcast dù Client đã biết IP của DHCP Server từ bước Offer?",
    "options": [
      "Để thông báo đồng thời cho các DHCP Server khác (nếu có nhiều Server cùng gửi Offer) biết Client đã chọn Server nào và thu hồi các đề nghị còn lại",
      "Để Router định tuyến gói sang Internet",
      "Để kiểm tra file hosts",
      "Vì Client không hỗ trợ gửi Unicast"
    ],
    "answer": 0,
    "explanation": "Gửi DHCPREQUEST dạng Broadcast giúp mọi DHCP Server trong LAN biết máy khách đã chốt thuê IP của Server nào, tránh lãng phí giữ chỗ IP ở các Server khác."
  },
  {
    "id": "c4-06",
    "chapter": 4,
    "topic": "DHCP",
    "tag": "Lý thuyết",
    "prompt": "Trong quản trị DHCP Server, thuật ngữ nào dùng để gắn cố định một địa chỉ IP luôn cấp cho duy nhất một thiết bị (như máy in mạng) dựa trên địa chỉ MAC của nó?",
    "options": [
      "Scope",
      "Lease Time",
      "Exclusion Range",
      "Reservation (Dành riêng)"
    ],
    "answer": 3,
    "explanation": "Scope là cả dải cấp phát; Exclusion là dải loại trừ không cấp qua DHCP; Reservation ánh xạ cố định 1 IP với 1 MAC cụ thể."
  },
  {
    "id": "c4-07",
    "chapter": 4,
    "topic": "DHCP",
    "tag": "Lý thuyết",
    "prompt": "Hai mốc thời gian gia hạn tự động T1 và T2 trong vòng đời thuê IP (Lease) của DHCP lần lượt là bao nhiêu phần trăm thời hạn thuê?",
    "options": [
      "T1 = 50% (gửi Unicast gia hạn tới Server cũ) · T2 = 87.5% (gửi Broadcast tìm bất kỳ Server nào)",
      "T1 = 25% (Broadcast) · T2 = 75% (Unicast)",
      "T1 = 75% · T2 = 90%",
      "T1 = 50% (Broadcast) · T2 = 100% (trả IP)"
    ],
    "answer": 0,
    "explanation": "Mốc T1 (50% Lease): Client gửi DHCPREQUEST Unicast tới đúng Server đã cấp; nếu thất bại đến mốc T2 (87.5%): gửi Broadcast để tái kết nối."
  },
  {
    "id": "c4-08",
    "chapter": 4,
    "topic": "DHCP",
    "tag": "Tình huống",
    "prompt": "DHCP Server đặt ở VLAN 50 (192.168.50.10), nhưng các máy trạm ở VLAN 10 không nhận được IP dù đã định tuyến liên VLAN thông suốt. Cần cấu hình thêm lệnh gì và ở đâu?",
    "options": [
      "Cấu hình `ip helper-address 192.168.50.10` trên cổng Gateway của VLAN 10 (DHCP Relay Agent)",
      "Chạy `ipconfig /flushdns` trên DHCP Server",
      "Đổi Subnet Mask của VLAN 10 sang /8",
      "Tắt lệnh `ip routing` trên Router"
    ],
    "answer": 0,
    "explanation": "Gói DHCPDISCOVER là Broadcast nên bị Router chặn lại giữa các VLAN. Lệnh `ip helper-address` trên Gateway của VLAN 10 chuyển nó thành Unicast gửi tới DHCP Server."
  },
  {
    "id": "c4-09",
    "chapter": 4,
    "topic": "DHCP",
    "tag": "Lý thuyết",
    "prompt": "Để chống lại hai kiểu tấn công Rogue DHCP (máy chủ DHCP giả mạo) và DHCP Starvation (cạn kiệt dải IP bằng MAC giả), quản trị viên cần bật tính năng gì trên Switch?",
    "options": [
      "Spanning Tree PortFast và RIPv2",
      "Passive Interface và Split Horizon",
      "DHCP Snooping (đánh dấu cổng Trusted/Untrusted) kết hợp Port Security",
      "DNSSEC và DoH"
    ],
    "answer": 2,
    "explanation": "DHCP Snooping chỉ cho phép cổng `Trusted` (nối tới DHCP Server thật) gửi bản tin Offer/ACK; Port Security giới hạn số lượng MAC trên mỗi cổng Access để chặn DHCP Starvation."
  },
  {
    "id": "c4-10",
    "chapter": 4,
    "topic": "DHCP",
    "tag": "Lệnh CLI",
    "prompt": "Trên Windows, bộ lệnh nào dùng để giải phóng địa chỉ IP đang thuê và yêu cầu xin cấp lại IP mới từ DHCP Server?",
    "options": [
      "netsh reset và ping 127.0.0.1",
      "ipconfig /flushdns và ipconfig /displaydns",
      "arp -d và nslookup",
      "ipconfig /release và ipconfig /renew"
    ],
    "answer": 3,
    "explanation": "`ipconfig /release` gửi gói DHCPRELEASE trả IP; `ipconfig /renew` thực hiện xin/gia hạn IP mới từ DHCP Server."
  },
  {
    "id": "c4-11",
    "chapter": 4,
    "topic": "DNS",
    "tag": "Lý thuyết",
    "prompt": "Dịch vụ DNS sử dụng cổng 53 với giao thức tầng giao vận nào?",
    "options": [
      "Chỉ dùng TCP 53 trong mọi tình huống",
      "Chỉ dùng UDP 53 trong mọi tình huống",
      "Dùng UDP 67 và TCP 68",
      "Dùng UDP 53 cho các truy vấn phân giải thông thường và TCP 53 cho đồng bộ vùng (Zone Transfer) hoặc gói phản hồi lớn"
    ],
    "answer": 3,
    "explanation": "DNS mặc định dùng UDP 53 để phản hồi siêu nhanh, nhưng chuyển sang TCP 53 khi đồng bộ vùng giữa Primary/Secondary DNS (Zone Transfer) hoặc khi dữ liệu vượt giới hạn UDP."
  },
  {
    "id": "c4-12",
    "chapter": 4,
    "topic": "DNS",
    "tag": "Lý thuyết",
    "prompt": "Hệ thống DNS toàn cầu hiện có bao nhiêu cụm máy chủ gốc (Root Name Server) đặt tên từ A đến M?",
    "options": [
      "13 cụm (A–M)",
      "26 cụm",
      "64 cụm",
      "7 cụm"
    ],
    "answer": 0,
    "explanation": "Có 13 cụm máy chủ gốc (a.root-servers.net đến m.root-servers.net), được nhân bản phân tán trên toàn cầu để đảm bảo tốc độ và độ sẵn sàng cao."
  },
  {
    "id": "c4-13",
    "chapter": 4,
    "topic": "DNS",
    "tag": "Lý thuyết",
    "prompt": "Thứ tự kiểm tra mặc định khi người dùng gõ một tên miền trên trình duyệt máy tính Windows là gì?",
    "options": [
      "DNS Resolver → File hosts → Cache OS → Cache trình duyệt",
      "Cache trình duyệt → Cache hệ điều hành (OS) → File hosts → DNS Resolver",
      "Root Server → Cache OS → File hosts → Authoritative",
      "File hosts → Root Server → Cache trình duyệt → TLD"
    ],
    "answer": 1,
    "explanation": "Máy luôn kiểm tra cục bộ trước: Browser Cache → OS DNS Cache → tệp `C:\\Windows\\System32\\drivers\\etc\\hosts` → rồi mới gửi truy vấn ra DNS Resolver."
  },
  {
    "id": "c4-14",
    "chapter": 4,
    "topic": "DNS",
    "tag": "Lý thuyết",
    "prompt": "Sự khác nhau giữa truy vấn DNS Đệ quy (Recursive) và Tương tác/Lặp (Iterative) là gì?",
    "options": [
      "Client luôn gửi truy vấn Tương tác trực tiếp lên 13 Root Server",
      "Đệ quy dùng TCP, Tương tác dùng UDP",
      "Trong truy vấn Đệ quy (Client → Resolver), Server phải đi tìm bằng được đáp án cuối; trong truy vấn Tương tác (Resolver → Root/TLD), mỗi cấp chỉ trả về địa chỉ máy chủ cấp thấp hơn kế tiếp",
      "Hai khái niệm hoàn toàn giống nhau"
    ],
    "answer": 2,
    "explanation": "Client gửi truy vấn Đệ quy tới DNS Resolver (VD 8.8.8.8); Resolver sau đó thực hiện chuỗi truy vấn Tương tác tới Root → TLD → Authoritative để lấy IP trả về Client."
  },
  {
    "id": "c4-15",
    "chapter": 4,
    "topic": "DNS",
    "tag": "Lý thuyết",
    "prompt": "Hai bản ghi DNS `A` và `NS` lần lượt thực hiện nhiệm vụ gì trong một vùng tên miền?",
    "options": [
      "`A`: phân giải ngược IP sang tên miền · `NS`: chứa bản ghi SPF",
      "`A`: bí danh tên miền · `NS`: chỉ định Mail Server",
      "`A`: cấp phát IP động · `NS`: chặn truy vấn DNS",
      "`A`: ánh xạ tên miền sang địa chỉ IPv4 (32-bit) · `NS`: chỉ định máy chủ DNS có thẩm quyền (Authoritative Name Server) của vùng"
    ],
    "answer": 3,
    "explanation": "Bản ghi `A` (Address) trỏ tên miền sang địa chỉ IPv4 32-bit; bản ghi `NS` (Name Server) chỉ ra máy chủ DNS quản lý chính thức vùng đó."
  },
  {
    "id": "c4-16",
    "chapter": 4,
    "topic": "DNS",
    "tag": "Lý thuyết",
    "prompt": "Bản ghi DNS nào xác định máy chủ nhận thư điện tử (Mail Server) cho một tên miền, và quy tắc chọn mức ưu tiên (Priority) của nó ra sao?",
    "options": [
      "Bản ghi TXT — chọn ngẫu nhiên",
      "Bản ghi MX — số Priority NHỎ hơn được ưu tiên sử dụng trước",
      "Bản ghi PTR — số lớn ưu tiên trước",
      "Bản ghi NS — số lớn ưu tiên trước"
    ],
    "answer": 1,
    "explanation": "Ví dụ `MX 10 mail1.abc.vn` và `MX 20 mail2.abc.vn`: Mail Server có Priority = 10 được thử gửi trước, chỉ khi 10 hỏng mới chuyển sang 20."
  },
  {
    "id": "c4-17",
    "chapter": 4,
    "topic": "DNS",
    "tag": "Lý thuyết",
    "prompt": "Bản ghi nào dùng để phân giải ngược từ địa chỉ IP sang tên miền (Reverse Lookup trong vùng `in-addr.arpa`)?",
    "options": [
      "PTR (Pointer)",
      "CNAME",
      "A",
      "SOA"
    ],
    "answer": 0,
    "explanation": "PTR thực hiện Reverse DNS Lookup (IP → Tên miền), thường dùng để xác minh uy tín Mail Server chống spam."
  },
  {
    "id": "c4-18",
    "chapter": 4,
    "topic": "DNS",
    "tag": "Lý thuyết",
    "prompt": "Bản ghi nào LUÔN là bản ghi đầu tiên trong mỗi vùng DNS (DNS Zone), lưu thông tin máy chủ chính, email quản trị, số Serial và chu kỳ Refresh?",
    "options": [
      "NS",
      "SOA (Start of Authority)",
      "CNAME",
      "MX"
    ],
    "answer": 1,
    "explanation": "Mỗi DNS Zone bắt buộc bắt đầu bằng 1 bản ghi SOA xác định quyền quản lý vùng và thông số đồng bộ cho Secondary DNS."
  },
  {
    "id": "c4-19",
    "chapter": 4,
    "topic": "DNS",
    "tag": "Lý thuyết",
    "prompt": "Bản ghi DNS nào cho phép đặt bí danh (Alias) trỏ một tên miền phụ (ví dụ `shop.ute.vn`) về một tên miền chuẩn khác (`ute.vn`)?",
    "options": [
      "CNAME (Canonical Name)",
      "PTR",
      "A",
      "SOA"
    ],
    "answer": 0,
    "explanation": "CNAME ánh xạ tên miền → tên miền khác, giúp dễ quản lý khi nhiều dịch vụ cùng chạy trên 1 máy chủ."
  },
  {
    "id": "c4-20",
    "chapter": 4,
    "topic": "DNS",
    "tag": "Lý thuyết",
    "prompt": "Cơ chế nào bổ sung chữ ký số mật mã vào các bản ghi DNS để phòng chống tấn công giả mạo DNS (DNS Spoofing / Cache Poisoning)?",
    "options": [
      "NAT Overload",
      "DNSSEC (và mã hóa đường truyền bằng DoH / DoT)",
      "ARP Inspection",
      "DHCP Snooping"
    ],
    "answer": 1,
    "explanation": "DNSSEC ký số xác thực nguồn gốc và tính toàn vẹn dữ liệu DNS; còn DoH (DNS over HTTPS) và DoT (DNS over TLS) mã hóa truy vấn chống nghe lén."
  },
  {
    "id": "c4-21",
    "chapter": 4,
    "topic": "DNS",
    "tag": "Lệnh CLI",
    "prompt": "Lệnh Windows nào giúp xóa sạch bộ nhớ đệm DNS cục bộ trên máy tính khi IP trang web vừa đổi mà trình duyệt vẫn trỏ về IP cũ?",
    "options": [
      "nslookup /clear",
      "ipconfig /release",
      "arp -d *",
      "ipconfig /flushdns"
    ],
    "answer": 3,
    "explanation": "`ipconfig /flushdns` xóa toàn bộ DNS Resolver Cache của Windows; xem cache bằng `ipconfig /displaydns`."
  },
  {
    "id": "c4-22",
    "chapter": 4,
    "topic": "DNS",
    "tag": "Lệnh CLI",
    "prompt": "Lệnh nào dùng trong Command Prompt để truy vấn riêng các bản ghi Mail Server (MX) của tên miền `hcmute.edu.vn`?",
    "options": [
      "ping -mx hcmute.edu.vn",
      "ipconfig /mx hcmute.edu.vn",
      "nslookup -type=mx hcmute.edu.vn",
      "tracert mx hcmute.edu.vn"
    ],
    "answer": 2,
    "explanation": "`nslookup -type=mx <domain>` (hoặc `set type=mx` bên trong nslookup) truy vấn trực tiếp các bản ghi MX."
  },
  {
    "id": "c4-23",
    "chapter": 4,
    "topic": "Web HTTP/HTTPS",
    "tag": "Lý thuyết",
    "prompt": "Hai giao thức HTTP và HTTPS lần lượt sử dụng cổng chuẩn mặc định nào?",
    "options": [
      "TCP 80 và TCP 443",
      "TCP 21 và TCP 22",
      "UDP 80 và UDP 443",
      "TCP 8080 và UDP 443"
    ],
    "answer": 0,
    "explanation": "HTTP chạy trên TCP 80 (văn bản rõ); HTTPS chạy trên TCP 443 (mã hóa bằng TLS kèm chứng chỉ số từ CA)."
  },
  {
    "id": "c4-24",
    "chapter": 4,
    "topic": "Web HTTP/HTTPS",
    "tag": "Lý thuyết",
    "prompt": "Chứng chỉ số (Digital Certificate) do Tổ chức chứng thực (CA) cấp trong HTTPS đảm bảo bộ 3 mục tiêu bảo mật nào?",
    "options": [
      "Nén dữ liệu, tăng tốc băng thông, ẩn địa chỉ MAC",
      "Bí mật (mã hóa đường truyền), Toàn vẹn (chống sửa đổi giữa đường) và Xác thực danh tính máy chủ",
      "Cấp IP động, chia VLAN và chống vòng lặp",
      "Diệt virus trên máy chủ Web"
    ],
    "answer": 1,
    "explanation": "HTTPS (HTTP over TLS) cung cấp Encryption (bí mật), Integrity (toàn vẹn) và Authentication (xác thực đúng website qua chữ ký của CA)."
  },
  {
    "id": "c4-25",
    "chapter": 4,
    "topic": "Web HTTP/HTTPS",
    "tag": "Tình huống",
    "prompt": "Cho URL `https://lms.ute.vn:443/course/view.php?id=5#chuong3`. Thành phần nào trong URL này KHÔNG BAO GIỜ được trình duyệt gửi lên Web Server trong HTTP Request?",
    "options": [
      "Path (`/course/view.php`)",
      "Host (`lms.ute.vn`)",
      "Query (`?id=5`)",
      "Fragment (`#chuong3`)"
    ],
    "answer": 3,
    "explanation": "Fragment (phần sau dấu `#`) chỉ dùng nội bộ ở phía trình duyệt để cuộn trang tới thẻ neo tương ứng, không gửi lên Server!"
  },
  {
    "id": "c4-26",
    "chapter": 4,
    "topic": "Web HTTP/HTTPS",
    "tag": "Lý thuyết",
    "prompt": "Phương thức HTTP (Method) nào chỉ yêu cầu Server trả về phần tiêu đề (Header) mà KHÔNG trả về nội dung thân trang (Body), thường dùng để kiểm tra tồn tại hoặc kích thước tệp?",
    "options": [
      "HEAD",
      "POST",
      "GET",
      "PATCH"
    ],
    "answer": 0,
    "explanation": "HEAD giống hệt GET nhưng phản hồi không kèm Body; PUT thay toàn bộ tài nguyên, PATCH sửa một phần, DELETE xóa."
  },
  {
    "id": "c4-27",
    "chapter": 4,
    "topic": "Web HTTP/HTTPS",
    "tag": "Lý thuyết",
    "prompt": "Sự khác biệt chính xác giữa hai mã trạng thái HTTP `401 Unauthorized` và `403 Forbidden` là gì?",
    "options": [
      "401 là không tìm thấy trang, 403 là thành công",
      "401 là lỗi Server, 403 là lỗi chuyển hướng",
      "401 là chưa xác thực (chưa đăng nhập / thiếu hoặc sai token); 403 là đã xác thực nhưng không có quyền truy cập tài nguyên đó",
      "Hai mã hoàn toàn giống nghĩa nhau"
    ],
    "answer": 2,
    "explanation": "401 = Chưa biết bạn là ai (Authentication thiếu/sai); 403 = Biết bạn là ai nhưng bạn bị cấm vào (Authorization bị từ chối)."
  },
  {
    "id": "c4-28",
    "chapter": 4,
    "topic": "Web HTTP/HTTPS",
    "tag": "Lý thuyết",
    "prompt": "Ý nghĩa đúng của các mã trạng thái HTTP `200`, `301`, `404` và `503` lần lượt là gì?",
    "options": [
      "OK · Chuyển hướng vĩnh viễn · Không tìm thấy tài nguyên · Dịch vụ tạm thời quá tải/bảo trì",
      "Created · Tạm chuyển hướng · Cấm quyền · Lỗi cú pháp",
      "OK · Dùng bộ nhớ đệm · Lỗi máy chủ · Không tìm thấy",
      "Thông tin · Thành công · Lỗi máy chủ · Lỗi phía Client"
    ],
    "answer": 0,
    "explanation": "2xx Thành công (200 OK, 201 Created), 3xx Chuyển hướng (301 vĩnh viễn, 302 tạm, 304 cache), 4xx Lỗi Client (404 Not Found), 5xx Lỗi Server (500, 502, 503)."
  },
  {
    "id": "c4-29",
    "chapter": 4,
    "topic": "Web HTTP/HTTPS",
    "tag": "Lý thuyết",
    "prompt": "Nhóm phần mềm Web Server phổ biến nhất hiện nay (được nêu trong bài giảng) là bộ nào?",
    "options": [
      "FileZilla, Outlook và Putty",
      "Wireshark, Packet Tracer và Nmap",
      "Apache HTTP Server, Nginx và Microsoft IIS",
      "Active Directory, DHCP và DNS"
    ],
    "answer": 2,
    "explanation": "Apache, Nginx và Microsoft IIS là 3 phần mềm Web Server kinh điển tiếp nhận và xử lý yêu cầu HTTP/HTTPS."
  },
  {
    "id": "c4-30",
    "chapter": 4,
    "topic": "FTP",
    "tag": "Lý thuyết",
    "prompt": "Giao thức FTP sử dụng bao nhiêu kết nối TCP song song và chức năng của từng kết nối là gì?",
    "options": [
      "3 kết nối TCP trên cổng 20, 21, 22",
      "2 kết nối UDP trên cổng 67 và 68",
      "1 kết nối TCP duy nhất trên cổng 21",
      "2 kết nối TCP: Control Connection (cổng 21 – giữ suốt phiên gửi lệnh) và Data Connection (cổng 20 ở Active / cổng động ở Passive – mở đóng theo từng lần truyền tệp)"
    ],
    "answer": 3,
    "explanation": "FTP tách riêng kênh điều khiển (TCP 21 duy trì suốt phiên) và kênh dữ liệu (mở riêng mỗi khi truyền file hoặc chạy lệnh `ls`)."
  },
  {
    "id": "c4-31",
    "chapter": 4,
    "topic": "FTP",
    "tag": "Tình huống",
    "prompt": "Vì sao chế độ FTP Active Mode (lệnh `PORT`) thường bị lỗi khi Client đứng sau Router NAT hoặc Firewall gia đình, còn Passive Mode (lệnh `PASV`) lại chạy thông suốt?",
    "options": [
      "Vì ở Active Mode, Server (cổng 20) phải chủ động mở kết nối ngược vào cổng động của Client nên bị Firewall/NAT phía Client chặn; ở Passive Mode, Client chủ động kết nối cả 2 kênh ra Server",
      "Vì Active Mode dùng UDP còn Passive Mode dùng TCP",
      "Vì Active Mode không hỗ trợ truyền tệp nhị phân",
      "Vì Passive Mode tự động mã hóa bằng SSH"
    ],
    "answer": 0,
    "explanation": "Firewall/NAT mặc định chặn kết nối lạ chủ động đi TỪ ngoài vào Client. Passive Mode khắc phục bằng cách để Client chủ động kết nối đi ra trên cả kênh Control và Data."
  },
  {
    "id": "c4-32",
    "chapter": 4,
    "topic": "FTP",
    "tag": "Lệnh CLI",
    "prompt": "Khi dùng dòng lệnh FTP để tải tệp hình ảnh `.jpg`, file nén `.zip` hoặc chương trình `.exe`, cần chuyển sang chế độ truyền nào để tệp không bị hỏng?",
    "options": [
      "binary",
      "passive",
      "ascii",
      "text"
    ],
    "answer": 0,
    "explanation": "Chế độ `binary` truyền nguyên vẹn từng byte dữ liệu; chế độ `ascii` tự chuyển đổi ký tự xuống dòng nên sẽ làm hỏng tệp nhị phân."
  },
  {
    "id": "c4-33",
    "chapter": 4,
    "topic": "FTP",
    "tag": "Lý thuyết",
    "prompt": "So sánh chính xác giữa FTP, FTPS, SFTP và TFTP về giao thức bảo mật và số cổng:",
    "options": [
      "SFTP chỉ là tên viết tắt khác của FTP Active Mode",
      "FTPS chạy trên SSH 22 · SFTP chạy trên UDP 69",
      "FTP truyền rõ (21/20) · FTPS là FTP + TLS (21/990) · SFTP chạy trong SSH (TCP 22) · TFTP cực nhẹ không xác thực (UDP 69)",
      "TFTP bảo mật nhất vì dùng UDP 69"
    ],
    "answer": 2,
    "explanation": "Ghi nhớ: SFTP = SSH File Transfer Protocol (TCP 22); FTPS = FTP over TLS (21/990); TFTP = Trivial FTP (UDP 69, không username/pass)."
  },
  {
    "id": "c4-34",
    "chapter": 4,
    "topic": "Email",
    "tag": "Lý thuyết",
    "prompt": "Trong kiến trúc hệ thống Email, ba thành phần MUA, MTA và MDA đóng vai trò gì?",
    "options": [
      "MUA: Ứng dụng đọc/soạn thư của người dùng (Outlook/Webmail) · MTA: Máy chủ chuyển tiếp gửi thư (SMTP) · MDA: Đưa thư vào hộp thư Mailbox người nhận",
      "MUA: Máy chủ DNS · MTA: Router · MDA: Switch",
      "MUA: Giao thức nhận thư · MTA: Giao thức mã hóa · MDA: Tệp đính kèm",
      "Cả ba đều là tên gọi khác của POP3"
    ],
    "answer": 0,
    "explanation": "Hành trình Email: MUA gửi → MTA gửi (SMTP) → tra DNS MX → MTA nhận → MDA lưu Mailbox → MUA nhận đọc qua POP3/IMAP."
  },
  {
    "id": "c4-35",
    "chapter": 4,
    "topic": "Email",
    "tag": "Lý thuyết",
    "prompt": "Các cổng chuẩn (không mã hóa / có mã hóa SSL-TLS) của 3 giao thức Email: SMTP, POP3 và IMAP lần lượt là gì?",
    "options": [
      "SMTP: 110 / 995 · POP3: 25 / 465 · IMAP: 80 / 443",
      "SMTP: 21 / 22 · POP3: 53 / 853 · IMAP: 67 / 68",
      "SMTP: 25, 587 / 465 · POP3: 110 / 995 · IMAP: 143 / 993",
      "SMTP: 143 / 993 · POP3: 110 / 995 · IMAP: 25 / 587"
    ],
    "answer": 2,
    "explanation": "Thuộc lòng bộ cổng Email: Gửi = SMTP (25 server-server, 587 submission, 465 SMTPS); Nhận = POP3 (110 / 995) và IMAP (143 / 993)."
  },
  {
    "id": "c4-36",
    "chapter": 4,
    "topic": "Email",
    "tag": "Tình huống",
    "prompt": "Một nhân viên muốn đọc và quản lý cùng một hộp thư công ty trên cả laptop, máy tính bảng và điện thoại sao cho trạng thái đã đọc, thư đã gửi và thư mục luôn đồng bộ với nhau. Nên chọn giao thức nhận thư nào?",
    "options": [
      "SMTP (cổng 25)",
      "POP3 (cổng 110/995)",
      "TFTP (cổng 69)",
      "IMAP (cổng 143/993)"
    ],
    "answer": 3,
    "explanation": "IMAP lưu giữ thư trên Mail Server và đồng bộ hai chiều trên nhiều thiết bị; còn POP3 tải thư về 1 máy cục bộ và thường xóa trên Server."
  },
  {
    "id": "c4-37",
    "chapter": 4,
    "topic": "Email",
    "tag": "Lý thuyết",
    "prompt": "Khi Mail Server A gửi thư cho địa chỉ `lan@congtyb.vn`, Mail Server A phải hỏi DNS loại bản ghi nào để biết địa chỉ Mail Server nhận thư của `congtyb.vn`?",
    "options": [
      "Bản ghi MX",
      "Bản ghi DHCP",
      "Bản ghi SOA",
      "Bản ghi PTR"
    ],
    "answer": 0,
    "explanation": "MTA gửi luôn truy vấn bản ghi DNS MX của tên miền đích, sau đó mở kết nối SMTP (TCP 25) tới Mail Server đích."
  },
  {
    "id": "c4-38",
    "chapter": 4,
    "topic": "Email",
    "tag": "Lý thuyết",
    "prompt": "Chuẩn mở rộng nào cho phép Email vốn ban đầu chỉ hỗ trợ ký tự ASCII 7-bit có thể gửi được tiếng Việt có dấu và tệp đính kèm (PDF, ảnh, Word)?",
    "options": [
      "DHCP",
      "CSMA/CA",
      "MIME (Multipurpose Internet Mail Extensions)",
      "ARP"
    ],
    "answer": 2,
    "explanation": "MIME mở rộng định dạng thư điện tử hỗ trợ Unicode (UTF-8) và mã hóa tệp nhị phân đính kèm (Base64)."
  },
  {
    "id": "c4-39",
    "chapter": 4,
    "topic": "Email",
    "tag": "Lý thuyết",
    "prompt": "Khi gửi một email cho nhiều người, sự khác biệt giữa trường `Cc` và `Bcc` là gì?",
    "options": [
      "Cc chỉ gửi cho tối đa 1 người, Bcc gửi không giới hạn",
      "Bcc tự động mã hóa nội dung email bằng TLS",
      "Cc gửi qua POP3 còn Bcc gửi qua IMAP",
      "Người nhận trong `Cc` nhìn thấy địa chỉ email của nhau, còn người nhận trong `Bcc` (Blind Carbon Copy) bị ẩn danh sách với những người nhận khác"
    ],
    "answer": 3,
    "explanation": "Bcc dùng khi cần bảo mật danh sách địa chỉ người nhận (ví dụ gửi thông báo cho danh sách khách hàng)."
  },
  {
    "id": "c4-40",
    "chapter": 4,
    "topic": "Email Bảo mật",
    "tag": "Lý thuyết",
    "prompt": "Ba cơ chế xác thực Email khai báo qua bản ghi `DNS TXT` nhằm chống giả mạo tên miền gửi thư và spam gồm những gì?",
    "options": [
      "SPF (liệt kê IP được phép gửi), DKIM (ký số nội dung) và DMARC (chính sách xử lý khi SPF/DKIM sai)",
      "STP, RSTP và PVST+",
      "TCP, UDP và ICMP",
      "NAT, PAT và CGNAT"
    ],
    "answer": 0,
    "explanation": "Bộ ba chống giả mạo Email trên DNS TXT: SPF + DKIM + DMARC."
  },
  {
    "id": "c4-41",
    "chapter": 4,
    "topic": "DHCP",
    "tag": "Lý thuyết",
    "prompt": "Trên Windows Server DHCP, thời hạn thuê địa chỉ IP (Lease Duration) mặc định cho một Scope mạng có dây thông thường là bao lâu?",
    "options": [
      "30 ngày",
      "8 ngày",
      "1 giờ",
      "24 giờ"
    ],
    "answer": 1,
    "explanation": "Mặc định Scope trên Windows Server DHCP có Lease Time là 8 ngày (có thể giảm xuống vài giờ cho mạng Wi-Fi công cộng có nhiều khách vãng lai)."
  },
  {
    "id": "c4-42",
    "chapter": 4,
    "topic": "Web HTTP/HTTPS",
    "tag": "Lý thuyết",
    "prompt": "Mã trạng thái HTTP `304 Not Modified` mang ý nghĩa gì trong quá trình duyệt Web?",
    "options": [
      "Máy chủ bị lỗi quá tải",
      "Client chưa đăng nhập",
      "Tài nguyên trên Server không thay đổi so với bản lưu tạm, trình duyệt có thể tái sử dụng ngay dữ liệu trong bộ nhớ đệm (Cache) mà không cần tải lại",
      "Trang web bị xóa vĩnh viễn"
    ],
    "answer": 2,
    "explanation": "304 Not Modified giúp tiết kiệm đáng kể băng thông và tăng tốc độ tải trang bằng cách xác nhận bản Cache trên trình duyệt vẫn còn mới."
  },
  {
    "id": "c4-43",
    "chapter": 4,
    "topic": "DNS",
    "tag": "Lý thuyết",
    "prompt": "Bản ghi DNS nào dùng để ánh xạ tên miền sang địa chỉ IPv6 (128-bit)?",
    "options": [
      "PTR",
      "AAAA",
      "A",
      "CNAME"
    ],
    "answer": 1,
    "explanation": "Bản ghi `A` trỏ tên miền sang IPv4 (32-bit); `AAAA` (Quad-A) trỏ tên miền sang IPv6 (128-bit = 4 × 32 bit)."
  },
  {
    "id": "c4-44",
    "chapter": 4,
    "topic": "DNS",
    "tag": "Lý thuyết",
    "prompt": "Hai giao thức mã hóa truy vấn DNS là **DoT (DNS over TLS)** và **DoH (DNS over HTTPS)** lần lượt sử dụng cổng TCP mặc định nào?",
    "options": [
      "UDP 67 và UDP 68",
      "TCP 53 và UDP 53",
      "TCP 853 và TCP 443",
      "TCP 22 và TCP 80"
    ],
    "answer": 2,
    "explanation": "DoT bọc truy vấn DNS trong kết nối TLS trên cổng TCP 853; DoH gửi truy vấn DNS qua HTTPS chuẩn trên cổng TCP 443 để chống nghe lén và chặn lọc."
  },
  {
    "id": "c4-45",
    "chapter": 4,
    "topic": "Chi tiết gói DHCP",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Hai đặc điểm nào sau đây **ĐÚNG** về bản tin **`DHCPDISCOVER`** do máy trạm gửi đi khi mới kết nối mạng?",
    "options": [
      "Dùng giao thức TCP và MAC đích là MAC của DHCP Server",
      "Dùng giao thức UDP (tầng Transport) và MAC đích tầng 2 là Broadcast FF-FF-FF-FF-FF-FF (MAC nguồn là của Client)",
      "Không sử dụng địa chỉ tầng 2 và gửi Unicast thẳng tới IP DHCP Server",
      "MAC nguồn là của DHCP Server và IP đích là 127.0.0.1"
    ],
    "answer": 1,
    "explanation": "Khi mới bật máy, Client chưa có IP và chưa biết DHCP Server ở đâu → `DHCPDISCOVER` chạy trên **UDP (đích cổng 67)**, **MAC nguồn = MAC Client**, **MAC đích = `FF-FF-FF-FF-FF-FF`** (Broadcast L2)."
  },
  {
    "id": "c4-46",
    "chapter": 4,
    "topic": "Chi tiết gói DHCPOFFER & Port",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "DHCP Server lắng nghe yêu cầu từ Client ở cổng nào, trả lời về Client ở cổng nào, và **MAC nguồn trong bản tin `DHCPOFFER`** là của thiết bị nào?",
    "options": [
      "Lắng nghe TCP/67 · trả lời TCP/68 · MAC nguồn là của Client",
      "Lắng nghe UDP/67 · trả lời UDP/68 · MAC nguồn là của DHCP Server",
      "Lắng nghe UDP/68 · trả lời UDP/67 · MAC nguồn là của DHCP Server",
      "Lắng nghe UDP/53 · trả lời UDP/68 · MAC nguồn là của Router"
    ],
    "answer": 1,
    "explanation": "Nhớ rõ chiều cổng DHCP: **Server lắng nghe ở `UDP/67`** và **trả lời tới Client ở `UDP/68`**. Vì `DHCPOFFER` do Server phát ra nên **MAC nguồn = MAC DHCP Server**."
  },
  {
    "id": "c4-47",
    "chapter": 4,
    "topic": "Tham số Scope DHCP",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Khi cấu hình Scope cấp phát IP trên **DHCP Server**, cặp thông số nào sau đây là **tham số tùy chọn (Scope Options)** chứ không phải tham số bắt buộc tối thiểu của dải địa chỉ?",
    "options": [
      "IP Address và Subnet Mask",
      "Default Gateway và DNS Server",
      "Địa chỉ MAC và IP Address",
      "Subnet Mask và Lease Time"
    ],
    "answer": 1,
    "explanation": "**IP Address & Subnet Mask** là bắt buộc để thiết lập dải cấp phát (Scope); còn **Default Gateway (Option 003)** và **DNS Server (Option 006)** là các **tham số tùy chọn** (nhưng rất cần thiết để máy đi ra Internet và phân giải tên miền!)."
  },
  {
    "id": "c4-48",
    "chapter": 4,
    "topic": "Sự cố truy cập Web",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Một người dùng mở trình duyệt truy cập **`http://www.cisco.com/`** nhưng không thành công (dù vẫn ping được IP nội bộ trong LAN). **Hai thông số cấu hình** nào trên máy tính cần phải thiết lập đúng để truy cập được?",
    "options": [
      "Source Port và Destination Port",
      "Source MAC và Destination MAC",
      "Default Gateway và DNS Server",
      "Tên Workgroup và MAC của Switch"
    ],
    "answer": 2,
    "explanation": "Muốn ra mạng ngoài (Internet) bắt buộc phải có **Default Gateway**; muốn truy cập bằng tên miền `www.cisco.com` bắt buộc phải có **DNS Server** để phân giải tên sang IP."
  },
  {
    "id": "c4-49",
    "chapter": 4,
    "topic": "DNS Forward & Reverse Zone",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Trong dịch vụ **DNS**, vùng **Forward Lookup Zone** (phân giải thuận) và vùng **Reverse Lookup Zone** (phân giải ngược) gắn liền với hai loại bản ghi nào tương ứng?",
    "options": [
      "Forward → PTR · Reverse → A",
      "Forward → A (Tên miền → IP) · Reverse → PTR (IP → Tên miền)",
      "Forward → MX · Reverse → SOA",
      "Forward → CNAME · Reverse → NS"
    ],
    "answer": 1,
    "explanation": "**Forward Lookup Zone** chứa bản ghi **`A` / `AAAA`** (tên miền → IP); **Reverse Lookup Zone** chứa bản ghi **`PTR`** (IP → tên miền)."
  },
  {
    "id": "c4-50",
    "chapter": 4,
    "topic": "DNS UDP vs TCP",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Giao thức **DNS** sử dụng giao vận và cổng nào cho **truy vấn trực tiếp** thông thường, và dùng giao vận/cổng nào cho **chuyển tiếp vùng (Zone Transfer)**?",
    "options": [
      "Truy vấn trực tiếp: TCP/53 · Zone Transfer: UDP/53",
      "Truy vấn trực tiếp: UDP/53 · Zone Transfer: TCP/53",
      "Cả hai đều chỉ dùng UDP/53",
      "Truy vấn trực tiếp: UDP/67 · Zone Transfer: TCP/68"
    ],
    "answer": 1,
    "explanation": "DNS dùng **cả UDP và TCP trên cổng 53**: **`UDP/53`** cho truy vấn tên miền nhanh, còn **`TCP/53`** cho **Zone Transfer** (đồng bộ dữ liệu vùng lớn cần độ tin cậy cao giữa Primary & Secondary DNS)."
  },
  {
    "id": "c4-51",
    "chapter": 4,
    "topic": "HTTP Methods",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Trong giao thức **HTTP**, phương thức nào được dùng khi Client muốn **kiểm tra một đối tượng có tồn tại trên Server hay không** (chỉ nhận phần Header, không tải nội dung Body), và phương thức nào dùng để **gửi dữ liệu lên Server xử lý**?",
    "options": [
      "GET (kiểm tra tồn tại) và DELETE (gửi xử lý)",
      "HEAD (kiểm tra tồn tại / chỉ lấy Header) và POST (gửi thông tin lên Server xử lý)",
      "PUT (kiểm tra tồn tại) và OPTION (gửi xử lý)",
      "PUSH và INPUT"
    ],
    "answer": 1,
    "explanation": "**`HEAD`** giống `GET` nhưng chỉ yêu cầu Header (dùng kiểm tra tài nguyên tồn tại, kích thước, ngày cập nhật mà không tốn băng thông tải body); **`POST`** gửi dữ liệu form/payload lên Server xử lý; **`PUT`** tải/cập nhật tài nguyên."
  },
  {
    "id": "c4-52",
    "chapter": 4,
    "topic": "FTP Active vs Passive",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "So sánh cơ chế truyền dữ liệu của **FTP Active** và **FTP Passive** sau khi Server xác nhận yêu cầu gửi từ cổng `N` của Client:",
    "options": [
      "FTP Active: Server dùng cổng 21 truyền dữ liệu · FTP Passive: Server dùng cổng 20",
      "FTP Active: Server dùng cổng TCP 20 mở kênh truyền dữ liệu về Client · FTP Passive: Client mở cổng N+1 chủ động kết nối tới cổng động của Server",
      "Cả Active và Passive đều dùng UDP cổng 69",
      "FTP Active: Client mở cổng 20 · FTP Passive: Server mở cổng 21"
    ],
    "answer": 1,
    "explanation": "FTP dùng **TCP/21** cho kênh chỉ thị (Control) và **TCP/20** cho kênh dữ liệu ở chế độ **Active** (Server chủ động gọi ngược từ port 20). Ở chế độ **Passive**, Client mở cổng `N+1` chủ động kết nối ra Server nên vượt NAT/Firewall dễ dàng! *(Lưu ý: 1 câu đề cũ trên Studocu ghi nhầm FTP Active truyền data bằng cổng 21 là SAI — chuẩn RFC 959 là cổng 20!)*"
  },
  {
    "id": "c4-53",
    "chapter": 4,
    "topic": "Phân loại TCP vs UDP",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Nhóm dịch vụ tầng Application nào sau đây chạy hoàn toàn trên nền **TCP**, và nhóm nào chạy trên nền **UDP**?",
    "options": [
      "TCP: DHCP, SNMP, TFTP · UDP: HTTP, FTP, SMTP",
      "TCP: HTTP, FTP, SMTP · UDP: DHCP, SNMP, TFTP",
      "TCP: TFTP, DNS truy vấn, VoIP · UDP: HTTPS, SSH, Telnet",
      "TCP: SNMP, DHCP, SMTP · UDP: HTTP, FTP, POP3"
    ],
    "answer": 1,
    "explanation": "**TCP** (cần tin cậy tuyệt đối): **HTTP (80), HTTPS (443), FTP (21/20), SMTP (25), POP3 (110), IMAP (143), SSH (22), Telnet (23)**. **UDP** (nhẹ, nhanh): **DHCP (67/68), SNMP (161/162), TFTP (69), VoIP, Video stream, DNS truy vấn thường (53)**."
  },
  {
    "id": "c5-01",
    "chapter": 5,
    "topic": "Workgroup vs Domain",
    "tag": "Lý thuyết",
    "prompt": "Trong mô hình mạng ngang hàng Workgroup (Peer-to-Peer) trên Windows, cơ sở dữ liệu tài khoản người dùng cục bộ được lưu ở đâu và dùng giao thức xác thực chính nào?",
    "options": [
      "Lưu tập trung trong NTDS.dit · xác thực Kerberos",
      "Lưu trong BIOS · xác thực LDAP",
      "Lưu phân tán trên từng máy trong tệp SAM (`%SystemRoot%\\System32\\config\\SAM`) · xác thực NTLM",
      "Lưu trên DNS Server · xác thực DHCP"
    ],
    "answer": 2,
    "explanation": "Workgroup không có máy chủ trung tâm: mỗi máy tự giữ bảng tài khoản SAM riêng và xác thực cục bộ bằng NTLM (chỉ phù hợp < 10–20 máy)."
  },
  {
    "id": "c5-02",
    "chapter": 5,
    "topic": "Workgroup vs Domain",
    "tag": "Tính toán",
    "prompt": "Một doanh nghiệp có 150 nhân viên, mỗi người dùng 1 máy tính cá nhân và cần truy cập thêm 5 máy tính chia sẻ tài nguyên chung. Nếu quản lý bằng Workgroup thì phải tạo tổng cộng bao nhiêu tài khoản cục bộ?",
    "options": [
      "750 tài khoản",
      "150 tài khoản",
      "155 tài khoản",
      "900 tài khoản"
    ],
    "answer": 3,
    "explanation": "Bài toán trong slide Chương 5: Mỗi nhân viên cần 1 tài khoản trên máy riêng + 5 tài khoản trên 5 máy dùng chung = 6 tài khoản/người → 150 × 6 = 900 tài khoản! Với Domain chỉ cần 150 tài khoản."
  },
  {
    "id": "c5-03",
    "chapter": 5,
    "topic": "Workgroup vs Domain",
    "tag": "Lệnh CLI",
    "prompt": "Trong quản trị Windows Workgroup, bộ công cụ nào tương ứng với: mở cửa sổ đổi tên máy/Workgroup, quản lý User/Group cục bộ, và ánh xạ ổ đĩa mạng `Z:` tới thư mục chia sẻ `\\\\PC02\\Data`?",
    "options": [
      "`ping` · `tracert` · `arp -a`",
      "`rsop.msc` · `nslookup` · `ipconfig /renew`",
      "`dsa.msc` · `gpmc.msc` · `gpupdate /force`",
      "`sysdm.cpl` · `lusrmgr.msc` · `net use Z: \\\\PC02\\Data`"
    ],
    "answer": 3,
    "explanation": "`sysdm.cpl` (System Properties), `lusrmgr.msc` (Local Users and Groups), `gpedit.msc`/`secpol.msc` (chính sách cục bộ), `net use` (gắn ổ mạng)."
  },
  {
    "id": "c5-04",
    "chapter": 5,
    "topic": "Workgroup vs Domain",
    "tag": "Tình huống",
    "prompt": "Một nhân viên mới mua laptop cài sẵn **Windows 11 Home** và mang đến công ty yêu cầu IT gia nhập (Join) vào hệ thống Active Directory Domain. Kết quả là gì?",
    "options": [
      "Không thể gia nhập Domain vì phiên bản Windows Home không hỗ trợ tính năng Domain Join (cần nâng cấp lên Pro / Enterprise / Education)",
      "Gia nhập bình thường bằng tài khoản Administrator",
      "Gia nhập được nếu trỏ DNS về 8.8.8.8",
      "Gia nhập được nếu tắt tường lửa Windows"
    ],
    "answer": 0,
    "explanation": "Windows Home chỉ hỗ trợ Workgroup (không có tính năng Join Active Directory Domain và không có `gpedit.msc`)."
  },
  {
    "id": "c5-05",
    "chapter": 5,
    "topic": "Active Directory",
    "tag": "Lý thuyết",
    "prompt": "Toàn bộ cơ sở dữ liệu thư mục của Active Directory Domain Services (AD DS) trên Domain Controller được lưu trữ trong tệp nào?",
    "options": [
      "`vlan.dat` trong Flash",
      "`SAM` trong `System32\\config`",
      "`NTDS.dit` trong `C:\\Windows\\NTDS`",
      "`hosts` trong `drivers\\etc`"
    ],
    "answer": 2,
    "explanation": "`NTDS.dit` (New Technology Directory Services – Directory Information Tree) là tệp CSDL trung tâm của AD DS; nên có ít nhất 2 DC chạy Multi-Master Replication."
  },
  {
    "id": "c5-06",
    "chapter": 5,
    "topic": "Active Directory",
    "tag": "Lý thuyết",
    "prompt": "Active Directory sử dụng giao thức nào (và cổng chuẩn / bảo mật nào) để truy vấn và quản lý các đối tượng trong thư mục theo tên phân biệt DN (Distinguished Name)?",
    "options": [
      "FTP (21 / 20)",
      "HTTP (80 / 443)",
      "SNMP (161 / 162)",
      "LDAP (TCP/UDP 389) và LDAPS (636)"
    ],
    "answer": 3,
    "explanation": "LDAP (Lightweight Directory Access Protocol) dùng cổng 389 (LDAPS bảo mật cổng 636), định danh đối tượng dạng `CN=An,OU=KeToan,DC=abc,DC=local`."
  },
  {
    "id": "c5-07",
    "chapter": 5,
    "topic": "Active Directory & DNS",
    "tag": "Tình huống",
    "prompt": "Một máy Windows 11 Pro ping thành công đến địa chỉ IP của Domain Controller (192.168.1.10), nhưng khi bấm Join Domain `congty.local` thì báo không tìm thấy Domain Controller. Nguyên nhân phổ biến nhất là gì?",
    "options": [
      "Router chưa bật giao thức RIPv2",
      "Máy trạm chưa cài Microsoft Office",
      "Cáp mạng bị đứt",
      "Máy trạm đang trỏ DNS Server ra Internet (ví dụ `8.8.8.8`) thay vì trỏ về DNS nội bộ / DC nên không phân giải được bản ghi `SRV` của AD"
    ],
    "answer": 3,
    "explanation": "AD phụ thuộc tuyệt đối vào DNS nội bộ (bản ghi `_ldap._tcp.dc._msdcs.<domain>` kiểu SRV). Trỏ DNS về 8.8.8.8 là lỗi kinh điển nhất khi join Domain."
  },
  {
    "id": "c5-08",
    "chapter": 5,
    "topic": "Active Directory & DNS",
    "tag": "Lý thuyết",
    "prompt": "Loại bản ghi DNS đặc thù nào giúp máy trạm tự động định vị được Domain Controller (dịch vụ LDAP, Kerberos) trong Active Directory?",
    "options": [
      "Bản ghi CNAME",
      "Bản ghi SRV (Service Locator)",
      "Bản ghi MX",
      "Bản ghi PTR"
    ],
    "answer": 1,
    "explanation": "DNS nội bộ của AD lưu hàng loạt bản ghi SRV (như `_ldap._tcp`, `_kerberos._tcp`) chỉ rõ tên máy chủ và cổng cung cấp dịch vụ DC."
  },
  {
    "id": "c5-09",
    "chapter": 5,
    "topic": "Kerberos SSO",
    "tag": "Lý thuyết",
    "prompt": "Trong cơ chế xác thực Kerberos của Active Directory, khi người dùng đăng nhập lần đầu thành công, KDC cấp loại vé nào để máy trạm xin tiếp vé truy cập dịch vụ (Service Ticket) mà không cần gõ lại mật khẩu (Single Sign-On)?",
    "options": [
      "SSL Certificate",
      "BPDU",
      "DHCP Lease",
      "TGT (Ticket Granting Ticket)"
    ],
    "answer": 3,
    "explanation": "Kerberos KDC (trên DC) cấp TGT trước; sau đó mỗi lần người dùng mở File Server hay Print Server, máy tự dùng TGT đổi lấy Service Ticket (TGS) tạo trải nghiệm SSO."
  },
  {
    "id": "c5-10",
    "chapter": 5,
    "topic": "Kerberos SSO",
    "tag": "Tình huống",
    "prompt": "Một máy trạm trong Domain có đồng hồ hệ thống chạy lệch 15 phút so với Domain Controller. Sự cố nào có thể xảy ra do yêu cầu của giao thức Kerberos?",
    "options": [
      "Card mạng bị chuyển về 10 Mbps",
      "Xác thực Kerberos thất bại (báo lỗi lệch thời gian) vì Kerberos mặc định chỉ cho phép sai lệch đồng hồ tối đa 5 phút để chống tấn công phát lại (Replay Attack)",
      "GPO tự động chuyển thành Preferences",
      "Máy tính bị xóa khỏi nhóm Workgroup"
    ],
    "answer": 1,
    "explanation": "Kerberos gắn dấu thời gian vào vé; chênh lệch vượt quá 5 phút sẽ bị từ chối. Đây là lý do vai trò FSMO **PDC Emulator** chịu trách nhiệm đồng bộ giờ toàn Domain."
  },
  {
    "id": "c5-11",
    "chapter": 5,
    "topic": "Cấu trúc Logic AD",
    "tag": "Lý thuyết",
    "prompt": "Trong cấu trúc Logic của Active Directory, cấp nào là **ranh giới bảo mật cao nhất (Security Boundary)**, nơi mọi Domain bên trong dùng chung một Schema, Configuration và Global Catalog?",
    "options": [
      "OU (Organizational Unit)",
      "Forest (Rừng)",
      "Tree",
      "Domain"
    ],
    "answer": 1,
    "explanation": "Forest là cấp cao nhất và là Security Boundary của AD; mọi Domain trong cùng Forest chia sẻ chung Schema, Configuration và Global Catalog."
  },
  {
    "id": "c5-12",
    "chapter": 5,
    "topic": "Cấu trúc Logic AD",
    "tag": "Lý thuyết",
    "prompt": "Quan hệ tin cậy (Trust) được thiết lập TỰ ĐỘNG giữa các Domain nằm trong cùng một Forest có tính chất gì?",
    "options": [
      "Chỉ có tác dụng trong 8 ngày",
      "2 chiều và có tính bắc cầu (Two-way Transitive Trust)",
      "1 chiều, không bắc cầu",
      "Phải cấu hình thủ công từng cặp mới giao tiếp được"
    ],
    "answer": 1,
    "explanation": "Trong cùng Forest, mọi Domain tự động tin cậy nhau 2 chiều và bắc cầu (A tin B, B tin C ⇒ A tin C)."
  },
  {
    "id": "c5-13",
    "chapter": 5,
    "topic": "Cấu trúc Logic AD",
    "tag": "Lý thuyết",
    "prompt": "Sự khác biệt giữa một Tree (Cây) và một Forest (Rừng) có nhiều Tree trong Active Directory là gì?",
    "options": [
      "Các Tree khác nhau trong cùng Forest không có Trust với nhau",
      "Các Domain trong cùng một Tree chia sẻ không gian tên DNS liên tục (VD `abc.local` và `hn.abc.local`), còn các Tree khác nhau trong cùng Forest có không gian tên DNS rời rạc (VD `abc.local` và `xyz.local`)",
      "Tree là cấu trúc vật lý còn Forest là cấu trúc logic",
      "Tree không thể chứa OU"
    ],
    "answer": 1,
    "explanation": "Tree = chuỗi Domain chung hậu tố DNS liên tục; Forest = 1 hoặc nhiều Tree khác tên DNS nhưng chung Schema, GC và có Trust 2 chiều bắc cầu."
  },
  {
    "id": "c5-14",
    "chapter": 5,
    "topic": "Cấu trúc Logic AD",
    "tag": "Lý thuyết",
    "prompt": "Đơn vị logic nhỏ nhất bên trong một Domain dùng để nhóm đối tượng theo phòng ban, ủy quyền quản trị (Delegation of Control) và liên kết chính sách nhóm GPO là gì?",
    "options": [
      "Container mặc định `Users`",
      "Global Catalog",
      "Site",
      "OU (Organizational Unit)"
    ],
    "answer": 3,
    "explanation": "OU là đơn vị cơ bản để phân cấp quản trị, ủy quyền và gắn GPO. Lưu ý các thư mục mặc định `Users` và `Computers` chỉ là Container chứ không phải OU!"
  },
  {
    "id": "c5-15",
    "chapter": 5,
    "topic": "Cấu trúc Vật lý AD",
    "tag": "Lý thuyết",
    "prompt": "Hai nhiệm vụ quan trọng nhất của máy chủ Global Catalog (GC) trong Active Directory là gì?",
    "options": [
      "Cấp phát IP động và định tuyến OSPF",
      "Lưu trữ bản ghi DHCP và File Web",
      "Hỗ trợ tìm kiếm nhanh mọi đối tượng trên toàn Forest và kiểm tra thành viên nhóm Universal Group trong quá trình đăng nhập",
      "Thay thế hoàn toàn vai trò của DNS Server"
    ],
    "answer": 2,
    "explanation": "GC lưu bản sao đầy đủ của Domain mình và bản sao rút gọn (các thuộc tính hay tìm) của mọi Domain khác trong Forest; DC đầu tiên mặc định là GC."
  },
  {
    "id": "c5-16",
    "chapter": 5,
    "topic": "Cấu trúc Vật lý AD",
    "tag": "Lý thuyết",
    "prompt": "Trong Active Directory, đối tượng vật lý **Site** được định nghĩa là gì và có tác dụng gì?",
    "options": [
      "Là một trang web nội bộ trên IIS",
      "Là tên gọi khác của một Domain con",
      "Là bắt buộc 1 Domain chỉ được nằm trong duy nhất 1 Site",
      "Là tập hợp một hoặc nhiều subnet kết nối tốc độ cao (LAN), dùng để hướng client xác thực với DC gần nhất và tối ưu hóa lịch sao chép qua đường WAN chậm"
    ],
    "answer": 3,
    "explanation": "Site là khái niệm vật lý độc lập với cấu trúc logic Domain: giúp giảm lưu lượng đăng nhập và kiểm soát lịch replication qua các liên kết WAN."
  },
  {
    "id": "c5-17",
    "chapter": 5,
    "topic": "5 vai trò FSMO",
    "tag": "Lý thuyết",
    "prompt": "Trong 5 vai trò FSMO của Active Directory, HAI vai trò nào có phạm vi toàn Forest (duy nhất 1 DC nắm giữ trong cả Forest)?",
    "options": [
      "RID Master và PDC Emulator",
      "Schema Master và Domain Naming Master",
      "PDC Emulator và Infrastructure Master",
      "Schema Master và RID Master"
    ],
    "answer": 1,
    "explanation": "2 vai trò cấp Forest: Schema Master & Domain Naming Master. 3 vai trò cấp Domain (mỗi Domain có 1 bộ riêng): RID Master, PDC Emulator và Infrastructure Master."
  },
  {
    "id": "c5-18",
    "chapter": 5,
    "topic": "5 vai trò FSMO",
    "tag": "Lý thuyết",
    "prompt": "Vai trò FSMO nào chịu trách nhiệm đồng bộ thời gian chuẩn toàn Domain và ưu tiên xử lý đổi mật khẩu / khóa tài khoản?",
    "options": [
      "PDC Emulator",
      "RID Master",
      "Schema Master",
      "Domain Naming Master"
    ],
    "answer": 0,
    "explanation": "PDC Emulator giữ vai trò đồng bộ giờ (tránh lỗi Kerberos 5 phút), ưu tiên cập nhật đổi mật khẩu và khóa tài khoản (Account Lockout), xử lý chính sách GPO mặc định."
  },
  {
    "id": "c5-19",
    "chapter": 5,
    "topic": "5 vai trò FSMO",
    "tag": "Lý thuyết",
    "prompt": "Vai trò FSMO nào cấp phát các khối mã định danh tương đối (RID pool) cho các DC trong Domain nhằm đảm bảo mọi User/Group mới tạo đều có SID duy nhất không trùng lặp?",
    "options": [
      "RID Master",
      "Infrastructure Master",
      "Global Catalog",
      "Domain Naming Master"
    ],
    "answer": 0,
    "explanation": "SID của đối tượng = Domain SID + RID. RID Master cấp từng khối RID riêng cho mỗi DC để tránh hai DC tạo ra hai đối tượng trùng SID."
  },
  {
    "id": "c5-20",
    "chapter": 5,
    "topic": "5 vai trò FSMO",
    "tag": "Lệnh CLI",
    "prompt": "Lệnh dòng lệnh nào trên Windows Server dùng để kiểm tra nhanh máy chủ DC nào đang nắm giữ 5 vai trò FSMO?",
    "options": [
      "nslookup fsmo",
      "netdom query fsmo",
      "gpresult /fsmo",
      "ipconfig /fsmo"
    ],
    "answer": 1,
    "explanation": "`netdom query fsmo` liệt kê ngay DC đang giữ cả 5 vai trò: Schema, Domain Naming, PDC, RID và Infrastructure Master."
  },
  {
    "id": "c5-21",
    "chapter": 5,
    "topic": "User & Group AD",
    "tag": "Lý thuyết",
    "prompt": "Tài khoản Built-in đặc biệt nào trong Active Directory làm tài khoản dịch vụ cốt lõi mã hóa vé của Kerberos, luôn ở trạng thái Disabled và không thể xóa?",
    "options": [
      "Administrator",
      "Guest",
      "krbtgt",
      "IUSR"
    ],
    "answer": 2,
    "explanation": "`krbtgt` (Kerberos Ticket Granting Ticket) là tài khoản đặc biệt của KDC dùng để ký và mã hóa mọi vé TGT trong Domain."
  },
  {
    "id": "c5-22",
    "chapter": 5,
    "topic": "User & Group AD",
    "tag": "Lý thuyết",
    "prompt": "Sự khác biệt giữa **Security Group** và **Distribution Group** trong Active Directory là gì?",
    "options": [
      "Security Group có SID và dùng được để cấp quyền tài nguyên (NTFS/Share/GPO), còn Distribution Group không có SID và CHỈ dùng cho danh sách gửi Email",
      "Distribution Group dùng để cấp quyền NTFS, Security Group chỉ dùng gửi Email",
      "Distribution Group chỉ tồn tại trong Workgroup",
      "Hai loại nhóm hoàn toàn giống nhau"
    ],
    "answer": 0,
    "explanation": "Distribution Group không mang định danh bảo mật (SID) nên không bao giờ dùng để phân quyền tệp/thư mục hay lọc GPO."
  },
  {
    "id": "c5-23",
    "chapter": 5,
    "topic": "User & Group AD",
    "tag": "Lý thuyết",
    "prompt": "Theo chiến lược phân quyền chuẩn **AGDLP** của Microsoft trong một Domain, thứ tự lồng nhóm và gán quyền đúng là gì?",
    "options": [
      "Permission → Account → Global → Domain Local",
      "Account → Domain Local → Global → Permission",
      "Account → Distribution Group → Permission",
      "Account (User) → Global Group (vai trò/phòng ban) → Domain Local Group (quyền trên tài nguyên) → Permission"
    ],
    "answer": 3,
    "explanation": "AGDLP: Đưa User (A) vào Global Group (G – ai là ai), đưa Global Group vào Domain Local Group (DL – quyền gì trên tài nguyên nào), rồi cấp quyền (P) cho nhóm DL."
  },
  {
    "id": "c5-24",
    "chapter": 5,
    "topic": "Phân quyền Share ∩ NTFS",
    "tag": "Tình huống",
    "prompt": "Thư mục `D:\\BaoCao` được chia sẻ với quyền **Share = Read** cho nhóm `Everyone`, còn quyền **NTFS = Full Control** cho nhóm `GG_KeToan`. Khi user thuộc `GG_KeToan` truy cập qua mạng `\\\\Server\\BaoCao`, quyền thực tế là gì?",
    "options": [
      "Full Control",
      "Không truy cập được (Deny)",
      "Read (vì khi truy cập qua mạng, hệ thống lấy GIAO / quyền chặt hơn giữa Share và NTFS)",
      "Change (Modify)"
    ],
    "answer": 2,
    "explanation": "Quy tắc vàng Share ∩ NTFS: Truy cập qua mạng phải đi qua cả 2 lớp cửa Share và NTFS → quyền hiệu lực là quyền CHẶT HƠN (Read ∩ Full Control = Read)."
  },
  {
    "id": "c5-25",
    "chapter": 5,
    "topic": "Phân quyền Share ∩ NTFS",
    "tag": "Tình huống",
    "prompt": "Tiếp tục tình huống trên (`Share = Read`, `NTFS = Full Control`), nếu nhân viên `GG_KeToan` ngồi đăng nhập **trực tiếp tại bàn phím máy chủ** và mở `D:\\BaoCao`, quyền thực tế của họ là gì?",
    "options": [
      "Read",
      "Không mở được",
      "Full Control (vì quyền Share chỉ áp dụng khi truy cập qua mạng, không áp dụng khi truy cập cục bộ)",
      "Write only"
    ],
    "answer": 2,
    "explanation": "Quyền Share chỉ kiểm soát kết nối mạng (`\\\\Server\\...`). Ngồi trực tiếp tại máy thì chỉ áp dụng quyền NTFS → Full Control."
  },
  {
    "id": "c5-26",
    "chapter": 5,
    "topic": "Phân quyền Share ∩ NTFS",
    "tag": "Tình huống",
    "prompt": "User `An` đồng thời thuộc 2 nhóm: `GG_NhanVien` (được cấp **NTFS Read**) và `GG_TruongPhong` (được cấp **NTFS Modify**). Quyền Share là **Full Control**. Khi `An` truy cập qua mạng, quyền thực tế của `An` là gì?",
    "options": [
      "Deny",
      "Full Control",
      "Read",
      "Modify (trong NTFS các quyền Allow giữa nhiều nhóm được CỘNG DỒN, rồi lấy giao với Share Full Control)"
    ],
    "answer": 3,
    "explanation": "Trong cùng hệ thống quyền NTFS, các quyền Allow của nhiều nhóm được cộng dồn: `Read + Modify = Modify`. Sau đó giao với `Share Full Control` → kết quả `Modify`."
  },
  {
    "id": "c5-27",
    "chapter": 5,
    "topic": "Phân quyền Share ∩ NTFS",
    "tag": "Tình huống",
    "prompt": "User `Binh` thuộc nhóm `GG_Dev` (NTFS **Full Control**) nhưng đồng thời nằm trong nhóm `GG_ThucTap` bị gán **NTFS Explicit Deny Write** trên cùng thư mục (Share = Full Control). Khi `Binh` cố gắng sửa tệp trong thư mục đó thì sao?",
    "options": [
      "Bị TỪ CHỐI ghi/sửa vì nguyên tắc **Explicit Deny luôn thắng mọi quyền Allow**",
      "Sửa được nếu chạy `gpupdate /force`",
      "Vẫn sửa được vì Full Control lớn hơn Write",
      "Sửa được nếu truy cập qua mạng"
    ],
    "answer": 0,
    "explanation": "Nguyên tắc bất biến của phân quyền Windows: Trong mọi phép tính quyền, **Explicit Deny (Cấm tường minh)** luôn ưu tiên cao nhất và ghi đè toàn bộ quyền Allow."
  },
  {
    "id": "c5-28",
    "chapter": 5,
    "topic": "Ủy quyền & PowerShell",
    "tag": "Lý thuyết",
    "prompt": "Quản trị viên hệ thống muốn trao quyền cho nhân viên IT Helpdesk chỉ được phép đặt lại mật khẩu (Reset Password) cho riêng nhân viên trong `OU=Sales` mà không có quyền Domain Admin. Cần dùng tính năng gì?",
    "options": [
      "Delegation of Control (Ủy quyền quản trị) trên `OU=Sales` trong `dsa.msc`",
      "Chuyển Helpdesk vào nhóm Domain Admins",
      "Cấp quyền Share Full Control cho ổ C: của DC",
      "Chạy `net share` trên máy Helpdesk"
    ],
    "answer": 0,
    "explanation": "Delegation of Control trên OU cho phép phân quyền quản trị tinh gọn theo nguyên tắc đặc quyền tối thiểu (Least Privilege)."
  },
  {
    "id": "c5-29",
    "chapter": 5,
    "topic": "Ủy quyền & PowerShell",
    "tag": "Lệnh CLI",
    "prompt": "Bộ lệnh PowerShell Active Directory nào dùng để tạo mới OU, tạo mới User và vô hiệu hóa (tạm khóa) một tài khoản nhân viên nghỉ việc?",
    "options": [
      "`ipconfig`, `gpresult`, `netdom`",
      "`mkdir`, `net user /add`, `shutdown /s`",
      "`New-ADOrganizationalUnit`, `New-ADUser`, `Disable-ADAccount`",
      "`Create-OU`, `Add-User`, `Drop-Account`"
    ],
    "answer": 2,
    "explanation": "Các cmdlet chuẩn của module ActiveDirectory trên PowerShell: `New-ADOrganizationalUnit`, `New-ADUser`, `New-ADGroup`, `Add-ADGroupMember`, `Disable-ADAccount`."
  },
  {
    "id": "c5-30",
    "chapter": 5,
    "topic": "GPO Cơ bản",
    "tag": "Lý thuyết",
    "prompt": "Hai nhánh cấu hình chính bên trong một Group Policy Object (GPO) và thời điểm áp dụng tương ứng là gì?",
    "options": [
      "NTFS Policy và Share Policy",
      "Local Configuration và Remote Configuration",
      "Computer Configuration (áp dụng lúc máy tính khởi động) và User Configuration (áp dụng lúc người dùng đăng nhập)",
      "Inbound Rules và Outbound Rules"
    ],
    "answer": 2,
    "explanation": "Computer Configuration gắn với đối tượng Computer (có hiệu lực khi boot máy); User Configuration gắn với đối tượng User (có hiệu lực khi logon)."
  },
  {
    "id": "c5-31",
    "chapter": 5,
    "topic": "GPO Cơ bản",
    "tag": "Lý thuyết",
    "prompt": "Khác biệt giữa **Policies** và **Preferences** trong trình soạn thảo GPO là gì?",
    "options": [
      "Policies có tính bắt buộc (người dùng thường bị khóa không sửa được); Preferences mang tính cấu hình gợi ý ban đầu (người dùng vẫn có thể thay đổi lại sau)",
      "Preferences bắt buộc hơn Policies",
      "Hai mục hoàn toàn giống nhau",
      "Policies chỉ áp cho Workgroup, Preferences cho Domain"
    ],
    "answer": 0,
    "explanation": "Policies cưỡng chế tuyệt đối (VD cấm mở Control Panel, khóa USB); Preferences hay dùng cho cấu hình tiện ích như ánh xạ ổ mạng, máy in, cài đặt trình duyệt."
  },
  {
    "id": "c5-32",
    "chapter": 5,
    "topic": "GPO LSDOU",
    "tag": "Lý thuyết",
    "prompt": "Thứ tự áp dụng chính sách nhóm GPO chuẩn (LSDOU) và nguyên tắc xử lý khi có xung đột (chưa xét ngoại lệ) là gì?",
    "options": [
      "Domain → Local → Site → OU; tất cả đều bị hủy khi xung đột",
      "Site → OU → Domain → Local; ưu tiên theo thứ tự bảng chữ cái",
      "Local → Site → Domain → OU cha → OU con; chính sách áp dụng SAU sẽ GHI ĐÈ chính sách áp dụng trước",
      "OU con → OU cha → Domain → Site → Local; áp trước ghi đè áp sau"
    ],
    "answer": 2,
    "explanation": "LSDOU: Local → Site → Domain → OU cha → OU con. Áp dụng sau thắng áp dụng trước (nên GPO ở OU con mặc định ghi đè GPO ở cấp Domain)."
  },
  {
    "id": "c5-33",
    "chapter": 5,
    "topic": "GPO LSDOU",
    "tag": "Tình huống",
    "prompt": "Trong cùng một `OU=KeToan` có gắn 3 GPO theo Link Order lần lượt là 1 (`GPO_A`), 2 (`GPO_B`) và 3 (`GPO_C`). Cả ba cùng cấu hình hình nền Desktop khác nhau. Hình nền của GPO nào có hiệu lực cuối cùng?",
    "options": [
      "`GPO_C` (Link Order 3)",
      "`GPO_A` (Link Order 1 — số nhỏ nhất có độ ưu tiên cao nhất)",
      "Windows chọn ngẫu nhiên mỗi lần khởi động",
      "`GPO_B` (nằm ở giữa)"
    ],
    "answer": 1,
    "explanation": "Trong cùng 1 cấp, Link Order 1 có độ ưu tiên CAO NHẤT (Windows xử lý từ số lớn về số nhỏ để Link Order 1 được áp cuối cùng và thắng các GPO khác)."
  },
  {
    "id": "c5-34",
    "chapter": 5,
    "topic": "GPO Ngoại lệ",
    "tag": "Tình huống",
    "prompt": "Cấp Domain gắn `GPO_BaoMat` (cấm USB) và bật **Enforced (No Override)**. Dưới `OU=KinhDoanh`, quản trị viên bật **Block Inheritance** và gắn `GPO_MoUSB` (cho phép USB). Kết quả thực tế trên máy ở `OU=KinhDoanh` là gì?",
    "options": [
      "Hệ thống báo lỗi không đăng nhập được",
      "VẪN BỊ CẤM USB vì thuộc tính **Enforced (No Override)** ở cấp trên luôn vượt qua cả Block Inheritance lẫn mọi GPO ở OU con",
      "Cả hai GPO tự vô hiệu hóa nhau",
      "Được phép dùng USB vì `OU=KinhDoanh` đã bật Block Inheritance"
    ],
    "answer": 1,
    "explanation": "Quy tắc sắt của GPO: **Enforced (No Override) luôn thắng Block Inheritance** và không thể bị ghi đè bởi cấp con!"
  },
  {
    "id": "c5-35",
    "chapter": 5,
    "topic": "GPO Phạm vi & Lọc",
    "tag": "Lý thuyết",
    "prompt": "Nếu quản trị viên muốn một GPO gắn ở `OU=NhanVien` chỉ áp dụng cho riêng nhóm bảo mật `GG_ThucTap` (hoặc chỉ áp cho các máy chạy Windows 11), cần cấu hình hai cơ chế lọc nào?",
    "options": [
      "ARP Filtering và VLAN Pruning",
      "Security Filtering (lọc theo nhóm/user) và WMI Filtering (lọc theo phần cứng / phiên bản hệ điều hành)",
      "NAT Filtering và MAC Filtering",
      "Block Inheritance và Split Horizon"
    ],
    "answer": 1,
    "explanation": "Security Filtering (mặc định là `Authenticated Users`) giới hạn đối tượng nhận GPO theo nhóm/user; WMI Filtering dùng truy vấn WMI lọc theo OS, RAM, dung lượng đĩa..."
  },
  {
    "id": "c5-36",
    "chapter": 5,
    "topic": "GPO Ứng dụng",
    "tag": "Lý thuyết",
    "prompt": "Chính sách mật khẩu (Password Policy) và khóa tài khoản (Account Lockout Policy) của Domain mặc định được cấu hình ở GPO nào (và cấp nào mới có hiệu lực cho tài khoản Domain)?",
    "options": [
      "Bất kỳ OU con nào cũng được",
      "Local Policy trên từng PC",
      "Default Domain Controllers Policy ở OU Domain Controllers",
      "Default Domain Policy ở cấp Domain (cấu hình ở OU con sẽ KHÔNG có hiệu lực với mật khẩu tài khoản Domain, chỉ ảnh hưởng mật khẩu cục bộ máy trạm)"
    ],
    "answer": 3,
    "explanation": "Trong AD (khi không dùng Fine-Grained Password Policy), chính sách mật khẩu và khóa tài khoản Domain phải cấu hình trong **Default Domain Policy** ở cấp Domain."
  },
  {
    "id": "c5-37",
    "chapter": 5,
    "topic": "GPO Ứng dụng",
    "tag": "Lý thuyết",
    "prompt": "Khi triển khai cài đặt phần mềm tự động hàng loạt cho máy trạm bằng tính năng Software Installation trong GPO, gói cài đặt bắt buộc phải có định dạng tệp nào?",
    "options": [
      "`.bat`",
      "`.msi` (Windows Installer Package)",
      "`.zip`",
      "`.exe` bất kỳ"
    ],
    "answer": 1,
    "explanation": "Tính năng Software Installation tích hợp sẵn trong GPO chỉ hỗ trợ trực tiếp gói cài đặt chuẩn Windows Installer (`.msi`)."
  },
  {
    "id": "c5-38",
    "chapter": 5,
    "topic": "GPO Lệnh & Chu kỳ",
    "tag": "Lý thuyết",
    "prompt": "Chu kỳ tự động làm mới (background refresh) GPO mặc định trên máy trạm Windows trong Domain là bao lâu, và lệnh nào ép cập nhật GPO ngay lập tức?",
    "options": [
      "30 giây · lệnh `rsop /now`",
      "5 phút · lệnh `netdom refresh`",
      "24 giờ · lệnh `ipconfig /renew`",
      "90 phút ± 30 phút (60 đến 120 phút ngẫu nhiên) · lệnh `gpupdate /force`"
    ],
    "answer": 3,
    "explanation": "Máy trạm tự làm mới GPO nền mỗi 90 phút ± 30 phút (offset ngẫu nhiên tránh hàng nghìn máy dội về DC cùng lúc; riêng DC là 5 phút). Chạy `gpupdate /force` để áp ngay."
  },
  {
    "id": "c5-39",
    "chapter": 5,
    "topic": "GPO Lệnh & Kiểm tra",
    "tag": "Lệnh CLI",
    "prompt": "Để kiểm tra tập hợp chính sách GPO thực tế đang áp dụng lên máy và người dùng hiện tại (hoặc xuất ra báo cáo HTML chi tiết để gửi thầy/kiểm lỗi), ta dùng các lệnh nào?",
    "options": [
      "`nslookup -type=gpo` và `ping`",
      "`lusrmgr.msc` và `sysdm.cpl`",
      "`gpresult /r`, `gpresult /h report.html` hoặc công cụ đồ họa `rsop.msc`",
      "`show ip route` và `show vlan brief`"
    ],
    "answer": 2,
    "explanation": "`gpresult /r` tóm tắt nhanh trên CMD; `gpresult /h <file.html>` xuất báo cáo HTML đầy đủ nguồn GPO nào thắng; `rsop.msc` mở giao diện Resultant Set of Policy."
  },
  {
    "id": "c5-40",
    "chapter": 5,
    "topic": "GPO Lỗi thực tế",
    "tag": "Tình huống",
    "prompt": "Quản trị viên tạo một GPO cấu hình ở nhánh **User Configuration** (đổi hình nền & cấm Control Panel) rồi gắn vào `OU=MayTinh_PhongKeToan` (nơi chỉ chứa các đối tượng Computer, còn tài khoản User nằm ở container mặc định `Users`). Vì sao người dùng đăng nhập vào máy đó KHÔNG bị áp GPO?",
    "options": [
      "Vì máy tính đang dùng cáp Cat5e",
      "Vì hai lỗi kinh điển: (1) GPO cấu hình nhánh User nhưng lại gắn vào OU chỉ chứa Computer (không bật Loopback), và (2) container mặc định `Users` không phải OU nên cũng không gắn GPO vào đó được",
      "Vì Windows Pro không hỗ trợ GPO",
      "Vì phải chờ đủ 8 ngày Lease Time"
    ],
    "answer": 1,
    "explanation": "GPO nhánh User chỉ áp dụng khi đối tượng **User** nằm trong phạm vi OU được gắn GPO (trừ khi bật Loopback Processing). Đồng thời phải di chuyển User/Computer ra khỏi container mặc định `Users`/`Computers` vào các **OU** tự tạo."
  },
  {
    "id": "c5-41",
    "chapter": 5,
    "topic": "Workgroup vs Domain",
    "tag": "Lý thuyết",
    "prompt": "Trong các nhóm bảo mật cục bộ (Local Groups) dựng sẵn trên Windows Workgroup, nhóm nào cho phép thành viên đăng nhập từ xa qua Remote Desktop và nhóm nào cho phép sao lưu/khôi phục tệp bất chấp quyền NTFS?",
    "options": [
      "`Distribution` và `Universal`",
      "`Remote Desktop Users` và `Backup Operators`",
      "`Domain Admins` và `Enterprise Admins`",
      "`Guests` và `Everyone`"
    ],
    "answer": 1,
    "explanation": "5 nhóm cục bộ phổ biến trên Windows Workgroup gồm: Administrators, Users, Guests, Remote Desktop Users và Backup Operators."
  },
  {
    "id": "c5-42",
    "chapter": 5,
    "topic": "5 vai trò FSMO",
    "tag": "Lý thuyết",
    "prompt": "Trong một Forest Active Directory có NHIỀU Domain (và không phải mọi DC đều là Global Catalog), vì sao vai trò FSMO **Infrastructure Master** không nên đặt chung trên máy chủ Global Catalog (GC)?",
    "options": [
      "Vì Windows Server cấm cài chung GC với bất kỳ FSMO nào",
      "Vì GC đã chứa bản sao tham chiếu của mọi đối tượng trong Forest nên Infrastructure Master sẽ cho rằng không có gì cũ để cập nhật, khiến việc cập nhật tham chiếu liên Domain bị bỏ sót",
      "Vì Infrastructure Master chỉ chạy trên Windows Home",
      "Vì GC không có ổ cứng đủ lớn"
    ],
    "answer": 1,
    "explanation": "Nếu Forest có nhiều Domain và không phải tất cả DC đều là GC, đặt Infrastructure Master chung với GC sẽ làm vô hiệu hóa tiến trình quét cập nhật tham chiếu đối tượng giữa các Domain."
  },
  {
    "id": "c5-43",
    "chapter": 5,
    "topic": "Kiến trúc Logic vs Vật lý AD",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Trong Active Directory, thành phần nào sau đây **KHÔNG thuộc kiến trúc Logic** mà thuộc **kiến trúc Vật lý**?",
    "options": [
      "Organizational Unit (OU) và Object",
      "Domain và Domain Tree",
      "Domain Controller (DC) và Site",
      "Forest và Domain"
    ],
    "answer": 2,
    "explanation": "Phân biệt dứt khoát 2 nhóm hay ra thi: **Kiến trúc Logic** = `Object, OU, Domain, Domain Tree, Forest`; **Kiến trúc Vật lý** = **`Domain Controller (DC)`** và **`Site`**!"
  },
  {
    "id": "c5-44",
    "chapter": 5,
    "topic": "OU & AD DS",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Trong Active Directory, **Organizational Unit (OU)** có thể chứa gì, và dịch vụ nào đảm nhiệm việc lưu trữ toàn bộ thông tin đối tượng trong Domain?",
    "options": [
      "OU chứa Forest và Domain · Dịch vụ: AD FS",
      "OU chứa các Objects (User, Group, Computer, OU con) · Dịch vụ: Active Directory Domain Services (AD DS)",
      "OU chỉ chứa Domain Controller · Dịch vụ: AD RMS",
      "OU chứa Domain Tree · Dịch vụ: AD LDS"
    ],
    "answer": 1,
    "explanation": "**OU** nằm bên trong Domain dùng chứa **Objects** (User, Computer, Group, Printer, OU con) để tổ chức, ủy quyền và gắn GPO. Dịch vụ lưu trữ thông tin đối tượng cốt lõi là **AD DS (Active Directory Domain Services)**."
  },
  {
    "id": "c5-45",
    "chapter": 5,
    "topic": "Roaming Profile",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Để cấu hình **Roaming Profile** cho các user lưu tập trung trên máy chủ `DC1` trong thư mục đã chia sẻ tên `Homedir`, đường dẫn khai báo chuẩn là gì?",
    "options": [
      "\\\\DC1\\Homedir\\User",
      "\\\\DC1\\Homedir\\%User%",
      "\\\\DC1\\Homedir\\%Username%",
      "\\\\DC1\\Homedir\\Username"
    ],
    "answer": 2,
    "explanation": "Biến môi trường chuẩn của Windows để tự động thay bằng tên đăng nhập của từng người dùng là **`%Username%`** ⇒ đường dẫn chuẩn: **`\\\\DC1\\Homedir\\%Username%`**."
  },
  {
    "id": "c5-46",
    "chapter": 5,
    "topic": "User Profile",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Trong hệ điều hành Windows, **User Profile** là gì?",
    "options": [
      "Là thư mục chứa toàn bộ file cài đặt hệ điều hành Windows",
      "Là nơi lưu tất cả thông tin cấu hình & dữ liệu môi trường gắn với từng user (Desktop, Start Menu, Documents, thiết lập cá nhân…)",
      "Là thư mục dùng chung mà mọi user khác đều tự động có quyền đọc/xóa",
      "Là mật khẩu mã hóa lưu trong BIOS máy tính"
    ],
    "answer": 1,
    "explanation": "**User Profile** (`C:\\Users\\<Username>`) lưu toàn bộ thiết lập môi trường cá nhân của người dùng (Desktop, Start Menu, Documents, AppData…), giúp tách biệt không gian làm việc giữa các tài khoản."
  },
  {
    "id": "c5-47",
    "chapter": 5,
    "topic": "Share ẩn ($)",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Để **chia sẻ ẩn (Hidden Share)** thư mục `Data` trên máy `PC01` (không hiển thị khi duyệt mạng), ta đặt tên chia sẻ và truy cập bằng lệnh UNC nào?",
    "options": [
      "Thêm chữ & vào sau tên chia sẻ · truy cập bằng \\\\Data&",
      "Thêm chữ $ vào trước tên chia sẻ · truy cập bằng \\\\PC01\\$Data",
      "Thêm dấu $ vào SAU tên chia sẻ (Data$) · truy cập bằng \\\\PC01\\Data$",
      "Chỉ cần gõ \\\\Data$ mà không cần tên máy PC01"
    ],
    "answer": 2,
    "explanation": "Chuẩn SMB Windows: đặt dấu **`$`** ở **CUỐI tên chia sẻ** (`Data$`) để ẩn khỏi danh sách duyệt mạng, và truy cập trực tiếp bằng đường dẫn đầy đủ **`\\\\PC01\\Data$`**! *(Lưu ý: đề cũ trên Studocu Q192 & Q201 bị lệch key chọn `\\\\Data$` và chữ `&` là SAI hoàn toàn!)*"
  },
  {
    "id": "c5-48",
    "chapter": 5,
    "topic": "Truy cập Share Name",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Máy **`PC01`** chia sẻ thư mục gốc tên `Shared` nhưng đặt **Share Name (tên chia sẻ)** là **`Shared_PC01`**. Máy khác trong LAN truy cập trực tiếp thư mục này bằng đường dẫn UNC nào?",
    "options": [
      "\\\\PC01\\Shared",
      "\\\\PC01\\Shared_PC01",
      "\\\\PC01/SharedShared_PC01",
      "\\\\PC01"
    ],
    "answer": 1,
    "explanation": "Khi truy cập qua mạng SMB, Windows dùng **Tên chia sẻ (Share Name)** chứ không dùng tên thư mục cục bộ trên ổ đĩa, và dùng dấu gạch chéo ngược `\\` ⇒ **`\\\\PC01\\Shared_PC01`**."
  },
  {
    "id": "c5-49",
    "chapter": 5,
    "topic": "Quyền Share",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "**3 mức quyền** trên thư mục chia sẻ (**Share Permissions**) của Windows là gì, và quyền **`Change`** KHÔNG được phép làm hành động nào?",
    "options": [
      "Full Control, Read, Write · Change không được tạo file",
      "Full Control, Change, Read · Change KHÔNG được đổi phân quyền hoặc gán/rút quyền sở hữu (Take Ownership)",
      "Read, Write, Execute · Change không được xóa file",
      "Modify, Read, List · Change không được sửa nội dung file"
    ],
    "answer": 1,
    "explanation": "Share Permissions chỉ có đúng **3 mức: `Read`, `Change`, `Full Control`**. Quyền `Change` cho phép đọc, tạo, sửa, xóa file/thư mục nhưng **KHÔNG được thay đổi quyền (Permissions) hay chiếm quyền sở hữu (Take Ownership)** — chỉ `Full Control` mới có!"
  },
  {
    "id": "c5-50",
    "chapter": 5,
    "topic": "NTFS Basic vs Special",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Trong phân quyền **NTFS**, quyền nào thuộc **Quyền cơ bản (Basic Permissions)** và quyền nào thuộc **Quyền đặc biệt (Special Permissions)**?",
    "options": [
      "Cơ bản: Take Ownership · Đặc biệt: Modify",
      "Cơ bản: Modify · Đặc biệt: Take Ownership (chiếm quyền sở hữu)",
      "Cơ bản: Synchronize · Đặc biệt: Read",
      "Cơ bản: Delete Subfolders · Đặc biệt: Full Control"
    ],
    "answer": 1,
    "explanation": "**Quyền cơ bản NTFS (Basic):** `Full Control, Modify, Read & Execute, List Folder Contents, Read, Write`. **Quyền đặc biệt (Special):** `Take Ownership, Change Permissions, Delete, Synchronize...`"
  },
  {
    "id": "c5-51",
    "chapter": 5,
    "topic": "Copy vs Move NTFS",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Thư mục `C:\\DATA` có quyền NTFS là **`Read & Execute`** được **COPY** sang `D:\\SAVE` (có quyền NTFS là **`Write`**). Sau khi copy xong, thư mục `DATA` trong `D:\\SAVE` có quyền NTFS gì?",
    "options": [
      "Giữ nguyên Read & Execute",
      "Mang quyền của thư mục đích là Write",
      "Cộng dồn thành Read, Write và Execute",
      "Tự động thành Full Control"
    ],
    "answer": 1,
    "explanation": "Quy tắc vàng NTFS: Khi **COPY** (dù cùng ổ hay khác ổ `C: → D:`) hoặc **MOVE khác ổ**, hệ điều hành tạo đối tượng mới tại nơi đến nên **kế thừa quyền của thư mục đích (`Write`)**!"
  },
  {
    "id": "c5-52",
    "chapter": 5,
    "topic": "Copy vs Move NTFS",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Thư mục `D:\\DATA` có quyền NTFS là **`Read & Execute`** được **DI CHUYỂN (MOVE)** sang `D:\\SAVE` (cùng phân vùng NTFS `D:`, có quyền **`Write`**). Sau khi di chuyển xong, `DATA` có quyền NTFS gì?",
    "options": [
      "Đổi thành quyền đích là Write",
      "Giữ nguyên quyền cũ là Read & Execute",
      "Bị xóa sạch mọi quyền",
      "Tự động cộng dồn thành Full Control"
    ],
    "answer": 1,
    "explanation": "**CHỈ CÓ MOVE (di chuyển) TRONG CÙNG MỘT PHÂN VÙNG NTFS** mới **GIỮ NGUYÊN** quyền đã thiết lập (`Read & Execute`) vì Windows chỉ đổi con trỏ vị trí trong bảng MFT chứ không tạo đối tượng mới! *(Nhớ: Copy cùng ổ, Copy khác ổ, Move khác ổ đều kế thừa quyền đích!)*"
  },
  {
    "id": "c6-01",
    "chapter": 6,
    "topic": "Khái niệm an toàn",
    "tag": "Lý thuyết",
    "prompt": "Trong các khái niệm cơ bản về an ninh mạng, công thức xác định **Rủi ro (Risk)** là gì?",
    "options": [
      "Rủi ro = Băng thông mạng / Số người dùng",
      "Rủi ro = Số lượng tường lửa + Số lượng máy chủ",
      "Rủi ro = Thời gian MTTD − MTTR",
      "Rủi ro = Khả năng xảy ra × Mức độ tác động (nếu không có lỗ hổng hoặc không có mối đe dọa thì rủi ro gần như bằng 0)"
    ],
    "answer": 3,
    "explanation": "Slide Chương 6: Rủi ro (Risk) = Khả năng xảy ra × Mức độ tác động; cần có đồng thời Lỗ hổng (Vulnerability) và Mối đe dọa (Threat) mới phát sinh rủi ro."
  },
  {
    "id": "c6-02",
    "chapter": 6,
    "topic": "Khái niệm an toàn",
    "tag": "Lý thuyết",
    "prompt": "Điểm yếu trong hệ thống như mật khẩu mặc định, phần mềm chưa vá lỗi hoặc cấu hình sai được gọi bằng thuật ngữ nào?",
    "options": [
      "Tài sản (Asset)",
      "Kiểm toán (Accounting)",
      "Tấn công (Attack)",
      "Lỗ hổng (Vulnerability)"
    ],
    "answer": 3,
    "explanation": "Tài sản (Asset) là thứ cần bảo vệ; Lỗ hổng (Vulnerability) là điểm yếu; Mối đe dọa (Threat) là khả năng lợi dụng lỗ hổng; Tấn công (Attack) là hành động cụ thể."
  },
  {
    "id": "c6-03",
    "chapter": 6,
    "topic": "Bộ ba CIA",
    "tag": "Lý thuyết",
    "prompt": "Ba thuộc tính cốt lõi của mô hình **CIA** trong an toàn thông tin là gì?",
    "options": [
      "Confidentiality (Bảo mật), Integrity (Toàn vẹn), Availability (Sẵn sàng)",
      "Cisco, IEEE, Active Directory",
      "Cryptography (Mật mã), Inspection (Kiểm tra), Access (Truy cập)",
      "Control (Kiểm soát), Internet, Authentication (Xác thực)"
    ],
    "answer": 0,
    "explanation": "Bộ ba CIA: Bảo mật (chỉ người được phép mới đọc), Toàn vẹn (không bị sửa trái phép) và Sẵn sàng (truy cập được khi cần)."
  },
  {
    "id": "c6-04",
    "chapter": 6,
    "topic": "Bộ ba CIA",
    "tag": "Tình huống",
    "prompt": "Bảng điểm của 2.000 sinh viên bị rò rỉ và đăng công khai lên một diễn đàn bên ngoài. Sự cố này vi phạm trực tiếp thuộc tính nào trong bộ ba CIA?",
    "options": [
      "Toàn vẹn (Integrity)",
      "Sẵn sàng (Availability)",
      "Chống chối bỏ (Non-repudiation)",
      "Bảo mật (Confidentiality)"
    ],
    "answer": 3,
    "explanation": "Dữ liệu nhạy cảm bị người không có thẩm quyền đọc được → vi phạm tính **Bảo mật (Confidentiality)** (phòng bằng đặc quyền tối thiểu & mã hóa dữ liệu)."
  },
  {
    "id": "c6-05",
    "chapter": 6,
    "topic": "Bộ ba CIA",
    "tag": "Tình huống",
    "prompt": "Một sinh viên khai thác lỗ hổng để tự sửa điểm môn học của mình trong cơ sở dữ liệu từ D lên A. Sự cố này vi phạm trực tiếp thuộc tính CIA nào?",
    "options": [
      "Toàn vẹn (Integrity)",
      "Phân giải tên miền",
      "Sẵn sàng (Availability)",
      "Bảo mật (Confidentiality)"
    ],
    "answer": 0,
    "explanation": "Dữ liệu bị thay đổi trái phép → vi phạm tính **Toàn vẹn (Integrity)** (bảo vệ bằng hàm băm, chữ ký số, phân quyền ghi, phân tách nhiệm vụ và ghi log)."
  },
  {
    "id": "c6-06",
    "chapter": 6,
    "topic": "Bộ ba CIA",
    "tag": "Tình huống",
    "prompt": "Đúng ngày đăng ký môn học, hệ thống bị tấn công làm sập trang web khiến sinh viên không thể truy cập suốt 3 giờ. Thuộc tính CIA nào bị vi phạm trực tiếp?",
    "options": [
      "Tính xác thực (Authenticity)",
      "Toàn vẹn (Integrity)",
      "Bảo mật (Confidentiality)",
      "Sẵn sàng (Availability)"
    ],
    "answer": 3,
    "explanation": "Người dùng hợp lệ không truy cập được hệ thống khi cần → vi phạm tính **Sẵn sàng (Availability)** (bảo vệ bằng dự phòng, sao lưu, chống DDoS, phòng thủ nhiều lớp)."
  },
  {
    "id": "c6-07",
    "chapter": 6,
    "topic": "Bộ ba CIA",
    "tag": "Lý thuyết",
    "prompt": "Thuộc tính mở rộng **Chống chối bỏ (Non-repudiation)** — đảm bảo người gửi không thể phủ nhận mình đã thực hiện giao dịch/gửi thông điệp — thường được thực thi bằng cơ chế nào?",
    "options": [
      "Chia mạng VLSM",
      "Chữ ký số (Digital Signature) và nhật ký (Log)",
      "Cáp quang Single Mode",
      "Chế độ FTP Passive"
    ],
    "answer": 1,
    "explanation": "Chữ ký số gắn với khóa bí mật của người gửi kết hợp nhật ký kiểm toán giúp chứng minh nguồn gốc, không thể chối cãi."
  },
  {
    "id": "c6-08",
    "chapter": 6,
    "topic": "Mô hình AAA",
    "tag": "Lý thuyết",
    "prompt": "Trong mô hình **AAA** (Authentication – Authorization – Accounting), ba câu hỏi tương ứng lần lượt là gì và hai giao thức triển khai AAA phổ biến là gì?",
    "options": [
      "File nào? · Mail nào? · Web nào? — Giao thức: HTTP và FTP",
      "Bạn ở đâu? · IP bạn là gì? · Băng thông bao nhiêu? — Giao thức: RIP và OSPF",
      "Bạn là ai? · Bạn được làm gì? · Bạn đã làm gì? — Giao thức: RADIUS và TACACS+",
      "Mạng nào? · VLAN nào? · Cổng nào? — Giao thức: STP và DTP"
    ],
    "answer": 2,
    "explanation": "AAA: Authentication (xác thực danh tính), Authorization (phân quyền ACL/RBAC), Accounting (ghi log truy vết); triển khai qua RADIUS và TACACS+."
  },
  {
    "id": "c6-09",
    "chapter": 6,
    "topic": "Mô hình AAA",
    "tag": "Lý thuyết",
    "prompt": "Xác thực đa yếu tố (**MFA** – Multi-Factor Authentication) yêu cầu kết hợp ít nhất bao nhiêu loại yếu tố xác thực khác nhau (ví dụ mật khẩu + mã OTP trên điện thoại/vân tay)?",
    "options": [
      "Dùng 2 trình duyệt khác nhau",
      "Đổi mật khẩu mỗi 2 ngày",
      "Ít nhất 2 loại yếu tố khác nhau (thứ bạn biết / thứ bạn có / đặc điểm sinh trắc của bạn)",
      "Nhập cùng một mật khẩu 2 lần liên tiếp"
    ],
    "answer": 2,
    "explanation": "MFA kết hợp ít nhất 2 loại trong 3 nhóm yếu tố (Something you know / have / are), làm vô hiệu phần lớn mật khẩu bị lộ do phishing."
  },
  {
    "id": "c6-10",
    "chapter": 6,
    "topic": "Nguyên tắc an toàn",
    "tag": "Lý thuyết",
    "prompt": "Nguyên tắc thiết kế an toàn nào quy định: \"Cái gì không được cho phép một cách rõ ràng trong tập luật thì tự động bị chặn lại\"?",
    "options": [
      "Đặc quyền tối thiểu (Least Privilege)",
      "Phân tách nhiệm vụ (Separation of Duties)",
      "An toàn khi lỗi (Fail-Safe)",
      "Mặc định từ chối (Default Deny)"
    ],
    "answer": 3,
    "explanation": "Default Deny (Mặc định từ chối) là nguyên tắc cốt lõi khi viết luật tường lửa (Firewall) và ACL."
  },
  {
    "id": "c6-11",
    "chapter": 6,
    "topic": "Nguyên tắc an toàn",
    "tag": "Lý thuyết",
    "prompt": "Nguyên tắc **Zero Trust (Không tin mặc định)** phát biểu tư tưởng cốt lõi nào?",
    "options": [
      "Không tin bất kỳ thiết bị hay người dùng nào chỉ vì nó nằm trong mạng nội bộ — mọi truy cập đều phải được xác thực và kiểm tra liên tục",
      "Chỉ cần dựng 1 tường lửa ở cổng ra Internet là đủ",
      "Cấm sử dụng mọi kết nối Internet",
      "Tin tưởng hoàn toàn mọi máy tính đã cắm cáp vào mạng LAN nội bộ"
    ],
    "answer": 0,
    "explanation": "Zero Trust phá bỏ mô hình 'trong tường lửa là an toàn'; mọi yêu cầu truy cập dù từ trong LAN hay ngoài Internet đều phải xác thực, cấp quyền tối thiểu và kiểm tra."
  },
  {
    "id": "c6-12",
    "chapter": 6,
    "topic": "Nguyên tắc an toàn",
    "tag": "Lý thuyết",
    "prompt": "Ghép đúng ý nghĩa của 3 nguyên tắc thiết kế an toàn: **Least Privilege**, **Defense in Depth** và **Separation of Duties**:",
    "options": [
      "Chặn tất cả · Giấu số cổng · Sao lưu 1 bản",
      "Chỉ bảo vệ dữ liệu · Không cần vá lỗi · Tin mặc định LAN",
      "Chỉ cấp đúng quyền cần thiết · Phòng thủ nhiều lớp nối tiếp · Không để 1 người nắm toàn bộ quy trình quan trọng",
      "Cấp quyền Admin cho mọi người · Dùng 1 lớp tường lửa · Gộp hết nhiệm vụ cho 1 người"
    ],
    "answer": 2,
    "explanation": "Least Privilege = đặc quyền tối thiểu; Defense in Depth = phòng thủ nhiều lớp; Separation of Duties = phân tách nhiệm vụ (VD người lập lệnh chi khác người duyệt chi)."
  },
  {
    "id": "c6-13",
    "chapter": 6,
    "topic": "Nguyên tắc an toàn",
    "tag": "Lý thuyết",
    "prompt": "Nguyên tắc **Không dựa vào sự che giấu (No Security through Obscurity)** nhắc nhở quản trị viên điều gì?",
    "options": [
      "Không được dùng tường lửa ẩn IP",
      "Không được xem việc giấu tên dịch vụ/cổng/thuật toán là lớp bảo mật chính; an toàn phải dựa trên kiến trúc, xác thực và mã hóa mạnh",
      "Phải công khai mật khẩu cho mọi người biết",
      "Chỉ cần đổi cổng SSH từ 22 sang 2222 là an toàn tuyệt đối, không cần mật khẩu mạnh"
    ],
    "answer": 1,
    "explanation": "Đổi cổng hay che giấu chỉ làm chậm kẻ tấn công đôi chút (quét cổng vẫn tìm ra ngay); bảo mật thật sự phải đến từ thiết kế chuẩn, khóa mạnh và kiểm soát truy cập."
  },
  {
    "id": "c6-14",
    "chapter": 6,
    "topic": "Nguyên tắc an toàn",
    "tag": "Lý thuyết",
    "prompt": "Việc tắt bỏ toàn bộ dịch vụ thừa, cổng mạng không dùng và xóa/khóa tài khoản không hoạt động thể hiện trực tiếp nguyên tắc nào?",
    "options": [
      "Chống chối bỏ",
      "Giảm bề mặt tấn công (Attack Surface Reduction)",
      "Mở rộng mạng DMZ",
      "Phân tách nhiệm vụ"
    ],
    "answer": 1,
    "explanation": "Càng ít dịch vụ, cổng mở và tài khoản thừa thì kẻ tấn công càng có ít điểm xâm nhập → giảm bề mặt tấn công."
  },
  {
    "id": "c6-15",
    "chapter": 6,
    "topic": "Phân loại mối đe dọa",
    "tag": "Lý thuyết",
    "prompt": "Vì sao **mối đe dọa từ bên trong (Insider Threat)** thường khó phát hiện hơn mối đe dọa từ bên ngoài?",
    "options": [
      "Vì tường lửa chỉ chạy vào ban đêm",
      "Vì kẻ tấn công bên trong không dùng máy tính",
      "Vì mạng LAN không có địa chỉ IP",
      "Vì người dùng/nhân viên bên trong vốn đã có sẵn tài khoản, quyền truy cập hợp lệ và nắm rõ hệ thống nội bộ"
    ],
    "answer": 3,
    "explanation": "Mối đe dọa bên trong (nhân viên bất mãn hoặc bất cẩn) đã vượt qua sẵn hàng rào vành đai và có quyền hợp pháp nên khó phân biệt với hành vi thường ngày."
  },
  {
    "id": "c6-16",
    "chapter": 6,
    "topic": "Phân loại mối đe dọa",
    "tag": "Lý thuyết",
    "prompt": "So sánh **Tấn công thụ động (Passive Attack)** và **Tấn công chủ động (Active Attack)**, nhận định nào là ĐÚNG?",
    "options": [
      "Tấn công thụ động (nghe lén, phân tích lưu lượng) khó phát hiện và vi phạm tính Bảo mật; tấn công chủ động (sửa, giả mạo, gián đoạn) vi phạm tính Toàn vẹn và Sẵn sàng",
      "Tấn công chủ động chỉ nghe lén mà không thay đổi gói tin",
      "Cả hai đều chỉ ảnh hưởng đến tính Sẵn sàng",
      "Tấn công thụ động làm sập máy chủ ngay lập tức"
    ],
    "answer": 0,
    "explanation": "Passive attack không làm biến đổi dữ liệu trên đường truyền nên rất khó phát hiện (vi phạm Confidentiality); Active attack tác động trực tiếp làm sai lệch hoặc gián đoạn hệ thống."
  },
  {
    "id": "c6-17",
    "chapter": 6,
    "topic": "Malware",
    "tag": "Lý thuyết",
    "prompt": "Điểm khác biệt cốt lõi giữa **Virus** và **Sâu máy tính (Worm)** là gì?",
    "options": [
      "Virus gắn vào tệp khác và CẦN người dùng chạy tệp để lây; Worm TỰ LÂY LAN qua mạng mà không cần tương tác người dùng",
      "Worm luôn mã hóa đòi tiền chuộc còn Virus không bao giờ phá tệp",
      "Hai loại hoàn toàn giống nhau",
      "Virus chỉ chạy trên Linux, Worm chỉ chạy trên Windows"
    ],
    "answer": 0,
    "explanation": "Worm khai thác lỗ hổng mạng để tự nhân bản sang các máy khác liên tục mà không cần ai nhấp chuột; Virus ký sinh vào tệp/chương trình vật chủ."
  },
  {
    "id": "c6-18",
    "chapter": 6,
    "topic": "Malware",
    "tag": "Lý thuyết",
    "prompt": "Ghép đúng chức năng của 3 loại mã độc: **Trojan**, **Ransomware** và **Botnet**:",
    "options": [
      "Mã hóa dữ liệu · Mở cửa hậu · Diệt virus",
      "Giả dạng phần mềm hợp lệ để mở cửa hậu (backdoor) · Mã hóa dữ liệu đòi tiền chuộc · Mạng máy bị chiếm quyền điều khiển từ máy chủ C&C để DDoS/spam",
      "Tự lây qua mạng · Ghi phím gõ · Chặn tường lửa",
      "Gửi email rác · Sửa điểm · Cấp IP giả"
    ],
    "answer": 1,
    "explanation": "Trojan ngụy trang mở backdoor; Ransomware mã hóa tệp (đuôi `.locked`) đòi tiền chuộc; Botnet gồm hàng nghìn máy ma nhận lệnh từ máy chủ C&C (Command & Control)."
  },
  {
    "id": "c6-19",
    "chapter": 6,
    "topic": "Social Engineering",
    "tag": "Lý thuyết",
    "prompt": "Sự khác nhau giữa **Phishing**, **Spear Phishing**, **Smishing** và **Vishing** trong tấn công phi kỹ thuật (Social Engineering) là gì?",
    "options": [
      "Smishing là quét cổng, Vishing là tràn bảng CAM",
      "Spear Phishing là gửi tin nhắn SMS hàng loạt",
      "Phishing: lừa đảo email diện rộng · Spear Phishing: nhắm đích danh 1 cá nhân/tổ chức · Smishing: qua tin nhắn SMS · Vishing: qua cuộc gọi điện thoại",
      "Cả 4 đều là tấn công tầng 2 trên Switch"
    ],
    "answer": 2,
    "explanation": "Con người thường là mắt xích yếu nhất; ngoài 4 dạng trên còn có **Pretexting** (dựng kịch bản giả danh để moi thông tin)."
  },
  {
    "id": "c6-20",
    "chapter": 6,
    "topic": "Social Engineering",
    "tag": "Tình huống",
    "prompt": "Sinh viên nhận email hiển thị tên 'Phòng Đào tạo', nhưng địa chỉ thật là `daotao.support@gmail-edu.net`, hối thúc *'Tài khoản sẽ bị khóa trong 24 giờ, bấm link xác nhận ngay'*. Đây là tấn công gì và ứng với bước nào trong Cyber Kill Chain?",
    "options": [
      "ARP Spoofing — bước Cài đặt",
      "Phishing (lừa đảo phi kỹ thuật) — ứng với bước **3. Phát tán (Delivery)** trong Cyber Kill Chain",
      "SQL Injection — bước Trinh sát",
      "SYN Flood — bước Khai thác"
    ],
    "answer": 1,
    "explanation": "Bài tập thực tế trong slide Chương 6: dấu hiệu nhận diện rõ ràng (tên miền giả, tạo cảm giác gấp gáp 24h, link lạ, đòi nhập mật khẩu) — là Phishing ở bước Phát tán."
  },
  {
    "id": "c6-21",
    "chapter": 6,
    "topic": "Tấn công tầng 2",
    "tag": "Lý thuyết",
    "prompt": "Tấn công **MAC Flooding** (tầng 2) hoạt động theo cơ chế nào và hậu quả trực tiếp là gì?",
    "options": [
      "Gửi gói SYN làm đầy hàng đợi TCP",
      "Đầu độc bộ nhớ đệm DNS của trình duyệt",
      "Gửi gói ICMP tới địa chỉ Broadcast",
      "Gửi hàng loạt khung với MAC nguồn giả làm tràn bảng CAM của Switch, buộc Switch chuyển sang phát (flood) mọi khung ra tất cả các cổng như một Hub để kẻ tấn công nghe lén"
    ],
    "answer": 3,
    "explanation": "MAC Flooding vi phạm tính Bảo mật ở tầng 2; cách phòng chống trực tiếp là bật **Port Security** giới hạn số địa chỉ MAC tối đa trên mỗi cổng Switch."
  },
  {
    "id": "c6-22",
    "chapter": 6,
    "topic": "Tấn công tầng 2",
    "tag": "Lý thuyết",
    "prompt": "Vì sao hai giao thức **ARP** và **DHCP** rất dễ bị tấn công giả mạo (ARP Spoofing, Rogue DHCP)?",
    "options": [
      "Vì cả hai dùng mã hóa quá nặng",
      "Vì cả hai được thiết kế cho mạng LAN tin cậy từ thời đầu, **không có cơ chế xác thực** nguồn gốc bản tin trả lời (thiết bị mặc định tin vào ARP Reply hoặc DHCP Offer nhận được)",
      "Vì Router luôn cho phép ARP và DHCP đi qua Internet",
      "Vì cả hai chạy trên cáp quang"
    ],
    "answer": 1,
    "explanation": "Thiếu xác thực nguyên bản khiến kẻ tấn công có thể gửi ARP Reply giả (gây MITM) hoặc dựng DHCP giả (cấp Gateway/DNS độc) → phải chống bằng **DAI** và **DHCP Snooping**."
  },
  {
    "id": "c6-23",
    "chapter": 6,
    "topic": "Tấn công tầng 3 & 4",
    "tag": "Lý thuyết",
    "prompt": "Hai kiểu tấn công **Smurf (tầng 3)** và **SYN Flood (tầng 4)** có cơ chế hoạt động như thế nào?",
    "options": [
      "Smurf: gửi gói ICMP Ping tới địa chỉ Broadcast với IP nguồn giả là nạn nhân để phản xạ khuếch đại lưu lượng · SYN Flood: gửi SYN liên tục không hoàn tất bắt tay 3 bước làm cạn hàng đợi `SYN_RECV`",
      "Cả hai đều là tấn công phi kỹ thuật qua điện thoại",
      "Smurf: chèn mã SQL · SYN Flood: tràn bảng CAM",
      "Smurf: đánh cắp mật khẩu SSH · SYN Flood: gửi email lừa đảo"
    ],
    "answer": 0,
    "explanation": "Cả ICMP Flood/Smurf (tầng 3) và SYN Flood (tầng 4) đều là tấn công Từ chối dịch vụ (DoS/DDoS) đánh vào tính **Sẵn sàng (Availability)**."
  },
  {
    "id": "c6-24",
    "chapter": 6,
    "topic": "Tấn công tầng 4 & 7",
    "tag": "Lý thuyết",
    "prompt": "Hành động gửi gói TCP `SYN` tới hàng loạt cổng trên một máy chủ để tìm xem dịch vụ nào đang mở (tầng 4) được gọi là gì và thuộc bước nào của cuộc tấn công?",
    "options": [
      "Ransomware — bước Điều khiển C&C",
      "Quét cổng (Port Scan) — bước **Trinh sát (Reconnaissance)**",
      "MAC Flooding — bước Cài đặt",
      "SQL Injection — bước Hành động"
    ],
    "answer": 1,
    "explanation": "Port Scan là kỹ thuật trinh sát phổ biến ở tầng 4 nhằm lập bản đồ các cổng/dịch vụ đang lắng nghe trước khi chọn lỗ hổng khai thác."
  },
  {
    "id": "c6-25",
    "chapter": 6,
    "topic": "Tấn công tầng 7",
    "tag": "Lý thuyết",
    "prompt": "Hai lỗ hổng tấn công tầng 7 (ứng dụng Web) phổ biến là **SQL Injection (SQLi)** và **XSS** hoạt động theo cơ chế chung nào và dùng loại tường lửa nào chuyên chặn chúng?",
    "options": [
      "Giả mạo gói ARP — lọc bằng Packet Filter ACL tầng 3",
      "Dội gói ICMP — lọc bằng DHCP Snooping",
      "Làm tràn bảng CAM của Switch — lọc bằng Port Security",
      "Chèn mã độc vào dữ liệu đầu vào của ứng dụng Web (vi phạm Bảo mật & Toàn vẹn) — chuyên lọc bằng **WAF (Web Application Firewall)**"
    ],
    "answer": 3,
    "explanation": "SQLi/XSS nằm ở phần nội dung HTTP/HTTPS tầng 7 nên tường lửa tầng 3–4 không nhìn thấy; cần WAF (và lập trình an toàn kiểm tra đầu vào)."
  },
  {
    "id": "c6-26",
    "chapter": 6,
    "topic": "Tấn công tổng hợp",
    "tag": "Lý thuyết",
    "prompt": "Tấn công **Người đứng giữa (MITM – Man-in-the-Middle)** nhằm nghe lén hoặc sửa dữ liệu giữa hai bên thường dựa trên những kỹ thuật nền nào?",
    "options": [
      "Ghi log Syslog và SNMP",
      "Cấu hình OSPF Area 0 và VLAN Native",
      "ARP Spoofing, DNS Spoofing hoặc trạm phát Wi-Fi giả mạo (Evil Twin)",
      "Sao lưu 3-2-1 và bật SYN Cookies"
    ],
    "answer": 2,
    "explanation": "Kẻ tấn công dùng ARP Spoofing (trong LAN), DNS Spoofing hoặc Wi-Fi giả để lái toàn bộ lưu lượng nạn nhân đi qua máy mình trước khi tới đích."
  },
  {
    "id": "c6-27",
    "chapter": 6,
    "topic": "Cyber Kill Chain",
    "tag": "Lý thuyết",
    "prompt": "Thứ tự đúng của **7 bước trong mô hình Cyber Kill Chain** là gì?",
    "options": [
      "1. Trinh sát → 2. Vũ khí hóa → 3. Phát tán → 4. Khai thác → 5. Cài đặt → 6. Điều khiển (C&C) → 7. Hành động",
      "1. Trinh sát → 2. Cài đặt → 3. Vũ khí hóa → 4. C&C → 5. Phát tán → 6. Khai thác → 7. Hành động",
      "1. Hành động → 2. Phát tán → 3. Trinh sát → 4. Cài đặt → 5. Vũ khí hóa → 6. Khai thác → 7. C&C",
      "1. Chuẩn bị → 2. Phát hiện → 3. Ngăn chặn → 4. Khôi phục → 5. Báo cáo → 6. Lưu trữ → 7. Rút kinh nghiệm"
    ],
    "answer": 0,
    "explanation": "7 bước Cyber Kill Chain: Trinh sát → Vũ khí hóa → Phát tán → Khai thác → Cài đặt → Điều khiển (C&C) → Hành động. Chặn đứt ở bất kỳ bước nào cũng phá vỡ cuộc tấn công."
  },
  {
    "id": "c6-28",
    "chapter": 6,
    "topic": "Phòng thủ nhiều lớp",
    "tag": "Lý thuyết",
    "prompt": "Thứ tự **7 lớp phòng thủ nhiều lớp (Defense in Depth)** từ ngoài vào lõi dữ liệu được trình bày trong bài giảng là gì?",
    "options": [
      "Vành đai → Vật lý → Ứng dụng → Dữ liệu → Chính sách → Máy chủ → Mạng nội bộ",
      "Chỉ gồm 2 lớp: Tường lửa và Mật khẩu",
      "Dữ liệu → Cáp quang → Switch → Router → DNS → Web → Chính sách",
      "Chính sách → Vật lý → Vành đai → Mạng nội bộ → Máy chủ → Ứng dụng → Dữ liệu"
    ],
    "answer": 3,
    "explanation": "Defense in Depth kết hợp cả Phòng chống (Prevention) và Phát hiện (Detection) xuyên suốt 7 lớp: Chính sách → Vật lý → Vành đai → Mạng nội bộ → Máy chủ → Ứng dụng → Dữ liệu."
  },
  {
    "id": "c6-29",
    "chapter": 6,
    "topic": "Tường lửa & DMZ",
    "tag": "Lý thuyết",
    "prompt": "Sự khác biệt cơ bản giữa **Tường lửa lọc gói (Packet Filter / ACL)** và **Tường lửa trạng thái (Stateful Firewall)** là gì?",
    "options": [
      "Lọc gói chạy ở tầng 7 còn Stateful chạy ở tầng 1",
      "Lọc gói xét từng gói tin độc lập theo IP/cổng/giao thức (không biết ngữ cảnh kết nối); Stateful theo dõi bảng trạng thái kết nối và tự động cho phép các gói phản hồi hợp lệ",
      "Lọc gói chậm hơn Proxy tầng 7",
      "Stateful chuyên chặn SQL Injection tốt hơn WAF"
    ],
    "answer": 1,
    "explanation": "Cả Packet Filter và Stateful hoạt động ở tầng 3–4, nhưng Stateful thông minh hơn vì duy trì bảng phiên kết nối (Session/State Table)."
  },
  {
    "id": "c6-30",
    "chapter": 6,
    "topic": "Tường lửa & DMZ",
    "tag": "Lý thuyết",
    "prompt": "Loại tường lửa nào hoạt động xuyên suốt tầng 3–7, kết hợp kiểm tra trạng thái (Stateful), nhận diện ứng dụng, người dùng và tích hợp sẵn **IPS**?",
    "options": [
      "Hub tầng 1",
      "Switch Layer 2",
      "NGFW (Next-Generation Firewall – Tường lửa thế hệ mới)",
      "Packet Filter ACL"
    ],
    "answer": 2,
    "explanation": "NGFW tích hợp Stateful + nhận diện ứng dụng/người dùng + IPS (rất mạnh nhưng chi phí cao hơn lọc gói truyền thống)."
  },
  {
    "id": "c6-31",
    "chapter": 6,
    "topic": "Tường lửa & DMZ",
    "tag": "Tình huống",
    "prompt": "Mục đích chính của việc đặt các máy chủ công khai (Web, Mail, DNS công cộng) vào vùng đệm **DMZ** trên Tường lửa 3 cổng thay vì đặt chung trong mạng LAN nội bộ là gì?",
    "options": [
      "Để tiết kiệm số địa chỉ IPv4",
      "Để cô lập thiệt hại: nếu máy chủ công khai ngoài Internet bị chiếm quyền thì kẻ tấn công vẫn bị tường lửa chặn lại, không thể truy cập tự do vào mạng LAN nội bộ tin cậy cao",
      "Để máy chủ Web chạy nhanh hơn gấp đôi",
      "Để nhân viên trong LAN không vào được trang Web công ty"
    ],
    "answer": 1,
    "explanation": "Mô hình Firewall 3 cổng tách rạch ròi 3 vùng tin cậy: Internet (không tin cậy) – DMZ (vùng đệm cho dịch vụ công khai) – LAN nội bộ (tin cậy cao)."
  },
  {
    "id": "c6-32",
    "chapter": 6,
    "topic": "IDS & IPS",
    "tag": "Lý thuyết",
    "prompt": "Khác biệt lớn nhất về **vị trí triển khai** và **hành động** giữa **IDS** và **IPS** là gì?",
    "options": [
      "IDS đặt nối tiếp chặn gói, IPS đặt song song chỉ cảnh báo",
      "IDS đặt **song song** (nhận bản sao lưu lượng qua SPAN/TAP) và **chỉ phát hiện + cảnh báo**; IPS đặt **nối tiếp (inline)** trên đường đi gói tin nên **phát hiện và chặn ngay**",
      "Nếu IDS gặp lỗi sẽ làm sập toàn bộ kết nối mạng ngay lập tức",
      "Cả hai đều không xem được nội dung gói tin"
    ],
    "answer": 1,
    "explanation": "Vì IDS nằm song song nên nếu IDS hỏng cũng không làm gián đoạn lưu lượng; còn IPS nằm nối tiếp nên chặn được tức thì nhưng có rủi ro gây mất kết nối hoặc chặn nhầm."
  },
  {
    "id": "c6-33",
    "chapter": 6,
    "topic": "IDS & IPS",
    "tag": "Lý thuyết",
    "prompt": "Phân biệt **NIDS** và **HIDS** theo vị trí triển khai giám sát:",
    "options": [
      "NIDS chỉ dùng cho mạng không dây Wi-Fi",
      "HIDS đặt trên Router biên Internet",
      "NIDS là phần cứng của Switch, HIDS là tên gọi khác của Firewall",
      "NIDS giám sát lưu lượng trên mạng (đặt ở cổng SPAN hoặc TAP); HIDS cài trực tiếp trên từng máy chủ để theo dõi log, tệp hệ thống và tiến trình"
    ],
    "answer": 3,
    "explanation": "Ví dụ mã nguồn mở tiêu biểu trong slide: **Snort, Suricata** (NIDS/NIPS) và **Wazuh** (HIDS)."
  },
  {
    "id": "c6-34",
    "chapter": 6,
    "topic": "IDS & IPS",
    "tag": "Lý thuyết",
    "prompt": "So sánh phương pháp phát hiện xâm nhập dựa trên **Chữ ký (Signature-based)** và dựa trên **Bất thường (Anomaly-based)**:",
    "options": [
      "Signature học hành vi bình thường còn Anomaly so khớp mẫu có sẵn",
      "Signature chính xác với tấn công đã biết nhưng KHÔNG phát hiện được tấn công mới (zero-day); Anomaly phát hiện được tấn công mới nhưng hay sinh nhiều cảnh báo nhầm (False Positive)",
      "Signature phát hiện mọi tấn công mới 100%",
      "Anomaly không bao giờ báo động nhầm"
    ],
    "answer": 1,
    "explanation": "Hệ thống thực tế thường kết hợp cả Signature (chính xác cao, ít nhiễu) và Anomaly (phát hiện các bất thường chưa có mẫu)."
  },
  {
    "id": "c6-35",
    "chapter": 6,
    "topic": "IDS & IPS",
    "tag": "Lý thuyết",
    "prompt": "Trong cảnh báo của IDS/IPS, phân biệt **Dương tính giả (False Positive)** và **Âm tính giả (False Negative)** — loại nào nguy hiểm hơn?",
    "options": [
      "Cả hai khái niệm đều có nghĩa là phát hiện đúng",
      "False Positive: báo động nhầm (lưu lượng sạch bị báo là tấn công) · False Negative: bỏ sót tấn công thật — **False Negative nguy hiểm hơn**, nhưng quá nhiều False Positive lại khiến vận hành viên nhờn cảnh báo",
      "False Negative là báo động nhầm nên vô hại",
      "False Positive là bỏ sót tấn công thật nên nguy hiểm hơn"
    ],
    "answer": 1,
    "explanation": "False Negative đồng nghĩa kẻ tấn công lọt qua mà không ai hay biết; tuy nhiên tinh chỉnh luật để giảm False Positive cũng tối quan trọng để tránh mỏi mệt cảnh báo."
  },
  {
    "id": "c6-36",
    "chapter": 6,
    "topic": "Mã hóa & VPN",
    "tag": "Lý thuyết",
    "prompt": "Để bảo mật quản trị từ xa thiết bị mạng và kết nối an toàn giữa trụ sở – chi nhánh hoặc nhân viên làm việc từ xa (WFH) qua Internet, nên dùng bộ giao thức nào?",
    "options": [
      "TFTP và RIPv1",
      "SSH (thay Telnet), TLS (cho HTTPS/Mail), và IPsec VPN hoặc SSL VPN",
      "Telnet và HTTP",
      "FTP Active và ICMP"
    ],
    "answer": 1,
    "explanation": "Telnet truyền mật khẩu văn bản rõ nên phải thay bằng SSH; kết nối chi nhánh/từ xa qua Internet công cộng dùng đường hầm mã hóa IPsec VPN hoặc SSL VPN."
  },
  {
    "id": "c6-37",
    "chapter": 6,
    "topic": "Bảo vệ hạ tầng LAN",
    "tag": "Lý thuyết",
    "prompt": "Ghép đúng bộ 3 cơ chế bảo vệ trên Switch LAN với 3 kiểu tấn công tầng 2 tương ứng: **MAC Flooding**, **Rogue DHCP** và **ARP Spoofing**:",
    "options": [
      "SNMP · NetFlow · Syslog",
      "Port Security · DHCP Snooping · Dynamic ARP Inspection (DAI)",
      "WAF · SYN Cookies · fail2ban",
      "VLAN 1 · DTP Auto · Telnet"
    ],
    "answer": 1,
    "explanation": "Combo bảo vệ tầng 2 chuẩn Cisco/slide Chương 6: Port Security chống MAC flooding, DHCP Snooping chống DHCP giả, DAI chống ARP spoofing, tắt DTP & đổi Native VLAN chống VLAN hopping, 802.1X/NAC xác thực trước khi cắm mạng."
  },
  {
    "id": "c6-38",
    "chapter": 6,
    "topic": "Sao lưu & Ransomware",
    "tag": "Lý thuyết",
    "prompt": "Quy tắc sao lưu **3-2-1** dùng để chống lại thảm họa mã hóa dữ liệu **Ransomware** có ý nghĩa chính xác là gì?",
    "options": [
      "Sao lưu 3 lần mỗi ngày, lưu trên 2 ổ USB cắm sẵn vào máy chủ, 1 mật khẩu chung",
      "3 máy chủ Web, 2 tường lửa, 1 Switch",
      "3 tầng SOC, 2 công cụ SIEM, 1 máy chủ Log",
      "Lưu **3 bản sao** dữ liệu · trên **2 loại phương tiện** khác nhau · ít nhất **1 bản lưu ở nơi khác (offsite / offline)**"
    ],
    "answer": 3,
    "explanation": "Bản sao lưu offsite/offline giúp Ransomware không thể lan sang mã hóa luôn bản backup, đảm bảo khôi phục dữ liệu mà không phải trả tiền chuộc."
  },
  {
    "id": "c6-39",
    "chapter": 6,
    "topic": "Tình huống thực tế",
    "tag": "Tình huống",
    "prompt": "Máy chủ Web (chạy kèm SSH) đặt chung LAN giảng viên đang bị chậm bất thường: `netstat` hiện hàng nghìn kết nối ở trạng thái `SYN_RECV`, còn log SSH ghi hàng chục nghìn lần đăng nhập sai từ IP nước ngoài. Giải pháp tổng thể đúng chuẩn là gì?",
    "options": [
      "Tắt tường lửa để giảm tải CPU cho máy chủ",
      "(1) Bật **SYN Cookies** & giới hạn tốc độ SYN chống SYN Flood; (2) Chỉ cho SSH qua mạng quản trị/VPN, dùng SSH Key + `fail2ban`/IPS chống Brute Force; (3) Tách Web server sang vùng **DMZ**",
      "Đổi từ cáp Cat5e sang cáp quang Single Mode",
      "Khởi động lại Switch rồi để nguyên cấu hình"
    ],
    "answer": 1,
    "explanation": "Case study trọng tâm Slide 23–35 Chương 6: nhận diện đủ 3 vấn đề (SYN Flood tầng 4, SSH Brute Force tầng 7, lỗi kiến trúc đặt Web chung LAN) và giải quyết dứt điểm từng cái."
  },
  {
    "id": "c6-40",
    "chapter": 6,
    "topic": "Giám sát NSM",
    "tag": "Lý thuyết",
    "prompt": "Trong Giám sát an ninh mạng (NSM), hai chỉ số hiệu quả quan trọng **MTTD** và **MTTR** lần lượt là gì?",
    "options": [
      "MTTD: Số tường lửa · MTTR: Số lượng nhân viên SOC",
      "MTTD: Số lần đăng nhập sai · MTTR: Thời hạn thuê DHCP",
      "MTTD: Thời gian trung bình để phát hiện sự cố (Mean Time To Detect) · MTTR: Thời gian trung bình để ứng phó/khắc phục (Mean Time To Respond) — càng ngắn thiệt hại càng nhỏ",
      "MTTD: Tổng dung lượng đĩa lưu log · MTTR: Tốc độ đường truyền mạng"
    ],
    "answer": 2,
    "explanation": "Giám sát NSM xuất phát từ giả định 'sớm muộn sẽ có lúc bị xâm nhập' — rút ngắn tối đa MTTD và MTTR là chìa khóa giảm thiểu thiệt hại."
  },
  {
    "id": "c6-41",
    "chapter": 6,
    "topic": "Nguồn dữ liệu giám sát",
    "tag": "Lý thuyết",
    "prompt": "So sánh nguồn dữ liệu **Luồng mạng (NetFlow / IPFIX / sFlow)** với **Bắt gói đầy đủ (PCAP – Wireshark/tcpdump)**:",
    "options": [
      "PCAP dùng để gửi cảnh báo còn NetFlow dùng để vá lỗi hệ điều hành",
      "Cả hai đều chỉ đọc được tải CPU giống SNMP",
      "NetFlow lưu toàn bộ nội dung tệp đính kèm còn PCAP chỉ lưu địa chỉ IP",
      "NetFlow chỉ cho biết *ai nói chuyện với ai, bao nhiêu byte, bao lâu* (**không chứa nội dung gói**); PCAP lưu toàn bộ nội dung gói tin (chi tiết nhất nhưng rất tốn dung lượng lưu trữ)"
    ],
    "answer": 3,
    "explanation": "NetFlow/IPFIX nhẹ, lưu dài ngày để xem bức tranh kết nối; PCAP nặng nhưng tối quan trọng cho điều tra chuyên sâu. Ngoài ra còn Syslog/Event Log, SNMP (trạng thái thiết bị) và EDR/HIDS."
  },
  {
    "id": "c6-42",
    "chapter": 6,
    "topic": "Kiến trúc giám sát",
    "tag": "Lý thuyết",
    "prompt": "Trong kiến trúc hệ thống giám sát an ninh mạng, dữ liệu đi qua **6 bước** theo đúng thứ tự nào?",
    "options": [
      "1. Chuẩn hóa → 2. Thu thập → 3. Con người điều tra → 4. Lưu trữ → 5. Cảnh báo → 6. Tương quan",
      "1. Cảnh báo → 2. Xóa log → 3. Thu thập → 4. Cài tường lửa → 5. Chuẩn hóa → 6. Lưu trữ",
      "1. Trinh sát → 2. Khai thác → 3. Cài đặt → 4. C&C → 5. Tương quan → 6. Hành động",
      "1. Thu thập → 2. Chuẩn hóa định dạng → 3. Lưu trữ & đánh chỉ mục → 4. Tương quan & phân tích → 5. Cảnh báo & bảng điều khiển → 6. Con người điều tra & ứng phó"
    ],
    "answer": 3,
    "explanation": "6 bước vận hành NSM/SIEM: Thu thập → Chuẩn hóa → Lưu trữ/Đánh chỉ mục → Tương quan/Phân tích → Cảnh báo/Dashboard → Con người điều tra & ứng phó."
  },
  {
    "id": "c6-43",
    "chapter": 6,
    "topic": "SIEM",
    "tag": "Lý thuyết",
    "prompt": "Điểm tạo nên sức mạnh vượt trội nhất của nền tảng **SIEM** so với việc đọc từng tệp log rời rạc là gì?",
    "options": [
      "Thay thế hoàn toàn nhu cầu cài mật khẩu và vá lỗi",
      "Xóa toàn bộ log sau 1 ngày để tiết kiệm ổ đĩa",
      "Tự động tăng tốc đường truyền Internet",
      "Khả năng **tương quan sự kiện (Event Correlation)** từ nhiều nguồn log khác nhau (VD: >20 lần đăng nhập sai trong 5 phút từ 1 IP rồi sau đó 1 lần thành công → cảnh báo mức cao 'có thể đã dò trúng mật khẩu')"
    ],
    "answer": 3,
    "explanation": "Từng sự kiện đơn lẻ trông bình thường, chỉ khi SIEM ghép nối tương quan nhiều nguồn log mới bộc lộ chuỗi tấn công."
  },
  {
    "id": "c6-44",
    "chapter": 6,
    "topic": "SIEM",
    "tag": "Lý thuyết",
    "prompt": "Nhóm công cụ SIEM **mã nguồn mở** (phù hợp dựng lab) và nhóm SIEM **thương mại** phổ biến được giới thiệu trong Chương 6 lần lượt là gì?",
    "options": [
      "Mã nguồn mở: Splunk, QRadar · Thương mại: Wazuh, ELK",
      "Mã nguồn mở: Wireshark, Notepad · Thương mại: RADIUS, TACACS+",
      "Mã nguồn mở: Wazuh, Elastic Stack (ELK), Security Onion · Thương mại: Splunk, IBM QRadar, Microsoft Sentinel",
      "Mã nguồn mở: Cisco Packet Tracer, Word · Thương mại: Snort, Suricata"
    ],
    "answer": 2,
    "explanation": "Ghi nhớ rõ 2 nhóm công cụ SIEM: Mở (`Wazuh, ELK, Security Onion`) và Thương mại (`Splunk, IBM QRadar, Microsoft Sentinel`)."
  },
  {
    "id": "c6-45",
    "chapter": 6,
    "topic": "SOC 3 tầng",
    "tag": "Lý thuyết",
    "prompt": "Trong **Trung tâm điều hành an ninh (SOC)** vận hành 24/7, nhiệm vụ phân cấp của **Tier 1, Tier 2 và Tier 3** lần lượt là gì?",
    "options": [
      "Tier 1: Viết mã độc · Tier 2: Lắp cáp mạng · Tier 3: Trực điện thoại",
      "Tier 1: Phân loại cảnh báo & lọc báo động nhầm · Tier 2: Điều tra sâu, xác định phạm vi & đề xuất ngăn chặn · Tier 3: Chuyên gia săn tìm mối đe dọa (Threat Hunting), phân tích mã độc & viết luật mới",
      "Tier 1: Săn tìm mối đe dọa · Tier 2: Phân loại cảnh báo · Tier 3: Khởi động lại máy tính",
      "Cả 3 tầng đều chỉ làm nhiệm vụ trực tường lửa"
    ],
    "answer": 1,
    "explanation": "SOC = Con người + Quy trình + Công nghệ (tổ chức nhỏ có thể thuê Managed SOC / MSSP); Tier 3 viết luật phát hiện mới phản hồi cập nhật lại cho SIEM."
  },
  {
    "id": "c6-46",
    "chapter": 6,
    "topic": "Ứng phó sự cố",
    "tag": "Lý thuyết",
    "prompt": "Thứ tự **4 bước của Quy trình Ứng phó Sự cố (Incident Response)** chuẩn trong Chương 6 là gì?",
    "options": [
      "1. Trinh sát → 2. Phát tán → 3. Khai thác → 4. Khôi phục",
      "1. Phát hiện → 2. Chuẩn bị → 3. Hoạt động sau sự cố → 4. Ngăn chặn",
      "1. Chuẩn bị (kế hoạch, bật log, sao lưu) → 2. Phát hiện & phân tích → 3. Ngăn chặn, loại bỏ & khôi phục → 4. Hoạt động sau sự cố (rút kinh nghiệm, cập nhật luật)",
      "1. Xóa toàn bộ ổ cứng → 2. Chuẩn bị → 3. Tắt ghi log → 4. Trả tiền chuộc"
    ],
    "answer": 2,
    "explanation": "4 bước Incident Response chuẩn (theo NIST/slide Chương 6): Chuẩn bị → Phát hiện & phân tích → Ngăn chặn, loại bỏ & khôi phục → Hoạt động sau sự cố (Lessons Learned)."
  },
  {
    "id": "c6-47",
    "chapter": 6,
    "topic": "Giám sát SNMP",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Trong hệ thống giám sát mạng, giao thức nào truyền thông tin giám sát giữa **Manager và Agent**, và hệ thống này theo dõi **2 nhóm thông tin** chính nào?",
    "options": [
      "ICMP · Nguồn điện và mật khẩu user",
      "SNMP (UDP 161/162) · Lưu lượng mạng và Thông tin/trạng thái thiết bị",
      "HTTP · Chỉ ghi hình màn hình người dùng",
      "SMTP · Chỉ theo dõi nhiệt độ phòng máy"
    ],
    "answer": 1,
    "explanation": "**SNMP (Simple Network Management Protocol)** chạy giữa **SNMP Manager** và **SNMP Agent** (cài trên Router/Switch/Server) để giám sát **lưu lượng mạng** và **thông tin trạng thái thiết bị** (CPU, RAM, trạng thái cổng)."
  },
  {
    "id": "c6-48",
    "chapter": 6,
    "topic": "Tấn công Thụ động vs Chủ động",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Hành vi nào sau đây thuộc dạng **tấn công thụ động (Passive Attack)**, và tấn công thụ động đánh trực tiếp vào nguyên tắc cốt lõi nào của **CIA**?",
    "options": [
      "DoS/DDoS · Đánh vào tính Sẵn sàng",
      "Scan port / Nghe lén lưu lượng · Đánh vào tính Bí mật (Confidentiality)",
      "Mã hóa dữ liệu Ransomware · Đánh vào tính Toàn vẹn",
      "Bẻ mật khẩu chiếm quyền · Đánh vào tính Sẵn sàng"
    ],
    "answer": 1,
    "explanation": "**Tấn công thụ động (Passive)** như nghe lén (sniffing), phân tích lưu lượng, quét cổng (**Scan port**) không sửa đổi hay phá hủy dữ liệu mà âm thầm thu thập thông tin → vi phạm **Tính bí mật (Confidentiality)**."
  },
  {
    "id": "c6-49",
    "chapter": 6,
    "topic": "Tấn công DoS",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Tấn công **DoS (Denial of Service)** thuộc loại tấn công chủ động (Active Attack). Đặc điểm nào sau đây **KHÔNG** phải là mô tả của tấn công DoS?",
    "options": [
      "Chiếm dụng băng thông đường truyền mạng",
      "Chiếm dụng cạn kiệt tài nguyên (CPU, RAM, hàng đợi kết nối) của Server",
      "Làm người dùng hợp pháp không thể truy xuất được vào Server",
      "Trực tiếp xóa dữ liệu lưu trữ trên ổ cứng của Server"
    ],
    "answer": 3,
    "explanation": "Mục tiêu của **DoS/DDoS** là đánh sập **tính Sẵn sàng (Availability)** bằng cách làm cạn băng thông/tài nguyên khiến người dùng hợp lệ không truy cập được — DoS **không trực tiếp xóa dữ liệu** trên Server."
  },
  {
    "id": "c6-50",
    "chapter": 6,
    "topic": "Mã hóa & CIA",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Phương pháp **mã hóa dữ liệu (Encryption)** đảm bảo trực tiếp nguyên tắc nào của CIA, và khác biệt cốt lõi giữa **mã hóa đối xứng** và **bất đối xứng** là gì?",
    "options": [
      "Đảm bảo Sẵn sàng · Đối xứng dùng 2 khóa, bất đối xứng dùng 1 khóa",
      "Đảm bảo Bí mật (Confidentiality) · Đối xứng dùng chung 1 khóa bí mật; bất đối xứng dùng cặp khóa Công khai (Public) & Riêng tư (Private)",
      "Đảm bảo Chống chối bỏ · Cả hai đều không cần khóa",
      "Đảm bảo Toàn vẹn · Đối xứng chỉ dùng cho Email"
    ],
    "answer": 1,
    "explanation": "**Mã hóa** chuyển bản rõ thành bản mã giúp bảo vệ **Tính bí mật (Confidentiality)**: **Đối xứng** (AES) dùng chung 1 khóa bí mật để mã hóa & giải mã; **Bất đối xứng** (RSA/ECC) dùng cặp khóa Public Key & Private Key."
  },
  {
    "id": "c6-51",
    "chapter": 6,
    "topic": "Bảo mật nhiều lớp",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Trong chiến lược **Bảo mật nhiều lớp (Defense in Depth)**, biện pháp nào thuộc lớp **Physical (Vật lý)** và biện pháp nào thuộc lớp **Application (Ứng dụng)**?",
    "options": [
      "Physical: Firewall · Application: Camera giám sát",
      "Physical: Camera, khóa cửa, kiểm soát ra vào · Application: Antivirus, WAF",
      "Physical: Mã hóa dữ liệu · Application: Cáp quang",
      "Physical: Antivirus · Application: Firewall lọc gói"
    ],
    "answer": 1,
    "explanation": "Phân lớp phòng thủ rõ ràng: **Physical** (Camera, khóa từ, tủ rack) → **Network** (Firewall, IDS/IPS, VLAN) → **Application** (Antivirus, WAF, vá lỗi phần mềm) → **Data** (Mã hóa, sao lưu)."
  },
  {
    "id": "c6-52",
    "chapter": 6,
    "topic": "3 mục tiêu thời gian bảo mật",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Để đảm bảo một hệ thống CNTT an toàn, **3 mục tiêu quản trị thời gian** đúng của người quản trị bảo mật là gì?",
    "options": [
      "Giảm Time to compromise · Tăng Time to detect · Tăng Time to recover",
      "Tăng Time to compromise (khó bị phá vỡ hơn) · Giảm Time to detect (phát hiện nhanh hơn) · Giảm Time to recover (khôi phục nhanh hơn)",
      "Tăng cả 3 chỉ số thời gian trên",
      "Giảm cả 3 chỉ số thời gian trên"
    ],
    "answer": 1,
    "explanation": "Bất đẳng thức vàng của an toàn thông tin: hệ thống an toàn khi **`Time to Compromise > Time to Detect + Time to Recover`** → phải **Tăng** thời gian bị xâm nhập và **Giảm** thời gian phát hiện (MTTD) & khôi phục (MTTR)!"
  },
  {
    "id": "c6-53",
    "chapter": 6,
    "topic": "3 trụ cột an toàn CNTT",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Để nâng cao hiệu quả giải pháp an toàn cho hệ thống CNTT, tổ chức cần tập trung đầu tư đồng bộ vào **3 trụ cột chính** nào?",
    "options": [
      "Phần cứng, Cáp mạng, Điện dự phòng",
      "Con người (People), Quy trình (Process) và Công nghệ (Technology)",
      "Chỉ mua Firewall đắt tiền, tăng ngân sách và thuê thêm nhân viên",
      "Mật khẩu dài, VPN và đổi địa chỉ IP hằng ngày"
    ],
    "answer": 1,
    "explanation": "An toàn thông tin không chỉ là mua công cụ: mọi hệ thống bảo mật bền vững (và SOC) đều dựa trên **3 trụ cột: Con người – Quy trình – Công nghệ**."
  },
  {
    "id": "c6-54",
    "chapter": 6,
    "topic": "Phân loại lỗ hổng",
    "tag": "Đề thi UTE",
    "examHot": true,
    "prompt": "Người quản trị để nguyên **cấu hình mặc định** của thiết bị mạng và **đặt mật khẩu đơn giản** (`admin/123456`) đã gây ra loại lỗ hổng nào?",
    "options": [
      "Lỗ hổng về mặt kỹ thuật phần cứng",
      "Lỗ hổng về mặt quản trị hệ thống",
      "Lỗ hổng của giao thức TCP/IP",
      "Lỗ hổng vật lý đường truyền"
    ],
    "answer": 1,
    "explanation": "Giữ cấu hình mặc định, không tắt dịch vụ thừa và đặt mật khẩu yếu là sai sót trong khâu vận hành → thuộc nhóm **lỗ hổng về mặt quản trị hệ thống**."
  }
];
