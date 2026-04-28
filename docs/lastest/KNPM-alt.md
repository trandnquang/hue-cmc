# TÀI LIỆU KỸ NGHỆ PHẦN MỀM
# HỆ THỐNG QUẢN LÝ CỬA HÀNG CHO THUÊ CỔ PHỤC HUẾ (QLCP)

**Phiên bản tài liệu:** 3.0 — Final  
**Ngày cập nhật:** Ngày 27 tháng 4 năm 2026  
**Loại tài liệu:** Đồ án Tốt nghiệp — Kỹ nghệ Phần mềm  
**Phân loại:** Nội bộ — Dùng cho mục đích học thuật

---

## MỤC LỤC

1. [Tổng quan Dự án](#1-tổng-quan-dự-án)
2. [Giả định Nghiệp vụ](#2-giả-định-nghiệp-vụ)
3. [Phạm vi Dự án](#3-phạm-vi-dự-án)
4. [Tác nhân & Phân quyền](#4-tác-nhân--phân-quyền)
5. [Yêu cầu Chức năng](#5-yêu-cầu-chức-năng)
6. [Yêu cầu Phi chức năng](#6-yêu-cầu-phi-chức-năng)
7. [Mô hình Use Case](#7-mô-hình-use-case)
8. [Thiết kế Kiến trúc Hệ thống](#8-thiết-kế-kiến-trúc-hệ-thống)
9. [Thiết kế Lớp & Mô hình Miền](#9-thiết-kế-lớp--mô-hình-miền)
10. [Thiết kế Cơ sở Dữ liệu](#10-thiết-kế-cơ-sở-dữ-liệu)
11. [Biểu đồ Hoạt động](#11-biểu-đồ-hoạt-động)
12. [Biểu đồ Tuần tự](#12-biểu-đồ-tuần-tự)
13. [Đặc tả API](#13-đặc-tả-api)
14. [Ma trận Phân quyền](#14-ma-trận-phân-quyền)
15. [Phụ lục: Bảng Ánh xạ Thuật ngữ](#15-phụ-lục-bảng-ánh-xạ-thuật-ngữ)

--- 

## 1. TỔNG QUAN DỰ ÁN

### 1.1 Đặt vấn đề & Bối cảnh Thực tiễn

Thừa Thiên Huế là vùng đất sở hữu một hệ thống di sản văn hóa phi vật thể đặc biệt phong phú, là cái nôi của y phục cung đình triều Nguyễn — các loại trang phục như **Áo Nhật Bình, Áo Giao Lĩnh, Áo Tấc, Áo Ngũ Thân** không chỉ là trang phục đơn thuần mà còn là hiện vật văn hóa mang giá trị lịch sử và thẩm mỹ cao. Trong bối cảnh du lịch di sản bùng nổ sau đại dịch — đặc biệt với sự lan tỏa mạnh mẽ của trào lưu chụp ảnh cổ phong trên mạng xã hội — nhu cầu thuê cổ phục tại Huế đã tăng trưởng đột biến và không có dấu hiệu hạ nhiệt.

Tuy nhiên, đây là loại hàng hóa đặc thù với những thách thức quản lý hoàn toàn khác biệt so với các mô hình cho thuê thông thường:

**Thứ nhất, giá trị tài sản cao và phân tán.** Một bộ Nhật Bình hoàn chỉnh bao gồm áo và phụ kiện đi kèm (mấn, trâm, quạt, thắt lưng...) có thể có giá trị tham chiếu lên đến 1.500.000 – 2.000.000 VNĐ. Khi kho hàng có trên 200 đơn vị sản phẩm vật lý, tổng tài sản quản lý dễ dàng vượt ngưỡng 300–400 triệu đồng. Đây là con số đủ lớn để bất kỳ sự thất thoát hay tính toán nhầm nào cũng gây ra hậu quả tài chính nghiêm trọng.

**Thứ hai, vòng đời sản phẩm phức tạp.** Không giống đồ điện tử hay dụng cụ cứng, cổ phục làm từ lụa, gấm, nhung — những chất liệu nhạy cảm với mọi tác động vật lý. Sau mỗi lần thuê, mỗi sản phẩm phải đi qua ít nhất một trong các trạng thái: giặt hơi, ủi phẳng, kiểm tra đường may, đôi khi là thêu lại hoặc vá lại. Quản lý song song 50–100 sản phẩm đang trong các giai đoạn xử lý khác nhau bằng tay là điều gần như bất khả thi.

**Thứ ba, rủi ro tranh chấp tài chính.** Tiền đặt cọc và phí phạt quá hạn là những chủ đề nhạy cảm với du khách — những người vốn không quen với quy trình thuê cổ phục. Khi mọi tính toán đều dựa vào trí nhớ nhân viên và không có hóa đơn điện tử minh bạch, xác suất phát sinh tranh chấp là rất cao, đặc biệt với khách nước ngoài.

Trong bối cảnh đó, một số cơ sở kinh doanh cho thuê cổ phục quy mô lớn tại Huế hiện đang tiếp đón trung bình **30–50 lượt khách/ngày** trong mùa cao điểm (Festival Huế, Tết Nguyên Đán, mùa hè). Với quy mô vận hành này, việc duy trì quy trình quản lý thủ công không còn là lựa chọn khả thi về mặt kinh tế lẫn rủi ro.

### 1.2 Hiện trạng & Điểm nghẽn trong Quản lý Truyền thống

Khảo sát thực tế quy trình vận hành tại các cơ sở cho thuê cổ phục cho thấy bốn nhóm vấn đề cốt lõi tạo nên "điểm nghẽn hệ thống":

| Mã | Vấn đề | Hậu quả trực tiếp |
|:---|:-------|:------------------|
| **P1** | **Định danh tài sản mờ nhạt:** Không có mã định danh duy nhất (Barcode/QR) cho từng sản phẩm vật lý. Chỉ dựa vào nhãn viết tay, dễ bong tróc, mờ nhạt | Giao nhầm kích cỡ, không thể truy vết lịch sử sử dụng từng đơn vị sản phẩm, không thể xác định nguyên nhân hư hỏng; nguy cơ thất thoát phụ kiện |
| **P2** | **Tài chính thủ công, phụ thuộc cá nhân:** Tính phí thuê, phí phạt quá hạn, hoàn tiền cọc hoàn toàn phụ thuộc vào trí nhớ nhân viên | Sai số tính toán, tranh chấp với khách hàng không có căn cứ minh bạch, thất thu khó kiểm chứng |
| **P3** | **Rủi ro pháp lý từ việc quản lý giấy tờ:** Tập quán thu giữ CCCD vật lý của khách làm bảo đảm vi phạm quy định pháp luật về bảo vệ thông tin cá nhân | Rủi ro pháp lý, mất uy tín, không có cơ chế tổ chức để tránh thất lạc giấy tờ |
| **P4** | **Mù thông tin kho hàng theo thời gian thực:** Không phân biệt được sản phẩm đang sẵn sàng với sản phẩm đang giặt, đang sửa hay đã hỏng | Nhận đặt cọc từ khách nhưng không có sản phẩm đủ điều kiện giao, gây mất uy tín và bồi thường |

Đặc biệt, vấn đề **P4** còn có hệ quả kép: khi không biết chính xác trạng thái kho, cửa hàng vừa có thể từ chối nhầm khách (sản phẩm thực ra đã về kho nhưng chưa cập nhật), vừa có thể nhận quá nhiều đặt cọc (overpromise) cho cùng một khoảng thời gian.

### 1.3 Mục tiêu Giải pháp

Hệ thống QLCP được xây dựng với triết lý thiết kế trung tâm: **"Mọi trang phục, mọi đồng tiền, đều phải có vết."** Nghĩa là, hệ thống phải đảm bảo bất kỳ sản phẩm vật lý nào cũng có trạng thái xác định tại mọi thời điểm, và bất kỳ giao dịch tài chính nào cũng phải được ghi lại thành bản ghi bất biến (immutable record).

Bốn mục tiêu chiến lược được xác định:

| Mã MT | Mục tiêu | Chỉ số đo lường |
|:------|:---------|:----------------|
| **MT-01** | **Xóa bỏ điểm mù kho hàng** qua Barcode định danh duy nhất kết hợp Máy trạng thái hữu hạn (FSM) **7 trạng thái**, tích hợp giao diện Kanban trực quan | Sai lệch tồn kho thực tế vs hệ thống < 1% sau 3 tháng vận hành |
| **MT-02** | **Tự động hóa toàn bộ dòng tiền** — tính tiền cọc, phí thuê, phí phạt quá hạn, tất toán hoàn cọc — theo thuật toán xác định, không phụ thuộc nhân viên | Thời gian lập phiếu < 3 phút; sai số tính toán = 0% |
| **MT-03** | **Tuân thủ pháp luật bảo vệ dữ liệu** — tuyệt đối không lưu ảnh CCCD; định danh khách qua số điện thoại và số VNeID dạng text | Không phát sinh sự cố bảo mật thông tin cá nhân |
| **MT-04** | **Trang bị công cụ DSS cho Quản lý** qua Dashboard tổng hợp doanh thu, Utilization Rate, cảnh báo phiếu quá hạn, đối soát dòng tiền theo ca | Quản lý tự tra cứu báo cáo không cần nhân viên tổng hợp thủ công |

### 1.4 Phạm vi Dự án

**Trong phạm vi (In-Scope):**

| Phân hệ | Chức năng cốt lõi |
|:--------|:------------------|
| **Xác thực & Phân quyền** | Đăng nhập RBAC 3 vai trò, đổi mật khẩu, quản lý tài khoản nhân viên, audit log |
| **Quản lý Danh mục** | CRUD Loại trang phục, Mẫu trang phục, Trang phục vật lý (Barcode), Phụ kiện |
| **Nghiệp vụ Cho thuê** | Lập phiếu thuê (POS Check-out), tính cọc tự động, in biên nhận |
| **Nghiệp vụ Nhận Trả** | Nhận trả sản phẩm (Check-in), đối chiếu checklist, tính phí phạt, tất toán |
| **Quản lý Kho** | FSM **7 trạng thái**, giao diện Kanban, ghi nhận bảo trì |
| **Quản lý Khách hàng** | Hồ sơ khách, điểm uy tín, blacklist, lịch sử thuê |
| **Báo cáo & Dashboard** | Doanh thu, Utilization Rate, cảnh báo quá hạn, chốt ca đối soát |
| **Cấu hình Hệ thống** | Bảng giá, tỉ lệ phí phạt, thời gian châm chước (append-only) |

**Ngoài phạm vi (Out-of-Scope):** đặt lịch trực tuyến; ứng dụng di động khách hàng; tích hợp cổng thanh toán điện tử; quản lý nhân sự và lương; kế toán thuế chuyên sâu; quản lý nhập hàng từ nhà cung cấp.

---

## 2. GIẢ ĐỊNH NGHIỆP VỤ

Các giả định dưới đây xác lập nền tảng cho toàn bộ quy tắc nghiệp vụ và quyết định thiết kế hệ thống. Mọi implementation phải tham chiếu về bảng này khi có xung đột logic.

| Mã GA | Lĩnh vực | Nội dung Giả định | Cơ sở |
|:------|:---------|:------------------|:------|
| **GA-01** | Quy định Hình thức đặt cọc | Tuyệt đối **không** giữ CCCD vật lý và không lưu ảnh chụp CCCD. Hình thức bảo đảm ưu tiên là **tiền mặt/chuyển khoản**. Nếu khách không đủ tiền mặt: chấp nhận giữ giấy tờ thay thế (Bằng lái xe, Hộ chiếu, Thẻ SV). Hệ thống chỉ ghi nhận **số VNeID dạng văn bản** để định danh khách và ghi rõ **tên loại giấy tờ đang giữ** | Quy định nội bộ |
| **GA-02** | Tính toán tiền cọc | Tiền đặt cọc được tính theo **tỷ lệ % của tổng phí thuê trang phục chính** (không bao gồm phụ kiện vì phụ kiện miễn phí), phản ánh mức độ rủi ro theo hạng thành viên: **VANG_LAI = 50%, THAN_THIET = 35%, VIP = 15%**. Tỷ lệ giảm dần thể hiện sự tin tưởng tích lũy nhưng luôn lớn hơn 0. Rủi ro tài sản phụ kiện được xử lý riêng qua cơ chế đền bù khi trả đồ (BR-14, BR-15) | Chính sách quản trị rủi ro |
| **GA-03** | Phí phạt quá hạn | Phí phạt tính theo đơn vị **giờ** (làm tròn lên — ceiling). Thời gian châm chước **30 phút** miễn phí kể từ hạn trả. Sau đó: `PhiPhat = TongTienThue × TiLePhiPhatMoiGio × SoGioTre`. Trường hợp trễ **> 8 giờ hoặc qua đêm**, tính thêm **1 ngày thuê**. Chỉ Quản lý được miễn/giảm phạt | Thông lệ kinh doanh tại Huế |
| **GA-04** | Mô hình kinh doanh | **Khách đến trực tiếp tại quầy** — không hỗ trợ đặt lịch online, giao hàng hay thanh toán điện tử | Phạm vi dự án |
| **GA-05** | Danh mục sản phẩm | Hỗ trợ: Áo Nhật Bình, Áo Giao Lĩnh, Áo Tấc, Áo Ngũ Thân, Hanbok | Nghiên cứu thị trường Huế |
| **GA-06** | Vòng đời sản phẩm | Mỗi trang phục vật lý trải qua **7 trạng thái** theo FSM: `SAN_SANG → DANG_THUE → {CHO_KIEM_DINH / CHO_THU_HOI} → {DANG_GIAT / DANG_SUA / SAN_SANG}` hoặc kết thúc tại `HU_HONG`. Trạng thái `CHO_THU_HOI` (`PENDING_RETRIEVAL`) kích hoạt khi phiếu chuyển `CON_NO` nhưng tài sản chưa về kho | Luồng vận hành thực tế |
| **GA-07** | Bất biến Snapshot giá | Khi checkout, `gia_thue_snapshot` và `gia_coc_snapshot` trong `CHI_TIET_PHIEU_THUE` được khóa cứng. Thay đổi giá sau không ảnh hưởng phiếu cũ | Nguyên tắc toàn vẹn tài chính |
| **GA-08** | Phụ kiện | Quản lý theo **tồn kho số lượng tổng** (không theo barcode). Phụ kiện có `gia_tri_den_bu` phục vụ tính đền bù khi mất/hỏng; **không tính vào cơ sở cọc** (GA-02) | Thực tế vận hành |
| **GA-09** | Đền bù phụ kiện | Mất: đền 100% `gia_tri_den_bu`. Hư hỏng: đền theo hệ số do Quản lý cấu hình trong `CAU_HINH_HE_THONG` | Quy định nghiệp vụ |
| **GA-10** | Hạng thành viên khách hàng | Hệ thống tự động phân loại khách hàng theo lịch sử giao dịch: **VANG_LAI** (dưới 3 lần thuê), **THAN_THIET** (từ 3 lần trở lên), **VIP** (từ 10 lần trở lên). Hạng thành viên ảnh hưởng trực tiếp đến tỷ lệ đặt cọc (GA-02) | Chính sách khách hàng |
| **GA-11** | Phụ kiện trên hóa đơn | Phụ kiện đi kèm **không tính phí thuê** (`gia_thue = 0`) nhưng bắt buộc ghi vào phiếu để đối chiếu khi nhận trả và truy cứu trách nhiệm | Thực tế nghiệp vụ |

---

## 3. PHẠM VI DỰ ÁN

Đã nêu tại Mục 1.4. Xem thêm ma trận phân quyền tại Mục 14.

---

## 4. TÁC NHÂN & PHÂN QUYỀN

Hệ thống xác định ba tác nhân chính theo mô hình **RBAC (Role-Based Access Control)**:

| Tác nhân | Mô tả nghiệp vụ | Mục tiêu hệ thống | Quyền hạn | Giới hạn |
|:---------|:----------------|:------------------|:----------|:---------|
| **A1 — Lễ tân** | Tiếp đón khách, tư vấn, lập phiếu, nhận trả, quản lý hồ sơ KH | Lập phiếu nhanh < 3 phút; không bỏ sót tài sản khi nhận trả | Tạo/sửa/xem phiếu thuê; CRUD thông tin KH; tra cứu kho; xem cảnh báo quá hạn | Không xóa phiếu COMPLETED; không xem doanh thu tổng; không sửa đơn giá; không cập nhật FSM kho |
| **A2 — Thủ kho** | Kiểm định trang phục sau trả, cập nhật FSM, ghi nhận bảo trì | Không có trang phục ở trạng thái không xác định | Cập nhật trạng thái SP theo FSM; ghi bảo trì; xem tồn kho (read-only) | Không lập phiếu; không can thiệp tài chính; không xem doanh thu |
| **A3 — Quản lý** | Giám sát toàn bộ, quản lý tài sản chiến lược, cấu hình hệ thống | Xem báo cáo real-time; ra quyết định dựa trên dữ liệu | Toàn quyền hệ thống; cấu hình giá/phí; quản lý nhân viên; tất cả báo cáo; chốt ca | Không xóa phiếu COMPLETED (bảo toàn audit trail) |

---

## 5. YÊU CẦU CHỨC NĂNG

### 5.1 Nhóm FR-01: Xác thực & Phân quyền

| Mã FR | Tên chức năng | Actor | Mô tả chi tiết | Business Rules |
|:------|:-------------|:------|:---------------|:---------------|
| FR-01-01 | Đăng nhập hệ thống | A1, A2, A3 | Xác thực username/password; phát hành JWT Token (30 phút); ghi audit log | Sai mật khẩu 5 lần liên tiếp → khóa tài khoản 15 phút [BR-01, BR-02] |
| FR-01-02 | Đăng xuất | A1, A2, A3 | Hủy session phía client; ghi log thời điểm đăng xuất | |
| FR-01-03 | Đổi mật khẩu | A1, A2, A3 | Xác nhận mật khẩu cũ; mật khẩu mới ≥ 8 ký tự, có chữ hoa và số | Không trùng 3 mật khẩu gần nhất |
| FR-01-04 | Quản lý tài khoản nhân viên | A3 | CRUD tài khoản; gán vai trò; soft-delete | Không xóa TK đang có phiếu ACTIVE; tối thiểu 1 TK QUANLY |
| FR-01-05 | Đặt lại mật khẩu | A3 | Reset mật khẩu nhân viên về giá trị tạm; ghi audit log | Nhân viên bắt buộc đổi mật khẩu lần đăng nhập tiếp theo |

### 5.2 Nhóm FR-02: Quản lý Danh mục & Kho

| Mã FR | Tên chức năng | Actor | Mô tả chi tiết | Business Rules |
|:------|:-------------|:------|:---------------|:---------------|
| FR-02-01 | CRUD Loại trang phục | A3 | Quản lý danh mục cha: Nhật Bình, Áo Tấc, Áo Giao Lĩnh... | Không xóa nếu có MauTrangPhuc đang dùng |
| FR-02-02 | CRUD Mẫu trang phục | A3 | Thêm mẫu thiết kế: tên, giá thuê, giá trị tài sản | `gia_thue > 0`; `gia_tri_tai_san > 0`; TenMau unique trong Loại |
| FR-02-03 | Quản lý SP vật lý (Barcode) | A3 | Tạo instance vật lý với barcode duy nhất; in nhãn barcode | Barcode UNIQUE toàn hệ thống; trạng thái khởi tạo = IN_STORE |
| FR-02-04 | Cập nhật trạng thái SP (FSM) | A2, A3 | Chuyển trạng thái theo FSM đã định nghĩa (GA-06) | Chỉ chuyển theo chiều hợp lệ; ghi audit log mỗi lần đổi [BR-09] |
| FR-02-05 | CRUD Phụ kiện | A3 | Quản lý phụ kiện: tên, giá trị đền bù, tồn kho | `so_luong_ton ≥ 0`; không xóa vật lý |
| FR-02-06 | Tra cứu sản phẩm | A1, A2, A3 | Tìm kiếm theo tên/barcode/loại/trạng thái; real-time | |
| FR-02-07 | Ghi nhận bảo trì | A2 | Ghi loại lỗi, mô tả, chi phí ước tính, ngày dự kiến hoàn tất | Bản ghi LICH_SU_BAO_TRI là **Immutable** — không DELETE hay UPDATE |

### 5.3 Nhóm FR-03: Quản lý Khách hàng

| Mã FR | Tên chức năng | Actor | Mô tả chi tiết | Business Rules |
|:------|:-------------|:------|:---------------|:---------------|
| FR-03-01 | Tra cứu / Tạo mới KH | A1, A3 | Tìm qua SĐT; nếu không có → form tạo mới | SoDienThoai UNIQUE; 10 số bắt đầu bằng 0 |
| FR-03-02 | Cập nhật thông tin KH | A1, A3 | Sửa thông tin cơ bản; ghi log thay đổi | |
| FR-03-03 | Xem lịch sử thuê | A1, A3 | Danh sách phiếu thuê của KH theo thời gian | |
| FR-03-04 | Quản lý Blacklist | A3 | Bật/tắt cờ blacklist; ghi lý do; Lễ tân nhận cảnh báo đỏ | Cần xác nhận PIN Quản lý để tạo phiếu cho KH blacklist [GA-10] |

### 5.4 Nhóm FR-04: Nghiệp vụ Cho thuê (Check-out)

| Mã FR | Tên chức năng | Actor | Mô tả chi tiết | Business Rules |
|:------|:-------------|:------|:---------------|:---------------|
| FR-04-01 | Lập phiếu thuê | A1 | Chọn KH → Quét barcode SP → Chọn phụ kiện → Nhập giờ hẹn trả → Xác nhận | Chỉ SP ở trạng thái IN_STORE mới được chọn; mỗi phiếu ≥ 1 SP [BR-04] |
| FR-04-02 | Tính tiền cọc tự động | System | `TienCoc = TongTienThue × TiLeCoc(hangThanhVien)`; VANG_LAI=50%, THAN_THIET=35%, VIP=15% của tổng phí thuê trang phục chính — phụ kiện không tính vào cơ sở cọc | Hiển thị breakdown chi tiết; dùng giá snapshot [GA-02, GA-07] |
| FR-04-03 | Ghi nhận tình trạng SP trước thuê | A1 | Ghi lại trạng thái vật lý sơ bộ trước khi giao khách (làm cơ sở đối chiếu khi trả) | Lưu vào `tinh_trang_truoc_thue`; NULL = hoàn hảo [FR-04-03] |
| FR-04-04 | Khóa trạng thái SP | System | Tự động chuyển IN_STORE → RENTED khi phiếu được xác nhận | ACID Transaction; rollback nếu lỗi [BR-05] |
| FR-04-05 | Ghi nhận giao dịch Thu cọc | System | INSERT vào LICH_SU_THANH_TOAN (loai = THU) | Immutable; phục vụ chốt ca [UC-21] |
| FR-04-06 | In hóa đơn / biên nhận | A1 | In biên nhận: mã phiếu, thông tin KH, danh sách SP+PK, tiền cọc, giờ hẹn trả, điều khoản phí phạt | |

### 5.5 Nhóm FR-05: Nghiệp vụ Nhận Trả (Check-in)

| Mã FR | Tên chức năng | Actor | Mô tả chi tiết | Business Rules |
|:------|:-------------|:------|:---------------|:---------------|
| FR-05-01 | Mở phiếu thuê để xử lý trả | A1 | Tra cứu bằng mã phiếu hoặc SĐT KH | |
| FR-05-02 | Đối chiếu checklist | A1 | Tích xác nhận từng SP và số lượng phụ kiện trả về | Bắt buộc đối chiếu đủ trước khi tất toán |
| FR-05-03 | Tính phí phạt quá hạn | System | `if ThucTeTra > DuKienTra + GioChapNhan: PhiPhat = TongTienThue × TiLe × SoGioTre` | `PhiPhat ≤ TienCoc`; SoGioTre = ceiling [GA-03] |
| FR-05-04 | Tính tiền tất toán | System | `SoDu = TienCoc - TongTienThue - PhiPhat - PhiDenBu`; Dương → hoàn khách; Âm → thu thêm | |
| FR-05-05 | Tất toán hóa đơn | A1 | Xác nhận hóa đơn cuối, cập nhật phiếu → COMPLETED | Phiếu COMPLETED không được sửa [BR-08] |
| FR-05-06 | Chuyển SP về AWAITING_INSPECTION | System | Tự động sau khi check-in hoàn tất | ACID Transaction kết hợp FR-05-05 |
| FR-05-07 | Ghi nhận giao dịch Hoàn/Thu thêm | System | INSERT vào LICH_SU_THANH_TOAN (CHI nếu hoàn, THU nếu thu thêm) | Immutable |

### 5.6 Nhóm FR-06: Kiểm định & Bảo trì (Thủ kho)

| Mã FR | Tên chức năng | Actor | Mô tả chi tiết | Business Rules |
|:------|:-------------|:------|:---------------|:---------------|
| FR-06-01 | Xem danh sách SP chờ kiểm định | A2 | Lọc SP có trạng thái AWAITING_INSPECTION | Real-time update |
| FR-06-02 | Kiểm định sản phẩm | A2 | Chọn SP → Đánh giá → Chuyển sang: IN_STORE / WASHING / UNDER_REPAIR | Ghi log: ai, lúc nào, chuyển từ → đến [BR-09] |
| FR-06-03 | Ghi nhận hư hỏng & bảo trì | A2 | Form: loại lỗi, mô tả, chi phí ước tính, ngày dự kiến hoàn tất | Khi chuyển UNDER_REPAIR bắt buộc tạo LICH_SU_BAO_TRI trong cùng Transaction |
| FR-06-04 | Hoàn tất bảo trì | A2 | Xác nhận sửa xong → IN_STORE; hoặc không thể sửa → DAMAGED | Cập nhật `ngay_hoan_tat` trong LICH_SU_BAO_TRI |

### 5.7 Nhóm FR-07: Báo cáo, Dashboard & Cấu hình

| Mã FR | Tên chức năng | Actor | Mô tả chi tiết | Business Rules |
|:------|:-------------|:------|:---------------|:---------------|
| FR-07-01 | Dashboard doanh thu | A3 | Doanh thu theo ngày/tháng/năm; biểu đồ | Chỉ tính phiếu trạng thái COMPLETED |
| FR-07-02 | Thống kê tần suất trang phục | A3 | Top SP thuê nhiều nhất; SP tồn kho lâu nhất | Hỗ trợ quyết định nhập hàng / thanh lý |
| FR-07-03 | Cảnh báo phiếu quá hạn | A1, A3 | Danh sách phiếu ACTIVE đang quá `ngay_tra_du_kien`; màu đỏ | Tự động làm mới mỗi 15 phút |
| FR-07-04 | Chốt Ca / Đối soát Dòng tiền | A3 | Tổng hợp LICH_SU_THANH_TOAN theo phương thức: Thu TM, Thu CK, Chi TM, Chi CK | Số tiền mặt trong két = `SUM(so_tien) WHERE loai=THU AND phuong_thuc=TIEN_MAT - SUM(so_tien) WHERE loai=CHI AND phuong_thuc=TIEN_MAT` |
| FR-07-05 | Cấu hình tham số tài chính | A3 | Thiết lập: `TiLePhiPhatMoiGio`, `GioChapNhan` | Mỗi lần thay đổi INSERT bản ghi mới vào CAU_HINH_HE_THONG (append-only) |
| FR-07-06 | Xuất báo cáo | A3 | Export sang Excel (.xlsx) | |

### 5.8 Quy tắc Nghiệp vụ Quan trọng (Business Rules)

| Mã BR | Quy tắc | Phạm vi áp dụng |
|:------|:--------|:----------------|
| BR-01 | Mật khẩu lưu dưới dạng BCrypt hash (cost ≥ 12). Không so sánh plaintext | Đăng nhập |
| BR-02 | Khóa tài khoản 15 phút sau 5 lần nhập sai liên tiếp | Đăng nhập |
| BR-03 | Tiền cọc = `TongTienThue × TiLeCoc(hangThanhVien)`: VANG_LAI=50%, THAN_THIET=35%, VIP=15%. Phụ kiện không tính vào cơ sở cọc. Tỷ lệ configurable qua CAU_HINH_HE_THONG; Lễ tân không được tự thay đổi | Lập phiếu |
| BR-04 | Chỉ SP có trạng thái IN_STORE mới được quét vào phiếu | Lập phiếu |
| BR-05 | ACID Transaction bắt buộc: INSERT phiếu + UPDATE trạng thái SP phải commit/rollback đồng thời | Lập phiếu, Tất toán |
| BR-06 | Phí phạt = TongTienThue × TiLe × SoGioTre (ceiling). Giới hạn ≤ TienCoc | Tính phí phạt |
| BR-07 | Phí đền bù hư hỏng/mất do Lễ tân nhập thủ công dựa trên gia_tri_tai_san | Nhận trả |
| BR-08 | Phiếu trạng thái COMPLETED là Immutable — không UPDATE, không DELETE | Toàn hệ thống |
| BR-09 | Mỗi thay đổi trạng thái SP phải ghi AUDIT_LOG: staffId, barcodeId, oldState, newState, timestamp | Thủ kho |
| BR-10 | Soft-delete cho MauTrangPhuc và PhuKien — không xóa vật lý để bảo toàn FK lịch sử | Danh mục |
| BR-11 | Snapshot giá tại thời điểm checkout là bất biến | Lập phiếu |
| BR-12 | LICH_SU_BAO_TRI là Immutable — chỉ thêm `ngay_hoan_tat` khi hoàn tất bảo trì | Bảo trì |
| BR-13 | KH blacklist cần PIN Quản lý mới được tạo phiếu. Ghi audit log với `actorOverride` | Lập phiếu |

---

## 6. YÊU CẦU PHI CHỨC NĂNG

### 6.1 Hiệu năng (Performance)

| Tiêu chí | Đặc tả | Cơ sở kỹ thuật |
|:---------|:-------|:---------------|
| Response Time tra cứu | < 500ms với bảng ≤ 100.000 bản ghi | Index trên `barcode_id`, `so_dien_thoai`, `trang_thai` |
| Response Time tạo phiếu | < 2 giây (bao gồm Transaction DB) | Connection pooling; async non-blocking I/O |
| Thông lượng đồng thời | ≥ 50 giao dịch đồng thời không deadlock | Row-level Pessimistic Lock (PostgreSQL FOR UPDATE) |
| Tải Dashboard | < 3 giây với dữ liệu 12 tháng | Aggregate query pre-compute; view tổng hợp |

### 6.2 Bảo mật (Security)

| Tiêu chí | Đặc tả |
|:---------|:-------|
| Xác thực mật khẩu | BCrypt salt cost factor ≥ 12; tuyệt đối không lưu plaintext |
| SQL Injection | 100% Parameterized Queries / Prepared Statements |
| Phân quyền RBAC | Kiểm tra quyền tại Server-side; không chỉ kiểm tra UI |
| JWT Token | HS256; expiry 30 phút; stateless |
| Mã hóa dữ liệu nhạy cảm | cccd_text mã hóa AES-256 trước khi lưu |
| Audit Log | Ghi đầy đủ: ai, làm gì, lúc nào, old_data → new_data cho mọi thao tác thay đổi |

### 6.3 Toàn vẹn Dữ liệu (Data Integrity)

| Tiêu chí | Đặc tả |
|:---------|:-------|
| ACID Transaction | Mọi nghiệp vụ phức tạp (lập phiếu, tất toán) gói trong 1 Transaction; Rollback tự động khi exception |
| Snapshot Pattern | `gia_thue_snapshot` trong CHI_TIET_PHIEU_THUE là bất biến sau checkout |
| Immutable Records | LICH_SU_BAO_TRI, phiếu COMPLETED không DELETE hay UPDATE |
| Referential Integrity | Toàn bộ Foreign Key được enforce tại Database level |
| Concurrency Safety | Pessimistic Lock ngăn 2 Lễ tân checkout cùng 1 barcode |
| Check Constraints | `so_luong_ton ≥ 0`; `sl_tra_bt + sl_tra_hu_hong + sl_mat = so_luong` (khi COMPLETED) |

### 6.4 Tính Khả dụng (Usability)

| Tiêu chí | Đặc tả |
|:---------|:-------|
| Ngôn ngữ | 100% tiếng Việt trên giao diện |
| Thông báo lỗi | Mô tả rõ vấn đề + hướng dẫn khắc phục; không mang hàm ý trách móc |
| Thời gian đào tạo | Nhân viên mới làm quen trong < 30 phút |
| Hỗ trợ Barcode | Tương thích thiết bị quét barcode quang học USB chuẩn HID |
| Kanban UI | Drag-and-drop trực quan cho Thủ kho quản lý trạng thái sản phẩm |

### 6.5 Độ Tin cậy (Reliability)

| Tiêu chí | Đặc tả |
|:---------|:-------|
| Backup | Tự động backup mỗi ngày lúc 22:00; giữ 30 bản gần nhất |
| Phục hồi | Khôi phục dữ liệu từ backup < 15 phút |
| Uptime | ≥ 99% trong giờ kinh doanh (08:00–20:00) |

---

## 7. MÔ HÌNH USE CASE

### 7.1 Sơ đồ Use Case Tổng quan

```mermaid
graph LR
    A1["👤 Lễ Tân (A1)"]
    A2["👤 Thủ Kho (A2)"]
    A3["👤 Quản Lý (A3)"]

    subgraph SYS["Phần mềm Quản lý Cổ phục Huế"]
        subgraph AUTH["Xác Thực"]
            UC01(["UC-01\nĐăng nhập"])
            UC02(["UC-02\nĐăng xuất"])
            UC03(["UC-03\nĐổi mật khẩu"])
        end
        subgraph LT_PKG["Nghiệp Vụ Lễ Tân"]
            UC09(["UC-09\nQuản lý Hồ sơ KH"])
            UC10(["UC-10\nLập Phiếu Thuê"])
            UC11(["UC-11\nTính Tiền Cọc"])
            UC12(["UC-12\nNhận Trả Đồ"])
            UC13(["UC-13\nTính Phí Phạt"])
            UC14(["UC-14\nTất Toán"])
            UC20(["UC-20\nCảnh Báo Quá Hạn"])
        end
        subgraph TK_PKG["Nghiệp Vụ Thủ Kho"]
            UC15(["UC-15\nKiểm Định SP"])
            UC16(["UC-16\nCập Nhật FSM"])
            UC17(["UC-17\nGhi Nhận Bảo Trì"])
        end
        subgraph DM_PKG["Danh Mục & Kho"]
            UC05(["UC-05\nQuản Lý Danh Mục"])
            UC06(["UC-06\nSP Vật Lý Barcode"])
            UC07(["UC-07\nTra Cứu SP"])
            UC08(["UC-08\nQuản Lý Phụ Kiện"])
        end
        subgraph QT_PKG["Quản Trị"]
            UC04(["UC-04\nQuản Lý NV"])
            UC18(["UC-18\nBáo Cáo Dashboard"])
            UC19(["UC-19\nCấu Hình Tài Chính"])
            UC21(["UC-21\nChốt Ca"])
        end
    end

    A1 --> UC01 & UC02 & UC03 & UC07 & UC09 & UC10 & UC12 & UC20
    A2 --> UC01 & UC02 & UC03 & UC07 & UC15
    A3 --> UC01 & UC02 & UC03 & UC04 & UC05 & UC06 & UC07 & UC08
    A3 --> UC09 & UC16 & UC18 & UC19 & UC20 & UC21

    UC10 -.->|include| UC09
    UC10 -.->|include| UC07
    UC10 -.->|include| UC11
    UC12 -.->|include| UC14
    UC15 -.->|include| UC07
    UC15 -.->|include| UC16
    UC06 -.->|include| UC05
    UC13 -..->|extend — trả trễ| UC12
    UC17 -..->|extend — SP hư| UC15
```

### 7.2 Danh sách Use Case Chính thức

| Mã UC | Tên Use Case | Actor chính | Quan hệ | Độ phức tạp |
|:------|:------------|:------------|:--------|:------------|
| UC-01 | Đăng nhập hệ thống | A1, A2, A3 | Độc lập | 🟡 Trung |
| UC-02 | Đăng xuất | A1, A2, A3 | Độc lập | 🟢 Thấp |
| UC-03 | Đổi mật khẩu | A1, A2, A3 | Độc lập | 🟢 Thấp |
| UC-04 | Quản lý tài khoản nhân viên | A3 | `<<extend>>` Thêm/Gán/Khóa/Reset | 🟡 Trung |
| UC-05 | Quản lý danh mục trang phục | A3 | Độc lập | 🟡 Trung |
| UC-06 | Quản lý SP vật lý (Barcode) | A3 | `<<include>>` UC-05 | 🟡 Trung |
| UC-07 | Tra cứu sản phẩm | A1, A2, A3 | Được gọi bởi UC-10, UC-15 | 🟢 Thấp |
| UC-08 | Quản lý phụ kiện & tồn kho | A3 | Độc lập | 🟡 Trung |
| UC-09 | Quản lý hồ sơ khách hàng | A1, A3 | `<<extend>>` Blacklist/Lịch sử | 🟡 Trung |
| UC-10 | Lập phiếu thuê (POS Check-out) | A1 | `<<include>>` UC-07, UC-09, UC-11 | 🔴 Cao |
| UC-11 | Tính tiền cọc tự động | System | `<<include>>` từ UC-10 | 🟡 Trung |
| UC-12 | Nhận trả đồ (Check-in) | A1 | `<<include>>` UC-14; `<<extend>>` UC-13 | 🔴 Cao |
| UC-13 | Tính phí phạt quá hạn | System | `<<extend>>` UC-12 [có điều kiện] | 🟡 Trung |
| UC-14 | Tất toán hóa đơn | A1 | `<<include>>` từ UC-12 | 🟡 Trung |
| UC-15 | Kiểm định SP sau trả | A2 | `<<include>>` UC-07, UC-16; `<<extend>>` UC-17 | 🔴 Cao |
| UC-16 | Cập nhật trạng thái SP (FSM) | A2, A3 | `<<include>>` từ UC-15 | 🟡 Trung |
| UC-17 | Ghi nhận bảo trì / hư hỏng | A2 | `<<extend>>` UC-15 [điều kiện] | 🟡 Trung |
| UC-18 | Xem báo cáo & Dashboard DSS | A3 | `<<extend>>` Xuất Excel/Thống kê | 🟡 Trung |
| UC-19 | Cấu hình tham số tài chính | A3 | Độc lập | 🟢 Thấp |
| UC-20 | Xem cảnh báo phiếu quá hạn | A1, A3 | Độc lập | 🟢 Thấp |
| UC-21 | Chốt Ca / Đối soát Dòng tiền | A3 | `<<include>>` UC-18 | 🟡 Trung |

---

## 8. THIẾT KẾ KIẾN TRÚC HỆ THỐNG

### 8.1 Kiến trúc Layered 4-Tier

Hệ thống tuân thủ mô hình kiến trúc **Layered 4-Tier** với nguyên tắc phân tách trách nhiệm rõ ràng giữa các tầng:

```mermaid
graph TB
    subgraph Presentation["Tầng Trình diễn (Presentation)"]
        UI["ReactJS / Desktop UI\nPOS Interface + Kanban + Dashboard"]
    end

    subgraph Application["Tầng Ứng dụng (Application)"]
        FILTER["JWT Security Filter\n(Cross-cutting Concern)"]
        CTRL["Controllers\nPosController, ReturnController,\nWarehouseController, ReportController"]
        SVC["Service Layer\nOrderService, ReturnService,\nWarehouseService, SettlementCalculationEngine"]
    end

    subgraph DataAccess["Tầng Truy cập Dữ liệu (Data Access)"]
        DAO["Repository / DAO Interface\nOrderRepo, InventoryRepo,\nMaintenanceRepo, CustomerRepo"]
    end

    subgraph Persistence["Tầng Lưu trữ (Persistence)"]
        DB[("PostgreSQL 14+\nRow-level Locking\nACID Transactions\nAudit Triggers")]
    end

    subgraph CrossCutting["Mối quan tâm Xuyên suốt (Cross-Cutting)"]
        LOG["Audit Logger"]
        CFG["Config Service\n(CAU_HINH_HE_THONG)"]
        CACHE["Query Cache\n(Dashboard Aggregates)"]
    end

    UI -->|REST API / HTTP + JWT| FILTER
    FILTER --> CTRL
    CTRL --> SVC
    SVC --> DAO
    DAO --> DB
    LOG -.->|AOP| SVC
    CFG -.-> SVC
    CACHE -.-> SVC
```

**Quy tắc kiến trúc bắt buộc:**
- Không gọi DB trực tiếp từ Controller hoặc UI
- Mọi truy vấn bắt buộc đi qua tầng Repository
- Nghiệp vụ phức tạp bắt buộc gói trong `@Transactional`
- `SettlementCalculationEngine` là Strategy độc lập — không có side-effect, 100% unit-testable

### 8.2 Máy trạng thái hữu hạn Vòng đời Sản phẩm (FSM)

Đây là một trong những thiết kế cốt lõi và quan trọng nhất của hệ thống. FSM **7 trạng thái** đảm bảo **mỗi trang phục vật lý luôn có một và chỉ một trạng thái xác định tại mọi thời điểm**:

```mermaid
stateDiagram-v2
    [*] --> IN_STORE : Nhập kho (Tạo mới)

    IN_STORE --> RENTED : Lập phiếu thuê (Lễ tân)\nACID Transaction bắt buộc

    RENTED --> AWAITING_INSPECTION : Khách trả đồ (Lễ tân)\nKhi phiếu → COMPLETED/FORCE_CLOSED
    RENTED --> PENDING_RETRIEVAL : Phiếu chuyển CON_NO\nTài sản chưa về kho

    AWAITING_INSPECTION --> IN_STORE : Kiểm định OK (Thủ kho)
    AWAITING_INSPECTION --> WASHING : Cần giặt ủi (Thủ kho)
    AWAITING_INSPECTION --> UNDER_REPAIR : Cần sửa chữa (Thủ kho)\n+ Bắt buộc tạo LICH_SU_BAO_TRI
    AWAITING_INSPECTION --> DAMAGED : Hỏng không thể phục hồi (Thủ kho)

    PENDING_RETRIEVAL --> AWAITING_INSPECTION : Khách quay lại trả đồ
    PENDING_RETRIEVAL --> DAMAGED : Xác định tài sản mất vĩnh viễn

    WASHING --> IN_STORE : Giặt ủi hoàn tất (Thủ kho)

    UNDER_REPAIR --> IN_STORE : Sửa chữa hoàn tất (Thủ kho)\n+ Stamp ngay_hoan_tat
    UNDER_REPAIR --> DAMAGED : Không thể sửa (Thủ kho)

    DAMAGED --> [*] : Terminal State — Loại khỏi lưu thông vĩnh viễn

    note right of IN_STORE : Xuất hiện trên POS Lễ tân
    note right of PENDING_RETRIEVAL : Tài sản ngoài tay\nKhách chưa hoàn trả
    note right of DAMAGED : Không thể hoàn nguyên\nKhông có API chuyển ngược
```

**Giải thích kỹ thuật các chuyển trạng thái quan trọng:**

| Chuyển trạng thái | Điều kiện kỹ thuật | Tác động hệ thống |
|:-----------------|:-------------------|:-----------------|
| `IN_STORE → RENTED` | Trong ACID Transaction của lập phiếu | SP biến mất khỏi màn hình POS; `so_luong_ton` PK giảm |
| `RENTED → AWAITING_INSPECTION` | Khi phiếu → COMPLETED/FORCE_CLOSED | SP xuất hiện trong cột Kanban "Chờ kiểm định" |
| `RENTED → PENDING_RETRIEVAL` | Khi phiếu → CON_NO mà tài sản chưa thu hồi | SP hiển thị trong danh sách "Chờ thu hồi"; ghi `du_no` vào phiếu |
| `PENDING_RETRIEVAL → AWAITING_INSPECTION` | Khách quay lại trả; Lễ tân xác nhận nhận đồ | SP chuyển về luồng kiểm định bình thường |
| `AWAITING_INSPECTION → UNDER_REPAIR` | Trong cùng Transaction với INSERT LICH_SU_BAO_TRI | SP ẩn khỏi POS; bản ghi bảo trì mở (`ngay_hoan_tat IS NULL`) |
| `UNDER_REPAIR → IN_STORE` | Stamp `ngay_hoan_tat = NOW()` trong Transaction | SP xuất hiện lại trên POS; bản ghi bảo trì đóng |
| `* → DAMAGED` | Terminal — không có API ngược | SP ẩn vĩnh viễn; ghi audit log đặc biệt |

---

## 9. THIẾT KẾ LỚP & MÔ HÌNH MIỀN

### 9.1 Sơ đồ Lớp (Class Diagram)

```mermaid
classDiagram
    direction TB

    class Role {
        <<enumeration>>
        LETAN
        THUKHO
        QUANLY
    }

    class ItemState {
        <<enumeration>>
        IN_STORE
        RENTED
        AWAITING_INSPECTION
        PENDING_RETRIEVAL
        WASHING
        UNDER_REPAIR
        DAMAGED
    }

    class OrderStatus {
        <<enumeration>>
        ACTIVE
        COMPLETED
        CANCELLED
        FORCE_CLOSED
        UNSETTLED_DEBT
    }

    class ReturnState {
        <<enumeration>>
        NORMAL
        DAMAGED
        LOST
    }

    class NhanVien {
        -String id
        -String hoTen
        -String username
        -String passwordHash
        -Role role
        -boolean isActive
        -boolean isDeleted
        -int failedAttempts
        -LocalDateTime lockUntil
        +login(String user, String pass) boolean
        +doiMatKhau(String newPass) void
        +tangFailedAttempts() void
        +resetFailedAttempts() void
        +isBiKhoa() boolean
    }

    class KhachHang {
        -String id
        -String hoTen
        -String soDienThoai
        -String cccdText
        -int diemUyTin
        -boolean isBlacklisted
        -String blacklistReason
        +kiemTraHopLe() boolean
        +duaVaoBlacklist(String lyDo, String managerId) void
        +goBlacklist(String lyDo, String managerId) void
    }

    class MauTrangPhuc {
        -String id
        -String tenMau
        -String phanLoai
        -BigDecimal giaThue
        -BigDecimal giaTriTaiSan
        -boolean isDeleted
        +softDelete() void
    }

    class TrangPhucVatLy {
        -String barcodeId
        -String kichCo
        -ItemState trangThai
        -String ghiChuLoi
        +chuyenTrangThai(ItemState newState) void
        +isAvailable() boolean
    }

    class PhuKien {
        -String id
        -String tenPhuKien
        -BigDecimal giaThue
        -BigDecimal giaTriTaiSan
        -int soLuongTon
        -int version
        -boolean isDeleted
        +xuat(int soLuong) void
        +nhap(int soLuong) void
        +isAvailable(int soLuong) boolean
    }

    class SettlementCalculationEngine {
        +tinhPhiQuaHan(PhieuThue, DateTime) BigDecimal
        +tinhPhiDenBu(List chiTiet) BigDecimal
        +tinhTatToan(BigDecimal coc, BigDecimal chiPhi) BigDecimal
    }

    class CauHinhHeThong {
        -String id
        -String tenThamSo
        -BigDecimal giaTri
        -String moTa
        +layGiaTri(String tenThamSo) BigDecimal
    }

    class PhieuThue {
        -String id
        -DateTime ngayTao
        -DateTime ngayTraDuKien
        -DateTime ngayTraThucTe
        -BigDecimal tongTienCoc
        -BigDecimal tongTienThue
        -BigDecimal tongPhiPhat
        -BigDecimal duNo
        -OrderStatus trangThai
        +tinhPhiTraTre() BigDecimal
        +tatToanGiaoDich() BigDecimal
        +forceClose(BigDecimal soNo) void
    }

    class ChiTietPhieuThue {
        -BigDecimal giaThueSnapshot
        -BigDecimal giaCocSnapshot
        -String tinhTrangTruocThue
        -ReturnState tinhTrangTra
        -BigDecimal phiDenBu
        +ghiNhanKiemDinhTra(ReturnState, BigDecimal) void
    }

    class ChiTietPhuKienPhieuThue {
        -BigDecimal giaThueSnapshot
        -BigDecimal giaCocSnapshot
        -BigDecimal giaTriTaiSanSnapshot
        -int soLuong
        -int slTraBt
        -int slTraHuHong
        -int slMat
        -BigDecimal phiDenBuHuHong
        -BigDecimal phiDenBuMat
    }

    class LichSuThanhToan {
        -String id
        -String loaiGiaoDich
        -String phuongThuc
        -BigDecimal soTien
        -String ghiChu
        -DateTime thoiGian
    }

    NhanVien "1" -- "*" PhieuThue : lập phiếu
    KhachHang "1" -- "*" PhieuThue : thực hiện
    MauTrangPhuc "1" *-- "1..*" TrangPhucVatLy : chứa
    PhieuThue "1" *-- "1..*" ChiTietPhieuThue : bao gồm
    TrangPhucVatLy "1" -- "*" ChiTietPhieuThue : nằm trong
    PhieuThue "1" *-- "0..*" ChiTietPhuKienPhieuThue : bao gồm phụ kiện
    PhuKien "1" -- "*" ChiTietPhuKienPhieuThue : được thuê
    PhieuThue "1" *-- "0..*" LichSuThanhToan : có giao dịch
    PhieuThue ..> SettlementCalculationEngine : sử dụng
    SettlementCalculationEngine ..> CauHinhHeThong : đọc tham số
    NhanVien ..> Role
    TrangPhucVatLy ..> ItemState
    PhieuThue ..> OrderStatus
    ChiTietPhieuThue ..> ReturnState
```

### 9.2 Đặc tả Trách nhiệm Core Classes

| Tên Class | Trách nhiệm cốt lõi | Ghi chú Kỹ thuật |
|:----------|:-------------------|:-----------------|
| **NhanVien** | Lưu thông tin tài khoản nhân sự; xử lý Authentication và Authorization | `passwordHash` bắt buộc BCrypt. Không có getter `getPassword()` |
| **KhachHang** | Lưu định danh dạng text (trích xuất từ CCCD). Điểm uy tín, blacklist | `kiemTraHopLe()` ném exception nếu `isBlacklisted=true` |
| **MauTrangPhuc** | Catalog gốc; quản lý giá cả kinh doanh | Áp dụng Soft-delete; cập nhật giá không ảnh hưởng snapshot cũ |
| **TrangPhucVatLy** | Định danh từng mảnh y phục vật lý cụ thể (Identity); FSM **7 trạng thái** (thêm `PENDING_RETRIEVAL` cho trường hợp tài sản chưa thu hồi) | `isAvailable()` chỉ `true` khi state == `IN_STORE` |
| **PhuKien** | Quản lý tồn kho phụ kiện theo **số lượng**, không theo barcode | **Tuyệt đối không** ánh xạ phụ kiện sang TrangPhucVatLy |
| **PhieuThue** | Aggregate Root; đại diện giao dịch, quản lý vòng đời và dòng tiền tổng | Dùng `BigDecimal` — tuyệt đối không dùng `float/double` |
| **ChiTietPhieuThue** | Junction Table; lưu liên kết Đơn hàng ↔ Barcode; Snapshot Pattern | Composite PK `(phieu_thue_id, barcode_id)` ngăn quét trùng |
| **ChiTietPhuKienPhieuThue** | Partial Return Schema; phân rã số lượng trả theo tình trạng | DB CHECK: `sl_tra_bt + sl_tra_hu_hong + sl_mat = so_luong` |
| **SettlementCalculationEngine** | Strategy tính toán tài chính; tách biệt khỏi Controller | 100% Unit-testable; không có side-effect |
| **CauHinhHeThong** | Kho lưu tham số tài chính bất biến (append-only) | Luôn lấy bản ghi mới nhất theo `cap_nhat_luc DESC LIMIT 1` |

---

## 10. THIẾT KẾ CƠ SỞ DỮ LIỆU

### 10.1 Sơ đồ Thực thể Liên kết (ERD)

```mermaid
erDiagram
    NHAN_VIEN ||--o{ PHIEU_THUE : "lap_phieu"
    NHAN_VIEN ||--|{ LICH_SU_MAT_KHAU : "co_lich_su"
    NHAN_VIEN ||--o{ KHACH_HANG : "blacklist_by"
    KHACH_HANG ||--o{ PHIEU_THUE : "thuc_hien"
    MAU_TRANG_PHUC ||--|{ TRANG_PHUC_VAT_LY : "dinh_nghia"
    PHIEU_THUE ||--|{ CHI_TIET_PHIEU_THUE : "bao_gom"
    TRANG_PHUC_VAT_LY ||--o{ CHI_TIET_PHIEU_THUE : "nam_trong"
    TRANG_PHUC_VAT_LY ||--o{ LICH_SU_BAO_TRI : "co_lich_su"
    NHAN_VIEN ||--o{ LICH_SU_BAO_TRI : "xu_ly"
    PHU_KIEN ||--o{ CHI_TIET_PHU_KIEN_PHIEU_THUE : "duoc_thue"
    PHIEU_THUE ||--o{ CHI_TIET_PHU_KIEN_PHIEU_THUE : "bao_gom_phu_kien"
    PHIEU_THUE ||--o{ LICH_SU_THANH_TOAN : "co_giao_dich"
    NHAN_VIEN ||--o{ LICH_SU_THANH_TOAN : "thuc_hien_giao_dich"
    NHAN_VIEN ||--o{ CAU_HINH_HE_THONG : "cap_nhat_config"

    NHAN_VIEN {
        uuid id PK
        varchar username "UNIQUE"
        varchar password_hash
        varchar ho_ten
        varchar role "LETAN/THUKHO/QUANLY"
        boolean is_active
        boolean is_deleted
        integer failed_attempts
        timestamp lock_until "Nullable"
    }

    LICH_SU_MAT_KHAU {
        uuid id PK
        uuid nhan_vien_id FK
        varchar password_hash
        timestamp thoi_gian_doi
    }

    KHACH_HANG {
        uuid id PK
        varchar so_dien_thoai "UNIQUE"
        varchar ho_ten
        text cccd_text "AES-256 encrypted"
        integer diem_uy_tin
        boolean is_blacklisted
        text blacklist_reason "Nullable"
        timestamp blacklisted_at "Nullable"
        uuid blacklisted_by FK "Nullable"
    }

    MAU_TRANG_PHUC {
        uuid id PK
        varchar ten_mau
        varchar phan_loai
        decimal gia_thue
        decimal gia_tri_tai_san
        boolean is_deleted
    }

    TRANG_PHUC_VAT_LY {
        varchar barcode_id PK "INDEX"
        uuid mau_trang_phuc_id FK
        varchar kich_co
        varchar trang_thai "FSM 7 states"
        text ghi_chu_loi "Nullable"
    }

    PHIEU_THUE {
        uuid id PK
        uuid khach_hang_id FK
        uuid nhan_vien_id FK
        timestamp ngay_tao
        timestamp ngay_tra_du_kien
        timestamp ngay_tra_thuc_te "Nullable"
        decimal tong_tien_coc
        decimal tong_tien_thue
        decimal tong_phi_phat
        decimal du_no "Nullable"
        varchar trang_thai "OrderStatus"
        text ly_do_huy "Nullable"
    }

    CHI_TIET_PHIEU_THUE {
        uuid phieu_thue_id PK,FK
        varchar barcode_id PK,FK
        decimal gia_thue_snapshot "Immutable"
        decimal gia_coc_snapshot "Immutable"
        text tinh_trang_truoc_thue "Nullable"
        varchar tinh_trang_tra "Nullable->COMPLETED"
        decimal phi_den_bu "Nullable"
    }

    PHU_KIEN {
        uuid id PK
        varchar ten_phu_kien
        varchar phan_loai
        decimal gia_thue
        decimal gia_tri_tai_san
        integer so_luong_ton
        integer version
        boolean is_deleted
    }

    CHI_TIET_PHU_KIEN_PHIEU_THUE {
        uuid phieu_thue_id PK,FK
        uuid phu_kien_id PK,FK
        integer so_luong
        decimal gia_thue_snapshot
        decimal gia_coc_snapshot
        decimal gia_tri_tai_san_snapshot
        integer sl_tra_bt "Nullable"
        integer sl_tra_hu_hong "Nullable"
        integer sl_mat "Nullable"
        decimal phi_den_bu_hu_hong "Nullable"
        decimal phi_den_bu_mat "Nullable"
    }

    LICH_SU_BAO_TRI {
        uuid id PK
        varchar barcode_id FK
        uuid nhan_vien_id FK
        timestamp ngay_bat_dau
        timestamp ngay_du_kien_hoan_tat "Nullable"
        timestamp ngay_hoan_tat "Nullable"
        varchar mo_ta_loi
        varchar hanh_dong
        decimal chi_phi_uoc_tinh "Nullable"
    }

    LICH_SU_THANH_TOAN {
        uuid id PK
        uuid phieu_thue_id FK
        uuid nhan_vien_id FK
        varchar loai_giao_dich "THU/CHI"
        varchar phuong_thuc "TIEN_MAT/CHUYEN_KHOAN"
        decimal so_tien "Luôn dương"
        text ghi_chu "Nullable"
        timestamp thoi_gian
    }

    CAU_HINH_HE_THONG {
        uuid id PK
        varchar ten_tham_so "UNIQUE"
        decimal gia_tri
        varchar mo_ta "Nullable"
        uuid cap_nhat_boi FK
        timestamp cap_nhat_luc
    }
```

### 10.2 Báo cáo Chuẩn hóa Dữ liệu (3NF)

Schema đạt **Dạng chuẩn 3 (3NF)** với căn cứ kỹ thuật cụ thể:

**1NF — Giá trị Nguyên tử (Atomic Values):** Không có cột chứa danh sách phân cách bằng dấu phẩy. Phụ kiện được quản lý qua bảng riêng `CHI_TIET_PHU_KIEN_PHIEU_THUE` thay vì nhồi vào cột text.

**2NF — Không Phụ thuộc Bộ phận (No Partial Dependency):** Bảng `CHI_TIET_PHIEU_THUE` có Composite PK `(phieu_thue_id, barcode_id)`. Cột `gia_thue_snapshot` phụ thuộc vào **cả hai** khóa — không thể xác định giá snapshot nếu chỉ biết mã phiếu hoặc chỉ biết barcode. Đạt 2NF tuyệt đối.

**3NF — Không Phụ thuộc Bắc cầu (No Transitive Dependency):** Tách biệt `MAU_TRANG_PHUC` (thông tin mẫu, giá) và `TRANG_PHUC_VAT_LY` (instance vật lý). Nếu gộp chung, `ten_mau` và `gia_thue` sẽ lặp lại ở mỗi instance (phụ thuộc bắc cầu qua `mau_trang_phuc_id`). Việc tách bảng cho phép cập nhật tên/giá của "Nhật Bình Lam" tại 1 nơi duy nhất, tránh **Update Anomaly**.

**Ghi chú về vi phạm chủ ý có kiểm soát (Controlled Denormalization):**
Cột `tong_tien_coc`, `tong_tien_thue` trong `PHIEU_THUE` là Materialized sum — vi phạm nhẹ 3NF nhưng có chủ ý nhằm tối ưu hóa truy vấn Dashboard doanh thu, tránh JOIN tốn kém mỗi lần render báo cáo.

### 10.3 Mô tả Từ điển Dữ liệu Cốt lõi

**`LICH_SU_THANH_TOAN` — Sổ cái bất biến:**
Mỗi hành động thu/chi tiền thực tế đều tạo một bản ghi INSERT, không bao giờ UPDATE hay DELETE. Một phiếu thuê có thể có nhiều giao dịch: thu cọc (THU/TIEN_MAT), trả thừa (CHI/TIEN_MAT), thu thêm khi thiếu (THU/CHUYEN_KHOAN). Đây là nền tảng của chức năng Chốt Ca:

```
SoTienMat_TrongKet = SUM(so_tien WHERE loai='THU' AND phuong_thuc='TIEN_MAT')
                   - SUM(so_tien WHERE loai='CHI' AND phuong_thuc='TIEN_MAT')
```

**`CAU_HINH_HE_THONG` — Append-only Config Store:**
Không có UNIQUE constraint trên `ten_tham_so`. Mỗi lần Quản lý điều chỉnh hệ số phạt, một bản ghi mới được tạo. `SettlementCalculationEngine` luôn lấy bản mới nhất: `ORDER BY cap_nhat_luc DESC LIMIT 1`. Cơ chế này cung cấp audit trail đầy đủ cho mọi thay đổi tham số tài chính.

**`CHI_TIET_PHU_KIEN_PHIEU_THUE` — Partial Return Schema:**
Schema này giải quyết tình huống thực tế: "thuê 5 mấn, trả 3 bình thường, 1 rách, 1 mất." Schema cũ dùng 1 enum `tinh_trang_tra` không thể mô tả tình huống đa dạng này. Schema mới phân rã theo số lượng từng điều kiện với DB-level constraint bắt buộc khi phiếu COMPLETED:
```sql
CHECK (sl_tra_bt + sl_tra_hu_hong + sl_mat = so_luong)
```

### 10.4 Script Khởi tạo Cơ sở Dữ liệu (DDL — Trích lược)

```sql
-- === ENUMS ===
CREATE TYPE nhan_vien_role AS ENUM ('LETAN', 'THUKHO', 'QUANLY');
CREATE TYPE item_state AS ENUM (
    'IN_STORE', 'RENTED', 'AWAITING_INSPECTION',
    'PENDING_RETRIEVAL', 'WASHING', 'UNDER_REPAIR', 'DAMAGED'
);
CREATE TYPE order_status AS ENUM (
    'ACTIVE', 'COMPLETED', 'CANCELLED', 'FORCE_CLOSED', 'UNSETTLED_DEBT'
);
CREATE TYPE payment_direction AS ENUM ('THU', 'CHI');
CREATE TYPE payment_method AS ENUM ('TIEN_MAT', 'CHUYEN_KHOAN');

-- === BẢNG NHAN_VIEN ===
CREATE TABLE nhan_vien (
    id               UUID           PRIMARY KEY DEFAULT gen_random_uuid(),
    username         VARCHAR(50)    NOT NULL,
    password_hash    VARCHAR(255)   NOT NULL,   -- BCrypt cost >= 12
    ho_ten           VARCHAR(100)   NOT NULL,
    role             nhan_vien_role NOT NULL,
    is_active        BOOLEAN        NOT NULL DEFAULT TRUE,
    is_deleted       BOOLEAN        NOT NULL DEFAULT FALSE,
    failed_attempts  INTEGER        NOT NULL DEFAULT 0,
    lock_until       TIMESTAMPTZ    NULL,
    CONSTRAINT uq_nv_username UNIQUE (username),
    CONSTRAINT chk_failed_attempts CHECK (failed_attempts >= 0)
);

-- === BẢNG TRANG_PHUC_VAT_LY (VARCHAR PK cho in nhãn) ===
CREATE TABLE trang_phuc_vat_ly (
    barcode_id          VARCHAR(30)   PRIMARY KEY,  -- VD: NBL-M-001
    mau_trang_phuc_id   UUID          NOT NULL REFERENCES mau_trang_phuc(id),
    kich_co             VARCHAR(10)   NOT NULL,
    trang_thai          item_state    NOT NULL DEFAULT 'IN_STORE',
    ghi_chu_loi         TEXT          NULL
);
-- Index POS Performance
CREATE INDEX idx_tpvl_in_store ON trang_phuc_vat_ly (mau_trang_phuc_id)
    WHERE trang_thai = 'IN_STORE';

-- === BẢNG LICH_SU_THANH_TOAN (Immutable Ledger) ===
CREATE TABLE lich_su_thanh_toan (
    id               UUID              PRIMARY KEY DEFAULT gen_random_uuid(),
    phieu_thue_id    UUID              NOT NULL REFERENCES phieu_thue(id),
    nhan_vien_id     UUID              NOT NULL REFERENCES nhan_vien(id),
    loai_giao_dich   payment_direction NOT NULL,
    phuong_thuc      payment_method    NOT NULL,
    so_tien          NUMERIC(15,2)     NOT NULL,
    ghi_chu          TEXT              NULL,
    thoi_gian        TIMESTAMPTZ       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_so_tien_positive CHECK (so_tien > 0)
);
-- Index quan trọng cho Chốt Ca
CREATE INDEX idx_lst_reconciliation ON lich_su_thanh_toan
    (loai_giao_dich, phuong_thuc, thoi_gian);

-- === TRIGGER: Audit log thay đổi trạng thái SP [BR-09] ===
CREATE OR REPLACE FUNCTION fn_audit_item_state_change()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.trang_thai IS DISTINCT FROM NEW.trang_thai THEN
        INSERT INTO audit_log (nhan_vien_id, table_name, record_id, action,
                               old_data, new_data)
        VALUES (
            current_setting('app.current_user_id', TRUE)::UUID,
            'trang_phuc_vat_ly',
            NEW.barcode_id,
            'STATE_CHANGE',
            jsonb_build_object('trang_thai', OLD.trang_thai),
            jsonb_build_object('trang_thai', NEW.trang_thai)
        );
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_tpvl_audit_state
    AFTER UPDATE ON trang_phuc_vat_ly
    FOR EACH ROW EXECUTE FUNCTION fn_audit_item_state_change();

-- === SEED DATA — Cấu hình tài chính mặc định ===
DO $$
DECLARE v_admin_id UUID;
BEGIN
    SELECT id INTO v_admin_id FROM nhan_vien WHERE username = 'admin';
    INSERT INTO cau_hinh_he_thong (ten_tham_so, gia_tri, mo_ta, cap_nhat_boi) VALUES
        -- Phí phạt & thời gian châm chước [GA-03]
        ('HE_SO_PHAT_TRE_MOI_GIO',      0.1000, 'Phí phạt = 10% tiền thuê/giờ trễ [GA-03]',             v_admin_id),
        ('GIO_CHAP_NHAN',               0.5000, 'Thời gian châm chước = 30 phút = 0.5 giờ [GA-03]',     v_admin_id),
        ('GIOI_HAN_PHI_PHAT',           1.0000, 'PhiPhat <= TienCoc × he_so_nay [GA-03]',               v_admin_id),
        -- Tỷ lệ cọc theo hạng thành viên [GA-02, BR-03]
        ('TY_LE_COC_VANG_LAI',          0.5000, 'Cọc = 50% tổng tiền thuê SP — Khách vãng lai [GA-02]', v_admin_id),
        ('TY_LE_COC_THAN_THIET',        0.3500, 'Cọc = 35% tổng tiền thuê SP — Khách thân thiết [GA-02]', v_admin_id),
        ('TY_LE_COC_VIP',               0.1500, 'Cọc = 15% tổng tiền thuê SP — Khách VIP [GA-02]',      v_admin_id),
        -- Đền bù phụ kiện [GA-09]
        ('HE_SO_DEN_BU_HU_HONG',        0.5000, 'Đền bù hư hỏng PK = 50% gia_tri_den_bu [GA-09]',       v_admin_id);
END $$;
```

### 10.5 Views Tổng hợp Phục vụ Nghiệp vụ

```sql
-- View: Sản phẩm sẵn sàng cho thuê (POS Search)
CREATE OR REPLACE VIEW v_san_pham_san_sang AS
SELECT t.barcode_id, t.kich_co, m.ten_mau, m.phan_loai, m.gia_thue, m.gia_tri_tai_san
FROM trang_phuc_vat_ly t
JOIN mau_trang_phuc m ON t.mau_trang_phuc_id = m.id
WHERE t.trang_thai = 'IN_STORE' AND m.is_deleted = FALSE;

-- View: Phiếu thuê đang quá hạn (UC-20 — Cảnh báo)
CREATE OR REPLACE VIEW v_phieu_thue_qua_han AS
SELECT p.id AS order_id, p.ngay_tra_du_kien,
       EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - p.ngay_tra_du_kien)) / 3600 AS gio_qua_han,
       k.ho_ten, k.so_dien_thoai, p.tong_tien_coc
FROM phieu_thue p
JOIN khach_hang k ON p.khach_hang_id = k.id
WHERE p.trang_thai = 'ACTIVE' AND p.ngay_tra_du_kien < CURRENT_TIMESTAMP
ORDER BY gio_qua_han DESC;

-- View: Đối soát dòng tiền theo ngày (UC-21 — Chốt Ca)
CREATE OR REPLACE VIEW v_doi_soat_ngay AS
SELECT DATE(thoi_gian AT TIME ZONE 'Asia/Ho_Chi_Minh') AS ngay,
       loai_giao_dich, phuong_thuc,
       COUNT(*) AS so_giao_dich, SUM(so_tien) AS tong_so_tien
FROM lich_su_thanh_toan
GROUP BY DATE(thoi_gian AT TIME ZONE 'Asia/Ho_Chi_Minh'), loai_giao_dich, phuong_thuc
ORDER BY ngay DESC;
```

---

## 11. BIỂU ĐỒ HOẠT ĐỘNG

### 11.1 UC-10 — Lập Phiếu Thuê (POS Checkout)

```mermaid
flowchart TD
    classDef decision fill:#ffdd99,stroke:#d35400,stroke-width:2px
    classDef sysAction fill:#e1f5fe,stroke:#0288d1,stroke-width:2px
    classDef uiAction fill:#f3e5f5,stroke:#8e24aa,stroke-width:2px

    Start((Bắt đầu)) --> A

    subgraph LeTan [Làn UI / Lễ tân POS]
        A[Quét QR VNeID / SĐT khách]:::uiAction
        C[Quét Barcode từng món\nCổ phục & Phụ kiện]:::uiAction
        F[Nhập thời gian thuê\ndự kiến trả]:::uiAction
        H[Xác nhận đã thu tiền cọc]:::uiAction
        I[Bấm Tạo Đơn & In Biên lai]:::uiAction
        PIN[Nhập Manager PIN\nxác nhận phục vụ khách blacklist]:::uiAction
    end

    subgraph SYS [Làn Backend / Database]
        B{"Khách hàng\ntrong Blacklist?"}:::decision
        D{"Item trạng thái\n= IN_STORE?\nPhụ kiện đủ tồn?"}:::decision
        E[Thêm Item vào POS Cart\nSnapshot giá tại thời điểm thêm]:::sysAction
        G["Calculation Engine:\nTiLeCoc = f(hangThanhVien): VL=50% / TT=35% / VIP=15%\nTongCoc = TongTienThue_SP × TiLeCoc\n— Phụ kiện KHÔNG tính vào cơ sở cọc —"]:::sysAction
        TX1[BEGIN TRANSACTION]:::sysAction
        TX2[INSERT PHIEU_THUE]:::sysAction
        TX3[INSERT CHI_TIET_PHIEU_THUE]:::sysAction
        TX4[UPDATE TRANG_PHUC_VAT_LY = RENTED]:::sysAction
        TX5[INSERT CHI_TIET_PHU_KIEN\nUPDATE PHU_KIEN soLuongTon -= SL]:::sysAction
        TX6[INSERT LICH_SU_THANH_TOAN THU]:::sysAction
        TX7[COMMIT TRANSACTION]:::sysAction
        ERR_BL["Popup cảnh báo ĐỎ:\nKhách trong Blacklist!"]:::sysAction
        ERR_ITEM["Lỗi: Sản phẩm không sẵn sàng"]:::sysAction
    end

    A --> B
    B -->|isBlacklisted = true| ERR_BL
    ERR_BL --> PIN --> C
    B -->|Không trong blacklist| C
    C --> D
    D -->|Không hợp lệ| ERR_ITEM --> C
    D -->|Hợp lệ| E --> C
    C --> F --> G --> H
    H --> TX1 --> TX2 --> TX3 --> TX4 --> TX5 --> TX6 --> TX7 --> I --> End((Kết thúc))
```

### 11.2 UC-12 — Nhận Trả Đồ & Tất Toán (Check-in)

```mermaid
flowchart TD
    classDef decision fill:#ffdd99,stroke:#d35400,stroke-width:2px
    classDef sysAction fill:#e1f5fe,stroke:#0288d1,stroke-width:2px
    classDef uiAction fill:#f3e5f5,stroke:#8e24aa,stroke-width:2px

    Start((Bắt đầu)) --> A

    subgraph LeTan [Làn UI / Lễ tân]
        A[Quét mã Phiếu thuê / SĐT]:::uiAction
        C[Kiểm đếm vật lý & Checklist]:::uiAction
        F[Nhập phí đền bù nếu hư hỏng]:::uiAction
        I[Xác nhận tất toán]:::uiAction
        K{"Khách đồng ý\nvới tổng phí?"}:::decision
        L[Thuyết phục / Gọi Quản lý]:::uiAction
        N{"Số dư tất toán"}:::decision
        O[Trả lại tiền thừa cho khách]:::uiAction
        P[Thu thêm tiền từ khách]:::uiAction
        R[Hoàn tất & In Hóa đơn]:::uiAction
    end

    subgraph SYS [Làn Backend]
        B[Tải chi tiết Đơn thuê từ DB]:::sysAction
        D{"Kiểm tra thời gian trả"}:::decision
        D1[Tính Phí quá hạn]:::sysAction
        D2[Bỏ qua Phí quá hạn]:::sysAction
        E{"Lễ tân đánh dấu\nHư hỏng/Mất mát?"}:::decision
        G[SettlementEngine:\nTổng phí = Thuê + Phạt + Đền bù]:::sysAction
        H[Số dư = Tổng Cọc - Tổng phí]:::sysAction
        M[BEGIN TRANSACTION]:::sysAction
        Q[UPDATE TRANG_PHUC_VAT_LY → AWAITING_INSPECTION]:::sysAction
        Q1[UPDATE PHIEU_THUE → COMPLETED]:::sysAction
        Q2[INSERT LICH_SU_THANH_TOAN CHI/THU]:::sysAction
        Q3[HOÀN PHỤ KIỆN TỒN KHO\nso_luong_ton += sl_tra_bt + sl_tra_hu_hong]:::sysAction
        Q4[COMMIT TRANSACTION]:::sysAction
    end

    A --> B --> C
    C --> D
    D -->|Quá hạn| D1 --> E
    D -->|Đúng hạn| D2 --> E
    E -->|Có hư hỏng| F --> G
    E -->|Bình thường| G
    G --> H --> I --> K
    K -->|Từ chối| L --> I
    K -->|Đồng ý| N
    N -->|Dư > 0| O --> M
    N -->|Thiếu| P --> M
    N -->|Vừa đủ| M
    M --> Q --> Q1 --> Q2 --> Q3 --> Q4 --> R --> End((Kết thúc))
```

### 11.3 UC-15/UC-17 — Kiểm Định Kho & FSM Vòng Đời

```mermaid
flowchart TD
    classDef decision fill:#ffdd99,stroke:#d35400,stroke-width:2px
    classDef sysAction fill:#e1f5fe,stroke:#0288d1,stroke-width:2px
    classDef uiAction fill:#f3e5f5,stroke:#8e24aa,stroke-width:2px
    classDef terminal fill:#ffcdd2,stroke:#c62828,stroke-width:2px

    Start((Bắt đầu)) --> A
    A[Truy cập Kanban\nXem cột CHO_KIEM_DINH]:::uiAction
    B[Chọn vật phẩm & Kiểm định]:::uiAction
    DEC{"Tình trạng vật phẩm?"}:::decision

    D1[Drag → IN_STORE]:::uiAction
    D2[Drag → WASHING]:::uiAction
    D3[Drag → UNDER_REPAIR\nNhập: Loại lỗi, Chi phí, Ngày HT]:::uiAction
    D4[Drag → DAMAGED\nNhập lý do loại bỏ]:::uiAction

    S1[UPDATE trang_thai = IN_STORE\nGhi audit log]:::sysAction
    S2[UPDATE trang_thai = WASHING]:::sysAction
    S3[BEGIN TX\nINSERT LICH_SU_BAO_TRI\nUPDATE trang_thai = UNDER_REPAIR\nCOMMIT]:::sysAction
    S4[UPDATE trang_thai = DAMAGED\nGhi audit log terminal]:::sysAction
    AVAIL[Xuất hiện trên POS Lễ tân]:::sysAction
    TERMINAL[Loại khỏi lưu thông vĩnh viễn]:::terminal

    WASH_DONE[Giặt xong → Drag IN_STORE]:::uiAction
    REP_DEC{"Kết quả sửa chữa?"}:::decision
    REP_OK[Drag → IN_STORE\nStamp ngay_hoan_tat]:::uiAction
    REP_FAIL[Drag → DAMAGED]:::uiAction

    A --> B --> DEC
    DEC -->|Tốt| D1 --> S1 --> AVAIL --> End1((Kết thúc))
    DEC -->|Cần giặt| D2 --> S2 --> WASH_DONE --> S1 --> AVAIL
    DEC -->|Cần sửa| D3 --> S3 --> REP_DEC
    DEC -->|Hỏng nặng| D4 --> S4 --> TERMINAL --> End4((Kết thúc))
    REP_DEC -->|Sửa xong| REP_OK --> S1 --> AVAIL
    REP_DEC -->|Không thể sửa| REP_FAIL --> S4 --> TERMINAL
```

---

## 12. BIỂU ĐỒ TUẦN TỰ

### 12.1 Bảng Giả định Kỹ thuật

| ID | Giả định Kỹ thuật |
|:---|:-----------------|
| **SA-01** | Kiến trúc Layered 4-tier: `Client → Controller → Service → Repository → Database` |
| **SA-02** | JWT Security Filter chặn mọi request trước Controller |
| **SA-03** | `SELECT ... FOR UPDATE` trên `TRANG_PHUC_VAT_LY` ngăn race condition 2 Lễ tân checkout cùng 1 barcode |
| **SA-04** | Tầng Service chịu trách nhiệm mở (BEGIN) và đóng (COMMIT/ROLLBACK) Transaction |
| **SA-05** | `SELECT ... FOR UPDATE` trên `PHU_KIEN` ngăn tồn kho âm. DB-level CHECK là safety net thứ 2 |

### 12.2 UC-10 — Lập Phiếu Thuê (POS Checkout)

```mermaid
sequenceDiagram
    autonumber
    actor UI as Lễ tân (POS)
    participant C as PosController
    participant S as OrderService
    participant IR as InventoryRepo
    participant OR as OrderRepo
    participant DB as PostgreSQL

    UI->>C: POST /api/orders/checkout (cartItems, customerId)
    activate C
    C->>S: createRentalOrder(checkoutRequestDto)
    activate S

    %% Di chuyển logic tính toán ra khỏi Transaction để giảm thiểu thời gian giữ Lock
    S->>S: Snapshot giá & Calculate TienCoc, TienThue, TongTien

    S->>DB: BEGIN TRANSACTION (e.g., @Transactional)
    activate DB

    S->>IR: lockAndCheckAvailability(barcodeItems)
    activate IR
    IR->>DB: SELECT trang_thai FROM TRANG_PHUC_VAT_LY WHERE barcode_id IN (...) FOR UPDATE
    note right of DB: Pessimistic Lock chống race condition
    DB-->>IR: Map barcode → ItemState
    IR-->>S: availabilityMap
    deactivate IR

    S->>IR: lockAndCheckAccessoryStock(accessoryItems)
    activate IR
    IR->>DB: SELECT id, so_luong_ton FROM PHU_KIEN WHERE id IN (...) FOR UPDATE
    DB-->>IR: Map id → soLuongTon
    IR-->>S: stockMap
    deactivate IR

    alt Có barcode != IN_STORE HOẶC tồn kho không đủ
        S->>DB: ROLLBACK TRANSACTION
        deactivate DB
        S-->>C: throw InventoryConflictException
        C-->>UI: 409 Conflict (chi tiết xung đột)
    else Tất cả hợp lệ (Tiếp tục giữ Lock)
        activate DB
        S->>OR: insertOrder(OrderEntity)
        activate OR
        OR->>DB: INSERT INTO PHIEU_THUE (id, khach_hang_id, tong_tien_coc...)
        DB-->>OR: success
        OR-->>S: orderId
        deactivate OR

        S->>OR: insertOrderDetails(List<ChiTietEntity>)
        activate OR
        OR->>DB: INSERT INTO CHI_TIET_PHIEU_THUE (...)
        DB-->>OR: success
        deactivate OR

        S->>IR: updateItemStatuses(barcodeItems, RENTED)
        activate IR
        IR->>DB: UPDATE TRANG_PHUC_VAT_LY SET trang_thai = 'RENTED'
        DB-->>IR: success
        deactivate IR

        S->>IR: decrementAccessoryStock(accessoryItems)
        activate IR
        IR->>DB: UPDATE PHU_KIEN SET so_luong_ton = so_luong_ton - ?
        DB-->>IR: success
        deactivate IR

        S->>OR: insertPaymentRecord(PaymentEntity THU)
        activate OR
        OR->>DB: INSERT INTO LICH_SU_THANH_TOAN (loai_giao_dich=THU...)
        DB-->>OR: success
        deactivate OR

        S->>DB: COMMIT TRANSACTION
        deactivate DB

        S-->>C: OrderResponseDTO (thành công)
        C-->>UI: 201 Created (Kích hoạt máy in biên lai)
    end
    deactivate S
    deactivate C
```

### 12.3 UC-12 — Nhận Trả Đồ & Thanh toán

```mermaid
sequenceDiagram
    autonumber
    actor UI as Lễ tân (POS)
    participant C as ReturnController
    participant S as ReturnService
    participant Calc as SettlementCalculationEngine
    participant OR as OrderRepo
    participant IR as InventoryRepo
    participant DB as PostgreSQL

    UI->>C: POST /api/returns/settle (orderId, returnChecklist)
    activate C
    C->>S: processReturn(returnRequestDto)
    activate S

    S->>OR: findOrderWithDetails(orderId)
    activate OR
    OR->>DB: SELECT * FROM PHIEU_THUE JOIN CHI_TIET_PHIEU_THUE ...
    DB-->>OR: OrderAggregateRoot
    OR-->>S: orderData
    deactivate OR

    S->>Calc: calculateSettlement(orderData, returnChecklist)
    activate Calc
    Calc->>Calc: Tính phí quá hạn (ceiling giờ)
    Calc->>Calc: Cộng phí đền bù hư hỏng/mất mát
    Calc->>Calc: SoDu = TienCoc - (Thue + Phat + DenBu)
    Calc-->>S: SettlementResult
    deactivate Calc

    S->>DB: BEGIN TRANSACTION
    activate DB

    S->>OR: updateReturnDetails(returnChecklist)
    activate OR
    OR->>DB: UPDATE CHI_TIET_PHIEU_THUE SET tinh_trang_tra=?, phi_den_bu=?
    DB-->>OR: success
    deactivate OR

    S->>OR: updateAccessoryReturnDetails(phuKienChecklist)
    activate OR
    OR->>DB: UPDATE CHI_TIET_PHU_KIEN SET sl_tra_bt=?, sl_tra_hu_hong=?, sl_mat=?
    DB-->>OR: success
    deactivate OR

    S->>IR: restockAccessories(phuKienChecklist)
    activate IR
    IR->>DB: UPDATE PHU_KIEN SET so_luong_ton += (sl_tra_bt + sl_tra_hu_hong)
    note right of DB: sl_mat KHÔNG cộng lại\nTổn thất vĩnh viễn
    DB-->>IR: success
    deactivate IR

    S->>OR: markOrderCompleted(orderId, totals)
    activate OR
    OR->>DB: UPDATE PHIEU_THUE SET trang_thai='COMPLETED', tong_phi_phat=...
    DB-->>OR: success
    deactivate OR

    S->>OR: insertSettlementPaymentRecord(settlementResult)
    activate OR
    OR->>DB: INSERT INTO LICH_SU_THANH_TOAN\n(loai = CASE WHEN soDu>0 THEN 'CHI' ELSE 'THU' END)
    DB-->>OR: success
    deactivate OR

    S->>IR: updateItemInventoryState(returnChecklist)
    activate IR
    IR->>DB: UPDATE TRANG_PHUC_VAT_LY SET trang_thai='AWAITING_INSPECTION'
    DB-->>IR: success
    deactivate IR

    S->>DB: COMMIT TRANSACTION
    deactivate DB

    S-->>C: ReturnResponseDTO (soDu, loaiGiaoDich)
    deactivate S
    C-->>UI: 200 OK (Chỉ dẫn Lễ tân trả lại hoặc thu thêm tiền)
    deactivate C
```

### 12.4 UC-01 — Đăng nhập & Phát hành JWT

```mermaid
sequenceDiagram
    autonumber
    actor UI as Nhân viên (Client)
    participant C as AuthController
    participant S as AuthService
    participant UR as UserRepo
    participant JWTUtil as JwtTokenUtil
    participant DB as PostgreSQL

    UI->>C: POST /api/auth/login (username, password)
    activate C
    C->>S: authenticate(loginDto)
    activate S

    S->>UR: findByUsername(username)
    activate UR
    UR->>DB: SELECT * FROM NHAN_VIEN WHERE username=? AND is_deleted=false
    DB-->>UR: NhanVienEntity | null
    UR-->>S: Optional<NhanVienEntity>
    deactivate UR

    alt User không tồn tại hoặc isActive=false
        S-->>C: throw UsernameNotFoundException
        C-->>UI: 401/403 Unauthorized/Forbidden
    else Tài khoản hợp lệ
        S->>S: checkLockoutStatus(failedAttempts, lockUntil)

        alt Đang bị khóa (failedAttempts >= 5)
            S-->>C: throw AccountLockedException
            C-->>UI: 423 Locked
        else Chưa bị khóa — verify BCrypt
            S->>S: BCrypt.verify(rawPassword, passwordHash)

            alt Mật khẩu sai
                S->>UR: incrementFailedAttempts(userId)
                activate UR
                UR->>DB: UPDATE NHAN_VIEN SET failed_attempts=failed_attempts+1,\nlock_until=CASE WHEN failed_attempts+1>=5 THEN NOW()+INTERVAL'15min' END
                DB-->>UR: success
                deactivate UR
                S-->>C: throw BadCredentialsException
                C-->>UI: 401 (Thông báo chung)
            else Mật khẩu đúng
                S->>UR: resetFailedAttempts(userId)
                activate UR
                UR->>DB: UPDATE NHAN_VIEN SET failed_attempts=0, lock_until=NULL
                DB-->>UR: success
                deactivate UR

                S->>JWTUtil: generateToken(userId, role)
                activate JWTUtil
                note right of JWTUtil: Claims: userId, role\nexpiry: 30 phút\nSigned: HS256
                JWTUtil-->>S: jwtToken
                deactivate JWTUtil

                S-->>C: AuthResponseDTO (token, role, hoTen)
            end
        end
    end
    deactivate S

    C-->>UI: 200 OK (AuthResponseDTO)
    note right of UI: Client lưu token\nMọi request tiếp theo:\nAuthorization: Bearer <token>
    deactivate C
```

---

## 13. ĐẶC TẢ API

### 13.1 Quy ước Chung

- **Kiến trúc:** RESTful thuần túy — Resource-oriented URL, đúng HTTP verb
- **Bảo mật:** Stateless JWT — mọi request kèm `Authorization: Bearer <token>`
- **Payload:** Tối giản — chỉ truyền dữ liệu thay đổi
- **Error:** RFC 7807 chuẩn hóa với `error`, `message`, `details`

### 13.2 Bảng Tổng hợp Endpoints

| # | Method | URL | Actor | Use Case |
|---|--------|-----|-------|----------|
| 1 | POST | `/api/auth/login` | Public | UC-01 |
| 2 | POST | `/api/auth/logout` | All | UC-02 |
| 3 | PUT | `/api/auth/change-password` | All | UC-03 |
| 4 | POST | `/api/staff` | QUANLY | UC-04 |
| 5 | GET | `/api/staff` | QUANLY | UC-04 |
| 6 | PUT | `/api/staff/{id}` | QUANLY | UC-04 |
| 7 | DELETE | `/api/staff/{id}` | QUANLY | UC-04 Soft-delete |
| 8 | POST | `/api/staff/{id}/reset-password` | QUANLY | FR-01-05 |
| 9 | POST | `/api/orders/checkout` | LETAN | UC-10 |
| 10 | POST | `/api/returns/settle` | LETAN | UC-12 |
| 11 | POST | `/api/orders/{id}/force-close` | QUANLY | Force Close |
| 12 | PATCH | `/api/inventory/{barcodeId}/state` | THUKHO, QUANLY | UC-15/16 |
| 13 | POST | `/api/maintenance/record` | THUKHO | UC-17 |
| 14 | POST | `/api/customers/{id}/blacklist` | QUANLY | FR-03-04 |
| 15 | DELETE | `/api/customers/{id}/blacklist` | QUANLY | FR-03-04 Gỡ blacklist |
| 16 | GET | `/api/reconciliation/daily` | QUANLY | UC-21 |
| 17 | GET | `/api/orders/overdue` | LETAN, QUANLY | UC-20 |

### 13.3 Đặc tả Chi tiết Các Endpoint Quan trọng

#### POST `/api/auth/login` — Đăng nhập

**Request Body:**
```json
{
  "username": "letan_01",
  "password": "SecurePassword123!"
}
```

**200 OK:**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "tokenType": "Bearer",
  "expiresIn": 1800,
  "user": {
    "id": "a1b2c3d4-e5f6-7890-1234-56789abcdef0",
    "hoTen": "Nguyễn Văn A",
    "role": "LETAN"
  }
}
```

**401 Unauthorized:**
```json
{
  "error": "BAD_CREDENTIALS",
  "message": "Tài khoản hoặc mật khẩu không đúng.",
  "remainingAttempts": 3
}
```

**423 Locked:**
```json
{
  "error": "ACCOUNT_LOCKED",
  "message": "Tài khoản tạm khóa do nhập sai 5 lần.",
  "lockUntil": "2026-04-27T10:15:00Z"
}
```

---

#### POST `/api/orders/checkout` — Lập Phiếu Thuê

**Request Body:**
```json
{
  "khachHangId": "b1b2c3d4-e5f6-7890-1234-56789abcdef1",
  "ngayTraDuKien": "2026-04-28T18:00:00Z",
  "chiTietTrangPhuc": [
    {
      "barcodeId": "NBL-M-001",
      "tinhTrangTruocThue": null
    },
    {
      "barcodeId": "ATC-L-002",
      "tinhTrangTruocThue": "Có vết nhẹ ở cổ áo, đã thỏa thuận với khách"
    }
  ],
  "chiTietPhuKien": [
    {
      "phuKienId": "c1b2c3d4-e5f6-7890-1234-56789abcdef2",
      "soLuong": 2
    }
  ],
  "thanhToan": {
    "phuongThuc": "TIEN_MAT",
    "soTienKhachDua": 1500000.00
  },
  "managerPinOverride": null
}
```

> **Tech Note:** `tinhTrangTruocThue = null` nghĩa là sản phẩm hoàn hảo trước khi giao. `managerPinOverride` bắt buộc khác null nếu khách trong Blacklist.

**201 Created:**
```json
{
  "orderId": "d1b2c3d4-e5f6-7890-1234-56789abcdef3",
  "tongTienThue": 500000.00,
  "tongTienCoc": 1000000.00,
  "trangThai": "ACTIVE",
  "ngayTraDuKien": "2026-04-28T18:00:00Z"
}
```

**409 Conflict (Inventory):**
```json
{
  "error": "INVENTORY_CONFLICT",
  "message": "Một hoặc nhiều vật phẩm không sẵn sàng.",
  "conflicts": {
    "trangPhuc": [
      { "barcodeId": "NBL-M-001", "trangThaiHienTai": "RENTED" }
    ]
  }
}
```

**403 Forbidden (Blacklist):**
```json
{
  "error": "BLACKLIST_PIN_REQUIRED",
  "message": "Khách trong danh sách đen. Yêu cầu Quản lý xác nhận PIN.",
  "blacklistReason": "Đã bỏ đồ lần thuê 15/09/2025"
}
```

---

#### POST `/api/returns/settle` — Tất Toán Hóa Đơn

**Request Body:**
```json
{
  "orderId": "d1b2c3d4-e5f6-7890-1234-56789abcdef3",
  "ngayTraThucTe": "2026-04-28T19:30:00Z",
  "trangPhucChecklist": [
    { "barcodeId": "NBL-M-001", "tinhTrangTra": "NORMAL" },
    { "barcodeId": "ATC-L-002", "tinhTrangTra": "DAMAGED", "phiDenBu": 200000.00, "ghiChu": "Rách tà áo trái" }
  ],
  "phuKienChecklist": [
    {
      "phuKienId": "c1b2c3d4-e5f6-7890-1234-56789abcdef2",
      "slTraBt": 1,
      "slTraHuHong": 1,
      "slMat": 0
    }
  ],
  "phuongThucHoanTra": "TIEN_MAT"
}
```

**200 OK:**
```json
{
  "orderId": "d1b2c3d4-e5f6-7890-1234-56789abcdef3",
  "trangThai": "COMPLETED",
  "settlement": {
    "tongCocDaThu": 1000000.00,
    "tongTienThue": 500000.00,
    "tongPhiTraTre": 50000.00,
    "tongPhiDenBu": 250000.00,
    "soTienCanTraKhach": 200000.00,
    "loaiGiaoDich": "CHI"
  }
}
```

> **Công thức:** `soTienCanTraKhach = tongCocDaThu - tongTienThue - tongPhiPhat - tongPhiDenBu`. Dương → hoàn khách (CHI). Âm → thu thêm (THU).

---

#### PATCH `/api/inventory/{barcodeId}/state` — Cập nhật Trạng thái Kanban

**Request Body:**
```json
{ "targetState": "IN_STORE" }
```

**200 OK:**
```json
{
  "barcodeId": "ATC-L-002",
  "previousState": "UNDER_REPAIR",
  "currentState": "IN_STORE",
  "maintenanceRecordClosed": true,
  "updatedAt": "2026-04-29T10:00:00Z"
}
```

**409 Conflict (FSM violation):**
```json
{
  "error": "INVALID_STATE_TRANSITION",
  "message": "Không thể chuyển từ 'RENTED' sang 'IN_STORE' qua endpoint này.",
  "currentState": "RENTED",
  "validTransitions": ["AWAITING_INSPECTION"]
}
```

---

#### GET `/api/reconciliation/daily` — Đối Soát Dòng Tiền

**Query:** `?date=2026-04-27`

**200 OK:**
```json
{
  "ngayChot": "2026-04-27",
  "tongHop": {
    "thu": { "tienMat": 3500000.00, "chuyenKhoan": 2000000.00, "tongThu": 5500000.00 },
    "chi": { "tienMat": 800000.00, "chuyenKhoan": 0.00, "tongChi": 800000.00 },
    "soTienMatThucTeTrongKet": 2700000.00,
    "tongGiaoDich": 12
  },
  "chiTietGiaoDich": [
    {
      "lichSuThanhToanId": "pay-001-uuid",
      "phieuThueId": "d1b2c3d4...",
      "loaiGiaoDich": "THU",
      "phuongThuc": "TIEN_MAT",
      "soTien": 1000000.00,
      "ghiChu": "Thu cọc - PT20260427001",
      "thoiGian": "2026-04-27T09:30:00Z"
    }
  ]
}
```

### 13.4 Chuẩn Error Response (RFC 7807)

```json
{
  "error": "ERROR_CODE_SNAKE_UPPER",
  "message": "Mô tả lỗi thân thiện (tiếng Việt).",
  "details": [],
  "timestamp": "2026-04-27T09:30:00Z",
  "path": "/api/orders/checkout"
}
```

| HTTP Code | Ý nghĩa | Error Code mẫu |
|-----------|---------|----------------|
| 400 | Validation thất bại | `VALIDATION_FAILED` |
| 401 | Token hết hạn | `TOKEN_EXPIRED` |
| 403 | Không đủ quyền | `FORBIDDEN`, `WRONG_MANAGER_PIN` |
| 404 | Resource không tồn tại | `ORDER_NOT_FOUND` |
| 409 | Xung đột nghiệp vụ | `INVENTORY_CONFLICT`, `INVALID_STATE_TRANSITION` |
| 423 | Tài khoản bị khóa | `ACCOUNT_LOCKED` |
| 500 | Lỗi hệ thống — đã rollback | `TRANSACTION_FAILED` |

---

## 14. MA TRẬN PHÂN QUYỀN (RBAC Matrix)

| Chức năng | Lễ tân (A1) | Thủ kho (A2) | Quản lý (A3) |
|:----------|:-----------:|:------------:|:------------:|
| Đăng nhập/xuất/đổi mật khẩu | ✅ | ✅ | ✅ |
| Tra cứu sản phẩm | ✅ R | ✅ R | ✅ RW |
| Quản lý danh mục SP | ❌ | ❌ | ✅ CRUD |
| Cập nhật trạng thái SP (FSM) | ❌ | ✅ | ✅ |
| Ghi nhận bảo trì | ❌ | ✅ | ✅ R |
| Quản lý khách hàng | ✅ CR/U | ❌ | ✅ CRUD |
| Lập phiếu thuê | ✅ | ❌ | ❌ |
| Nhận trả đồ (Check-in) | ✅ | ❌ | ❌ |
| Xem lịch sử giao dịch | ✅ (của mình) | ❌ | ✅ (tất cả) |
| Xem báo cáo doanh thu | ❌ | ❌ | ✅ |
| Cấu hình tham số tài chính | ❌ | ❌ | ✅ |
| Quản lý nhân viên (RBAC) | ❌ | ❌ | ✅ CRUD |
| Xem cảnh báo phiếu quá hạn | ✅ | ❌ | ✅ |
| Chốt Ca / Đối soát Dòng tiền | ❌ | ❌ | ✅ |
| Force Close phiếu thuê | ❌ | ❌ | ✅ |
| Blacklist khách hàng | ❌ | ❌ | ✅ |

---

## 15. PHỤ LỤC: BẢNG ÁNH XẠ THUẬT NGỮ

> **Nguyên tắc đặt tên:** Tiếng Việt = Thuật ngữ nghiệp vụ trong SRS/UCD. Tiếng Anh = Định danh kỹ thuật trong Code/DB/API.

| Tiếng Việt (SRS) | Tiếng Anh (Code/DB) | Ý nghĩa Nghiệp vụ |
|:-----------------|:-------------------|:------------------|
| SAN_SANG | IN_STORE | Trang phục sẵn sàng cho thuê tại kho; hiển thị trên POS |
| DANG_THUE | RENTED | Trang phục đang ở tay khách hàng |
| CHO_KIEM_DINH | AWAITING_INSPECTION | Trang phục vừa được trả, chờ Thủ kho kiểm định |
| CHO_THU_HOI | PENDING_RETRIEVAL | Tài sản đang ngoài tay khách; phiếu chuyển CON_NO nhưng chưa thu hồi được |
| DANG_GIAT | WASHING | Trang phục đang trong quá trình giặt và ủi |
| DANG_SUA | UNDER_REPAIR | Trang phục đang được sửa chữa (may vá, bổ sung...) |
| HU_HONG | DAMAGED | Terminal state — không còn lưu thông; ẩn khỏi POS |
| PHIEU_THUE | PHIEU_THUE | Giao dịch thuê cổ phục (Aggregate Root) |
| HOAN_TAT | COMPLETED | Phiếu thuê đã tất toán thành công |
| DONG_CUONG_BUC | FORCE_CLOSED | Phiếu bị đóng ép khi khách bỏ trốn |
| CON_NO | UNSETTLED_DEBT | Phiếu còn tồn tại khoản nợ chưa giải quyết |
| LE_TAN | LETAN | Vai trò nhân viên lễ tân |
| THU_KHO | THUKHO | Vai trò nhân viên thủ kho |
| QUAN_LY | QUANLY | Vai trò quản lý cửa hàng |
| TIEN_MAT | TIEN_MAT | Phương thức thanh toán tiền mặt |
| CHUYEN_KHOAN | CHUYEN_KHOAN | Phương thức thanh toán chuyển khoản |
| THU_TIEN | THU | Hướng giao dịch: Thu tiền từ khách (Thu cọc, Thu thêm) |
| CHI_TIEN | CHI | Hướng giao dịch: Chi tiền cho khách (Hoàn cọc) |
| GIAT_UI | GIAT_UI | Hành động bảo trì: giặt và ủi phẳng |
| SUA_CHUA | SUA_CHUA | Hành động bảo trì: sửa chữa vật lý |
| BO_MAU | BO_MAU | Hành động bảo trì: bổ sung hoa văn, phụ liệu |
| BINH_THUONG | NORMAL | Tình trạng trả đồ: bình thường, không có lỗi |
| HU_HONG_NHE | DAMAGED | Tình trạng trả đồ: hư hỏng, cần đền bù một phần |
| MAT | LOST | Tình trạng trả đồ: mất hoàn toàn, đền 100% giá trị |

---

*Tài liệu này được soạn thảo phục vụ mục đích học thuật cho đồ án tốt nghiệp ngành Công nghệ Thông tin. Mọi số liệu, tên nhân vật và tình huống nghiệp vụ trong tài liệu đều mang tính minh họa.*

*— Hết tài liệu —*
