# MAPPING KỸ THUẬT VÀ DANH SÁCH API ENDPOINTS (TECHNICAL ARCHITECTURE & API DESIGN)

Phần này trình bày cấu trúc kỹ thuật (Technical Architecture) để triển khai Hệ thống Quản lý Cửa hàng Cho thuê Cổ phục. Do đặc thù môi trường hoạt động thương mại bán lẻ tại cơ sở, hệ thống yêu cầu tốc độ phản hồi tính bằng mili-giây và khả năng phục hồi dữ liệu tối đa. Vì vậy, thay vì phụ thuộc hoàn toàn vào dịch vụ điện toán đám mây (Cloud-based), kiến trúc hệ thống được thiết kế theo mô hình Máy chủ Cục bộ (Local On-premise Server) kết hợp với các Đường hầm Bảo mật (Secure Tunnels) để giao tiếp với các dịch vụ điện tử bên ngoài như e-KYC và API Thanh toán quốc gia. Sự kết hợp này mang lại sức mạnh xử lý song song, bảo mật dữ liệu khách hàng ngay tại cơ sở và đảm bảo hoạt động nghiệp vụ không bị gián đoạn do sự cố đường truyền mạng diện rộng.[19, 22]

## 1. Cấu Trúc Công Nghệ Cục Bộ (Local Tech Stack)

Việc lựa chọn môi trường cài đặt (ngôn ngữ, phần cứng, phần mềm, cơ sở dữ liệu) là một quy trình kỹ thuật cốt lõi trong Công nghệ Phần mềm, đòi hỏi kỹ sư phải cân nhắc tính hiệu quả, tính tương thích và khả năng bảo trì. Nền tảng công nghệ cho dự án này bao gồm:

- **Tầng Giao Diện (Frontend - POS & Dashboard):** Sử dụng **ReactJS** được tối ưu hóa qua trình đóng gói Vite, cung cấp một ứng dụng Single Page Application (SPA). ReactJS hỗ trợ kết xuất giao diện phản hồi nhanh (Optimistic UI), cho phép xử lý luồng dữ liệu cục bộ mạnh mẽ và tích hợp mượt mà với các thiết bị ngoại vi tại quầy thông qua Web APIs (như máy quét mã vạch USB, máy in nhiệt ESC/POS, và Webcam cục bộ).[1, 22]
- **Tầng Xử Lý Nghiệp Vụ (Backend):** Lựa chọn **NestJS** (một framework của Node.js) do kiến trúc mô-đun (Modular Architecture) chặt chẽ, hỗ trợ TypeScript giúp kiểm tra kiểu tĩnh (Strong Typing) giảm thiểu lỗi logic. NestJS cung cấp cơ chế Dependency Injection và dễ dàng xử lý các tác vụ nền (Cron jobs) để quét các hóa đơn đến hạn trả và gửi tín hiệu cảnh báo ra màn hình POS.
- **Tầng Dữ Liệu (Database):** **PostgreSQL** được triển khai dưới dạng một container cục bộ (Docker). PostgreSQL là một hệ quản trị cơ sở dữ liệu quan hệ mã nguồn mở mạnh mẽ, nổi tiếng với khả năng đảm bảo tính toàn vẹn dữ liệu (Data Integrity) thông qua các giao dịch ACID khắt khe, cực kỳ quan trọng đối với các luồng nghiệp vụ tài chính và kiểm soát tồn kho phức tạp.
- **Quản Lý Lưu Trữ Cục Bộ (Local Storage):** Nhằm đáp ứng yêu cầu truyền tải dữ liệu với độ trễ bằng không (Zero-latency), toàn bộ hình ảnh sản phẩm và hình ảnh chụp hiện trạng hư hỏng được lưu trữ trực tiếp trên hệ thống tệp tin (File System) của máy chủ cửa hàng. Tầng Backend sẽ cung cấp một Static File Server để phân phối các tệp này trực tiếp đến Frontend (Ví dụ: `http://localhost:8080/static/images/`) thay vì tải lên AWS S3 hay các dịch vụ lưu trữ đám mây khác.

## 2. Kiến Trúc Tích Hợp External API Qua Mạng Cục Bộ

