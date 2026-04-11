# THIẾT KẾ CƠ SỞ DỮ LIỆU & TỪ ĐIỂN DỮ LIỆU (DATABASE SCHEMA & DATA DICTIONARY)

Thiết kế cơ sở dữ liệu là quá trình chuyển đổi các yêu cầu phân tích thành kiến trúc dữ liệu và phần mềm, đóng vai trò nền tảng cho sự vận hành ổn định của hệ thống. Việc thiết kế cấu trúc dữ liệu cho Hệ thống Quản lý Cửa hàng Cho thuê Cổ phục đòi hỏi sự phân tách rạch ròi giữa khái niệm mô hình trừu tượng (Model) và thực thể vật lý (Instance) nhằm giải quyết bài toán theo dõi vòng đời, khấu hao tài sản và kiểm soát hàng tồn kho.[24, 25] Hệ thống sử dụng hệ quản trị cơ sở dữ liệu quan hệ (Relational Database) triển khai cục bộ (Local On-premise) nhằm đảm bảo các thuộc tính ACID (Atomicity, Consistency, Isolation, Durability) cho các giao dịch tài chính, tuân thủ nguyên tắc chuẩn hóa Dạng chuẩn 3 (3NF) để loại bỏ sự dư thừa dữ liệu.

## 1. Mô Hình Khái Niệm Và Đặc Tính Dữ Liệu (Conceptual Model & Data Characteristics)

Trong một ứng dụng quản lý giao dịch thương mại, dữ liệu mang nhiều đặc tính khác nhau đòi hỏi các kỹ thuật quản lý chuyên biệt. Dữ liệu mang tính định hướng thời gian hiện tại (Current Time-oriented Data) như trạng thái tức thời của trang phục hay các phiếu thuê đang diễn ra yêu cầu sự chính xác, đầy đủ và tính cập nhật liên tục. Tính nhập nhằng (Ambiguity) trong dữ liệu phải được loại bỏ hoàn toàn bằng các khóa chính (Primary Keys), khóa ngoại (Foreign Keys) và các miền giá trị (Domains/Enums) rõ ràng.

Kiến trúc cốt lõi của cơ sở dữ liệu dựa trên việc phân rã thông tin sản phẩm thành hai thực thể logic biệt lập [26, 27]:

1.  **Mô hình thiết kế (Product Model):** Đại diện cho một mẫu trang phục trừu tượng, ví dụ "Áo Nhật Bình Đỏ Mận". Thực thể này chứa các dữ liệu mang tính định nghĩa chung như tên gọi, danh mục phân loại, và giá thuê tiêu chuẩn.
2.  **Đơn vị vật lý (Physical Instance):** Đại diện cho một bộ quần áo cụ thể đang treo trên giá, được định danh bằng một mã duy nhất (Unique ID) đính kèm qua công nghệ mã vạch hoặc RFID.[1, 23] Thực thể này kế thừa các thuộc tính từ Mô hình thiết kế, nhưng tự nó lưu trữ các thông tin biến động theo thời gian như kích cỡ, tình trạng hiện tại (đang rách, đang giặt) và hình ảnh hiện trạng thực tế.

Sự phân tách này cho phép hệ thống tính toán hiệu suất kinh doanh của một "Mẫu thiết kế" dựa trên sự tổng hợp từ nhiều "Đơn vị vật lý" cấu thành nên nó, đồng thời kiểm soát chính xác tuổi thọ và vị trí của từng món đồ cụ thể.[1, 28] Đối với các phụ kiện đi kèm (Bundled Items/Accessories) có giá trị thấp và số lượng lớn (ví dụ: mấn đội đầu, quạt lụa), thay vì áp dụng cơ chế quản lý bằng Unique ID quá phức tạp, hệ thống áp dụng cơ chế quản lý tồn kho theo số lượng (Set/Bundle Logic), ghi nhận số lượng khả dụng và số lượng thất thoát.

Về mặt lưu trữ hình ảnh, hệ thống không lưu trữ tệp nhị phân (Binary Large Objects - BLOBs) trực tiếp trong cơ sở dữ liệu nhằm tránh làm suy giảm hiệu suất truy vấn. Thay vào đó, dữ liệu hình ảnh (ảnh sản phẩm, ảnh CCCD, ảnh bằng chứng hư hỏng) được lưu trữ dưới dạng các tệp vật lý trên cấu trúc thư mục của máy chủ cục bộ (Local Storage). Cơ sở dữ liệu chỉ đóng vai trò lưu trữ các chuỗi ký tự chứa đường dẫn tương đối (Relative Paths) trỏ đến các tệp này, đảm bảo thời gian tải và truy xuất cực kỳ nhanh chóng.

