# MASTER DOCUMENT
# Hệ thống Quản lý Cửa hàng Cho thuê Cổ phục Huế

> **Phiên bản:** 3.0 — Tài liệu hợp nhất (Merged & Optimized)  
> **Cơ sở:** Tổng hợp từ tài liệu nhóm + tài liệu cá nhân  
> **Chuẩn tham chiếu:** IEEE 830, UML 2.5, Giáo trình Kỹ thuật Phần mềm (Đại học Huế)

---

## NHẬT KÝ QUYẾT ĐỊNH HỢP NHẤT (Merge Decision Log)

| # | Xung đột | Tài liệu Nhóm | Tài liệu Cá nhân | Quyết định chọn | Lý do |
|---|----------|--------------|------------------|----------------|-------|
| 1 | Nền tảng DB | SQL Server | PostgreSQL | **PostgreSQL** | Mã nguồn mở, Row-level Locking tốt hơn, hỗ trợ `gen_random_uuid()`, phù hợp triển khai cloud |
| 2 | Trạng thái trang phục | 5 trạng thái (không có HU_HONG) | 6 trạng thái (có DAMAGED terminal) | **6 trạng thái** | Trang phục hỏng hoàn toàn cần terminal state; thiếu nó gây lỗ hổng nghiệp vụ |
| 3 | Mô hình khách hàng | HangThanhVien + soLanThue | isBlacklisted + blacklistReason | **Hợp nhất cả hai** | HangThanhVien phục vụ ưu đãi; Blacklist phục vụ quản trị rủi ro — hai mục tiêu khác nhau |
| 4 | Thế chấp/Cọc | TheChap (bảng riêng) | Không có bảng riêng | **Giữ TheChap từ nhóm** | Modeling tốt hơn; tách biệt dữ liệu thế chấp khỏi phiếu thuê, dễ mở rộng |
| 5 | Chính sách phí phạt | Bậc thang theo giờ + grace period | Phần trăm đơn giản | **Dùng bậc thang từ nhóm + tham số hóa** | Phản ánh thực tế kinh doanh; cấu hình được qua CauHinhGia |
| 6 | Concurrency | Đặt câu hỏi, chưa trả lời | Pessimistic Lock (SELECT FOR UPDATE) | **SELECT FOR UPDATE từ cá nhân** | Giải quyết race condition khi 2 lễ tân chọn cùng 1 bộ đồ |
| 7 | Đối soát tài chính | Không có | LICH_SU_THANH_TOAN + View chốt ca | **Bổ sung từ cá nhân** | Cần thiết để kiểm toán; không thể tổng hợp doanh thu nếu thiếu bảng này |

---

# PHẦN I: TỔNG QUAN DỰ ÁN & ĐẶC TẢ YÊU CẦU PHẦN MỀM

## 1.1 Bối Cảnh & Phát Biểu Bài Toán

Thừa Thiên Huế đang chứng kiến làn sóng du lịch di sản bùng nổ, kéo theo nhu cầu trải nghiệm cổ phục truyền thống tăng mạnh — đặc biệt các loại y phục như **Áo Nhật Bình, Áo Giao Lĩnh, Áo Tấc** với giá trị từ 150.000đ đến hơn 500.000đ/bộ, kèm theo phụ kiện đính kèm có giá trị cao (trâm cài, ngọc bội, quạt lụa). Vào mùa cao điểm, các cửa hàng tiếp đón trung bình **30–50 lượt khách/ngày**.

**Mô hình vận hành thủ công** hiện tại dựa trên sổ tay và Excel đang bộc lộ các **điểm gãy nghiêm trọng**:

1. **Điểm gãy định danh tài sản:** Không có Unique ID cho từng sản phẩm vật lý → không thể truy vết lịch sử, không thể ngăn chặn giao nhầm.
2. **Điểm gãy tài chính:** Tính toán phí thuê, phí phạt, tiền hoàn cọc dựa trên trí nhớ nhân viên → sai số cao, tranh chấp với khách.
3. **Điểm mù kho hàng:** Không phân biệt được trang phục *thực sự có sẵn* với trang phục đang giặt/sửa → nhận cọc khách nhưng không có đồ giao.
4. **Rủi ro pháp lý:** Cơ chế thu giữ CCCD vật lý tiềm ẩn rủi ro; cần số hóa và chụp ảnh đối chứng.

## 1.2 Mục Tiêu Hệ Thống

| Mã MT | Mục tiêu | Chỉ số đo lường thành công |
|-------|----------|--------------------------|
| **MT-01** | Xóa bỏ điểm mù kho hàng qua Barcode/Unique ID + FSM 6 trạng thái | Sai lệch tồn kho < 1% sau 3 tháng triển khai |
| **MT-02** | Tự động hóa tài chính — tính cọc theo hạng khách, phí thuê, phí phạt bậc thang, hoàn cọc | Thời gian lập phiếu < 3 phút; sai số tính toán = 0% |
| **MT-03** | Tuân thủ pháp luật — số hóa thông tin thế chấp, lưu ảnh đối chứng, không thu giữ CCCD vật lý | Không vi phạm quy định bảo vệ dữ liệu cá nhân |
| **MT-04** | Hỗ trợ ra quyết định qua Dashboard — doanh thu, tần suất khai thác tài sản | Quản lý tự xem báo cáo không cần nhân viên tổng hợp |

## 1.3 Phạm Vi Dự Án

### Trong Phạm Vi (In-Scope)
- Xác thực & phân quyền (Authentication & RBAC 3 vai trò)
- Quản lý danh mục trang phục và phụ kiện
- Nghiệp vụ cho thuê (Check-out với cọc theo hạng khách)
- Nghiệp vụ nhận trả và tất toán (Check-in với phí bậc thang)
- Quản lý kho theo FSM 6 trạng thái (Thủ kho)
- Quản lý hồ sơ khách hàng và hạng thành viên
- Báo cáo doanh thu và đối soát tài chính (Chốt ca)
- Cảnh báo phiếu quá hạn

### Ngoài Phạm Vi (Out-of-Scope)
- Đặt lịch online / ứng dụng di động cho khách
- Tích hợp cổng thanh toán điện tử (MoMo, VNPAY)
- Quản lý nhân sự, chấm công, tính lương
- Kế toán thuế chuyên sâu

---

# PHẦN II: TÁC NHÂN & PHÂN QUYỀN

## 2.1 Danh Sách Tác Nhân

| Actor | Tên đầy đủ | Mô tả nghiệp vụ | Mục tiêu chính |
|-------|-----------|-----------------|----------------|
| **A1** | Nhân viên Lễ tân | Tiếp đón khách, lập phiếu thuê, nhận trả đồ, quản lý hồ sơ KH | Lập phiếu nhanh < 3 phút; không bỏ sót tài sản khi nhận trả |
| **A2** | Nhân viên Thủ kho | Kiểm định trang phục sau khi khách trả, cập nhật FSM, ghi nhận bảo trì | Không có trang phục nào ở trạng thái không xác định |
| **A3** | Quản lý Cửa hàng | Giám sát doanh thu, quản lý tài sản, cấu hình hệ thống, phê duyệt ngoại lệ | Xem báo cáo thời gian thực; quyết định dựa trên dữ liệu |

## 2.2 Ma Trận Phân Quyền (RBAC Matrix)

| Chức năng | Lễ tân (A1) | Thủ kho (A2) | Quản lý (A3) |
|-----------|:-----------:|:------------:|:------------:|
| Đăng nhập / Đổi mật khẩu | ✅ | ✅ | ✅ |
| Tra cứu sản phẩm / Tồn kho | ✅ R | ✅ R | ✅ RW |
| Quản lý danh mục sản phẩm | ❌ | ❌ | ✅ CRUD |
| Cập nhật trạng thái FSM | ❌ (chỉ auto) | ✅ Thủ công | ✅ Override |
| Ghi nhận bảo trì / hư hỏng | ❌ | ✅ | ✅ R |
| Quản lý hồ sơ khách hàng | ✅ CR/U | ❌ | ✅ CRUD |
| Quản lý Blacklist | ❌ | ❌ | ✅ |
| Lập phiếu thuê (Check-out) | ✅ | ❌ | ❌ |
| Nhận trả đồ (Check-in) | ✅ | ❌ | ❌ |
| Override phí phạt | ❌ | ❌ | ✅ (ghi lý do) |
| Override tỉ lệ cọc | ❌ | ❌ | ✅ (ghi lý do) |
| Xác nhận phí đền bù hư hỏng | ❌ | ✅ | ✅ |
| Xác nhận đủ điều kiện hoàn cọc | ❌ | ✅ | ✅ |
| Báo cáo doanh thu | ❌ | ❌ | ✅ |
| Cảnh báo phiếu quá hạn | ✅ (xem) | ❌ | ✅ |
| Chốt ca / Đối soát dòng tiền | ❌ | ❌ | ✅ |
| Cấu hình tham số tài chính | ❌ | ❌ | ✅ |
| Quản lý tài khoản nhân viên | ❌ | ❌ | ✅ CRUD |

---

# PHẦN III: USE CASE

## 3.1 Danh Sách Use Case Tổng Hợp

### S1 · Quản trị Hệ thống (3 UC)

| Mã UC | Tên Use Case | Actor | Mô tả |
|-------|-------------|-------|-------|
| UC-01 | Đăng nhập / Đăng xuất | A1, A2, A3 | Xác thực danh tính, khởi tạo phiên (Session), phân quyền theo Role |
| UC-02 | Quản lý người dùng | A3 | Tạo mới, chỉnh sửa, khóa tài khoản nhân viên; đặt lại mật khẩu |
| UC-03 | Phân quyền vai trò (RBAC) | A3 | Gán vai trò LE_TAN / THU_KHO / QUAN_LY cho từng tài khoản |

### S2 · Quản lý Tài sản & Kho hàng (5 UC)

| Mã UC | Tên Use Case | Actor | Mô tả |
|-------|-------------|-------|-------|
| UC-10 | Quản lý danh mục & thông tin trang phục | A3 | Thêm, sửa, ẩn (soft-delete) mẫu trang phục; quản lý giá thuê và giá trị đền bù |
| UC-11 | Gán / quản lý Unique ID (Barcode) | A3 | Cấp mã định danh duy nhất cho từng đơn vị trang phục vật lý |
| UC-12 | Cập nhật trạng thái trang phục (FSM) | A2, A3 | Chuyển trạng thái thủ công theo luật FSM khi có ngoại lệ |
| UC-13 | Tra cứu tồn kho theo trạng thái | A1, A2, A3 | Lọc danh sách trang phục theo trạng thái thực tế; chỉ SAN_SANG hiện trên POS |
| UC-14 | Xem lịch sử vòng đời theo Unique ID | A1, A2, A3 | Tra cứu toàn bộ lịch sử thuê, trả, bảo trì của một bộ đồ cụ thể |

### S3 · Quản lý Khách hàng (4 UC)

| Mã UC | Tên Use Case | Actor | Mô tả |
|-------|-------------|-------|-------|
| UC-20 | Tra cứu khách hàng | A1, A3 | Tìm kiếm theo số điện thoại; hiển thị hạng thành viên và cảnh báo blacklist |
| UC-21 | Tạo mới / cập nhật hồ sơ khách hàng | A1 | Nhập thông tin KH; hệ thống tự động cập nhật hạng (VANG_LAI → THAN_THIET → VIP) |
| UC-22 | Xem lịch sử thuê / trả | A1, A3 | Xem toàn bộ giao dịch của một khách hàng |
| UC-23 | Quản lý Blacklist | A3 | Bật/tắt cờ blacklist; ghi lý do; yêu cầu xác nhận Quản lý khi phục vụ KH blacklist |

