# SƠ ĐỒ TUẦN TỰ (SEQUENCE DIAGRAM)

## Bảng Phạm vi Biểu đồ

| Stt | Use Case                             | Độ phức tạp | Trạng thái |
| :-- | :----------------------------------- | :---------: | :--------- |
| 1   | UC-01: Đăng nhập & Phát hành JWT     |  🟡 Trung   | ✅ Có      |
| 2   | UC-10: Lập phiếu thuê (POS Checkout) |   🔴 Cao    | ✅ Có      |
| 3   | UC-12: Nhận trả & Tất toán           |   🔴 Cao    | ✅ Có      |
| 4   | UC-15: Hoàn tất bảo trì (Kanban)     |  🟡 Trung   | ✅ Có      |
| 5   | UC-17: Ghi nhận bảo trì hư hỏng      |  🟡 Trung   | ✅ Có      |

> **Nguyên tắc thiết kế:** Sequence Diagram tập trung vào các luồng có **rủi ro tranh chấp dữ liệu (Race Condition)**, **ACID Transaction phức tạp**, và **cross-cutting concerns (JWT, Locking)**. Các luồng CRUD đơn giản không được vẽ riêng vì không thêm giá trị kiến trúc.

### BẢNG GIẢ ĐỊNH KỸ THUẬT (STEP 5 ASSUMPTIONS)

| ID        | Giả định Kỹ thuật (Technical Assumptions) cho Sequence Diagram                                                                                                                                                                          |
| :-------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **SA-01** | **Kiến trúc Layered:** Hệ thống tuân thủ mô hình 4-tier chuẩn: `Client (UI)` -> `Controller (API)` -> `Service (Business Logic)` -> `Repository (DAO/ORM)` -> `Database`.                                                               |
| **SA-02** | **Bảo mật chéo (Cross-cutting):** Lớp Security (JWT Filter) được ngầm định đặt trước `Controller`. Các requests tới Controller đều giả định đã có Token hợp lệ.                                                                         |
| **SA-03** | **Khóa bi quan — Cổ phục (Barcode):** `SELECT ... FOR UPDATE` trên `TRANG_PHUC_VAT_LY` ngăn 2 Lễ tân checkout cùng 1 mã barcode.                                                                                                        |
| **SA-04** | **Tính toàn vẹn (ACID):** Lớp `Service` chịu trách nhiệm mở (BEGIN) và đóng (COMMIT/ROLLBACK) Database Transaction.                                                                                                                     |
| **SA-05** | **Khóa bi quan — Phụ kiện (Quantity):** `SELECT ... FOR UPDATE` trên `PHU_KIEN` ngăn 2 Lễ tân đồng thời giảm `so_luong_ton` dưới 0. Áp dụng trong cùng Transaction với SA-03. DB-level `CHECK (so_luong_ton >= 0)` là safety net thứ 2. |

---

## 1. SƠ ĐỒ TUẦN TỰ: LẬP PHIẾU THUÊ (UC-10: POS CHECKOUT)

**Ngữ cảnh:** Lễ tân đã quét xong giỏ hàng, thu tiền cọc và bấm "Thanh toán & Tạo đơn". Luồng này minh họa cách hệ thống khóa vật phẩm và Snapshot giá trị tài sản.

