# TÀI LIỆU ĐẶC TẢ YÊU CẦU PHẦN MỀM (SRS)

## Hệ thống Quản lý Cửa hàng Cho thuê Cổ phục Huế

**Phiên bản:** 2.0 (Đã tái cấu trúc) | **Ngày:** 20/04/2026

## MỤC 1 — BẢNG GIẢ ĐỊNH NGHIỆP VỤ (Business Assumptions)

> Các giả định dưới đây được đặt ra do tài liệu gốc chưa làm rõ. Nhóm cần xác nhận hoặc điều chỉnh trước khi cài đặt.

| Mã GA     | Lĩnh vực             | Giả định                                                                                                                                                                                    | Cơ sở                                 |
| --------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| **GA-01** | Pháp lý cọc          | Hệ thống **tuyệt đối không** lưu trữ hoặc hiển thị hình ảnh CCCD. Định danh khách chỉ qua số điện thoại + số VNeID (dạng text). Toàn bộ bảo đảm là tiền mặt tương đương 100% giá trị đền bù | Nghị định 144/2021/NĐ-CP              |
| **GA-02** | Đơn vị tính cọc      | Tiền cọc = Σ `GiaTriDenBu` của tất cả trang phục vật lý + Σ(`GiaTriDenBu` × `SoLuong`) của phụ kiện                                                                                         | Thực tế nghiệp vụ                     |
| **GA-03** | Phí phạt quá hạn     | Tính theo giờ. Miễn phí trong vòng **1 giờ** (configurable) đầu. Sau đó: `PhiPhat = TongTienThue × TiLePhiPhatMoiGio × SoGioTre`. Giới hạn tối đa = `TienCoc`                               | GA dựa trên thông lệ cửa hàng Huế     |
| **GA-04** | Mô hình kinh doanh   | **Khách đến trực tiếp tại quầy** — không có đặt lịch online, không giao hàng                                                                                                                | Phạm vi Out-of-scope từ tài liệu gốc  |
| **GA-05** | Loại cổ phục         | Hệ thống hỗ trợ tối thiểu các loại: Áo Nhật Bình, Áo Giao Lĩnh, Áo Tấc, Áo Ngũ Thân, Hanbok (nếu cửa hàng có)                                                                               | Nghiên cứu thị trường Huế             |
| **GA-06** | Trạng thái sản phẩm  | FSM 6 trạng thái: `SAN_SANG` → `DANG_THUE` → `CHO_KIEM_DINH` → `DANG_GIAT` / `DANG_SUA` → `SAN_SANG` (hoặc `HU_HONG`)                                                                       | Luồng nghiệp vụ thực tế               |
| **GA-07** | Snapshot giá         | Khi checkout, hệ thống **khóa cứng** đơn giá tại thời điểm đó vào `ChiTietPhieuThue.giaThueSnapshot`. Thay đổi giá sau không ảnh hưởng hóa đơn cũ                                           | Nguyên tắc toàn vẹn dữ liệu tài chính |
| **GA-08** | Phụ kiện             | Phụ kiện (trâm, quạt, mấn...) **không** quản lý theo barcode đơn lẻ mà theo tồn kho tổng. Lý do: số lượng lớn, kích thước nhỏ                                                               | Thực tế vận hành                      |
| **GA-09** | Blacklist            | Khách hàng bị gắn nhãn blacklist vẫn có thể tạo phiếu thuê nhưng hệ thống hiển thị cảnh báo đỏ và yêu cầu Quản lý xác nhận bằng PIN                                                         | Quản trị rủi ro                       |
| **GA-10** | Phụ kiện trong phiếu | Tỷ lệ đền bù phụ kiện mất/hỏng = 100% `GiaTriDenBu` của phụ kiện đó                                                                                                                         | GA mặc định                           |

---

## MỤC 2 — GIỚI THIỆU VÀ BỐI CẢNH