### S4 · Nghiệp vụ Cho thuê — Check-out (8 UC)

| Mã UC | Tên Use Case | Actor | Mô tả |
|-------|-------------|-------|-------|
| UC-30 | Lập phiếu thuê | A1 | UC gốc; `<<include>>` UC-31 đến UC-36 |
| UC-31 | Chọn trang phục từ danh mục | A1 | Chỉ hiển thị SAN_SANG; kiểm tra khả dụng với Pessimistic Lock |
| UC-32 | Ghi nhận lịch hẹn trả | A1 | Xác định thời hạn thuê — làm cơ sở tính phí quá hạn |
| UC-33 | Ghi nhận tài sản thế chấp | A1 | Lưu loại thế chấp (tiền/CCCD/khác); tính tỉ lệ cọc theo hạng KH |
| UC-34 | Lưu ảnh đối chứng thế chấp | A1 | Chụp và đính kèm hình ảnh CCCD / tiền cọc vào hồ sơ |
| UC-35 | Tính tiền thuê & cọc tự động | System | Tính theo bảng giá cấu hình; cọc theo hạng KH (50%/30%/0%) |
| UC-36 | Chốt phiếu thuê & phát hành biên nhận | A1 | Xác nhận; `ACID Transaction`: ghi phiếu + chuyển TrangPhuc → DANG_THUE |
| UC-37 | Tra cứu / xem lại hóa đơn | A1 | Tìm lại phiếu thuê trong ca làm việc để đối soát |

### S5 · Nghiệp vụ Nhận Trả — Check-in (8 UC)

| Mã UC | Tên Use Case | Actor | Mô tả |
|-------|-------------|-------|-------|
| UC-40 | Nhận đồ theo phiếu thuê | A1 | UC gốc; tra cứu phiếu và load danh sách trang phục / phụ kiện cần trả |
| UC-41 | Checklist đối chiếu số lượng & phụ kiện | A1 | Tick từng món; bắt buộc hoàn thành trước khi tiếp tục |
| UC-42 | Ghi nhận tình trạng trả đồ sơ bộ | A1 | Lễ tân ghi quan sát ban đầu (bẩn/rách nhẹ) trước khi bàn giao Thủ kho |
| UC-43 | Chuyển trạng thái → CHO_KIEM_DINH | System | Tự động sau khi UC-42 hoàn thành; ACID Transaction |
| UC-44 | Tính phí phát sinh | System | Tính phí quá hạn tự động (bậc thang); phí hư hỏng chờ UC-53 |
| UC-45 | Tất toán hóa đơn | A1 | Công thức: `Tiền Thuê + Phí Phát Sinh − Tiền Cọc`; chốt sau khi đủ precondition |
| UC-46 | Hoàn cọc / trả giấy tờ thế chấp | A1 | Trả CCCD hoặc tiền cọc cho KH sau khi UC-54 xác nhận |
| UC-47 | In / phát hành biên lai tất toán | A1 | Xuất biên lai cuối cùng; đánh dấu phiếu HOAN_TAT |

### S6 · Kiểm định & Bảo trì Tài sản (5 UC)

| Mã UC | Tên Use Case | Actor | Mô tả |
|-------|-------------|-------|-------|
| UC-50 | Kiểm định sản phẩm sau trả | A2 | Kiểm tra kỹ tình trạng vật lý trang phục từ CHO_KIEM_DINH |
| UC-51 | Cập nhật trạng thái vòng đời (FSM) | A2 | Chuyển → SAN_SANG / DANG_GIAT / DANG_SUA / HU_HONG |
| UC-52 | Ghi nhận lỗi & lịch sử bảo trì | A2 | Mô tả loại lỗi, chi phí ước tính, ngày gửi/ngày nhận |
| UC-53 | Xác nhận phí đền bù hư hỏng | A2 | Thủ kho xác định mức đền bù; feed vào UC-44 |
| UC-54 | Xác nhận đủ điều kiện hoàn cọc | A2 | Phát tín hiệu cho phép Lễ tân thực hiện UC-46 |

### S7 · Cấu hình & Báo cáo (7 UC)

| Mã UC | Tên Use Case | Actor | Mô tả |
|-------|-------------|-------|-------|
| UC-60 | Thiết lập đơn giá thuê | A3 | Cấu hình bảng giá theo loại trang phục; áp dụng cho UC-35 |
| UC-61 | Thiết lập phí phạt quá hạn (bậc thang) | A3 | Cấu hình grace period, mức phí theo giờ, ngưỡng tính theo ngày |
| UC-62 | Thiết lập khung phí đền bù hư hỏng | A3 | Định nghĩa mức đền bù theo loại lỗi; tham chiếu cho UC-53 |
| UC-63 | Báo cáo doanh thu | A3 | Tổng hợp theo ngày/tháng/năm; biểu đồ đường và cột |
| UC-64 | Thống kê tần suất sử dụng trang phục | A3 | Phân tích số lần thuê từng bộ đồ; hỗ trợ nhập/thanh lý |
| UC-65 | Cảnh báo phiếu thuê quá hạn | A1, A3 | Danh sách phiếu đã quá hạn; cảnh báo tự động |
| UC-66 | Chốt ca / Đối soát dòng tiền | A3 | Tổng hợp thu/chi theo phương thức; đối chiếu két tiền mặt |

## 3.2 Use Case Diagram Tổng Quan

```mermaid
flowchart LR
    A1((Lễ tân\nA1))
    A2((Thủ kho\nA2))
    A3((Quản lý\nA3))

    subgraph SYS["Hệ thống Quản lý Cửa hàng Cho thuê Cổ phục"]
        direction TB
        S1["S1: Quản trị hệ thống\nUC-01, 02, 03"]
        S2["S2: Quản lý tài sản & kho\nUC-10 → 14"]
        S3["S3: Quản lý khách hàng\nUC-20 → 23"]
        S4["S4: Nghiệp vụ cho thuê\nUC-30 → 37"]
        S5["S5: Nghiệp vụ nhận trả\nUC-40 → 47"]
        S6["S6: Kiểm định & bảo trì\nUC-50 → 54"]
        S7["S7: Cấu hình & báo cáo\nUC-60 → 66"]
    end

    A1 --> S1
    A1 --> S3
    A1 --> S4
    A1 --> S5
    A1 -.-> S2

    A2 --> S1
    A2 --> S2
    A2 --> S6
    A2 -.-> S5

    A3 --> S1
    A3 --> S2
    A3 --> S3
    A3 --> S7
```

## 3.3 Đặc Tả Use Case Chi Tiết

### UC-01: Đăng nhập / Đăng xuất

| Thuộc tính | Nội dung |
|-----------|---------|
| **Actor** | A1, A2, A3 |
| **Mục đích** | Xác thực danh tính và cấp phát JWT Token cho phiên làm việc |
| **Preconditions** | Tài khoản đã được tạo bởi Quản lý và đang ở trạng thái `dangHoatDong = true` |
| **End Conditions (thành công)** | JWT Token được cấp phát; người dùng được chuyển đến Dashboard tương ứng với Role |
| **End Conditions (thất bại)** | Từ chối truy cập; ghi audit log sự kiện bảo mật |

**Business Rules:**
- `[BR-SEC-01]` Mật khẩu phải được băm bằng BCrypt (cost factor ≥ 12); tuyệt đối không lưu plaintext
- `[BR-SEC-02]` Khóa tài khoản sau 5 lần nhập sai liên tiếp trong 15 phút
- `[BR-SEC-03]` JWT Token hết hạn sau 30 phút idle; không lưu Session server-side

**Basic Flow:**
1. Actor truy cập trang đăng nhập và nhập `tenDangNhap` + `matKhau`
2. Hệ thống query DB tìm tài khoản; kiểm tra `dangHoatDong = true`
3. Hệ thống kiểm tra trạng thái khóa (`lockUntil`)
4. Hệ thống verify BCrypt hash
5. Reset `failedAttempts = 0`; cấp phát JWT chứa `maNguoiDung` và `role`
6. Redirect đến Dashboard tương ứng Role

**Branch Flow:**
- _4a. Sai mật khẩu:_ Tăng `failedAttempts`; thông báo chung chung "Tài khoản hoặc mật khẩu không đúng"
- _4b. failedAttempts ≥ 5:_ Khóa tài khoản 15 phút; thông báo "Tài khoản tạm khóa. Liên hệ Quản lý"
- _2a. Tài khoản không tồn tại hoặc `dangHoatDong = false`:_ Thông báo "Tài khoản không hợp lệ"

---

### UC-30: Lập Phiếu Thuê (Check-out)

| Thuộc tính | Nội dung |
|-----------|---------|
| **Actor** | A1 (Lễ tân) |
| **Mục đích** | Khởi tạo giao dịch thuê, thu cọc và khóa trạng thái vật lý trang phục |
| **Preconditions** | Lễ tân đã đăng nhập; tồn tại ít nhất 1 trang phục ở trạng thái SAN_SANG |
| **End Conditions (thành công)** | PhieuThue được tạo với trạng thái DANG_THUE; tất cả trang phục chuyển → DANG_THUE; TheChap được ghi nhận |
| **End Conditions (thất bại)** | Rollback toàn bộ; trạng thái trang phục không thay đổi |

**Business Rules:**
- `[BR-01]` Tiền cọc = Tổng giá trị thuê × Tỉ lệ cọc theo hạng KH (50%/30%/0%)
- `[BR-05]` Phụ kiện đi kèm = 0đ trên hóa đơn; nhưng bắt buộc ghi nhận vào checklist
- `[BR-CON-01]` **KHÔNG cho phép chốt phiếu nếu chưa có ít nhất 1 hình thức thế chấp hợp lệ**
- `[BR-CON-02]` **ACID Transaction bắt buộc:** Ghi PhieuThue + Update TrangPhuc → DANG_THUE phải là 1 Transaction duy nhất

**Basic Flow:**
1. Lễ tân tra cứu KH theo SĐT (UC-20); hệ thống hiển thị hạng thành viên và cảnh báo blacklist (nếu có)
2. Lễ tân duyệt danh mục, chọn trang phục (UC-31); hệ thống áp Pessimistic Lock (`SELECT FOR UPDATE`)
3. Lễ tân chọn phụ kiện đi kèm từ checklist
4. Lễ tân nhập thời hạn thuê (UC-32)
5. Hệ thống tính tiền thuê và tiền cọc tự động (UC-35)
6. Lễ tân ghi nhận thế chấp: tiền mặt / CCCD / khác + chụp ảnh đối chứng (UC-33, UC-34)
7. Lễ tân xác nhận và bấm "Chốt phiếu" (UC-36)
8. Hệ thống mở ACID Transaction: INSERT PhieuThue + UPDATE TrangPhuc → DANG_THUE + INSERT TheChap
9. COMMIT; in biên nhận cho khách

