# Use Case Diagram & Use Case Specification
## 1. Đặc tả UC-01: Đăng nhập & Phân quyền (Auth & RBAC)

- **Actor:** Lễ tân, Thủ kho, Quản lý.
- **Purpose (Mục đích):** Xác thực danh tính người dùng và cấp quyền truy cập (Authorization) vào các phân hệ tương ứng.
- **Description (Mô tả):** Người dùng nhập thông tin đăng nhập. Hệ thống kiểm tra, tạo JWT Session và render giao diện (Menu) dựa trên Role của tài khoản.
- **Preconditions (Điều kiện tiên quyết):** Tài khoản đã được Quản lý cấp trên hệ thống và ở trạng thái `ACTIVE`.
- **End Conditions (Điều kiện kết thúc):**
  - _Thành công:_ Session được khởi tạo (JWT Token cấp phát), người dùng vào đúng Dashboard của Role.
  - _Thất bại:_ Từ chối truy cập, ghi log cảnh báo bảo mật.
- **Business Rules (Quy tắc nghiệp vụ):** \* [BR-01] Mật khẩu phải được băm (Hashed) bằng BCrypt, không so sánh plain-text.
  - [BR-02] Khóa tài khoản (Lock-out) sau 5 lần nhập sai liên tiếp trong 15 phút.
- **Basic Flow (Luồng cơ bản):**
  1. Actor truy cập trang Đăng nhập.
  2. Actor nhập `Username` và `Password`, nhấn "Login".
  3. Hệ thống query Database để tìm `Username` và kiểm tra trạng thái `ACTIVE`.
  4. Hệ thống verify hash `Password`.
  5. Hệ thống sinh JWT Token chứa thông tin `UserID` và `Role`.
  6. Hệ thống chuyển hướng (Redirect) Actor đến giao diện làm việc tương ứng.
- **Branch Flow / Exception (Luồng rẽ nhánh):**
  - _4a. Sai mật khẩu:_ Hệ thống tăng biến đếm `FailedAttempts`. Hiển thị lỗi chung chung "Tài khoản hoặc mật khẩu không đúng".
  - _4b. Tài khoản bị khóa:_ Nếu `FailedAttempts >= 5`, hệ thống hiển thị "Tài khoản tạm khóa. Vui lòng liên hệ Quản lý".

---

## 2. Đặc tả UC-10: Lập phiếu thuê (POS Checkout)

- **Actor:** Lễ tân.
- **Purpose:** Khởi tạo giao dịch thuê cổ phục, thu tiền cọc và khóa trạng thái vật lý của sản phẩm.
- **Description:** Lễ tân định danh khách hàng, quét mã vạch sản phẩm đưa vào giỏ, hệ thống tính toán tiền cọc/thuê và in hóa đơn.
- **Preconditions:** Lễ tân đã đăng nhập ca làm việc.
- **End Conditions:** \* Hồ sơ Khách hàng được tạo/cập nhật. Phiếu Thuê lưu DB với trạng thái `ACTIVE`.
  - Trạng thái các sản phẩm trong phiếu chuyển thành `RENTED`.
- **Business Rules:**
  - [BR-03] Tiền cọc = 100% giá trị tài sản (hoặc mức fix cứng theo cấu hình Quản lý).
  - [BR-04] Chỉ sản phẩm đang ở trạng thái `IN_STORE` mới được phép quét.
  - [BR-05] Bắt buộc áp dụng **ACID Transaction**: Phải ghi thành công Phiếu thuê VÀ cập nhật trạng thái Item thành `RENTED` cùng lúc. Nếu 1 cái fail -> Rollback.
- **Basic Flow:**
  1. Lễ tân quét QR VNeID/CCCD của khách. Hệ thống trích xuất Text, tự động fill form hoặc gọi ra data khách cũ (Bỏ qua lưu ảnh CCCD).
  2. Lễ tân dùng súng Barcode quét mã từng món Cổ phục/Phụ kiện.
  3. Hệ thống thêm item vào POS Cart, tự động check trạng thái Item.
  4. Hệ thống Snapshot (chụp lại) Giá Thuê và Giá Trị Cọc tại thời điểm hiện tại.
  5. Lễ tân nhập thời gian dự kiến trả (vd: 8 tiếng). Hệ thống tính Tổng tiền thuê + Tổng tiền cọc.
  6. Khách hàng thanh toán tiền cọc (Tiền mặt/Chuyển khoản). Lễ tân xác nhận đã thu đủ tiền.
  7. Hệ thống tạo Phiếu Thuê, commit Transaction vào DB.
  8. Hệ thống in hóa đơn nhiệt bàn giao cho khách.