## 2. Từ Điển Dữ Liệu Chi Tiết (Detailed Data Dictionary)

Bảng dưới đây mô tả chi tiết các trường dữ liệu, kiểu dữ liệu, các ràng buộc và mối quan hệ khóa ngoại cấu thành nên hệ thống.

### 2.1. Phân Hệ Quản Lý Kho Và Sản Phẩm (Inventory & Product Management)

**Bảng `mau_trang_phuc` (Mô Hình Sản Phẩm Khái Niệm)**
Lưu trữ thông tin về các dòng sản phẩm, dùng làm cơ sở để tham chiếu cho các sản phẩm vật lý.

| Tên Cột       | Kiểu Dữ Liệu  | Khóa | Ràng Buộc                     | Mô Tả Ngữ Nghĩa                                                         |
| :------------ | :------------ | :--: | :---------------------------- | :---------------------------------------------------------------------- |
| id_mau        | INT           |  PK  | Tự động tăng (Auto-increment) | Mã định danh hệ thống của mẫu thiết kế.                                 |
| ten_mau       | VARCHAR(150)  |      | NOT NULL                      | Tên thương mại của sản phẩm (Ví dụ: Áo Tấc Xanh Cổ Vịt).                |
| id_danh_muc   | INT           |  FK  | Tham chiếu bảng `danh_muc`    | Phân loại sản phẩm (Ví dụ: Trang phục nam, Trang phục nữ).              |
| gia_thue_ngay | DECIMAL(12,2) |      | Giá trị > 0                   | Mức giá cho thuê cơ bản tính theo chu kỳ 24 giờ.                        |
| anh_dai_dien  | VARCHAR(255)  |      |                               | Đường dẫn tĩnh (Static path) đến hình ảnh minh họa trên máy chủ cục bộ. |

**Bảng `trang_phuc` (Thực Thể Sản Phẩm Vật Lý)**
Quản lý từng đơn vị trang phục duy nhất trong chuỗi cung ứng của cửa hàng.[1, 25]

| Tên Cột             | Kiểu Dữ Liệu | Khóa | Ràng Buộc                            | Mô Tả Ngữ Nghĩa                                                                                            |
| :------------------ | :----------- | :--: | :----------------------------------- | :--------------------------------------------------------------------------------------------------------- |
| unique_id           | VARCHAR(50)  |  PK  | Mã Barcode/RFID                      | Mã định danh vật lý duy nhất được in trên mác sản phẩm.                                                    |
| id_mau              | INT          |  FK  | Tham chiếu bảng `mau_trang_phuc`     | Mối quan hệ liên kết đến mẫu thiết kế khái niệm tương ứng.                                                 |
| kich_co             | VARCHAR(10)  |      | IN ('S', 'M', 'L', 'XL', 'Freesize') | Kích cỡ vật lý của đơn vị trang phục.                                                                      |
| trang_thai_hien_tai | VARCHAR(30)  |      | ENUM                                 | Không gian trạng thái vòng đời: 'AVAILABLE', 'RENTED', 'IN_INSPECTION', 'WASHING', 'REPAIRING', 'RETIRED'. |
| hinh_anh_hien_trang | VARCHAR(255) |      |                                      | Đường dẫn liên kết đến hình ảnh chụp tình trạng hiện tại của sản phẩm (nếu có lỗi nhẹ).                    |

**Bảng `ton_kho_phuc_kien` (Quản Lý Tồn Kho Phụ Kiện)**
Được thiết kế để theo dõi các mặt hàng phụ trợ không yêu cầu định danh riêng lẻ, phục vụ việc bán kèm (bundles).

| Tên Cột             | Kiểu Dữ Liệu  | Khóa | Ràng Buộc    | Mô Tả Ngữ Nghĩa                                                                     |
| :------------------ | :------------ | :--: | :----------- | :---------------------------------------------------------------------------------- |
| id_phuc_kien        | INT           |  PK  | Tự động tăng | Mã định danh hệ thống của loại phụ kiện.                                            |
| ten_phuc_kien       | VARCHAR(150)  |      | NOT NULL     | Tên phụ kiện (Ví dụ: Kiềng cổ, Quạt xếp).                                           |
| so_luong_kha_dung   | INT           |      | Giá trị >= 0 | Số lượng thực tế có sẵn trên kệ để có thể cho thuê tiếp.                            |
| so_luong_that_thoat | INT           |      | Giá trị >= 0 | Số lượng phụ kiện đã bị ghi nhận là hư hỏng hoặc khách hàng làm mất.                |
| don_gia_boi_thuong  | DECIMAL(12,2) |      | Giá trị > 0  | Định mức tiền phạt sẽ được cộng dồn tự động vào hóa đơn khi khách làm mất phụ kiện. |