### 2.1 Bối Cảnh Lĩnh Vực (Domain Context)

Thừa Thiên Huế đang chứng kiến làn sóng du lịch di sản bùng nổ, kéo theo nhu cầu trải nghiệm cổ phục truyền thống tăng mạnh — đặc biệt các loại y phục như **Áo Nhật Bình, Áo Giao Lĩnh, Áo Tấc** với giá trị từ 100.000 đến hơn 1.000.000 VNĐ/bộ, kèm theo phụ kiện đính kèm có giá trị cao (50.000–150.000 VNĐ/món). Vào mùa cao điểm, các cửa hàng tiếp đón trung bình **30–50 lượt khách/ngày**.

Mô hình vận hành thủ công hiện tại — dựa trên sổ tay và Excel — đang bộc lộ các điểm gãy nghiêm trọng không thể chấp nhận ở quy mô tăng trưởng.

### 2.2 Phát Biểu Bài Toán (Problem Statement)

Hệ thống quản lý hiện tại của cửa hàng là **một hệ thống phân mảnh, thiếu tính toàn vẹn dữ liệu (Data Integrity)**. Cụ thể, bốn điểm gãy cốt lõi được xác định:

1. **Điểm gãy định danh tài sản:** Không có Unique ID cho từng sản phẩm vật lý → không thể trace lịch sử, không thể ngăn chặn giao nhầm
2. **Điểm gãy tài chính:** Tính toán phí thuê, phí phạt, tiền hoàn cọc dựa trên trí nhớ nhân viên → sai số cao, tranh chấp với khách
3. **Điểm gãy pháp lý:** Cơ chế thu giữ CCCD vật lý vi phạm pháp luật hiện hành
4. **Điểm mù kho hàng:** Không phân biệt được trang phục _thực sự có sẵn_ với trang phục đang giặt/sửa → nhận cọc khách nhưng không có đồ giao

### 2.3 Mục Tiêu Hệ Thống Mới

Hệ thống phần mềm được đề xuất là một **Nền tảng Quản trị Nguồn lực Tập trung (Centralized Resource Management Platform)** đáp ứng bốn mục tiêu chiến lược:

| Mã MT     | Mục tiêu                                                                                                   | Chỉ số đo lường thành công                          |
| --------- | ---------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| **MT-01** | **Xóa bỏ điểm mù kho hàng** qua Barcode/Unique ID + FSM 6 trạng thái                                       | Sai lệch tồn kho < 1% sau 3 tháng triển khai        |
| **MT-02** | **Tự động hóa tài chính** — tính cọc, phí thuê, phí phạt, tiền hoàn cọc theo thuật toán xác định           | Thời gian lập phiếu < 3 phút; sai số tính toán = 0% |
| **MT-03** | **Tuân thủ pháp luật** — loại bỏ thu giữ CCCD, áp dụng tiền cọc 100% giá trị đền bù kết hợp xác thực VNeID | Không vi phạm Nghị định 144/2021/NĐ-CP              |
| **MT-04** | **Hỗ trợ ra quyết định** qua Dashboard DSS — doanh thu, tần suất khai thác tài sản (Utilization Rate)      | Quản lý tự xem báo cáo không cần nhân viên tổng hợp |

---

## MỤC 3 — PHẠM VI DỰ ÁN

### 3.1 Trong Phạm Vi (In-Scope)