```mermaid
sequenceDiagram
    autonumber
    actor UI as Lễ tân (Client POS)
    participant C as PosController
    participant S as OrderService
    participant IR as InventoryRepo
    participant OR as OrderRepo
    participant DB as PostgreSQL

    UI->>C: POST /api/orders/checkout (cartItems, customerId)
    activate C
    C->>S: createRentalOrder(checkoutRequestDto)
    activate S

    %% [FIX 1 - CRITICAL] Bắt đầu Transaction TRƯỚC KHI thực hiện khóa (Locking)
    S->>DB: BEGIN TRANSACTION
    activate DB

    %% [SA-03] Khóa Bi quan — Cổ phục Barcode
    S->>IR: lockAndCheckAvailability(barcodeItems)
    activate IR
    IR->>DB: SELECT trang_thai FROM TRANG_PHUC_VAT_LY WHERE barcode_id IN (...) FOR UPDATE
    note right of DB: Pessimistic Lock:<br/>Bây giờ Lock đã an toàn vì<br/>nằm TRONG Transaction.
    DB-->>IR: Trả về trạng thái hiện tại
    IR-->>S: Map<String, ItemState>
    deactivate IR

    %% [SA-05] Khóa Bi quan — Phụ kiện Số lượng
    S->>IR: lockAndCheckAccessoryStock(accessoryItems)
    activate IR
    IR->>DB: SELECT id, so_luong_ton FROM PHU_KIEN WHERE id IN (...) FOR UPDATE
    DB-->>IR: Map<UUID, Integer> (tồn kho thực tế)
    IR-->>S: AccessoryStockMap
    deactivate IR

    %% KHỐI ALT 1: KIỂM TRA LOGIC NGHIỆP VỤ (INVENTORY)
    alt Có barcode != IN_STORE HOẶC so_luong_ton < so_luong_yeu_cau
        S->>DB: ROLLBACK TRANSACTION
        note right of DB: Phải Rollback để nhả Lock<br/>nếu tồn kho không đủ
        S-->>C: throw InventoryConflictException("Không đủ số lượng")
        C-->>UI: 409 Conflict (Cảnh báo UI chi tiết)
        
    else Tất cả hợp lệ (IN_STORE & đủ tồn kho)
        S->>S: Calculate Total (Thuê, Cọc) & Snapshot Data

        %% KHỐI ALT 2: XỬ LÝ GHI DATABASE & BẮT LỖI (TRY-CATCH)
        alt Gặp lỗi Exception khi ghi DB (Duplicate, Timeout, Constraint)
            %% Mô phỏng nhánh lỗi (Catch block)
            S->>DB: ROLLBACK TRANSACTION
            S-->>C: throw DatabaseTransactionException
            C-->>UI: 500 Internal Server Error (Đơn hàng không được tạo - thử lại)
            
        else Mọi bước INSERT/UPDATE đều chạy thành công (Happy Path)
            
            %% Lưu thông tin cha
            S->>OR: insertOrder(OrderEntity)
            activate OR
            OR->>DB: INSERT INTO PHIEU_THUE (id, khach_hang, tong_tien_coc...)
            DB-->>OR: success
            OR-->>S: orderId
            deactivate OR

            %% Lưu thông tin con (Snapshot giá)
            S->>OR: insertOrderDetails(List<OrderDetailEntity>)
            activate OR
            OR->>DB: INSERT INTO CHI_TIET_PHIEU_THUE (phieu_id, barcode, gia_snapshot...)
            DB-->>OR: success
            OR-->>S: success
            deactivate OR

            %% Cập nhật trạng thái máy trạng thái (State Machine)
            S->>IR: updateItemStatuses(barcodeItems, 'RENTED')
            activate IR
            IR->>DB: UPDATE TRANG_PHUC_VAT_LY SET trang_thai = 'RENTED'
            DB-->>IR: success
            IR-->>S: success
            deactivate IR

            %% Trừ tồn kho Phụ kiện
            S->>IR: decrementAccessoryStock(accessoryItems)
            activate IR
            IR->>DB: UPDATE PHU_KIEN SET so_luong_ton = so_luong_ton - ? WHERE id = ?
            DB-->>IR: success
            IR-->>S: success
            deactivate IR

            %% Lưu Chi tiết Phụ kiện
            S->>OR: insertAccessoryOrderDetails(List<AccessoryDetailEntity>)
            activate OR
            OR->>DB: INSERT INTO CHI_TIET_PHU_KIEN_PHIEU_THUE (phieu_id, phu_kien_id, so_luong...)
            DB-->>OR: success
            OR-->>S: success
            deactivate OR

            %% Ghi nhận giao dịch Thu cọc vào sổ cái bất biến
            S->>OR: insertPaymentRecord(PaymentEntity)
            activate OR
            OR->>DB: INSERT INTO LICH_SU_THANH_TOAN (...)
            DB-->>OR: success
            OR-->>S: paymentId
            deactivate OR

            %% [FIX 2 - Luồng Thành Công Mới Đi Đến Đây]
            S->>DB: COMMIT TRANSACTION
            deactivate DB
            
            S-->>C: OrderResponseDTO (thành công)
            C-->>UI: 200 OK (Kích hoạt máy in biên lai nhiệt)
        end
    end
    deactivate S
    deactivate C
```