### 2.2. Phân Hệ Quản Lý Khách Hàng Và Giao Dịch (Customer & Transaction Management)

**Bảng `khach_hang` (Hồ Sơ Khách Hàng Điện Tử)**
Lưu trữ thông tin khách hàng kết xuất từ hệ thống định danh điện tử, không lưu trữ hình ảnh gốc nhằm bảo mật quyền riêng tư.[3, 6]

| Tên Cột       | Kiểu Dữ Liệu | Khóa | Ràng Buộc     | Mô Tả Ngữ Nghĩa                                                                         |
| :------------ | :----------- | :--: | :------------ | :-------------------------------------------------------------------------------------- |
| id_khach      | INT          |  PK  | Tự động tăng  | Mã định danh khách hàng trên hệ thống.                                                  |
| so_dien_thoai | VARCHAR(20)  |  UQ  | NOT NULL      | Định danh chính để liên lạc và tìm kiếm. Phải là duy nhất (Unique).                     |
| ho_va_ten     | VARCHAR(150) |      | NOT NULL      | Tên đầy đủ trích xuất qua công nghệ OCR.[4]                                             |
| ma_cccd_hash  | VARCHAR(255) |      |               | Dữ liệu định danh mã hóa băm (hashed) từ số CCCD, sử dụng để so khớp sự gian lận.[1, 3] |
| diem_uy_tin   | INT          |      | Mặc định: 100 | Chỉ số xếp hạng hành vi. Sẽ bị trừ tự động nếu trả đồ trễ hạn hoặc gây tổn hại tài sản. |

**Bảng `phieu_thue` (Hóa Đơn Thuê Đồ Cốt Lõi)**
Bản ghi trọng tâm lưu trữ toàn bộ tiến trình nghiệp vụ, kết nối dữ liệu từ khách hàng, nhân viên và sản phẩm.[1, 26]

| Tên Cột            | Kiểu Dữ Liệu  | Khóa | Ràng Buộc                    | Mô Tả Ngữ Nghĩa                                                                                                        |
| :----------------- | :------------ | :--: | :--------------------------- | :--------------------------------------------------------------------------------------------------------------------- |
| ma_phieu           | VARCHAR(50)   |  PK  | Định dạng: 'PT-YYMMDD-XXX'   | Mã hóa đơn định danh duy nhất dùng cho đối soát và in ấn.                                                              |
| id_khach           | INT           |  FK  | Tham chiếu bảng `khach_hang` | Người chịu trách nhiệm về giao dịch.                                                                                   |
| id_le_tan          | INT           |  FK  | Tham chiếu bảng `nguoi_dung` | Định danh nhân viên thao tác tạo hóa đơn để phục vụ Audit Log.                                                         |
| thoi_gian_tao      | TIMESTAMP     |      | NOT NULL (Mặc định NOW)      | Điểm đánh dấu thời gian (Timestamp) bắt đầu giao dịch.                                                                 |
| hen_tra_du_kien    | TIMESTAMP     |      | > thoi_gian_tao              | Lịch trình dự kiến khách sẽ hoàn trả đồ. Sử dụng để tính toán phí phạt trễ hạn.                                        |
| thoi_gian_tra_thuc | TIMESTAMP     |      | Có thể NULL                  | Thời điểm thực tế khách mang đồ đến trả tại quầy.                                                                      |
| trang_thai_phieu   | VARCHAR(30)   |      | ENUM                         | Không gian trạng thái giao dịch: 'DRAFT', 'DEPOSIT_PENDING', 'ACTIVE', 'SETTLEMENT_PENDING', 'COMPLETED', 'CANCELLED'. |
| tong_phi_dich_vu   | DECIMAL(12,2) |      | >= 0                         | Tổng chi phí thuê dự kiến.                                                                                             |

**Bảng `chi_tiet_phieu_thue` (Chi Tiết Hạng Mục Đơn Hàng)**
Bảng trung gian phân giải mối quan hệ nhiều-nhiều (Many-to-Many) giữa Hóa đơn và Sản phẩm vật lý.[29]