| Phân hệ                   | Chức năng cốt lõi                                                              |
| ------------------------- | ------------------------------------------------------------------------------ |
| **Xác thực & Phân quyền** | Đăng nhập RBAC 3 vai trò, đổi mật khẩu, quản lý tài khoản                      |
| **Quản lý Danh mục**      | CRUD Loại trang phục, Mẫu trang phục, Trang phục vật lý (Barcode), Phụ kiện    |
| **Nghiệp vụ Cho thuê**    | Lập phiếu thuê (Check-out), tính cọc tự động                                   |
| **Nghiệp vụ Nhận Trả**    | Nhận trả đồ (Check-in), tính phí phạt, tất toán hóa đơn                        |
| **Quản lý Kho**           | FSM trạng thái sản phẩm, kiểm định sau trả, ghi nhận bảo trì                   |
| **Quản lý Khách hàng**    | CRUD hồ sơ, blacklist, lịch sử thuê                                            |
| **Báo cáo & Dashboard**   | Doanh thu theo ngày/tháng, tần suất sử dụng trang phục, cảnh báo phiếu quá hạn |
| **Cấu hình Hệ thống**     | Bảng giá, tỉ lệ phí phạt, thời gian châm chước                                 |

### 3.2 Ngoài Phạm Vi (Out-of-Scope)

- Đặt lịch online / ứng dụng di động cho khách
- Tích hợp cổng thanh toán điện tử (Momo, VNPAY)
- Quản lý nhân sự, chấm công, tính lương
- Điều phối giao nhận / shipper
- Kế toán thuế chuyên sâu

---

## MỤC 4 — CÁC TÁC NHÂN (ACTORS)

| Tác nhân                   | Mô tả nghiệp vụ                                                        | Mục tiêu hệ thống                                                          | Quyền hạn                                                                 | Giới hạn                                                                         |
| -------------------------- | ---------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| **A1 — Nhân viên Lễ tân**  | Tiếp đón khách, tư vấn, lập phiếu thuê, nhận trả đồ, quản lý hồ sơ KH  | Lập phiếu nhanh < 3 phút; không bỏ sót tài sản khi nhận trả                | Tạo/sửa/xem phiếu thuê; quản lý KH; tra cứu kho                           | Không xóa phiếu đã hoàn tất; không xem báo cáo doanh thu tổng; không sửa đơn giá |
| **A2 — Nhân viên Thủ kho** | Kiểm định trang phục sau khi khách trả, cập nhật FSM, ghi nhận bảo trì | Không có trang phục nào ở trạng thái không xác định                        | Cập nhật trạng thái sản phẩm; ghi bảo trì; xem tồn kho                    | Không lập phiếu; không can thiệp tài chính                                       |
| **A3 — Quản lý Cửa hàng**  | Giám sát doanh thu, quản lý tài sản chiến lược, cấu hình hệ thống      | Xem báo cáo thời gian thực; quyết định nhập/thanh lý hàng dựa trên dữ liệu | Toàn quyền hệ thống; cấu hình giá/phí; quản lý nhân viên; xem mọi báo cáo | Không xóa phiếu thuê đã hoàn tất (bảo toàn audit trail)                          |

---

## MỤC 5 — YÊU CẦU CHỨC NĂNG (Functional Requirements)

### 5.1 Nhóm FR-01: Xác thực & Phân quyền

| Mã FR    | Tên chức năng               | Actor      | Mô tả chi tiết                                                                         | Business Rules                                                       |
| -------- | --------------------------- | ---------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| FR-01-01 | Đăng nhập hệ thống          | A1, A2, A3 | Xác thực username/password; Session timeout 30 phút; Ghi audit log thời điểm đăng nhập | Mật khẩu sai 5 lần liên tiếp → khóa tài khoản 15 phút                |
| FR-01-02 | Đăng xuất                   | A1, A2, A3 | Hủy Session, ghi log thời gian đăng xuất                                               |                                                                      |
| FR-01-03 | Đổi mật khẩu                | A1, A2, A3 | Xác nhận mật khẩu cũ; mật khẩu mới ≥ 8 ký tự, có chữ hoa và số                         | Không được trùng 3 mật khẩu gần nhất                                 |
| FR-01-04 | Quản lý tài khoản nhân viên | A3         | CRUD tài khoản; gán vai trò VaiTro; Soft-delete (vô hiệu hóa)                          | Không xóa tài khoản đã có FK tham chiếu; Admin tối thiểu 1 tài khoản |
| FR-01-05 | Đặt lại mật khẩu            | A3         | Reset mật khẩu nhân viên về giá trị tạm thời do Admin tạo                              | Ghi audit log hành động reset                                        |