---

## 2. SƠ ĐỒ TUẦN TỰ: NHẬN TRẢ ĐỒ & THANH TOÁN (UC-12: CHECK-IN)

**Ngữ cảnh:** Khách mang đồ đến trả. Lễ tân check-list tình trạng, ghi nhận hư hỏng/trễ hạn (nếu có), hệ thống tự động bù trừ công nợ và tất toán tiền cọc.

```mermaid
sequenceDiagram
    autonumber
    actor UI as Lễ tân (Client POS)
    participant C as ReturnController
    participant S as ReturnService
    participant Calc as CalculationEngine
    participant OR as OrderRepo
    participant IR as InventoryRepo
    participant DB as PostgreSQL

    UI->>C: POST /api/returns/settle (orderId, returnChecklist)
    note right of UI: returnChecklist chứa:<br/>[{barcode: 'NBL-01', state: 'DAMAGED', fee: 200000}, ...]
    activate C
    C->>S: processReturn(returnRequestDto)
    activate S

    %% Load dữ liệu đơn cũ
    S->>OR: findOrderWithDetails(orderId)
    activate OR
    OR->>DB: SELECT * FROM PHIEU_THUE p JOIN CHI_TIET_PHIEU_THUE c ...
    DB-->>OR: result set
    OR-->>S: OrderAggregateRoot
    deactivate OR

    %% Động cơ tính toán độc lập
    S->>Calc: calculateSettlement(OrderAggregateRoot, returnChecklist)
    activate Calc
    Calc->>Calc: Tính phí quá hạn (dựa trên giờ trả thực tế vs dự kiến)
    Calc->>Calc: Cộng dồn phí đền bù hư hỏng/mất mát (từ checklist)
    Calc->>Calc: Tiền tất toán = Cọc - (Thuê + Phạt)
    Calc-->>S: SettlementResult (Số tiền hoàn lại hoặc thu thêm)
    deactivate Calc

    %% Bắt đầu Transaction
    S->>DB: BEGIN TRANSACTION
    activate DB

    %% Cập nhật bảng Chi Tiết (Từng món đồ)
    S->>OR: updateReturnDetails(returnChecklist)
    activate OR
    OR->>DB: UPDATE CHI_TIET_PHIEU_THUE SET tinh_trang_tra=?, phi_den_bu=?
    DB-->>OR: success
    OR-->>S: success
    deactivate OR

    %% [FIX CRITICAL] Cập nhật trả phụ kiện về kho
    S->>OR: updateAccessoryReturnDetails(orderId, phuKienChecklist)
    activate OR
    OR->>DB: UPDATE CHI_TIET_PHU_KIEN_PHIEU_THUE\nSET sl_tra_bt=?, sl_tra_hu_hong=?, sl_mat=?,\nphi_den_bu_hu_hong=?, phi_den_bu_mat=?\nWHERE phieu_thue_id=? AND phu_kien_id=?
    DB-->>OR: success
    OR-->>S: success
    deactivate OR

    %% [FIX CRITICAL] Hoàn trả tồn kho phụ kiện (chỉ phần trả được)
    S->>IR: restockAccessories(orderId, phuKienChecklist)
    activate IR
    IR->>DB: UPDATE PHU_KIEN\nSET so_luong_ton = so_luong_ton + (sl_tra_bt + sl_tra_hu_hong)\nWHERE id = ?
    note right of DB: sl_mat KHÔNG được cộng lại.\nPhuKien mất = tổn thất vĩnh viễn.\nVersion++ cho Optimistic Lock.
    DB-->>IR: success
    IR-->>S: success
    deactivate IR

    %% Cập nhật trạng thái bảng Cha (Đóng đơn)
    S->>OR: markOrderCompleted(orderId, SettlementResult.totals)
    activate OR
    OR->>DB: UPDATE PHIEU_THUE SET trang_thai='COMPLETED', tong_phi_phat=...
    DB-->>OR: success
    OR-->>S: success
    deactivate OR

    %% [FIX] Ghi nhận giao dịch hoàn/thu thêm tiền
    S->>OR: insertSettlementPaymentRecord(SettlementResult)
    activate OR
    OR->>DB: INSERT INTO LICH_SU_THANH_TOAN\n(id, phieu_thue_id, nhan_vien_id,\nloai_giao_dich = CASE WHEN soTienConLai > 0 THEN 'CHI' ELSE 'THU' END,\nphuong_thuc=?, so_tien=ABS(soTienConLai), thoi_gian=NOW())
    DB-->>OR: success
    OR-->>S: success
    deactivate OR

    %% Xử lý State Machine cho Kho
    S->>IR: updateItemInventoryState(returnChecklist)
    activate IR
    loop Mỗi Item trong Checklist
        alt state == 'LOST'
            IR->>DB: UPDATE TRANG_PHUC_VAT_LY SET trang_thai='DAMAGED'
        else state == 'NORMAL' hoặc 'DAMAGED'
            IR->>DB: UPDATE TRANG_PHUC_VAT_LY SET trang_thai='AWAITING_INSPECTION'
        end
    end
    DB-->>IR: success
    IR-->>S: success
    deactivate IR

    %% Kết thúc Transaction
    S->>DB: COMMIT TRANSACTION
    deactivate DB

    S-->>C: ReturnResponseDTO (chứa số tiền cần thao tác vật lý)
    deactivate S

    alt Tiền tất toán > 0
        C-->>UI: 200 OK (Lệnh Lễ tân: Trả lại tiền thừa cho khách)
    else Tiền tất toán < 0
        C-->>UI: 200 OK (Lệnh Lễ tân: Yêu cầu khách đóng thêm tiền)
    else Tiền tất toán == 0
        C-->>UI: 200 OK (Hoàn tất vừa vặn)
    end
    deactivate C
```