**Branch Flow:**
- _1a. KH trong Blacklist:_ Hiển thị popup cảnh báo đỏ; yêu cầu Quản lý xác nhận (nhập PIN) trước khi tiếp tục
- _2a. Trang phục hết SAN_SANG (race condition):_ Hệ thống phát hiện qua Lock; thông báo "Sản phẩm vừa được giữ bởi lễ tân khác" → KH chọn lại
- _6a. KH là VIP (≥ 10 lần):_ Hệ thống đề xuất miễn cọc; Lễ tân xác nhận thủ công; ghi nhận "CCCD" hoặc chụp ảnh xác nhận

---

### UC-44 → UC-45: Nhận Trả & Tất Toán (Check-in & Settlement)

| Thuộc tính | Nội dung |
|-----------|---------|
| **Actor** | A1 (Lễ tân), A2 (Thủ kho — xác nhận đền bù), System |
| **Mục đích** | Thu hồi trang phục, tính phí phát sinh, tất toán công nợ |
| **Preconditions** | Tồn tại PhieuThue ở trạng thái DANG_THUE hoặc QUA_HAN |
| **End Conditions (thành công)** | PhieuThue → HOAN_TAT; TrangPhuc → CHO_KIEM_DINH; TheChap được hoàn trả |

**Business Rules:**
- `[BR-02]` Phí quá hạn bậc thang (xem chi tiết Phần IX)
- `[BR-04]` Tất toán = Tiền Thuê + Phí Quá Hạn + Phí Đền Bù − Tiền Cọc
- `[BR-CON-03]` Nút "Tất toán" bị vô hiệu hóa cho đến khi: (a) Checklist UC-41 hoàn thành, (b) Thủ kho xác nhận UC-53, (c) Phí quá hạn đã tính
- `[BR-CON-04]` Override phí phạt chỉ Quản lý thực hiện; bắt buộc ghi lý do vào audit log

**Precondition Gates (Cổng điều kiện):**
```
UC-45 CHỈ kích hoạt khi:
  ✅ UC-41: Checklist đã tick đủ tất cả trang phục và phụ kiện
  ✅ UC-53: Thủ kho đã xác nhận phí đền bù (hoặc "Không hư hỏng")
  ✅ UC-44: Phí quá hạn đã được hệ thống tính tự động
  → Nếu thiếu 1 trong 3 → Giao diện hiển thị trạng thái chờ, nút bị disable
```

---

# PHẦN IV: CLASS DIAGRAM

> **Quyết định thiết kế:** Hợp nhất `HangThanhVien` (từ nhóm) vào `KhachHang` và giữ `isBlacklisted` (từ cá nhân) vì hai thuộc tính phục vụ hai mục tiêu hoàn toàn khác nhau: phân hạng ưu đãi và quản trị rủi ro.

```mermaid
classDiagram
    direction TB

    %% === ENUMS ===
    class VaiTroEnum {
        <<enumeration>>
        LE_TAN
        THU_KHO
        QUAN_LY
    }

    class TrangThaiTrangPhuc {
        <<enumeration>>
        SAN_SANG
        DANG_THUE
        CHO_KIEM_DINH
        DANG_GIAT
        DANG_SUA
        HU_HONG
    }

    class TrangThaiPhieu {
        <<enumeration>>
        DANG_THUE
        CHO_KIEM_DINH
        HOAN_TAT
        QUA_HAN
    }

    class LoaiTheChap {
        <<enumeration>>
        TIEN_MAT
        CCCD_HO_CHIEU
        KHAC
    }

    class HangThanhVien {
        <<enumeration>>
        VANG_LAI
        THAN_THIET
        VIP
    }

    %% === NHÓM 1: NGƯỜI DÙNG & PHÂN QUYỀN ===
    class VaiTro {
        -int maVaiTro PK
        -VaiTroEnum loaiVaiTro UNIQUE
        -String moTa
        -String quyen JSON
    }

    class NguoiDung {
        -String maNguoiDung PK
        -String tenDangNhap UNIQUE
        -String matKhauHash BCrypt
        -String hoTen
        -int maVaiTro FK
        -boolean dangHoatDong
        -int failedAttempts
        -DateTime lockUntil
        -DateTime ngayTao
        +dangNhap(String user, String pass) JwtToken
        +dangXuat() void
        +doiMatKhau(String newPass) void
        +tangFailedAttempts() void
        +resetFailedAttempts() void
    }

    %% === NHÓM 2: CẤU HÌNH ===
    class CauHinhGia {
        -int maCauHinh PK
        -Decimal tiLeDatCoc_VangLai_Percent
        -Decimal tiLeDatCoc_ThanThiet_Percent
        -Decimal tiLeDatCoc_VIP_Percent
        -int phutGracePeriod
        -Decimal phiGio_Muc1 VND per hour
        -int nguongGio_Muc2
        -Decimal phiGio_Muc2
        -int nguongGio_TinhNgay
        -boolean isActive
        -DateTime ngayCapNhat
        -String maNguoiCapNhat FK
        +layCauHinhHienTai() CauHinhGia
    }

    %% === NHÓM 3: SẢN PHẨM & KHO ===
    class MauTrangPhuc {
        -int maMauTrangPhuc PK
        -String tenMau
        -String loaiTrangPhuc
        -String moTa
        -String urlHinhAnhMau
        -Decimal giaThueMacDinh
        -Decimal giaTriDenBu
        -boolean dangHoatDong
        -DateTime ngayTao
        -DateTime ngayCapNhat
        -String maNguoiCapNhat FK
        +softDelete() void
    }

    class TrangPhuc {
        -String maTrangPhuc PK Unique Barcode
        -int maMauTrangPhuc FK
        -String kichCo
        -String mauSac
        -TrangThaiTrangPhuc trangThai
        -DateTime ngayCapNhatTrangThai
        -String maNguoiCapNhatTrangThai FK
        -DateTime ngayTao
        +chuyenTrangThai(TrangThaiTrangPhuc newState) void
        +kiemTraSanSang() boolean
        +layLichSuVongDoi() List~LichSuBaoTri~
    }

    class PhuKien {
        -int maPhuKien PK
        -String tenPhuKien
        -Decimal giaTriDenBu
        -int soLuongTonKho
        -boolean dangHoatDong
    }

    %% === NHÓM 4: KHÁCH HÀNG ===
    class KhachHang {
        -int maKhachHang PK
        -String hoTen
        -String soDienThoai UNIQUE
        -String soCCCD encrypted
        -HangThanhVien hangThanhVien
        -int soLanThue
        -boolean isBlacklisted
        -String blacklistLyDo
        -String diaChi
        -String email
        -DateTime ngayTao
        +capNhatHangThanhVien() void
        +layTiLeCoc() Decimal
        +layLichSuThue() List~PhieuThue~
    }

    %% === NHÓM 5: NGHIỆP VỤ THUÊ TRẢ ===
    class PhieuThue {
        -String maPhieuThue PK
        -int maKhachHang FK
        -String maNhanVienChoThue FK
        -DateTime ngayChoThue
        -DateTime hanTraDuKien
        -DateTime ngayTraThucTe
        -Decimal soTienCocBanDau
        -Decimal tongTienThue
        -Decimal phiQuaHan
        -Decimal phiHuHong
        -Decimal tongThanhToan
        -Decimal soTienHoanLai
        -TrangThaiPhieu trangThai
        -String ghiChu
        -String maNhanVienXuLyTraCuoi FK
        +tinhPhiQuaHan(DateTime traThucTe) Decimal
        +tatToanHoaDon() Decimal
        +taoBienNhan() void
    }

    class ChiTietPhieuThue {
        -int maChiTiet PK
        -String maPhieuThue FK
        -String maTrangPhuc FK
        -Decimal giaThueThoiDiem snapshot
        -Decimal giaTriDenBuThoiDiem snapshot
        -Decimal phiHuHongThucTe
        -String ghiChuTinhTrangTruoc
        -String ghiChuTinhTrangTra
        -boolean daTra
        -DateTime ngayTra
        -String maNhanVienXacNhanTra FK
        +xacNhanTra(String ghiChu, Decimal phiDenBu) void
    }

    class ChiTietPhuKien {
        -int maChiTietPhuKien PK
        -int maChiTiet FK
        -int maPhuKien FK
        -int soLuong
        -String tinhTrangTra
        -boolean daHoan
    }

    class TheChap {
        -int maTheChap PK
        -String maPhieuThue FK UNIQUE
        -LoaiTheChap loai
        -Decimal soTienMat
        -String soCCCD_HoChieu
        -String urlAnhTheChap
        -String maNhanVienNhanThe FK
        -DateTime ngayNhanThe
        -String ghiChuTinhTrang
        -boolean daHoanCoc
        -String maNhanVienHoanCoc FK
        -DateTime ngayHoanCoc
        +hoanCoc() void
    }

    %% === NHÓM 6: BẢO TRÌ ===
    class LichSuBaoTri {
        -int maLichSuBaoTri PK
        -String maTrangPhuc FK
        -DateTime ngayBaoTri
        -String loaiLoi
        -Decimal chiPhiBaoTri
        -DateTime ngayHoanTraDuKien
        -DateTime ngayHoanTraThucTe
        -String maNhanVienGhiNhan FK
        -String moTaChiTiet
        -DateTime ngayTao
        +xacNhanSuaXong() void
    }

    %% === NHÓM 7: ĐỐI SOÁT TÀI CHÍNH (từ tài liệu cá nhân) ===
    class LichSuThanhToan {
        -String id PK UUID
        -String maPhieuThue FK
        -String maNguoiDung FK
        -String loaiGiaoDich THU or CHI
        -String phuongThuc TIEN_MAT or CHUYEN_KHOAN
        -Decimal soTien always positive
        -String ghiChu
        -DateTime thoiGian
    }

    %% === RELATIONSHIPS ===
    NguoiDung "*" --> "1" VaiTro : thuộc
    MauTrangPhuc "1" *-- "1..*" TrangPhuc : chứa
    KhachHang "1" --> "*" PhieuThue : thực hiện
    NguoiDung "1" --> "*" PhieuThue : lập phiếu
    PhieuThue "1" *-- "1..*" ChiTietPhieuThue : chứa
    TrangPhuc "1" --> "*" ChiTietPhieuThue : tham chiếu
    ChiTietPhieuThue "1" *-- "*" ChiTietPhuKien : kèm theo
    PhuKien "1" --> "*" ChiTietPhuKien : là
    PhieuThue "1" *-- "0..1" TheChap : có
    TrangPhuc "1" --> "*" LichSuBaoTri : có
    PhieuThue "1" *-- "*" LichSuThanhToan : phát sinh
    CauHinhGia ..> PhieuThue : cung cấp quy tắc tính
    KhachHang ..> CauHinhGia : tra cứu tỉ lệ cọc
```

### Ghi Chú Thiết Kế Class Diagram

| Class | Quyết định quan trọng | Lý do |
|-------|----------------------|-------|
| `TrangPhuc.trangThai` | 6 trạng thái thay vì 5 (thêm HU_HONG) | HU_HONG là terminal state — trang phục hỏng hoàn toàn không thể phục hồi |
| `KhachHang` | Có cả `hangThanhVien` và `isBlacklisted` | Hai thuộc tính khác mục đích: ưu đãi vs. quản trị rủi ro |
| `ChiTietPhieuThue` | Có `giaThueThoiDiem` và `giaTriDenBuThoiDiem` (snapshot) | Snapshot Pattern: thay đổi giá sau không ảnh hưởng hóa đơn cũ |
| `LichSuThanhToan` | Bảng Immutable (chỉ INSERT) | Nền tảng đối soát tài chính (UC-66 Chốt ca) |
| `TheChap` | Bảng riêng, 1-1 với PhieuThue | Tách biệt dữ liệu thế chấp; dễ mở rộng thêm loại thế chấp |