### 5.2 Nhóm FR-02: Quản lý Danh mục & Kho

| Mã FR    | Tên chức năng                    | Actor      | Mô tả chi tiết                                                           | Business Rules                                                       |
| -------- | -------------------------------- | ---------- | ------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| FR-02-01 | CRUD Loại trang phục             | A3         | Quản lý danh mục cha: Áo Nhật Bình, Áo Tấc, Áo Giao Lĩnh...              | Không xóa nếu có MauTrangPhuc đang dùng                              |
| FR-02-02 | CRUD Mẫu trang phục              | A3         | Thêm mẫu thiết kế: tên, hình ảnh, giá thuê cơ bản, giá trị đền bù        | `GiaThueCoban > 0`; `GiaTriDenBu > 0`; TenMau unique trong cùng Loại |
| FR-02-03 | Quản lý trang phục vật lý (Item) | A3         | Tạo instance vật lý với Barcode duy nhất; in nhãn barcode                | Barcode UNIQUE toàn hệ thống; Trạng thái khởi tạo = `SAN_SANG`       |
| FR-02-04 | Cập nhật trạng thái trang phục   | A2, A3     | Chuyển trạng thái theo FSM đã định nghĩa (GA-06)                         | Chỉ được chuyển theo chiều hợp lệ trong FSM; ghi log mỗi lần đổi     |
| FR-02-05 | CRUD Phụ kiện                    | A3         | Quản lý phụ kiện: tên, giá thuê, giá trị đền bù, tồn kho                 | `SoLuongKhaDung ≤ SoLuongTon`; không xóa vật lý                      |
| FR-02-06 | Tra cứu sản phẩm                 | A1, A2, A3 | Tìm kiếm theo tên/barcode/loại/trạng thái; Hiển thị trạng thái real-time |                                                                      |
| FR-02-07 | Ghi nhận bảo trì                 | A2         | Ghi loại lỗi, mô tả chi tiết, chi phí ước tính, ngày dự kiến hoàn tất    | Bản ghi bảo trì là **Immutable** — không được xóa hay sửa            |

### 5.3 Nhóm FR-03: Quản lý Khách hàng

| Mã FR    | Tên chức năng         | Actor  | Mô tả chi tiết                                                                  | Business Rules                                                    |
| -------- | --------------------- | ------ | ------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| FR-03-01 | Tra cứu / Tạo mới KH  | A1, A3 | Tìm qua SĐT; nếu không có → form tạo mới (Họ tên, SĐT, VNeID optional, Địa chỉ) | `SoDienThoai` UNIQUE; 10 số bắt đầu bằng 0                        |
| FR-03-02 | Cập nhật thông tin KH | A1, A3 | Sửa thông tin cơ bản; ghi log thay đổi                                          |                                                                   |
| FR-03-03 | Xem lịch sử thuê      | A1, A3 | Danh sách phiếu thuê của KH theo thời gian                                      |                                                                   |
| FR-03-04 | Quản lý Blacklist     | A3     | Bật/tắt cờ blacklist; ghi lý do; Lễ tân nhận cảnh báo khi KH trong blacklist    | Cần xác nhận Quản lý (PIN) để tiếp tục tạo phiếu cho KH blacklist |

### 5.4 Nhóm FR-04: Nghiệp vụ Cho thuê (Check-out)