- **Branch Flow / Exception:**
  - _3a. Item không ở trạng thái IN_STORE:_ Hệ thống ném Exception: "Sản phẩm [Mã SP] đang cho thuê hoặc bảo trì. Bị trùng mã vật lý!". Khóa thao tác thêm item này.
  - _6a. Khách nằm trong Blacklist:_ (Boom cọc, từng phá đồ) Tại Bước 1, hệ thống hiện Popup đỏ cảnh báo Lễ tân từ chối phục vụ hoặc yêu cầu cọc gấp đôi.

---

## 3. Đặc tả UC-12: Nhận trả đồ & Thanh toán (Check-in)

- **Actor:** Lễ tân.
- **Purpose:** Thu hồi cổ phục, đối soát tình trạng, xử lý công nợ (hoàn/thu thêm) và kết thúc giao dịch.
- **Description:** Lễ tân tìm đơn hàng, kiểm đếm số lượng, ghi nhận lỗi hư hỏng (nếu có), hệ thống bù trừ tiền cọc với chi phí phát sinh.
- **Preconditions:** Có ít nhất 1 Phiếu Thuê đang ở trạng thái `ACTIVE`.
- **End Conditions:** \* Phiếu thuê chuyển trạng thái `COMPLETED`.
  - Vật phẩm chuyển sang trạng thái `CHO_KIEM_DINH` (chờ Thủ kho kiểm định sau khi nhận lại).
- **Business Rules:**
  - [BR-06] Phí trễ hạn = (Số giờ trễ) \* (Hệ số phạt theo cấu hình).
  - [BR-07] Phí hư hỏng/Mất mát do Lễ tân nhập thủ công dựa trên bảng giá niêm yết.
  - [BR-08] Tiền tất toán = `Tiền Cọc` - `(Tiền Thuê + Phí Trễ + Phí Hư hỏng)`. Nếu > 0: Hoàn khách. Nếu < 0: Thu thêm.
- **Basic Flow:**
  1. Lễ tân quét mã vạch trên Phiếu thuê (hoặc nhập SĐT khách).
  2. Hệ thống query DB, load chi tiết Phiếu thuê và danh sách vật phẩm khách đang mượn.
  3. Lễ tân kiểm đếm vật lý từng món đồ và đánh dấu (Check) trên UI.
  4. Hệ thống tự động so sánh `Thời gian trả thực tế` vs `Thời gian dự kiến` để tính Phí quá hạn.
  5. Lễ tân xác nhận không có hư hỏng/thiếu sót. Nhấn "Tính toán tất toán".
  6. Hệ thống chạy công thức [BR-08] và hiển thị số tiền CẦN HOÀN LẠI cho khách.
  7. Lễ tân trả lại tiền thừa cho khách, xác nhận hoàn tất trên UI.
  8. Hệ thống đóng Phiếu (`COMPLETED`) và chuyển toàn bộ Item sang `CHO_KIEM_DINH` (chờ Thủ kho kiểm tra). In biên lai hoàn cọc.
- **Branch Flow / Exception:**
  - _3a. Phát hiện hư hỏng / rách / dơ bẩn nặng:_ Lễ tân click vào Item đó trên UI, chọn cờ (flag) `DAMAGED` và nhập phí đền bù thỏa thuận với khách.
  - _3b. Mất phụ kiện:_ Lễ tân đánh dấu `LOST`. Hệ thống tự cộng % giá trị đền bù của phụ kiện đó vào tổng phí.
  - _6a. Khách nợ ngược (Tiền tất toán < 0):_ Giao diện bôi đỏ yêu cầu "Thu thêm tiền mặt: [Số tiền]". Lễ tân thu tiền trước khi bấm Hoàn tất.

---