---

# PHẦN V: SEQUENCE DIAGRAM

## 5.1 UC-01: Đăng Nhập & Phát Hành JWT

```mermaid
sequenceDiagram
    autonumber
    actor UI as Actor (Browser)
    participant C as AuthController
    participant S as AuthService
    participant UR as UserRepo
    participant DB as PostgreSQL

    UI->>C: POST /api/auth/login (tenDangNhap, matKhau)
    activate C
    C->>S: authenticate(loginDto)
    activate S
    S->>UR: findByTenDangNhap(tenDangNhap)
    activate UR
    UR->>DB: SELECT * FROM NguoiDung WHERE tenDangNhap = ?
    DB-->>UR: NguoiDungEntity | null
    UR-->>S: Optional~NguoiDungEntity~
    deactivate UR

    alt Tài khoản không tồn tại hoặc dangHoatDong = false
        S-->>C: throw AccountNotFoundException
        C-->>UI: 403 Tài khoản không hợp lệ
    else Đang trong thời gian khóa
        S-->>C: throw AccountLockedException
        C-->>UI: 423 Tài khoản tạm khóa đến [lockUntil]
    else Kiểm tra BCrypt
        S->>S: BCrypt.verify(matKhau, entity.matKhauHash)
        alt Sai mật khẩu
            S->>UR: incrementFailedAttempts(maNguoiDung)
            UR->>DB: UPDATE NguoiDung SET failedAttempts += 1, lockUntil = CASE ...
            DB-->>UR: success
            S-->>C: throw BadCredentialsException
            C-->>UI: 401 Tài khoản hoặc mật khẩu không đúng
        else Đúng mật khẩu
            S->>UR: resetFailedAttempts(maNguoiDung)
            UR->>DB: UPDATE NguoiDung SET failedAttempts = 0, lockUntil = NULL
            DB-->>UR: success
            S->>S: JWT.sign(maNguoiDung, role, exp=30min)
            S-->>C: AuthResponseDto (token, role, hoTen)
            C-->>UI: 200 OK + JWT Token
        end
    end
    deactivate S
    deactivate C
```

## 5.2 UC-36: Chốt Phiếu Thuê — ACID Transaction

```mermaid
sequenceDiagram
    autonumber
    actor UI as Lễ tân (POS)
    participant C as RentalController
    participant S as RentalService
    participant IR as InventoryRepo
    participant OR as OrderRepo
    participant DB as PostgreSQL

    UI->>C: POST /api/orders/checkout (cartItems, khachHangId, theChap)
    activate C
    C->>S: createRentalOrder(checkoutDto)
    activate S

    S->>DB: BEGIN TRANSACTION
    activate DB

    Note over S,DB: [SA-03] Pessimistic Lock — ngăn race condition
    S->>IR: lockAndVerifyAvailability(maTrangPhucList)
    activate IR
    IR->>DB: SELECT * FROM TrangPhuc WHERE maTrangPhuc IN (...) FOR UPDATE
    DB-->>IR: Danh sách với trangThai hiện tại
    IR-->>S: Map<String, TrangThaiTrangPhuc>
    deactivate IR

    alt Có trang phục KHÔNG ở SAN_SANG
        S->>DB: ROLLBACK
        S-->>C: throw InventoryConflictException
        C-->>UI: 409 Sản phẩm không còn khả dụng
    else Tất cả SAN_SANG — tiến hành
        S->>S: Tính tiền thuê + tiền cọc theo hạng KH
        S->>OR: insertPhieuThue(phieuThueEntity)
        activate OR
        OR->>DB: INSERT INTO PhieuThue (...)
        DB-->>OR: maPhieuThue
        OR-->>S: maPhieuThue
        deactivate OR

        S->>OR: insertChiTietPhieuThue(chiTietList)
        activate OR
        OR->>DB: INSERT INTO ChiTietPhieuThue (..., giaThueThoiDiem = snapshot)
        DB-->>OR: success
        deactivate OR

        S->>OR: insertTheChap(theChapEntity)
        activate OR
        OR->>DB: INSERT INTO TheChap (maPhieuThue, loai, soTienMat, urlAnh...)
        DB-->>OR: success
        deactivate OR

        S->>IR: updateTrangThaiList(maTrangPhucList, DANG_THUE)
        activate IR
        IR->>DB: UPDATE TrangPhuc SET trangThai = 'DANG_THUE' WHERE maTrangPhuc IN (...)
        DB-->>IR: success
        deactivate IR

        S->>OR: insertLichSuThanhToan(THU, soTienCoc)
        activate OR
        OR->>DB: INSERT INTO LichSuThanhToan (loaiGiaoDich='THU', soTien=soTienCoc...)
        DB-->>OR: success
        deactivate OR

        S->>DB: COMMIT
        deactivate DB

        S-->>C: RentalResponseDto (maPhieuThue, tongCoc, tongThue)
        C-->>UI: 201 Created — In biên nhận
    end
    deactivate S
    deactivate C
```

## 5.3 UC-44 → UC-45: Nhận Trả & Tất Toán

```mermaid
sequenceDiagram
    autonumber
    actor UI as Lễ tân (POS)
    actor TK as Thủ kho
    participant C as ReturnController
    participant S as ReturnService
    participant Calc as SettlementEngine
    participant OR as OrderRepo
    participant IR as InventoryRepo
    participant DB as PostgreSQL

    UI->>C: POST /api/returns/checkin (maPhieuThue, trangThaiTra)
    activate C
    C->>S: processReturn(returnDto)
    activate S

    S->>OR: findPhieuThue(maPhieuThue)
    activate OR
    OR->>DB: SELECT * FROM PhieuThue JOIN ChiTietPhieuThue ...
    DB-->>OR: PhieuThueAggregate
    OR-->>S: PhieuThueAggregate
    deactivate OR

    S->>Calc: tinhPhiQuaHan(hanTraDuKien, DateTime.now(), cauHinh)
    activate Calc
    Calc->>Calc: SoPhutTre = now - hanTra
    Calc->>Calc: if SoPhutTre ≤ gracePeriod → phiQH = 0
    Calc->>Calc: else if SoGioTre ≤ nguong2 → phiQH = SoGio × phiMuc1
    Calc->>Calc: else if SoGioTre ≤ nguongNgay → phiQH = SoGio × phiMuc2
    Calc->>Calc: else → phiQH = tongTienThue (thêm 1 ngày)
    Calc-->>S: phiQuaHan
    deactivate Calc

    Note over UI,TK: Giao diện hiển thị "Đang chờ Thủ kho kiểm định..."
    TK->>C: PUT /api/maintenance/confirm-damage (maChiTiet, phiDenBu)
    C->>S: confirmDamage(maChiTiet, phiDenBu)
    S->>OR: updatePhiHuHong(maChiTiet, phiDenBu)
    OR->>DB: UPDATE ChiTietPhieuThue SET phiHuHongThucTe = ?
    DB-->>OR: success

    Note over S,Calc: Tất cả precondition đã thỏa → Tính tất toán
    S->>Calc: tinhTatToan(tongCoc, tongThue, phiQH, tongPhiDenBu)
    activate Calc
    Calc->>Calc: soTienNet = tongThue + phiQH + tongPhiDenBu - tongCoc
    Calc-->>S: SettlementResult (soTienNet, direction)
    deactivate Calc

    UI->>C: POST /api/returns/settle (maPhieuThue, confirmPayment)
    C->>S: finalizeSettlement(maPhieuThue, settlementResult)

    S->>DB: BEGIN TRANSACTION
    activate DB
    S->>OR: updatePhieuThue(HOAN_TAT, ngayTraThucTe, phiQH, tongThanhToan)
    OR->>DB: UPDATE PhieuThue SET trangThai='HOAN_TAT', phiQuaHan=?, ...
    DB-->>OR: success

    S->>IR: updateTrangThaiList(maTrangPhucList, CHO_KIEM_DINH)
    IR->>DB: UPDATE TrangPhuc SET trangThai = 'CHO_KIEM_DINH' WHERE ...
    DB-->>IR: success

    alt soTienNet > 0 — Khách thanh toán thêm
        S->>OR: insertLichSuThanhToan(THU, soTienNet)
        OR->>DB: INSERT INTO LichSuThanhToan (loaiGiaoDich='THU', soTien=soTienNet)
    else soTienNet < 0 — Hoàn tiền cho khách
        S->>OR: insertLichSuThanhToan(CHI, ABS(soTienNet))
        OR->>DB: INSERT INTO LichSuThanhToan (loaiGiaoDich='CHI', soTien=ABS(soTienNet))
    end

    S->>OR: markTheChapHoanTra(maPhieuThue)
    OR->>DB: UPDATE TheChap SET daHoanCoc=true, ngayHoanCoc=NOW()
    DB-->>OR: success

    S->>DB: COMMIT
    deactivate DB

    S-->>C: SettlementResponseDto
    C-->>UI: 200 OK — In biên lai tất toán
    deactivate S
    deactivate C
```

---

# PHẦN VI: ENTITY RELATIONSHIP DIAGRAM (ERD)

> **Nền tảng:** PostgreSQL 14+. Hợp nhất: Giữ `TheChap` từ tài liệu nhóm; thêm `LichSuThanhToan` từ tài liệu cá nhân; thêm `hangThanhVien`, `isBlacklisted` vào `KhachHang`; thêm `HU_HONG` vào CHECK constraint.