| Mã FR    | Tên chức năng                     | Actor  | Mô tả chi tiết                                                                                               | Business Rules                                                  |
| -------- | --------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- |
| FR-04-01 | Lập phiếu thuê                    | A1     | Chọn KH → Quét barcode SP → Chọn phụ kiện → Nhập giờ hẹn trả → Xác nhận                                      | Chỉ SP có trạng thái `SAN_SANG` mới được chọn; mỗi phiếu ≥ 1 SP |
| FR-04-02 | Tính tiền cọc tự động             | System | `TienCoc = Σ GiaTriDenBu(SP) + Σ (GiaTriDenBu(PK) × SoLuong)`                                                | Hiển thị rõ breakdown chi tiết cho Lễ tân                       |
| FR-04-03 | Ghi nhận tình trạng SP trước thuê | A1     | Ghi lại trạng thái vật lý sơ bộ trước khi giao cho KH (làm cơ sở so sánh khi trả)                            | Lưu vào `ChiTietPhieuThue.TrangThaiTruocThue`                   |
| FR-04-04 | Khóa trạng thái SP                | System | Tự động chuyển `SAN_SANG → DANG_THUE` khi phiếu thuê được xác nhận (trong Transaction)                       | ACID Transaction; Rollback nếu lỗi                              |
| FR-04-05 | In hóa đơn / biên nhận            | A1     | In biên nhận chứa: mã phiếu, thông tin KH, danh sách SP+phụ kiện, tiền cọc, giờ hẹn trả, điều khoản phí phạt |                                                                 |

### 5.5 Nhóm FR-05: Nghiệp vụ Nhận Trả (Check-in)

| Mã FR    | Tên chức năng              | Actor  | Mô tả chi tiết                                                                     | Business Rules                                       |
| -------- | -------------------------- | ------ | ---------------------------------------------------------------------------------- | ---------------------------------------------------- |
| FR-05-01 | Mở phiếu thuê để xử lý trả | A1     | Tra cứu bằng mã phiếu hoặc SĐT KH                                                  |                                                      |
| FR-05-02 | Đối chiếu checklist        | A1     | Tích xác nhận từng SP và số lượng phụ kiện trả về                                  | Bắt buộc đối chiếu đủ trước khi tất toán             |
| FR-05-03 | Tính phí phạt quá hạn      | System | `if ThucTeTra > DuKienTra + GioChapNhan: PhiPhat = TongTienThue × TiLe × SoGioTre` | `PhiPhat ≤ TienCoc`; SoGioTre làm tròn lên (ceiling) |
| FR-05-04 | Tính tiền hoàn trả         | System | `TienTraLai = TienCoc - TongTienThue - PhiPhat - PhiDenBuHuHong`                   | Nếu âm → KH phải trả thêm                            |
| FR-05-05 | Tất toán hóa đơn           | A1     | Xác nhận hóa đơn cuối, cập nhật phiếu → `COMPLETED`                                | Phiếu COMPLETED không được sửa                       |
| FR-05-06 | Chuyển SP về CHO_KIEM_DINH | System | Tự động sau khi Check-in hoàn tất                                                  | ACID Transaction kết hợp với FR-05-05                |

### 5.6 Nhóm FR-06: Kiểm định & Bảo trì (Thủ kho)

| Mã FR    | Tên chức năng                  | Actor | Mô tả chi tiết                                                          | Business Rules                                    |
| -------- | ------------------------------ | ----- | ----------------------------------------------------------------------- | ------------------------------------------------- |
| FR-06-01 | Xem danh sách SP chờ kiểm định | A2    | Lọc sản phẩm có trạng thái `CHO_KIEM_DINH`                              | Real-time update                                  |
| FR-06-02 | Kiểm định sản phẩm             | A2    | Chọn SP → Đánh giá → Chuyển sang: `SAN_SANG` / `DANG_GIAT` / `DANG_SUA` | Ghi log thủ kho nào thực hiện, thời gian nào      |
| FR-06-03 | Ghi nhận hư hỏng & bảo trì     | A2    | Form: loại lỗi, mô tả, chi phí ước tính, ngày dự kiến hoàn tất          | Khi chuyển `DANG_SUA` bắt buộc tạo `LichSuBaoTri` |
| FR-06-04 | Hoàn tất bảo trì               | A2    | Xác nhận sửa xong → chuyển `SAN_SANG`; hoặc không thể sửa → `HU_HONG`   | Cập nhật `NgayHoanTatThucTe`                      |