Một hệ thống quản lý hiện đại không thể hoàn toàn cô lập. Nó cần kết nối với các hệ sinh thái tài chính và định danh điện tử của quốc gia. Để làm điều này từ một máy chủ nội bộ mà không cần triển khai IP tĩnh công cộng tốn kém, hệ thống sử dụng giải pháp **Reverse Proxy Tunneling**.[9, 31]

### 2.1. Tích Hợp Định Danh Điện Tử (e-KYC) Không Lưu Trữ Dữ Liệu

Quy trình định danh khách hàng thay thế việc giữ thẻ CCCD yêu cầu kết xuất thông tin chính xác và ngăn chặn gian lận.[2]

- **Cơ chế luồng dữ liệu:** Frontend kích hoạt Webcam tại quầy hoặc máy quét NFC. Hình ảnh CCCD và ảnh chân dung khách hàng được chuyển đến Backend cục bộ.
- **Xử lý và Bảo mật:** Backend cục bộ sẽ đóng gói dữ liệu và gọi một API an toàn ra hệ thống e-KYC của bên thứ ba (Ví dụ: VNPT eKYC SDK) thông qua kênh truyền mã hóa SSL.[32, 33] Dịch vụ đám mây sẽ chạy thuật toán Trí tuệ nhân tạo (OCR và Face Matching) và trả về kết quả dưới định dạng JSON.[3, 4]
- **Lưu vết cục bộ:** Ngay sau khi nhận kết quả JSON, máy chủ cục bộ sẽ áp dụng thuật toán băm mật mã (Hash) lên chuỗi định danh CCCD và lưu vào PostgreSQL. Các tệp hình ảnh tạm thời trong bộ nhớ RAM sẽ bị hủy bỏ lập tức, đảm bảo rủi ro rò rỉ dữ liệu cá nhân là bằng không (Zero Data Retention Policy).

### 2.2. Tích Hợp Thanh Toán Ký Quỹ & Webhook (VietQR Integration)

Luồng thanh toán tiền cọc yêu cầu sự phối hợp tự động giữa ứng dụng ngân hàng của khách và hệ thống quản lý của cửa hàng.[1, 7]

- **Sinh mã QR Động (Dynamic VietQR Generation):** Khi tới bước thanh toán, Backend gọi API (như `api.vietqr.io`) để tổng hợp một mã QR chuẩn NAPAS chứa thông tin tài khoản đích, số tiền cọc chính xác và một mã hóa đơn giao dịch (VD: `PT260411-001`) làm nội dung chuyển khoản.[7, 34]
- **Cấu trúc Mạng nhận Webhook:** Để máy chủ nội bộ nhận được thông báo biến động số dư từ ngân hàng (thông qua cổng trung gian như Casso hoặc SePay), một trình nền (daemon) **Ngrok** hoặc **Cloudflare Tunnel** được cài đặt trực tiếp trên máy chủ. Trình nền này tạo ra một đường hầm bảo mật kết nối một URL công cộng ảo (VD: `https://cophuchue-webhook.ngrok.io`) với cổng nội bộ của Backend (VD: `localhost:8080`).
- **Xử lý Bất đồng bộ (Idempotency):** Khi tiền cập bến, cổng trung gian gửi một HTTP POST request qua đường hầm. Backend xác thực chữ ký (HMAC Signature), kiểm tra tính duy nhất của giao dịch (Idempotency) để tránh cộng tiền hai lần, và sau đó tự động cập nhật trạng thái hóa đơn, thông báo theo thời gian thực (qua WebSocket) cho giao diện Frontend để nhân viên kết thúc thủ tục.[35, 36]

## 3. Danh Sách Giao Diện Lập Trình Ứng Dụng (API Endpoints)

Cấu trúc API được thiết kế tuân thủ nguyên tắc Kiến trúc Đại diện Trạng thái Chuyển giao (RESTful), với mỗi Endpoint phản ánh rõ ràng hành động trên một tài nguyên cụ thể. Các tiêu chuẩn bảo mật và kiểm tra hợp lệ được áp đặt nghiêm ngặt tại tầng này.[1, 37]

### 3.1. Phân Hệ Quản Lý Hàng Hóa & Kho (Inventory Operations)