```mermaid
erDiagram
    VaiTro {
        INT maVaiTro PK "IDENTITY"
        VARCHAR loaiVaiTro "UNIQUE CHK: LE_TAN|THU_KHO|QUAN_LY"
        VARCHAR moTa
        TEXT quyen "JSON"
    }

    NguoiDung {
        VARCHAR maNguoiDung PK "20 chars"
        VARCHAR tenDangNhap "UNIQUE"
        VARCHAR matKhauHash "BCrypt"
        VARCHAR hoTen
        INT maVaiTro FK
        BOOLEAN dangHoatDong "DEFAULT true"
        INT failedAttempts "DEFAULT 0"
        TIMESTAMPTZ lockUntil "NULL = không khóa"
        TIMESTAMPTZ ngayTao
    }

    CauHinhGia {
        INT maCauHinh PK
        DECIMAL tiLeDatCoc_VangLai "5,2 — DEFAULT 50.00"
        DECIMAL tiLeDatCoc_ThanThiet "5,2 — DEFAULT 30.00"
        DECIMAL tiLeDatCoc_VIP "5,2 — DEFAULT 0.00"
        INT phutGracePeriod "DEFAULT 30"
        DECIMAL phiGio_Muc1 "10,2 — DEFAULT 15000"
        INT nguongGio_Muc2 "DEFAULT 4"
        DECIMAL phiGio_Muc2 "10,2 — DEFAULT 20000"
        INT nguongGio_TinhNgay "DEFAULT 8"
        BOOLEAN isActive "DEFAULT true"
        TIMESTAMPTZ ngayCapNhat
        VARCHAR maNguoiCapNhat FK
    }

    MauTrangPhuc {
        INT maMauTrangPhuc PK
        VARCHAR tenMau
        VARCHAR loaiTrangPhuc "NGU_THAN|NHAT_BINH|AO_TAC|..."
        TEXT moTa
        VARCHAR urlHinhAnhMau
        DECIMAL giaThueMacDinh "10,2"
        DECIMAL giaTriDenBu "10,2"
        BOOLEAN dangHoatDong "Soft-delete"
        TIMESTAMPTZ ngayTao
        TIMESTAMPTZ ngayCapNhat
        VARCHAR maNguoiCapNhat FK
    }

    TrangPhuc {
        VARCHAR maTrangPhuc PK "Barcode — VD: NB-M-001"
        INT maMauTrangPhuc FK
        VARCHAR kichCo "S|M|L|XL|ONE-SIZE"
        VARCHAR mauSac
        VARCHAR trangThai "CHK: SAN_SANG|DANG_THUE|CHO_KIEM_DINH|DANG_GIAT|DANG_SUA|HU_HONG"
        TIMESTAMPTZ ngayCapNhatTrangThai
        VARCHAR maNguoiCapNhatTrangThai FK
        TIMESTAMPTZ ngayTao
        TIMESTAMPTZ ngayCapNhat
    }

    PhuKien {
        INT maPhuKien PK
        VARCHAR tenPhuKien
        DECIMAL giaTriDenBu "10,2"
        INT soLuongTonKho
        BOOLEAN dangHoatDong
    }

    LichSuBaoTri {
        INT maLichSuBaoTri PK
        VARCHAR maTrangPhuc FK
        TIMESTAMPTZ ngayBaoTri
        VARCHAR loaiLoi "100 chars"
        DECIMAL chiPhiBaoTri "10,2"
        TIMESTAMPTZ ngayHoanTraDuKien
        TIMESTAMPTZ ngayHoanTraThucTe "NULL = chưa xong"
        VARCHAR maNhanVienGhiNhan FK
        TEXT moTaChiTiet
        TIMESTAMPTZ ngayTao
    }

    KhachHang {
        INT maKhachHang PK
        VARCHAR hoTen
        VARCHAR soDienThoai "UNIQUE"
        VARCHAR soCCCD "encrypted"
        VARCHAR hangThanhVien "CHK: VANG_LAI|THAN_THIET|VIP DEFAULT VANG_LAI"
        INT soLanThue "DEFAULT 0"
        BOOLEAN isBlacklisted "DEFAULT false"
        TEXT blacklistLyDo "NULL khi isBlacklisted=false"
        VARCHAR diaChi
        VARCHAR email
        TIMESTAMPTZ ngayTao
        TIMESTAMPTZ ngayCapNhat
    }

    PhieuThue {
        VARCHAR maPhieuThue PK "PT-YYYYMMDD-NNNN"
        INT maKhachHang FK
        VARCHAR maNhanVienChoThue FK
        TIMESTAMPTZ ngayChoThue
        TIMESTAMPTZ hanTraDuKien
        TIMESTAMPTZ ngayTraThucTe "NULL = chưa trả"
        DECIMAL soTienCocBanDau "12,2"
        DECIMAL tongTienThue "12,2"
        DECIMAL phiQuaHan "12,2 DEFAULT 0"
        DECIMAL phiHuHong "12,2 DEFAULT 0"
        DECIMAL tongThanhToan "12,2"
        DECIMAL soTienHoanLai "12,2"
        VARCHAR trangThai "CHK: DANG_THUE|CHO_KIEM_DINH|HOAN_TAT|QUA_HAN"
        TEXT ghiChu
        TIMESTAMPTZ ngayTao
        TIMESTAMPTZ ngayCapNhat
        VARCHAR maNhanVienXuLyTraCuoi FK "NULL khi chưa trả"
    }

    ChiTietPhieuThue {
        INT maChiTiet PK
        VARCHAR maPhieuThue FK
        VARCHAR maTrangPhuc FK
        DECIMAL giaThueThoiDiem "10,2 — Snapshot"
        DECIMAL giaTriDenBuThoiDiem "10,2 — Snapshot"
        DECIMAL phiHuHongThucTe "10,2 DEFAULT 0"
        TEXT ghiChuTinhTrangTruoc "NULL = bình thường"
        TEXT ghiChuTinhTrangTra "NULL = chưa trả"
        BOOLEAN daTra "DEFAULT false"
        TIMESTAMPTZ ngayTra
        VARCHAR maNhanVienXacNhanTra FK
    }

    ChiTietPhuKien {
        INT maChiTietPhuKien PK
        INT maChiTiet FK
        INT maPhuKien FK
        INT soLuong "DEFAULT 1"
        VARCHAR tinhTrangTra "NULL = chưa trả"
        BOOLEAN daHoan "DEFAULT false"
    }

    TheChap {
        INT maTheChap PK
        VARCHAR maPhieuThue FK "UNIQUE — 1-1 với PhieuThue"
        VARCHAR loai "CHK: TIEN_MAT|CCCD_HO_CHIEU|KHAC"
        DECIMAL soTienMat "12,2 DEFAULT 0"
        VARCHAR soCCCD_HoChieu "50 chars"
        VARCHAR urlAnhTheChap "500 chars"
        VARCHAR maNhanVienNhanThe FK
        TIMESTAMPTZ ngayNhanThe
        TEXT ghiChuTinhTrang
        BOOLEAN daHoanCoc "DEFAULT false"
        VARCHAR maNhanVienHoanCoc FK "NULL khi chưa hoàn"
        TIMESTAMPTZ ngayHoanCoc "NULL khi chưa hoàn"
    }

    LichSuThanhToan {
        UUID id PK "gen_random_uuid()"
        VARCHAR maPhieuThue FK
        VARCHAR maNguoiDung FK
        VARCHAR loaiGiaoDich "CHK: THU|CHI"
        VARCHAR phuongThuc "CHK: TIEN_MAT|CHUYEN_KHOAN"
        DECIMAL soTien "12,2 — luôn dương"
        TEXT ghiChu
        TIMESTAMPTZ thoiGian "DEFAULT NOW()"
    }

    VaiTro ||--o{ NguoiDung : "thuộc"
    NguoiDung ||--o{ CauHinhGia : "cập nhật"
    MauTrangPhuc ||--|{ TrangPhuc : "chứa"
    TrangPhuc ||--o{ LichSuBaoTri : "có"
    KhachHang ||--o{ PhieuThue : "thực hiện"
    NguoiDung ||--o{ PhieuThue : "lập phiếu"
    PhieuThue ||--|{ ChiTietPhieuThue : "chứa"
    TrangPhuc ||--o{ ChiTietPhieuThue : "được thuê"
    ChiTietPhieuThue ||--o{ ChiTietPhuKien : "kèm theo"
    PhuKien ||--o{ ChiTietPhuKien : "là"
    PhieuThue ||--o| TheChap : "có thế chấp"
    PhieuThue ||--o{ LichSuThanhToan : "phát sinh giao dịch"
```

### Chiến Lược Audit Log & Ràng Buộc Toàn Vẹn

Tất cả thao tác nhạy cảm đều có cột Foreign Key trỏ đến `NguoiDung` để truy vết — các liên kết này được ẩn trên ERD để tránh rối:

| Bảng | Cột Audit |
|------|-----------|
| `CauHinhGia`, `MauTrangPhuc` | `maNguoiCapNhat` |
| `TrangPhuc` | `maNguoiCapNhatTrangThai` |
| `PhieuThue` | `maNhanVienChoThue`, `maNhanVienXuLyTraCuoi` |
| `ChiTietPhieuThue` | `maNhanVienXacNhanTra` |
| `TheChap` | `maNhanVienNhanThe`, `maNhanVienHoanCoc` |
| `LichSuBaoTri` | `maNhanVienGhiNhan` |
| `LichSuThanhToan` | `maNguoiDung` |

**Ràng buộc quan trọng:**
- `TheChap.maPhieuThue` có constraint `UNIQUE` → quan hệ 1-1 chặt chẽ
- `DECIMAL(12,2)` cho tiền tệ; `DECIMAL(5,2)` cho phần trăm
- Soft-delete qua `dangHoatDong BIT` / `isActive BIT` — **không xóa vật lý**
- `LichSuThanhToan` là **Immutable** — chỉ INSERT, không UPDATE/DELETE

---

# PHẦN VII: ACTIVITY DIAGRAM

## 7.1 Luồng Lập Phiếu Thuê (UC-30)

```mermaid
flowchart TD
    classDef decision fill:#ffdd99,stroke:#d35400
    classDef action fill:#e1f5fe,stroke:#0288d1
    classDef system fill:#f3e5f5,stroke:#8e24aa

    Start((Bắt đầu)) --> A

    subgraph UI["Làn Lễ tân"]
        A[Tra cứu KH theo SĐT]:::action
        B[Duyệt danh mục\nChọn trang phục]:::action
        E[Chọn phụ kiện đi kèm]:::action
        F[Nhập thời hạn thuê]:::action
        H[Ghi nhận thế chấp\nChụp ảnh đối chứng]:::action
        I[Xác nhận & Chốt phiếu]:::action
    end

    subgraph SYS["Làn Hệ thống"]
        C{"KH trong\nBlacklist?"}:::decision
        D[Popup cảnh báo đỏ\nYêu cầu PIN Quản lý]:::system
        G[Tính tiền thuê + cọc\ntheo hạng KH]:::system
        TX1[BEGIN TRANSACTION]:::system
        TX2[INSERT PhieuThue]:::system
        TX3[INSERT ChiTietPhieuThue\nSnapshot giá]:::system
        TX4[UPDATE TrangPhuc → DANG_THUE\nSELECT FOR UPDATE]:::system
        TX5[INSERT TheChap]:::system
        TX6[INSERT LichSuThanhToan THU]:::system
        TX7[COMMIT]:::system
        ERR[ROLLBACK\nThông báo lỗi]:::system
        J[In biên nhận]:::system
    end

    A --> C
    C -->|Có| D
    D --> B
    C -->|Không| B
    B --> E
    E --> F
    F --> G
    G --> H
    H --> I
    I --> TX1
    TX1 --> TX2
    TX2 --> TX3
    TX3 --> TX4

    TX4 -->|Lock OK| TX5
    TX4 -->|Race Condition| ERR
    ERR --> B

    TX5 --> TX6
    TX6 --> TX7
    TX7 --> J
    J --> End((Kết thúc))
```

## 7.2 Luồng Nhận Trả & Tất Toán (UC-40 → UC-47)