### 5.7 Nhóm FR-07: Báo cáo & Cấu hình

| Mã FR    | Tên chức năng                | Actor  | Mô tả chi tiết                                                      | Business Rules                                                        |
| -------- | ---------------------------- | ------ | ------------------------------------------------------------------- | --------------------------------------------------------------------- |
| FR-07-01 | Dashboard doanh thu          | A3     | Doanh thu theo ngày/tháng/năm; Biểu đồ đường và cột                 | Chỉ tính phiếu trạng thái `COMPLETED`                                 |
| FR-07-02 | Thống kê tần suất trang phục | A3     | Top SP được thuê nhiều nhất; SP tồn kho lâu nhất                    | Hỗ trợ quyết định nhập hàng / thanh lý                                |
| FR-07-03 | Cảnh báo phiếu quá hạn       | A1, A3 | Danh sách phiếu đang thuê quá `DuKienTra`; cảnh báo màu đỏ          | Tự động làm mới mỗi 15 phút                                           |
| FR-07-04 | Cấu hình tham số tài chính   | A3     | Thiết lập: `TiLePhiPhatMoiGio`, `GioChapNhan`, `TiLeDesoCocPercent` | Mỗi lần thay đổi ghi vào bảng `CauHinhHeThong` (INSERT, không UPDATE) |
| FR-07-05 | Xuất báo cáo                 | A3     | Export sang Excel (.xlsx)                                           |                                                                       |
| FR-07-06 | Chốt Ca / Đối soát Dòng Tiền | A3     | Tổng hợp `LICH_SU_THANH_TOAN` theo phương thức: Tổng TM thu, Tổng CK thu, Tổng TM chi, Tổng CK chi; xuất báo cáo chốt ca theo ngày | Chỉ đọc — không tạo bản ghi mới; `SELECT SUM(so_tien) WHERE loai='THU' AND phuong_thuc='TIEN_MAT'` |

---

## MỤC 6 — YÊU CẦU PHI CHỨC NĂNG (Non-Functional Requirements)

### 6.1 Hiệu năng (Performance)

| Tiêu chí                  | Đặc tả định lượng                           | Lý do kỹ thuật                                     |
| ------------------------- | ------------------------------------------- | -------------------------------------------------- |
| Response Time — tra cứu   | < **500ms** với bảng ≤ 100.000 bản ghi      | Index trên `barcode`, `soDienThoai`, `trangThai`   |
| Response Time — tạo phiếu | < **2 giây** (bao gồm cả Transaction DB)    | Connection pooling; async non-blocking I/O         |
| Thông lượng               | ≥ **50 giao dịch đồng thời** không deadlock | Row-level Locking (PostgreSQL); Optimistic Locking |
| Tải trang Dashboard       | < **3 giây** với dữ liệu 12 tháng           | Aggregate query được pre-compute hoặc cache        |

### 6.2 Bảo mật (Security)

| Tiêu chí               | Đặc tả                                                                                            |
| ---------------------- | ------------------------------------------------------------------------------------------------- |
| **Xác thực mật khẩu**  | BCrypt với salt (cost factor ≥ 12); không lưu plaintext                                           |
| **SQL Injection**      | 100% Parameterized Queries / Prepared Statements; không string concatenation                      |
| **Phân quyền RBAC**    | Kiểm tra quyền tại Server-side (không chỉ UI); Lễ tân nhận HTTP 403 khi truy cập endpoint báo cáo |
| **Session Management** | JWT Token hoặc Server-side Session; timeout 30 phút idle                                          |
| **Audit Log**          | Ghi đầy đủ: ai, làm gì, lúc nào, dữ liệu cũ → mới cho mọi thao tác thay đổi                       |