---

## 3. SƠ ĐỒ TUẦN TỰ: KANBAN KHO — HOÀN TẤT BẢO TRÌ (UC-15)

**Ngữ cảnh:** Thủ kho kéo thẻ vật phẩm từ cột `WASHING` hoặc `UNDER_REPAIR` sang `IN_STORE` trên giao diện Kanban. Luồng này minh họa cơ chế tự động đóng bản ghi `LICH_SU_BAO_TRI` — **[BS-3 Fix]**: nếu bỏ sót bước này, `ngay_hoan_tat` sẽ mãi là `NULL`, dữ liệu báo cáo chi phí bảo trì sẽ sai.

```mermaid
sequenceDiagram
    autonumber
    actor WH as Thủ kho (Kanban UI)
    participant C as WarehouseController
    participant S as WarehouseService
    participant MR as MaintenanceRepo
    participant IR as InventoryRepo
    participant DB as PostgreSQL

    WH->>C: PATCH /api/inventory/{barcodeId}/state (targetState: 'IN_STORE')
    activate C
    note right of WH: Trigger từ Drag & Drop<br/>trên Kanban Board.
    C->>S: completeMaintenanceAndRestock(barcodeId, staffId)
    activate S

    %% Validate trạng thái hiện tại hợp lệ để chuyển về IN_STORE
    S->>IR: findItemState(barcodeId)
    activate IR
    IR->>DB: SELECT trang_thai FROM TRANG_PHUC_VAT_LY WHERE barcode_id = ?
    DB-->>IR: currentState
    IR-->>S: ItemState
    deactivate IR

    alt currentState KHÔNG thuộc [WASHING, UNDER_REPAIR, AWAITING_INSPECTION]
        S-->>C: throw InvalidStateTransitionException
        C-->>WH: 409 Conflict (Không thể chuyển từ trạng thái này về IN_STORE)
    else Hợp lệ — tiến hành
        S->>DB: BEGIN TRANSACTION
        activate DB

        %% [BS-3] Đóng bản ghi LICH_SU_BAO_TRI còn mở
        S->>MR: closeOpenMaintenanceRecord(barcodeId, staffId)
        activate MR
        MR->>DB: UPDATE LICH_SU_BAO_TRI SET ngay_hoan_tat = CURRENT_TIMESTAMP WHERE barcode_id = ? AND ngay_hoan_tat IS NULL
        note right of DB: Tìm bản ghi mở nhất<br/>(ngay_hoan_tat IS NULL).<br/>Stamp thời điểm hoàn tất thực tế.
        DB-->>MR: rowsAffected (0 hoặc 1)
        MR-->>S: MaintenanceRecordClosed
        deactivate MR

        %% Cập nhật State Machine vật phẩm
        S->>IR: updateItemState(barcodeId, 'IN_STORE')
        activate IR
        IR->>DB: UPDATE TRANG_PHUC_VAT_LY SET trang_thai = 'IN_STORE', ghi_chu_loi = NULL WHERE barcode_id = ?
        DB-->>IR: success
        IR-->>S: success
        deactivate IR

        S->>DB: COMMIT TRANSACTION
        deactivate DB

        S-->>C: RestockResponseDTO (barcodeId, newState: IN_STORE)
    end
    deactivate S

    C-->>WH: 200 OK (Thẻ Kanban tự động di chuyển sang cột SẴN SÀNG)
    note right of WH: Vật phẩm xuất hiện ngay<br/>trên màn hình POS của Lễ tân<br/>(Real-time hoặc polling 30s).
    deactivate C
```