```mermaid
flowchart TD
    classDef decision fill:#ffdd99,stroke:#d35400
    classDef letanAction fill:#e3f2fd,stroke:#1565c0
    classDef thukhoAction fill:#e8f5e9,stroke:#2e7d32
    classDef system fill:#f3e5f5,stroke:#8e24aa

    Start((Bắt đầu)) --> A

    subgraph LT["Làn Lễ tân"]
        A[Tra cứu phiếu thuê]:::letanAction
        B[Thực hiện Checklist\nTick từng món trang phục & phụ kiện]:::letanAction
        C[Ghi nhận tình trạng\ntrả đồ sơ bộ]:::letanAction
        K[Xác nhận tất toán\nThực hiện thu/chi tiền]:::letanAction
        L[Trả giấy tờ thế chấp]:::letanAction
        M[In biên lai tất toán]:::letanAction
    end

    subgraph TK["Làn Thủ kho"]
        E[Kiểm định vật lý\ntừng bộ đồ]:::thukhoAction
        F{"Phát hiện\như hỏng?"}:::decision
        G[Ghi nhận loại lỗi\nXác nhận mức đền bù]:::thukhoAction
        H[Xác nhận\nKhông hư hỏng]:::thukhoAction
    end

    subgraph SYS["Làn Hệ thống"]
        D[Tự động: TrangPhuc → CHO_KIEM_DINH\nTính phí quá hạn bậc thang]:::system
        I[Cộng phí đền bù vào hóa đơn]:::system
        J[Tính tất toán:\nThue + PhiQH + DenBu - Coc]:::system
        TX[ACID Transaction:\nPhieuThue→HOAN_TAT\nTheChap→daHoanCoc\nLichSuThanhToan INSERT]:::system
    end

    A --> B
    B --> C
    C --> D
    D --> E
    F --> |Có| G
    F --> |Không| H
    G --> I
    H --> J
    I --> J
    E --> F

    J --> K
    K --> TX
    TX --> L
    L --> M
    M --> End((Kết thúc))
```

## 7.3 Luồng Kiểm Định & Cập Nhật Vòng Đời (UC-50 → UC-51)

```mermaid
flowchart TD
    classDef decision fill:#ffdd99,stroke:#d35400
    classDef action fill:#e8f5e9,stroke:#2e7d32
    classDef system fill:#f3e5f5,stroke:#8e24aa

    Start((TrangPhuc ở\nCHO_KIEM_DINH)) --> A

    A[Thủ kho kiểm định\nvật lý bộ đồ]:::action
    A --> B

    B{"Kết quả\nkiểm định?"}:::decision

    B -->|Đạt chuẩn\nKhông hư hỏng| C1
    B -->|Cần giặt| C2
    B -->|Cần sửa| C3
    B -->|Hư hỏng\nkhông thể phục hồi| C4

    C1[Update → SAN_SANG\nKhả dụng POS ngay]:::system
    C2[Update → DANG_GIAT\nGhi ngày gửi tiệm]:::system
    C3[Ghi LichSuBaoTri\nUpdate → DANG_SUA]:::system
    C4[Update → HU_HONG\nGhi lý do loại bỏ\nTERMINAL STATE]:::system

    C2 --> D2[Thủ kho nhận lại\ntừ tiệm giặt]:::action
    D2 --> C1

    C3 --> D3[Thủ kho nhận lại\ntừ thợ sửa]:::action
    D3 --> B

    C1 --> End1((Sẵn sàng cho thuê))
    C4 --> End2((Loại khỏi\nlưu hành))
```

---

# PHẦN VIII: VÒNG ĐỜI TRẠNG THÁI TRANG PHỤC (State Life Cycle)

```mermaid
stateDiagram-v2
    state "🟢 Sẵn sàng\n(Có thể cho thuê)" as San_sang
    state "🔴 Đang thuê\n(Khách đang giữ)" as Dang_thue
    state "🟡 Chờ kiểm định\n(Thủ kho đang xét)" as Cho_kiem_dinh
    state "🔵 Đang giặt\n(Tại tiệm giặt ủi)" as Dang_giat
    state "🟠 Đang sửa\n(Tại thợ sửa đồ)" as Dang_sua
    state "⚫ Hư hỏng\n(Terminal — Loại bỏ vĩnh viễn)" as Hu_hong

    [*] --> San_sang : A3 · Nhập kho mới (UC-11)

    San_sang --> Dang_thue : System · UC-36 ACID Transaction
    Dang_thue --> Cho_kiem_dinh : System · UC-43 sau khi Lễ tân nhận đồ
    Cho_kiem_dinh --> San_sang : A2 · UC-51 Kiểm định OK
    Cho_kiem_dinh --> Dang_giat : A2 · UC-51 Cần giặt/ủi
    Cho_kiem_dinh --> Dang_sua : A2 · UC-51 + UC-52 Cần sửa
    Cho_kiem_dinh --> Hu_hong : A2 · UC-51 Hư hỏng không thể phục hồi

    Dang_giat --> San_sang : A2 · UC-12 Nhận lại từ tiệm giặt
    Dang_sua --> Cho_kiem_dinh : A2 · UC-12 Nhận lại từ thợ sửa (BẮT BUỘC qua kiểm định lại)

    Hu_hong --> [*] : Kết thúc vòng đời tài sản
```

### Bảng Chuyển Trạng Thái Hợp Lệ

| Từ | Sang | Actor | Trigger | Tự động? |
|----|------|-------|---------|----------|
| [*] | SAN_SANG | A3 | Nhập kho mới (UC-11) | Thủ công |
| SAN_SANG | DANG_THUE | System | Chốt phiếu thuê UC-36 | **Tự động** |
| DANG_THUE | CHO_KIEM_DINH | System | Lễ tân nhận đồ UC-43 | **Tự động** |
| CHO_KIEM_DINH | SAN_SANG | A2 | Kiểm định OK UC-51 | Thủ công |
| CHO_KIEM_DINH | DANG_GIAT | A2 | Cần giặt UC-51 | Thủ công |
| CHO_KIEM_DINH | DANG_SUA | A2 | Phát hiện hư hỏng UC-51/52 | Thủ công |
| CHO_KIEM_DINH | HU_HONG | A2 | Hỏng không phục hồi UC-51 | Thủ công |
| DANG_GIAT | SAN_SANG | A2 | Nhận từ tiệm giặt UC-12 | Thủ công |
| DANG_SUA | CHO_KIEM_DINH | A2 | Nhận từ thợ sửa UC-12 | Thủ công |

### Chuyển Trạng Thái Bị Chặn (Forbidden Transitions)

| Bị cấm | Lý do |
|--------|-------|
| `DANG_SUA → SAN_SANG` | Bắt buộc qua kiểm định lại — tránh giao đồ chưa đạt chuẩn |
| `DANG_THUE → SAN_SANG` | Không thể bỏ qua bước nhận đồ và kiểm định |
| `SAN_SANG → CHO_KIEM_DINH` | Chỉ gán sau khi có phiếu thuê thực sự |
| `DANG_GIAT → DANG_SUA` | Phải nhận lại từ tiệm giặt trước |
| `HU_HONG → *` | Terminal state — không thể hoàn nguyên |

### Giải Pháp Concurrency (BR-08)

> **Vấn đề:** Hai Lễ tân đồng thời chọn cùng 1 bộ đồ cho 2 khách khác nhau.

**Giải pháp: Pessimistic Lock (SELECT FOR UPDATE)**

```sql
-- Trong Transaction của UC-36:
SELECT * FROM TrangPhuc 
WHERE maTrangPhuc IN ('NB-M-001', 'AT-L-002') 
FOR UPDATE;
-- Lock này giữ cho đến COMMIT/ROLLBACK
-- Lễ tân thứ 2 sẽ phải chờ → sau khi Lễ tân 1 COMMIT,
-- Lễ tân 2 query lại và thấy trangThai = DANG_THUE → báo lỗi
```

**Quy tắc:** Trang phục bị "giữ chỗ" khi Lễ tân **chốt** (UC-36), **không phải** khi chọn (UC-31). Giao diện hiển thị real-time trạng thái nhưng lock thực sự chỉ xảy ra ở Database Transaction.

---

# PHẦN IX: QUY TẮC NGHIỆP VỤ TỔNG HỢP (Core Business Rules)

## BR-01: Chính Sách Đặt Cọc (Tiered Deposit)

> **Công thức:** `TienCoc = TongTienThue × TiLeCoc(hangKH)`

| Hạng Khách | Điều kiện | Tỉ lệ cọc mặc định | Hình thức chấp nhận |
|-----------|-----------|-------------------|---------------------|
| **VANG_LAI** | Lần đầu / chưa đủ 3 lần | **50%** | Tiền mặt / CCCD / Hộ chiếu |
| **THAN_THIET** | ≥ 3 lần thuê | **30%** | Tiền mặt / CCCD / Hộ chiếu |
| **VIP** | ≥ 10 lần thuê | **0% hoặc CCCD** | Miễn tiền mặt; bắt buộc lưu CCCD số hoặc chụp ảnh |

**Ràng buộc hệ thống:**
- Hệ thống **CHẶN** chốt phiếu nếu chưa ghi nhận ít nhất 1 hình thức thế chấp hợp lệ
- Khi KH là VIP: hệ thống đề xuất miễn cọc nhưng **yêu cầu Lễ tân xác nhận thủ công**
- Tỉ lệ cọc Quản lý có thể override; bắt buộc ghi lý do (đoàn, sự kiện, ...)
- `KhachHang.hangThanhVien` tự động cập nhật khi `soLanThue` đạt ngưỡng

## BR-02: Chính Sách Phí Quá Hạn (Tiered Penalty)

> **Công thức:**
> ```
> SoPhutTre = ngayTraThucTe - hanTraDuKien (tính bằng phút)
> if SoPhutTre ≤ gracePeriod (30 phút): PhiQH = 0  [Grace Period]
> SoGioTre = CEILING(SoPhutTre / 60)
> if SoGioTre ≤ 4: PhiQH = SoGioTre × 15.000đ
> else if SoGioTre ≤ 8: PhiQH = SoGioTre × 20.000đ
> else: PhiQH = TongTienThue (thêm 1 ngày)
> ```

| Mức trễ | Xử lý | Ví dụ |
|---------|-------|-------|
| ≤ 30 phút | **Grace period — Miễn phí** | Khách trả lúc 14:28, hẹn 14:00 → 0đ |
| 30 phút → 4 giờ | 15.000đ / giờ | Trả lúc 17:45, hẹn 14:00 → 4h × 15k = 60.000đ |
| 4 giờ → 8 giờ | 20.000đ / giờ | Trả lúc 21:00, hẹn 14:00 → 7h × 20k = 140.000đ |
| > 8 giờ | + 1 ngày thuê | Trả lúc 23:00, hẹn 14:00 → + TongTienThue |

**Ràng buộc:** Phí quá hạn tính **TỰ ĐỘNG**; chỉ Quản lý mới override; bắt buộc ghi lý do.

## BR-03: Chính Sách Phí Đền Bù Hư Hỏng

| Mức độ | Loại hư hỏng | Mức đền bù tham khảo |
|--------|-------------|----------------------|
| **Nhẹ** | Bẩn, cần giặt thêm | 20.000 – 50.000đ |
| **Trung bình** | Rách nhỏ, đứt chỉ, mất ghim/quạt | 50.000 – 200.000đ |
| **Nặng** | Rách lớn, mất trâm/ngọc bội | 200.000đ – giá trị thực tế |
| **Mất toàn bộ** | Mất cả bộ hoặc phụ kiện không thu hồi | = `giaTriDenBu` trong hệ thống |

**Ràng buộc:** Chỉ Thủ kho (A2) nhập mức đền bù; Quản lý thiết lập khung giá tham chiếu; Lễ tân chỉ hiển thị kết quả.

## BR-04: Công Thức Tất Toán Cuối Cùng

```
TatToan = TongTienThue + PhiQuaHan + PhiDenBu - TienCoc

Nếu TatToan > 0 → Khách thanh toán thêm TatToan
Nếu TatToan < 0 → Cửa hàng hoàn |TatToan| cho khách
Nếu TatToan = 0 → Giao dịch cân bằng; hoàn CCCD/giấy tờ
```