### 6.3 Toàn vẹn Dữ liệu (Data Integrity)

| Tiêu chí                  | Đặc tả                                                                                                 |
| ------------------------- | ------------------------------------------------------------------------------------------------------ |
| **ACID Transaction**      | Mọi nghiệp vụ phức tạp (lập phiếu, tất toán) gói trong một Transaction; Rollback tự động khi exception |
| **Snapshot giá**          | `giaThueSnapshot` trong `ChiTietPhieuThue` là bất biến sau checkout                                    |
| **Immutable Records**     | `LichSuBaoTri`, phiếu thuê `COMPLETED` không được DELETE hay UPDATE                                    |
| **Referential Integrity** | Toàn bộ Foreign Key được enforce tại Database level                                                    |
| **Concurrency**           | Không cho phép 2 phiếu thuê cùng chọn 1 barcode trong cùng Transaction                                 |

### 6.4 Tính Khả dụng (Usability)

| Tiêu chí              | Đặc tả                                                                       |
| --------------------- | ---------------------------------------------------------------------------- |
| **Ngôn ngữ**          | 100% tiếng Việt trên giao diện                                               |
| **Thông báo lỗi**     | Mô tả rõ vấn đề + hướng dẫn khắc phục; không mang hàm ý trách móc người dùng |
| **Thời gian đào tạo** | Nhân viên mới làm quen trong < 30 phút                                       |
| **Hỗ trợ Barcode**    | Tương thích thiết bị quét barcode quang học USB chuẩn HID                    |

### 6.5 Độ Tin cậy (Reliability)

| Tiêu chí     | Đặc tả                                                 |
| ------------ | ------------------------------------------------------ |
| **Backup**   | Tự động backup mỗi ngày lúc 22:00; giữ 30 bản gần nhất |
| **Phục hồi** | Khôi phục dữ liệu từ backup < 15 phút                  |
| **Uptime**   | ≥ 99% trong giờ kinh doanh (08:00–20:00)               |

---

## MỤC 7 — MA TRẬN PHÂN QUYỀN (RBAC Matrix)

| Chức năng                    |  Lễ tân (A1)  | Thủ kho (A2) | Quản lý (A3) |
| ---------------------------- | :-----------: | :----------: | :----------: |
| Đăng nhập/xuất/đổi mật khẩu  |      ✅       |      ✅      |      ✅      |
| Tra cứu sản phẩm             |     ✅ R      |     ✅ R     |    ✅ RW     |
| Quản lý danh mục SP          |      ❌       |      ❌      |   ✅ CRUD    |
| Cập nhật trạng thái SP (FSM) |      ❌       |      ✅      |      ✅      |
| Ghi nhận bảo trì             |      ❌       |      ✅      |     ✅ R     |
| Quản lý khách hàng           |    ✅ CR/U    |      ❌      |   ✅ CRUD    |
| Lập phiếu thuê               |      ✅       |      ❌      |      ❌      |
| Nhận trả đồ (Check-in)       |      ✅       |      ❌      |      ❌      |
| Xem lịch sử giao dịch        | ✅ (của mình) |      ❌      | ✅ (tất cả)  |
| Xem báo cáo doanh thu        |      ❌       |      ❌      |      ✅      |
| Cấu hình hệ thống            |      ❌       |      ❌      |      ✅      |
| Quản lý nhân viên (RBAC)     |      ❌       |      ❌      |   ✅ CRUD    |
| Xem cảnh báo phiếu quá hạn   |      ✅       |      ❌      |      ✅      |
| Chốt Ca / Đối soát Dòng Tiền |      ❌       |      ❌      |      ✅      |

---

## MỤC 8 — DANH SÁCH USE CASE CHÍNH THỨC