> **Tech Lead Note — `rowsAffected == 0`:** Tình huống này xảy ra khi Thủ kho chuyển đồ về `IN_STORE` mà không thông qua luồng nhận trả chính thức (ví dụ: nhập kho tay). Hệ thống không nên rollback — hãy log một `WARN` để audit, nhưng vẫn commit việc cập nhật `trang_thai`. Không bao giờ để một inconsistency phía Inventory blocking operation kho.

---

## 4. SƠ ĐỒ TUẦN TỰ: ĐĂNG NHẬP & PHÁT HÀNH JWT (UC-01)

**Ngữ cảnh:** Bất kỳ nhân viên nào truy cập hệ thống lần đầu hoặc sau khi Session hết hạn. Luồng minh họa cơ chế xác thực BCrypt, kiểm tra tài khoản bị khóa, và phát hành JWT mang `userId` + `role`.

```mermaid
sequenceDiagram
    autonumber
    actor UI as Nhân viên (Client Browser)
    participant C as AuthController
    participant S as AuthService
    participant UR as UserRepo
    participant JWTUtil as JwtTokenUtil
    participant DB as PostgreSQL

    UI->>C: POST /api/auth/login (username, password)
    activate C
    C->>S: authenticate(loginRequestDto)
    activate S

    S->>UR: findByUsername(username)
    activate UR
    UR->>DB: SELECT * FROM NHAN_VIEN WHERE username = ? AND is_deleted = false
    DB-->>UR: NhanVienEntity | null
    UR-->>S: Optional<NhanVienEntity>
    deactivate UR

    alt User không tồn tại hoặc isActive = false
        S-->>C: throw UsernameNotFoundException / AccountDisabledException
        C-->>UI: 401/403 (Tài khoản không tồn tại hoặc bị vô hiệu hóa)
    else Tài khoản hợp lệ
        S->>S: checkLockoutStatus(user.failedAttempts, user.lockUntil)

        alt Đang trong thời gian khóa (failedAttempts >= 5)
            S-->>C: throw AccountLockedException
            C-->>UI: 423 Locked (Tài khoản tạm khóa đến [lockUntil])
        else Chưa bị khóa — verify BCrypt
            S->>S: BCrypt.verify(rawPassword, user.passwordHash)

            alt Mật khẩu sai
                S->>UR: incrementFailedAttempts(userId)
                activate UR
                UR->>DB: UPDATE NHAN_VIEN SET failed_attempts = failed_attempts + 1,\nlock_until = CASE WHEN failed_attempts+1 >= 5 THEN NOW() + INTERVAL '15 min' ELSE NULL END\nWHERE id = ?
                DB-->>UR: updatedFailedAttempts
                deactivate UR
                S-->>C: throw BadCredentialsException
                C-->>UI: 401 (Tài khoản hoặc mật khẩu không đúng)
            else Mật khẩu đúng
                S->>UR: resetFailedAttempts(userId)
                activate UR
                UR->>DB: UPDATE NHAN_VIEN SET failed_attempts = 0, lock_until = NULL WHERE id = ?
                DB-->>UR: success
                deactivate UR

                S->>JWTUtil: generateToken(userId, role)
                activate JWTUtil
                note right of JWTUtil: Claims: userId, role,\nissuedAt, expiredAt (30min)\nSigned: HS256
                JWTUtil-->>S: jwtToken
                deactivate JWTUtil

                S-->>C: AuthResponseDTO (token, role, hoTen)
            end
        end
    end
    deactivate S

    C-->>UI: 200 OK (AuthResponseDTO)
    note right of UI: Client lưu token vào localStorage.\nMọi request tiếp theo gắn:\nAuthorization: Bearer <token>
    deactivate C
```