- **`GET /api/v1/inventory/items?status=AVAILABLE&category=NhatBinh`**
  - **Mô tả:** Truy vấn danh sách các đơn vị trang phục vật lý đang ở trạng thái có sẵn. API này hỗ trợ tham số truy vấn (Query Parameters) để lọc theo danh mục hoặc kích cỡ, tối ưu hóa quá trình hiển thị trên màn hình POS.
  - **Đáp ứng (Response):** Mã HTTP 200 OK với mảng JSON chứa các thẻ sản phẩm, bao gồm thông tin đường dẫn ảnh tĩnh (`/static/images/...`).
- **`PATCH /api/v1/inventory/items/:unique_id/status`**
  - **Mô tả:** Cung cấp cơ chế cho phép Thủ kho can thiệp vào vòng đời sản phẩm. Cho phép chuyển đổi trạng thái thực thể từ `IN_INSPECTION` sang `WASHING` hoặc `AVAILABLE`.
  - **Tải trọng (Payload):** `{ "new_status": "WASHING", "notes": "Cổ áo dính vết ố" }`

### 3.2. Phân Hệ Giao Dịch Checkout (Transaction Initialization)

- **`POST /api/v1/invoices/checkout`**
  - **Mô tả:** Khởi tạo một phiên giao dịch mới. API này tiếp nhận danh sách các mã Unique ID, danh sách phụ kiện, thông tin khách hàng và lịch trình trả đồ. Quá trình xử lý chạy trong một Giao dịch cơ sở dữ liệu (Database Transaction) nguyên tử. Nếu bất kỳ một sản phẩm nào đã bị chuyển trạng thái bởi một giao dịch khác cùng lúc, API sẽ trả về lỗi xung đột và Hủy bỏ (Rollback) toàn bộ thao tác.
  - **Tải trọng (Payload):**json
    {
    "customer_id": 1052,
    "item_unique_ids":,
    "accessory_bundles": [{"id": 1, "qty": 2}],
    "expected_return_date": "2026-04-15T18:00:00Z"
    }
  ```
  *   **Đáp ứng (Response):** Mã HTTP 201 Created với mã hóa đơn (`ma_phieu`) và tổng giá trị cần thanh toán cọc.
  ```

### 3.3. Phân Hệ Xử Lý Thanh Toán & Ký Quỹ (Payment & Webhooks)

- **`POST /api/v1/payments/generate-qr`**
  - **Mô tả:** Giao tiếp với API tạo mã VietQR dựa trên thông số cấu hình tài khoản của cửa hàng và số tiền hóa đơn. Trả về một chuỗi Base64 đại diện cho hình ảnh mã QR để hiển thị lập tức trên màn hình.
- **`POST /api/v1/payments/webhook-listener`**
  - **Mô tả:** Endpoint đặc biệt chịu trách nhiệm tiếp nhận lưu lượng từ các dịch vụ ngân hàng trung gian qua đường hầm Ngrok. API có khả năng phục hồi lỗi mạnh mẽ (Fault-tolerant), chỉ chấp nhận các payload chứa Secret Key hợp lệ.[35, 36]
  - **Logic Hệ Thống:** Trích xuất phần mô tả chuyển khoản, phân tích cú pháp tìm `ma_phieu`. Gọi truy vấn cập nhật bảng `giao_dich_coc` thành trạng thái `HOLDING` và chuyển trạng thái hóa đơn thành `ACTIVE`.[18]

### 3.4. Phân Hệ Hoàn Trả & Quyết Toán (Check-in & Settlement)

- **`POST /api/v1/invoices/:ma_phieu/settle`**
  - **Mô tả:** Chốt hóa đơn trả đồ, đánh giá hư hỏng và tính toán các khoản phạt dựa trên các tham số được gửi lên từ Lễ tân.
  - **Tải trọng (Payload):**
  ```json
  {
    "returned_items":,
    "missing_accessories": [{"id": 1, "qty": 1}]
  }
  ```

  - **Logic Hệ Thống:** API kích hoạt một quy trình tính toán tự động: Lấy tổng tiền cọc đang giữ trừ đi phí thuê và tổng các loại phí phạt (trễ hạn + hư hỏng + mất phụ kiện). Cập nhật vòng đời tất cả các thực thể được trả lại sang `IN_INSPECTION` để bàn giao cho Thủ kho. Nếu khách hàng được hoàn tiền, hệ thống chuẩn bị quy trình gọi Refund API.[1, 10]