## 4. Đặc tả UC-15: Kiểm định đồ sau trả (Inventory FSM)

- **Actor:** Thủ kho.
- **Purpose:** Kiểm định chất lượng vật lý, giặt ủi và đưa đồ trở lại luồng kinh doanh (Available).
- **Description:** Thủ kho xử lý các vật phẩm đang ở trạng thái bảo trì/chờ giặt và cập nhật trạng thái kho thông qua giao diện Kanban.
- **Preconditions:** Vật phẩm đang ở trạng thái `CHO_KIEM_DINH` (hoặc `WASHING` / `UNDER_REPAIR`).
- **End Conditions:** Vật phẩm trở về `IN_STORE` hoặc bị chuyển vĩnh viễn sang `HU_HONG` (Terminal State — loại khỏi lưu hành).
- **Business Rules:**
  - [BR-09] Việc thay đổi trạng thái kho phải ghi lại Audit Log (Ai đổi, đổi lúc nào) để truy vết mất cắp.
- **Basic Flow:**
  1. Thủ kho truy cập Dashboard Kanban Kho.
  2. Hệ thống hiển thị danh sách các vật phẩm ở cột `CHO_KIEM_DINH` (Chờ kiểm tra).
  3. Thủ kho hoàn thành việc giặt ủi / là phẳng bộ Áo Tấc (Mã: AT_01).
  4. Thủ kho dùng chuột kéo (Drag & Drop) thẻ AT_01 sang cột `IN_STORE`.
  5. Hệ thống gọi API update DB trạng thái `IN_STORE`, lưu Audit Log.
  6. Vật phẩm ngay lập tức khả dụng trên màn hình POS của Lễ tân.
- **Branch Flow / Exception:**
  - _3a. Phát hiện lỗi không thể sửa chữa (Đứt vải lớn, cháy):_ Thủ kho kéo thẻ sang trạng thái `HU_HONG`. Hệ thống yêu cầu nhập lý do loại bỏ tài sản. Vật phẩm vĩnh viễn không còn xuất hiện trên POS.

---

## 5. Đặc tả UC-17: Quản lý Danh mục (CRUD Management)

- **Actor:** Quản lý.
- **Purpose:** Thiết lập danh mục gốc cho sản phẩm, bao gồm định nghĩa mẫu trang phục và tạo mã vật lý.
- **Description:** Quản lý thêm mẫu cổ phục mới (Ví dụ: Nhật Bình Đen), định giá thuê, giá cọc và Generate hàng loạt mã Barcode vật lý cho mẫu đó.
- **Preconditions:** Actor phải có role `MANAGER`.
- **End Conditions:** Dữ liệu được lưu vào bảng `MauTrangPhuc` và `TrangPhucVatLy`.
- **Business Rules:**
  - [BR-10] Soft-Delete Rule: Không bao giờ dùng lệnh `DELETE` trong CSDL để tránh mồ côi (orphan) dữ liệu khóa ngoại của các Phiếu thuê cũ. Chỉ dùng cờ `IsDeleted = TRUE`.
- **Basic Flow:**
  1. Quản lý vào menu "Quản lý Danh mục". Chọn "Thêm mới mẫu cổ phục".
  2. Quản lý điền tên (Nhật Bình Lam), Size (M), Giá Thuê (200k), Giá Trị Tài Sản (1.500k).
  3. Hệ thống validate form data.
  4. Quản lý nhập Số lượng nhập kho thực tế (Ví dụ: 10 bộ).
  5. Hệ thống lưu `MauTrangPhuc`. Đồng thời chạy vòng lặp tạo ra 10 bản ghi `TrangPhucVatLy` (Từ NBL_M_01 đến NBL_M_10) ở trạng thái `IN_STORE`.
  6. Hệ thống xuất file PDF chứa 10 mã Barcode để Quản lý in và dán lên cổ phục thật.
- **Branch Flow / Exception:**
  - _Xóa mẫu trang phục (Soft Delete):_ Quản lý bấm Xóa mẫu. Hệ thống kiểm tra xem có vật phẩm vật lý nào của mẫu này đang `RENTED` không. Nếu có -> Block thao tác. Nếu không -> Cập nhật `IsDeleted = TRUE`.