> **Tech Lead Note — Stateless JWT:** `JwtFilter` chặn mọi request trước Controller, parse token, inject `SecurityContext`. Không lưu session server-side → scale ngang không cần sticky session.

---

## 5. SƠ ĐỒ TUẦN TỰ: GHI NHẬN BẢO TRÌ / HƯ HỎNG (UC-17)

**Ngữ cảnh:** Thủ kho đang kiểm định vật phẩm (từ UC-15), phát hiện hư hỏng cần sửa chữa. Luồng minh họa tạo bản ghi `LICH_SU_BAO_TRI` bất biến trong cùng Transaction với chuyển trạng thái `UNDER_REPAIR`.

```mermaid
sequenceDiagram
    autonumber
    actor WH as Thủ kho (Kanban UI)
    participant C as WarehouseController
    participant S as WarehouseService
    participant MR as MaintenanceRepo
    participant IR as InventoryRepo
    participant DB as PostgreSQL

    WH->>C: POST /api/maintenance/record\n(barcodeId, loaiLoi, moTa, chiPhiUocTinh, ngayDuKienHoanTat)
    activate C
    note right of WH: Trigger từ form "Ghi nhận hư hỏng"\ntrong màn hình Kiểm định Kanban.

    C->>S: createMaintenanceRecord(maintenanceRequestDto)
    activate S

    S->>IR: findItemState(barcodeId)
    activate IR
    IR->>DB: SELECT trang_thai FROM TRANG_PHUC_VAT_LY WHERE barcode_id = ?
    DB-->>IR: currentState
    IR-->>S: ItemState
    deactivate IR

    alt currentState != AWAITING_INSPECTION
        S-->>C: throw InvalidStateTransitionException\n("Chỉ CHO_KIEM_DINH mới được ghi bảo trì")
        C-->>WH: 409 Conflict
    else Hợp lệ — tiến hành
        S->>S: validate(ngayDuKienHoanTat > LocalDate.now())
        S->>S: validate(chiPhiUocTinh >= 0)

        S->>DB: BEGIN TRANSACTION
        activate DB

        S->>MR: insertMaintenanceRecord(MaintenanceEntity)
        activate MR
        MR->>DB: INSERT INTO LICH_SU_BAO_TRI\n(id, barcode_id, nhan_vien_id, loai_loi, mo_ta,\nchi_phi_uoc_tinh, ngay_ghi_nhan, ngay_du_kien_hoan_tat)\nVALUES (gen_uuid(), ?, ?, ?, ?, ?, NOW(), ?)
        note right of DB: IMMUTABLE record.\nKhông có UPDATE/DELETE endpoint.\nChỉ thêm ngay_hoan_tat khi\nhoàn tất bảo trì (BS-3 fix).
        DB-->>MR: maintenanceId
        MR-->>S: MaintenanceEntity
        deactivate MR

        S->>IR: updateItemState(barcodeId, UNDER_REPAIR)
        activate IR
        IR->>DB: UPDATE TRANG_PHUC_VAT_LY\nSET trang_thai = 'UNDER_REPAIR', ghi_chu_loi = ?\nWHERE barcode_id = ?
        DB-->>IR: success
        IR-->>S: success
        deactivate IR

        S->>DB: COMMIT TRANSACTION
        deactivate DB

        S-->>C: MaintenanceResponseDTO (maintenanceId, newState: UNDER_REPAIR)
    end
    deactivate S

    C-->>WH: 201 Created (Thẻ Kanban chuyển sang cột ĐANG SỬA)
    note right of WH: Vật phẩm biến mất\nkhỏi POS Lễ tân ngay lập tức.
    deactivate C
```

> **Tech Lead Note — Atomicity bắt buộc:** INSERT `LICH_SU_BAO_TRI` và UPDATE `trang_thai` phải trong **cùng một Transaction**. Tách thành 2 API call là lỗi kiến trúc — nếu bước 2 fail, vật phẩm có bản ghi bảo trì nhưng vẫn hiển thị `CHO_KIEM_DINH` trên POS → race condition nghiêm trọng.