| Tên Cột           | Kiểu Dữ Liệu  |  Khóa  | Ràng Buộc                    | Mô Tả Ngữ Nghĩa                                                                                                                 |
| :---------------- | :------------ | :----: | :--------------------------- | :------------------------------------------------------------------------------------------------------------------------------ |
| ma_phieu          | VARCHAR(50)   | PK, FK | Tham chiếu bảng `phieu_thue` | Thuộc tính khóa ngoại phân mảnh liên kết về hóa đơn mẹ.                                                                         |
| unique_id         | VARCHAR(50)   | PK, FK | Tham chiếu bảng `trang_phuc` | Đơn vị trang phục cụ thể được cho thuê.                                                                                         |
| gia_thue_chot     | DECIMAL(12,2) |        | NOT NULL                     | Ảnh chụp giá trị (Snapshot) tại thời điểm tạo hóa đơn, tránh việc thay đổi giá trong tương lai làm hỏng dữ liệu lịch sử.[1, 29] |
| hinh_anh_luc_giao | VARCHAR(255)  |        |                              | Liên kết tĩnh đến hình ảnh bằng chứng tình trạng của món đồ ngay trước khi giao cho khách.                                      |
| phi_phat_hu_hong  | DECIMAL(12,2) |        | Mặc định: 0                  | Khoản tiền phạt được áp dụng nếu sản phẩm bị đánh giá hư hỏng lúc Check-in.                                                     |

### 2.3. Phân Hệ Quản Lý Ký Quỹ & Thanh Toán Kỹ Thuật Số (Digital Escrow & Payments)

**Bảng `giao_dich_coc` (Sổ Ký Quỹ Kỹ Thuật Số)**
Thực thể thiết kế đặc biệt nhằm thay thế việc quản lý tài sản cọc vật lý (Giấy tờ tùy thân).[1, 3]

| Tên Cột         | Kiểu Dữ Liệu  | Khóa | Ràng Buộc                    | Mô Tả Ngữ Nghĩa                                                                                                                           |
| :-------------- | :------------ | :--: | :--------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------- |
| id_giao_dich    | INT           |  PK  | Tự động tăng                 | Mã định danh hệ thống của khoản cọc.                                                                                                      |
| ma_phieu        | VARCHAR(50)   |  FK  | Tham chiếu bảng `phieu_thue` | Ràng buộc 1-1 hoặc 1-N với hóa đơn gốc.                                                                                                   |
| phuong_thuc_coc | VARCHAR(30)   |      | ENUM                         | Phương thức bảo đảm: 'VIETQR_DEPOSIT', 'EKYC_TRUST' (Khách hàng uy tín đã qua e-KYC), 'FULL_VALUE_TRANSFER'.                              |
| so_tien_da_giu  | DECIMAL(12,2) |      | >= 0                         | Số tiền đã thực tế được chuyển khoản vào tài khoản cửa hàng.[30]                                                                          |
| ma_chuan_chi    | VARCHAR(100)  |      | Có thể NULL                  | Transaction ID do tổ chức thanh toán trung gian (Casso/SePay) trả về qua Webhook.                                                         |
| trang_thai_quy  | VARCHAR(30)   |      | ENUM                         | Tình trạng của dòng tiền: 'HOLDING' (Đang giữ), 'REFUNDED' (Đã hoàn trả thành công), 'CAPTURED' (Đã tất toán chuyển thành doanh thu).[18] |

## 3. Lược Đồ Quan Hệ Thực Thể (Entity Relationship Diagram)

Sơ đồ ERD sau đây phác họa trực quan các kết nối logic và ràng buộc khóa giữa các thành phần cốt lõi của hệ thống, minh họa cấu trúc dòng chảy dữ liệu.mermaid
erDiagram
KHACH_HANG |

|--o{ PHIEU_THUE : "Tạo lập"
NGUOI_DUNG |

|--o{ PHIEU_THUE : "Xử lý"
MAU_TRANG_PHUC |

|--o{ TRANG_PHUC : "Định hình"
PHIEU_THUE |

|--o{ CHI_TIET_PHIEU_THUE : "Chứa đựng"
TRANG_PHUC |

|--o{ CHI_TIET_PHIEU_THUE : "Tham gia"
PHIEU_THUE |

|--|
| GIAO_DICH_COC : "Bảo đảm bằng"

    KHACH_HANG {
        INT id_khach PK
        VARCHAR so_dien_thoai
        VARCHAR ma_cccd_hash
    }
    MAU_TRANG_PHUC {
        INT id_mau PK
        VARCHAR ten_mau
        DECIMAL gia_thue_ngay
    }
    TRANG_PHUC {
        VARCHAR unique_id PK
        INT id_mau FK
        VARCHAR trang_thai_hien_tai
    }
    PHIEU_THUE {
        VARCHAR ma_phieu PK
        INT id_khach FK
        TIMESTAMP thoi_gian_tao
        VARCHAR trang_thai_phieu
    }
    CHI_TIET_PHIEU_THUE {
        VARCHAR ma_phieu PK, FK
        VARCHAR unique_id PK, FK
        DECIMAL gia_thue_chot
    }
    GIAO_DICH_COC {
        INT id_giao_dich PK
        VARCHAR ma_phieu FK
        VARCHAR phuong_thuc_coc
        VARCHAR trang_thai_quy
    }