**Preconditions bắt buộc trước khi tất toán:**
1. ✅ Checklist UC-41 đã tick đủ tất cả trang phục + phụ kiện
2. ✅ Thủ kho đã xác nhận phí đền bù hoặc "Không hư hỏng" (UC-53)
3. ✅ Phí quá hạn đã được hệ thống tính tự động (UC-44)

## BR-05: Quy Tắc Phụ Kiện

| Khía cạnh | Quy tắc | Xử lý hệ thống |
|-----------|---------|----------------|
| Giá trên hóa đơn | **0đ — không hiển thị** | UC-35 không tính phụ kiện vào TongTienThue |
| Ghi nhận khi cho thuê | **Bắt buộc liệt kê** | UC-33: Lễ tân chọn checklist; lưu ChiTietPhuKien |
| Đối chiếu khi trả | **Bắt buộc kiểm tra** | UC-41: Tick từng món |
| Mất/hư hỏng phụ kiện | **Áp dụng BR-03** | Thủ kho nhập; hệ thống cộng vào UC-44 |

## BR-06: Quy Tắc Bảo Mật Tài Khoản

- Mật khẩu: BCrypt, cost ≥ 12; không lưu plaintext
- JWT Token: Hết hạn 30 phút idle; không lưu server-side Session
- Khóa tài khoản: 5 lần sai → khóa 15 phút
- Không được trùng 3 mật khẩu gần nhất khi đổi mật khẩu

## BR-07: Quy Tắc Soft-Delete

**Không bao giờ xóa vật lý** các bản ghi đã có Foreign Key tham chiếu. Áp dụng:
- `MauTrangPhuc.dangHoatDong = false`
- `NguoiDung.dangHoatDong = false`
- `PhuKien.dangHoatDong = false`

## BR-08: Concurrency — Giữ Chỗ Trang Phục

- Trang phục bị lock khi **chốt phiếu** (UC-36), không phải khi xem/chọn
- Sử dụng `SELECT FOR UPDATE` trong Transaction
- First-come-first-served theo thứ tự Database Transaction commit

---

# PHẦN X: YÊU CẦU PHI CHỨC NĂNG (Non-Functional Requirements)

## 10.1 Hiệu Năng (Performance)

| Tiêu chí | Yêu cầu định lượng | Cơ chế đảm bảo |
|---------|-------------------|----------------|
| Response Time tra cứu | < 500ms với bảng ≤ 100.000 bản ghi | Index trên `maTrangPhuc`, `soDienThoai`, `trangThai` |
| Response Time tạo phiếu | < 2 giây (bao gồm ACID Transaction) | Connection pooling; async I/O; Row-level Lock |
| Thông lượng đồng thời | ≥ 30 giao dịch đồng thời không deadlock | Pessimistic Lock có timeout; Retry logic |
| Dashboard load | < 3 giây với dữ liệu 12 tháng | Aggregate query pre-computed; View đã có INDEX |

## 10.2 Bảo Mật (Security)

| Tiêu chí | Yêu cầu |
|---------|---------|
| **Authentication** | JWT HS256; hết hạn 30 phút idle; không lưu server-side Session |
| **Authorization** | RBAC kiểm tra tại Server-side (không chỉ UI); HTTP 403 khi vi phạm |
| **Password hashing** | BCrypt cost ≥ 12; không so sánh plaintext |
| **SQL Injection** | 100% Parameterized Queries / Prepared Statements |
| **Dữ liệu nhạy cảm** | `soCCCD` mã hóa AES-256 trước khi lưu DB |
| **Audit Trail** | Ghi đầy đủ: ai, làm gì, lúc nào, dữ liệu cũ → mới cho mọi thao tác nhạy cảm |
| **Rate Limiting** | Giới hạn 10 request/phút/IP cho endpoint đăng nhập (chống brute-force) |

## 10.3 Toàn Vẹn Dữ Liệu (Data Integrity)

| Tiêu chí | Yêu cầu |
|---------|---------|
| **ACID Transaction** | Mọi nghiệp vụ phức tạp (lập phiếu, tất toán) gói trong 1 Transaction; Rollback tự động khi exception |
| **Snapshot giá** | `giaThueThoiDiem` và `giaTriDenBuThoiDiem` bất biến sau checkout — thay đổi giá gốc không ảnh hưởng hóa đơn cũ |
| **Immutable Records** | `LichSuThanhToan`, `LichSuBaoTri` chỉ INSERT; không UPDATE/DELETE |
| **Foreign Key** | Tất cả FK được enforce ở tầng Database |
| **FSM Integrity** | Chuyển trạng thái phải qua validation; forbidden transitions được chặn ở Service layer |

## 10.4 Tính Khả Dụng (Usability)

| Tiêu chí | Yêu cầu |
|---------|---------|
| **Ngôn ngữ** | 100% tiếng Việt trên giao diện |
| **Thông báo lỗi** | Mô tả rõ vấn đề + hướng dẫn khắc phục; không mang hàm ý trách móc |
| **Barcode** | Tương thích thiết bị quét barcode USB chuẩn HID |
| **Đào tạo** | Nhân viên mới làm quen trong < 30 phút |
| **Concurrency UI** | Giao diện hiển thị cảnh báo real-time nếu trang phục vừa bị chọn bởi lễ tân khác |

## 10.5 Độ Tin Cậy (Reliability)

| Tiêu chí | Yêu cầu |
|---------|---------|
| **Backup** | Tự động backup mỗi ngày lúc 22:00; giữ 30 bản gần nhất |
| **Phục hồi** | Khôi phục dữ liệu từ backup < 15 phút |
| **Uptime** | ≥ 99% trong giờ kinh doanh (08:00 – 20:00) |
| **Transaction Rollback** | Bất kỳ lỗi nào trong quá trình checkout/tất toán → Rollback toàn bộ; không để dữ liệu không nhất quán |

## 10.6 Khả Năng Bảo Trì (Maintainability)

| Tiêu chí | Yêu cầu |
|---------|---------|
| **Tham số hóa** | Tất cả tham số tài chính (tỉ lệ cọc, phí phạt, grace period) lưu trong `CauHinhGia`; Quản lý cập nhật qua UI không cần can thiệp code |
| **Soft Delete** | Không xóa vật lý bất kỳ bản ghi nào có FK |
| **Kiến trúc phân lớp** | Controller → Service → Repository → Database; không gọi DB trực tiếp từ Controller |
| **Audit Log** | Mọi thay đổi quan trọng đều được ghi nhận với timestamp và actor |

---

# PHỤ LỤC: SCRIPT KHỞI TẠO CƠ SỞ DỮ LIỆU (PostgreSQL)