| Mã UC     | Tên Use Case                        | Actor chính | Quan hệ                         |
| --------- | ----------------------------------- | ----------- | ------------------------------- |
| **UC-01** | Đăng nhập hệ thống                  | A1, A2, A3  | Độc lập                         |
| **UC-02** | Đăng xuất                           | A1, A2, A3  | Độc lập                         |
| **UC-03** | Đổi mật khẩu                        | A1, A2, A3  | Độc lập                         |
| **UC-04** | Quản lý tài khoản nhân viên         | A3          | Độc lập                         |
| **UC-05** | Quản lý danh mục trang phục         | A3          | Độc lập                         |
| **UC-06** | Quản lý trang phục vật lý (Barcode) | A3          | `<<include>>` UC-05             |
| **UC-07** | Tra cứu sản phẩm                    | A1, A2, A3  | Độc lập                         |
| **UC-08** | Quản lý phụ kiện                    | A3          | Độc lập                         |
| **UC-09** | Quản lý hồ sơ khách hàng            | A1, A3      | `<<extend>>` Xem lịch sử        |
| **UC-10** | Lập phiếu thuê (Check-out)          | A1          | `<<include>>` UC-07, UC-09      |
| **UC-11** | Tính tiền cọc tự động               | System      | `<<include>>` từ UC-10          |
| **UC-12** | Nhận trả đồ (Check-in)              | A1          | `<<extend>>` Tính phí phạt      |
| **UC-13** | Tính phí phạt quá hạn               | System      | `<<extend>>` từ UC-12 [trả trễ] |
| **UC-14** | Tất toán hóa đơn                    | A1          | `<<include>>` từ UC-12          |
| **UC-15** | Kiểm định SP sau trả                | A2          | `<<include>>` UC-07             |
| **UC-16** | Cập nhật trạng thái SP (FSM)        | A2, A3      | `<<include>>` từ UC-15          |
| **UC-17** | Ghi nhận bảo trì/hư hỏng            | A2          | `<<extend>>` từ UC-15 [SP hư]   |
| **UC-18** | Xem báo cáo & Dashboard             | A3          | Độc lập                         |
| **UC-19** | Cấu hình tham số tài chính          | A3          | Độc lập                         |
| **UC-20** | Xem cảnh báo phiếu quá hạn          | A1, A3      | Độc lập                         |
| **UC-21** | Chốt Ca / Báo cáo Đối soát Dòng Tiền | A3          | `<<include>>` UC-18; Đọc `LICH_SU_THANH_TOAN` |

---

## MỤC 9 — KIẾN TRÚC HỆ THỐNG ĐỀ XUẤT

```mermaid
graph TB
    subgraph "Presentation Layer"
        UI[ReactJS / Desktop UI<br/>POS Interface + Dashboard]
    end

    subgraph "Application Layer"
        CTRL[Controllers<br/>RentalController, InventoryController, ReportController]
        SVC[Service Layer<br/>RentalService, CheckinService, InventoryService]
    end

    subgraph "Data Access Layer"
        DAO[DatabaseDao Interface<br/>PhieuThueDao, TrangPhucDao, KhachHangDao...]
    end

    subgraph "Persistence Layer"
        DB[(PostgreSQL 14+<br/>Row-level Locking<br/>ACID Transactions)]
    end

    subgraph "Cross-Cutting Concerns"
        AUTH[JWT Auth / RBAC Filter]
        LOG[Audit Logger]
        CFG[Config Service]
    end

    UI -->|REST API / HTTP| CTRL
    CTRL --> SVC
    SVC --> DAO
    DAO --> DB
    AUTH -.->|Intercept| CTRL
    LOG -.->|AOP| SVC
    CFG -.-> SVC
```

**Quy tắc kiến trúc bắt buộc:**

- **Không** gọi DB trực tiếp từ Controller hoặc UI
- Mọi truy vấn **bắt buộc** đi qua `DatabaseDao`
- Nghiệp vụ phức tạp **bắt buộc** gói trong `@Transactional`