```sql
-- =====================================================
-- INIT.SQL — Hệ thống Quản lý Cửa hàng Cho thuê Cổ phục Huế
-- Database: PostgreSQL 14+  |  Version: 3.0 (Merged)
-- =====================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ENUMS
CREATE TYPE vai_tro_enum AS ENUM ('LE_TAN', 'THU_KHO', 'QUAN_LY');
CREATE TYPE trang_thai_trang_phuc AS ENUM 
    ('SAN_SANG', 'DANG_THUE', 'CHO_KIEM_DINH', 'DANG_GIAT', 'DANG_SUA', 'HU_HONG');
CREATE TYPE trang_thai_phieu AS ENUM ('DANG_THUE', 'CHO_KIEM_DINH', 'HOAN_TAT', 'QUA_HAN');
CREATE TYPE loai_the_chap AS ENUM ('TIEN_MAT', 'CCCD_HO_CHIEU', 'KHAC');
CREATE TYPE hang_thanh_vien AS ENUM ('VANG_LAI', 'THAN_THIET', 'VIP');
CREATE TYPE loai_giao_dich AS ENUM ('THU', 'CHI');
CREATE TYPE phuong_thuc_tt AS ENUM ('TIEN_MAT', 'CHUYEN_KHOAN');

-- 1. VaiTro
CREATE TABLE VaiTro (
    maVaiTro SERIAL PRIMARY KEY,
    loaiVaiTro vai_tro_enum NOT NULL UNIQUE,
    moTa VARCHAR(500),
    quyen TEXT  -- JSON
);

-- 2. NguoiDung
CREATE TABLE NguoiDung (
    maNguoiDung VARCHAR(20) PRIMARY KEY,
    tenDangNhap VARCHAR(50) NOT NULL UNIQUE,
    matKhauHash VARCHAR(255) NOT NULL,
    hoTen VARCHAR(100) NOT NULL,
    maVaiTro INT NOT NULL REFERENCES VaiTro(maVaiTro),
    dangHoatDong BOOLEAN DEFAULT TRUE,
    failedAttempts INT DEFAULT 0,
    lockUntil TIMESTAMPTZ,
    ngayTao TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT chk_failed_attempts CHECK (failedAttempts >= 0)
);
CREATE INDEX idx_nd_tenDangNhap ON NguoiDung(tenDangNhap) WHERE dangHoatDong = TRUE;

-- 3. CauHinhGia (Append-only — mỗi lần thay đổi INSERT bản ghi mới)
CREATE TABLE CauHinhGia (
    maCauHinh SERIAL PRIMARY KEY,
    tiLeDatCoc_VangLai DECIMAL(5,2) DEFAULT 50.00,
    tiLeDatCoc_ThanThiet DECIMAL(5,2) DEFAULT 30.00,
    tiLeDatCoc_VIP DECIMAL(5,2) DEFAULT 0.00,
    phutGracePeriod INT DEFAULT 30,
    phiGio_Muc1 DECIMAL(10,2) DEFAULT 15000,
    nguongGio_Muc2 INT DEFAULT 4,
    phiGio_Muc2 DECIMAL(10,2) DEFAULT 20000,
    nguongGio_TinhNgay INT DEFAULT 8,
    isActive BOOLEAN DEFAULT TRUE,
    ngayCapNhat TIMESTAMPTZ DEFAULT NOW(),
    maNguoiCapNhat VARCHAR(20) REFERENCES NguoiDung(maNguoiDung)
);

-- 4. MauTrangPhuc
CREATE TABLE MauTrangPhuc (
    maMauTrangPhuc SERIAL PRIMARY KEY,
    tenMau VARCHAR(100) NOT NULL,
    loaiTrangPhuc VARCHAR(50),
    moTa TEXT,
    urlHinhAnhMau VARCHAR(500),
    giaThueMacDinh DECIMAL(10,2) NOT NULL CHECK (giaThueMacDinh > 0),
    giaTriDenBu DECIMAL(10,2) NOT NULL CHECK (giaTriDenBu > 0),
    dangHoatDong BOOLEAN DEFAULT TRUE,
    ngayTao TIMESTAMPTZ DEFAULT NOW(),
    ngayCapNhat TIMESTAMPTZ DEFAULT NOW(),
    maNguoiCapNhat VARCHAR(20) REFERENCES NguoiDung(maNguoiDung)
);

-- 5. TrangPhuc (Barcode = maTrangPhuc)
CREATE TABLE TrangPhuc (
    maTrangPhuc VARCHAR(50) PRIMARY KEY,
    maMauTrangPhuc INT NOT NULL REFERENCES MauTrangPhuc(maMauTrangPhuc),
    kichCo VARCHAR(20) CHECK (kichCo IN ('S','M','L','XL','ONE-SIZE')),
    mauSac VARCHAR(50),
    trangThai trang_thai_trang_phuc NOT NULL DEFAULT 'SAN_SANG',
    ngayCapNhatTrangThai TIMESTAMPTZ DEFAULT NOW(),
    maNguoiCapNhatTrangThai VARCHAR(20) REFERENCES NguoiDung(maNguoiDung),
    ngayTao TIMESTAMPTZ DEFAULT NOW(),
    ngayCapNhat TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_tp_trangThai ON TrangPhuc(trangThai);
CREATE INDEX idx_tp_sanSang ON TrangPhuc(maMauTrangPhuc) WHERE trangThai = 'SAN_SANG';

-- 6. PhuKien
CREATE TABLE PhuKien (
    maPhuKien SERIAL PRIMARY KEY,
    tenPhuKien VARCHAR(100) NOT NULL,
    giaTriDenBu DECIMAL(10,2) NOT NULL DEFAULT 0,
    soLuongTonKho INT NOT NULL DEFAULT 0 CHECK (soLuongTonKho >= 0),
    dangHoatDong BOOLEAN DEFAULT TRUE
);

-- 7. LichSuBaoTri
CREATE TABLE LichSuBaoTri (
    maLichSuBaoTri SERIAL PRIMARY KEY,
    maTrangPhuc VARCHAR(50) NOT NULL REFERENCES TrangPhuc(maTrangPhuc),
    ngayBaoTri TIMESTAMPTZ,
    loaiLoi VARCHAR(100),
    chiPhiBaoTri DECIMAL(10,2) DEFAULT 0,
    ngayHoanTraDuKien TIMESTAMPTZ,
    ngayHoanTraThucTe TIMESTAMPTZ,
    maNhanVienGhiNhan VARCHAR(20) REFERENCES NguoiDung(maNguoiDung),
    moTaChiTiet TEXT,
    ngayTao TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_lsbt_maTrangPhuc ON LichSuBaoTri(maTrangPhuc);

-- 8. KhachHang
CREATE TABLE KhachHang (
    maKhachHang SERIAL PRIMARY KEY,
    hoTen VARCHAR(100) NOT NULL,
    soDienThoai VARCHAR(20) NOT NULL UNIQUE,
    soCCCD TEXT,  -- Mã hóa AES-256 ở tầng Application
    hangThanhVien hang_thanh_vien NOT NULL DEFAULT 'VANG_LAI',
    soLanThue INT NOT NULL DEFAULT 0,
    isBlacklisted BOOLEAN NOT NULL DEFAULT FALSE,
    blacklistLyDo TEXT,
    diaChi TEXT,
    email VARCHAR(100),
    ngayTao TIMESTAMPTZ DEFAULT NOW(),
    ngayCapNhat TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT chk_blacklist_lydo CHECK (
        isBlacklisted = FALSE OR blacklistLyDo IS NOT NULL
    )
);
CREATE INDEX idx_kh_soDienThoai ON KhachHang(soDienThoai);
CREATE INDEX idx_kh_blacklist ON KhachHang(isBlacklisted) WHERE isBlacklisted = TRUE;

-- 9. PhieuThue
CREATE TABLE PhieuThue (
    maPhieuThue VARCHAR(50) PRIMARY KEY,
    maKhachHang INT NOT NULL REFERENCES KhachHang(maKhachHang),
    maNhanVienChoThue VARCHAR(20) NOT NULL REFERENCES NguoiDung(maNguoiDung),
    ngayChoThue TIMESTAMPTZ DEFAULT NOW(),
    hanTraDuKien TIMESTAMPTZ NOT NULL,
    ngayTraThucTe TIMESTAMPTZ,
    soTienCocBanDau DECIMAL(12,2) DEFAULT 0,
    tongTienThue DECIMAL(12,2) DEFAULT 0,
    phiQuaHan DECIMAL(12,2) DEFAULT 0,
    phiHuHong DECIMAL(12,2) DEFAULT 0,
    tongThanhToan DECIMAL(12,2) DEFAULT 0,
    soTienHoanLai DECIMAL(12,2) DEFAULT 0,
    trangThai trang_thai_phieu NOT NULL DEFAULT 'DANG_THUE',
    ghiChu TEXT,
    ngayTao TIMESTAMPTZ DEFAULT NOW(),
    ngayCapNhat TIMESTAMPTZ DEFAULT NOW(),
    maNhanVienXuLyTraCuoi VARCHAR(20) REFERENCES NguoiDung(maNguoiDung),
    CONSTRAINT chk_hanTra CHECK (hanTraDuKien > ngayChoThue)
);
CREATE INDEX idx_pt_trangThai ON PhieuThue(trangThai);
CREATE INDEX idx_pt_quaHan ON PhieuThue(hanTraDuKien) WHERE trangThai = 'DANG_THUE';

-- 10. ChiTietPhieuThue
CREATE TABLE ChiTietPhieuThue (
    maChiTiet SERIAL PRIMARY KEY,
    maPhieuThue VARCHAR(50) NOT NULL REFERENCES PhieuThue(maPhieuThue),
    maTrangPhuc VARCHAR(50) NOT NULL REFERENCES TrangPhuc(maTrangPhuc),
    giaThueThoiDiem DECIMAL(10,2) NOT NULL,      -- Snapshot tại thời điểm thuê
    giaTriDenBuThoiDiem DECIMAL(10,2) NOT NULL,  -- Snapshot tại thời điểm thuê
    phiHuHongThucTe DECIMAL(10,2) DEFAULT 0,
    ghiChuTinhTrangTruoc TEXT,  -- NULL = bình thường
    ghiChuTinhTrangTra TEXT,
    daTra BOOLEAN DEFAULT FALSE,
    ngayTra TIMESTAMPTZ,
    maNhanVienXacNhanTra VARCHAR(20) REFERENCES NguoiDung(maNguoiDung)
);
CREATE INDEX idx_ctpt_phieuThue ON ChiTietPhieuThue(maPhieuThue);

-- 11. ChiTietPhuKien
CREATE TABLE ChiTietPhuKien (
    maChiTietPhuKien SERIAL PRIMARY KEY,
    maChiTiet INT NOT NULL REFERENCES ChiTietPhieuThue(maChiTiet),
    maPhuKien INT NOT NULL REFERENCES PhuKien(maPhuKien),
    soLuong INT NOT NULL DEFAULT 1 CHECK (soLuong > 0),
    tinhTrangTra VARCHAR(100),
    daHoan BOOLEAN DEFAULT FALSE
);

-- 12. TheChap (1-1 với PhieuThue)
CREATE TABLE TheChap (
    maTheChap SERIAL PRIMARY KEY,
    maPhieuThue VARCHAR(50) NOT NULL UNIQUE REFERENCES PhieuThue(maPhieuThue),
    loai loai_the_chap NOT NULL,
    soTienMat DECIMAL(12,2) DEFAULT 0,
    soCCCD_HoChieu VARCHAR(50),
    urlAnhTheChap VARCHAR(500),
    maNhanVienNhanThe VARCHAR(20) REFERENCES NguoiDung(maNguoiDung),
    ngayNhanThe TIMESTAMPTZ DEFAULT NOW(),
    ghiChuTinhTrang TEXT,
    daHoanCoc BOOLEAN DEFAULT FALSE,
    maNhanVienHoanCoc VARCHAR(20) REFERENCES NguoiDung(maNguoiDung),
    ngayHoanCoc TIMESTAMPTZ
);

-- 13. LichSuThanhToan (Immutable — chỉ INSERT)
CREATE TABLE LichSuThanhToan (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    maPhieuThue VARCHAR(50) NOT NULL REFERENCES PhieuThue(maPhieuThue),
    maNguoiDung VARCHAR(20) NOT NULL REFERENCES NguoiDung(maNguoiDung),
    loaiGiaoDich loai_giao_dich NOT NULL,
    phuongThuc phuong_thuc_tt NOT NULL,
    soTien DECIMAL(12,2) NOT NULL CHECK (soTien > 0),
    ghiChu TEXT,
    thoiGian TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_lst_phieuThue ON LichSuThanhToan(maPhieuThue);
CREATE INDEX idx_lst_thoiGian ON LichSuThanhToan(DATE(thoiGian));

-- VIEW: Chốt ca (UC-66)
CREATE VIEW v_doi_soat_ngay AS
SELECT
    DATE(thoiGian) AS ngay,
    loaiGiaoDich,
    phuongThuc,
    COUNT(*) AS soGiaoDich,
    SUM(soTien) AS tongSoTien
FROM LichSuThanhToan
GROUP BY DATE(thoiGian), loaiGiaoDich, phuongThuc
ORDER BY ngay DESC;

-- VIEW: Phiếu thuê quá hạn (UC-65)
CREATE VIEW v_phieu_qua_han AS
SELECT
    p.maPhieuThue,
    p.hanTraDuKien,
    EXTRACT(EPOCH FROM (NOW() - p.hanTraDuKien)) / 3600 AS gioQuaHan,
    k.hoTen AS khachHang,
    k.soDienThoai
FROM PhieuThue p
JOIN KhachHang k ON p.maKhachHang = k.maKhachHang
WHERE p.trangThai = 'DANG_THUE'
  AND p.hanTraDuKien < NOW()
ORDER BY gioQuaHan DESC;

-- DỮ LIỆU KHỞI TẠO
INSERT INTO VaiTro (loaiVaiTro, moTa) VALUES
    ('LE_TAN', 'Nhân viên tiếp đón, lập phiếu thuê và nhận trả đồ'),
    ('THU_KHO', 'Nhân viên kiểm định và quản lý kho trang phục'),
    ('QUAN_LY', 'Quản lý cửa hàng, toàn quyền hệ thống');

-- Tài khoản admin mặc định (mật khẩu: Admin@2024! — PHẢI đổi ngay)
INSERT INTO NguoiDung (maNguoiDung, tenDangNhap, matKhauHash, hoTen, maVaiTro)
VALUES ('QL001', 'admin', '$2a$12$...BCryptHash...', 'Quản lý Hệ thống',
        (SELECT maVaiTro FROM VaiTro WHERE loaiVaiTro = 'QUAN_LY'));

-- Cấu hình mặc định
INSERT INTO CauHinhGia (maNguoiCapNhat)
VALUES ('QL001');

-- Dữ liệu mẫu
INSERT INTO MauTrangPhuc (tenMau, loaiTrangPhuc, giaThueMacDinh, giaTriDenBu, maNguoiCapNhat) VALUES
    ('Nhật Bình Lam', 'NHAT_BINH', 250000, 1500000, 'QL001'),
    ('Áo Tấc Xanh', 'AO_TAC', 200000, 1200000, 'QL001'),
    ('Áo Ngũ Thân Đỏ', 'NGU_THAN', 180000, 1000000, 'QL001');

INSERT INTO PhuKien (tenPhuKien, giaTriDenBu, soLuongTonKho) VALUES
    ('Mấn Phượng', 200000, 20),
    ('Quạt Lụa', 150000, 15),
    ('Trâm Ngọc', 250000, 10),
    ('Ngọc Bội', 300000, 8);
```

---

*Tài liệu này được biên soạn tuân theo Giáo trình Kỹ thuật Phần mềm và chuẩn IEEE 830 cho Đặc tả Yêu cầu Phần mềm. Mọi quyết định thiết kế đều được ghi lại trong phần Nhật ký Quyết định Hợp nhất ở đầu tài liệu.*
