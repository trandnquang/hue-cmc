# BIỂU ĐỒ HOẠT ĐỘNG (ACTIVITY DIAGRAM)

## 1. UC-01 — Đăng nhập & Phân quyền (Authentication & RBAC)

**Bảng Giả định Rẽ nhánh:**

| Biến Quyết định              | Trường hợp              | Hành động Hệ thống                               |
| :--------------------------- | :---------------------- | :----------------------------------------------- |
| **T1: Trạng thái tài khoản** | `isActive = false`      | Từ chối, hiện thông báo tài khoản bị vô hiệu hóa |
| **T2: Xác minh mật khẩu**    | BCrypt không khớp       | Tăng `failedAttempts`, hiện lỗi chung chung      |
| **T3: Số lần sai**           | `failedAttempts >= 5`   | Khóa tài khoản 15 phút, ghi audit log            |
| **T4: Role của tài khoản**   | LETAN / THUKHO / QUANLY | Render dashboard tương ứng từng vai trò          |

```mermaid
flowchart TD
    classDef decision fill:#ffdd99,stroke:#d35400,stroke-width:2px;
    classDef sysAction fill:#e1f5fe,stroke:#0288d1,stroke-width:2px;
    classDef uiAction fill:#f3e5f5,stroke:#8e24aa,stroke-width:2px;

    Start((Bắt đầu)) --> A

    subgraph UI [Làn Actor / Giao diện]
        A[Truy cập trang Đăng nhập]:::uiAction
        B[Nhập Username & Password\nBấm nút Login]:::uiAction
        Z[Truy cập Dashboard\ntương ứng với Role]:::uiAction
    end

    subgraph SYS [Làn System / Backend]
        C[Query DB: Tìm User theo Username]:::sysAction
        D{"Tài khoản\ntồn tại &\nisActive?"}:::decision
        E[Verify BCrypt Hash\nPassword]:::sysAction
        F{"Mật khẩu\nkhớp?"}:::decision
        G[Tăng failedAttempts\nGhi security log]:::sysAction
        H{"failedAttempts\n>= 5?"}:::decision
        I[Khóa tài khoản 15 phút\nGhi audit log LOCKOUT]:::sysAction
        J[Reset failedAttempts = 0\nIssue JWT Token\nchứa userId & role]:::sysAction
        K{"Role là gì?"}:::decision
        L1[Redirect → POS Dashboard\nLễ tân]:::sysAction
        L2[Redirect → Kanban Kho\nThủ kho]:::sysAction
        L3[Redirect → Admin Dashboard\nQuản lý]:::sysAction
        ERR1[Hiển thị lỗi:\nTài khoản không tồn tại\nhoặc bị vô hiệu hóa]:::sysAction
        ERR2[Hiển thị lỗi chung:\nTài khoản hoặc mật khẩu\nkhông đúng]:::sysAction
        ERR3[Hiển thị lỗi:\nTài khoản tạm khóa.\nLiên hệ Quản lý]:::sysAction
    end

    A --> B
    B --> C
    C --> D
    D -->|Không tồn tại\nhoặc inactive| ERR1
    ERR1 --> End1((Kết thúc))

    D -->|Tồn tại & active| E
    E --> F
    F -->|Sai| G
    G --> H
    H -->|Chưa đủ 5 lần| ERR2
    ERR2 --> B
    H -->|Đủ 5 lần| I
    I --> ERR3
    ERR3 --> End2((Kết thúc))

    F -->|Đúng| J
    J --> K
    K -->|LETAN| L1
    K -->|THUKHO| L2
    K -->|QUANLY| L3
    L1 --> Z
    L2 --> Z
    L3 --> Z
    Z --> End3((Kết thúc))
```

---

## 2. UC-10 — Lập Phiếu Thuê (POS Checkout)

**Bảng Giả định Rẽ nhánh:**

| Biến Quyết định                 | Trường hợp                   | Hành động Hệ thống                     |
| :------------------------------ | :--------------------------- | :------------------------------------- |
| **T1: Trạng thái Khách hàng**   | `isBlacklisted = true`       | Popup cảnh báo đỏ, yêu cầu Manager PIN |
| **T2: Trạng thái Item barcode** | `trangThai != IN_STORE`      | Block item, hiện lỗi chi tiết          |
| **T3: Tồn kho Phụ kiện**        | `soLuongTon < soLuongYeuCau` | Block, hiện số lượng còn lại           |
| **T4: Xác nhận thanh toán cọc** | Lễ tân xác nhận đã thu đủ    | Mở Transaction, commit đơn hàng        |

```mermaid
flowchart TD
    classDef decision fill:#ffdd99,stroke:#d35400,stroke-width:2px;
    classDef sysAction fill:#e1f5fe,stroke:#0288d1,stroke-width:2px;
    classDef uiAction fill:#f3e5f5,stroke:#8e24aa,stroke-width:2px;

    Start((Bắt đầu)) --> A

    subgraph LeTan [Làn UI / Lễ tân POS]
        A[Quét QR VNeID / CCCD khách\nHoặc nhập SĐT]:::uiAction
        C[Quét Barcode từng món\nCổ phục & Phụ kiện]:::uiAction
        F[Nhập thời gian thuê\ndự kiến trả]:::uiAction
        H[Xác nhận đã thu\ntiền cọc từ khách]:::uiAction
        I[Bấm Tạo Đơn & In Biên lai]:::uiAction
        PIN[Nhập Manager PIN\nxác nhận phục vụ\nkhách blacklist]:::uiAction
    end

    subgraph SYS [Làn Backend / Database]
        B{"Khách hàng\ntrong Blacklist?"}:::decision
        D{"Item trạng thái\n= IN_STORE?\nPhụ kiện đủ tồn?"}:::decision
        E[Thêm Item vào POS Cart\nSnapshot giá tại thời điểm\nthêm vào giỏ]:::sysAction
        G["Calculation Engine:\nTổng Cọc = Σ GiaTriDenBu(SP)\n+ Σ(GiaTriDenBu(PK)×SL)\nTổng Thuê = Σ GiaThue × GioThue"]:::sysAction

        TX1[BEGIN TRANSACTION]:::sysAction
        TX2[INSERT PHIEU_THUE\n(orderId, customerId, tienCoc...)]:::sysAction
        TX3[INSERT CHI_TIET_PHIEU_THUE\n(barcodeId, giaThueSnapshot...)]:::sysAction
        TX4[UPDATE TRANG_PHUC_VAT_LY\nSET trangThai = RENTED]:::sysAction
        TX5[INSERT CHI_TIET_PHU_KIEN_PHIEU_THUE\nUPDATE PHU_KIEN soLuongTon -= SL]:::sysAction
        TX6[COMMIT TRANSACTION]:::sysAction
        ERR_BL[Hiển thị Popup cảnh báo ĐỎ:\nKhách hàng trong Blacklist!\nYêu cầu Manager xác nhận]:::sysAction
        ERR_ITEM[Hiển thị lỗi:\nSản phẩm đang cho thuê\nhoặc bảo trì]:::sysAction
    end

    A --> B
    B -->|isBlacklisted = true| ERR_BL
    ERR_BL --> PIN
    PIN --> C
    B -->|Không trong blacklist| C

    C --> D
    D -->|Không hợp lệ| ERR_ITEM
    ERR_ITEM --> C
    D -->|Hợp lệ — IN_STORE\n& đủ tồn kho| E
    E --> C
    C --> F
    F --> G
    G --> H

    H --> TX1
    TX1 --> TX2
    TX2 --> TX3
    TX3 --> TX4
    TX4 --> TX5
    TX5 --> TX6
    TX6 --> I
    I --> End((Kết thúc))
```

**Ghi chú Kỹ thuật:**

1. **Snapshot tại thời điểm thêm vào giỏ (Node E):** Giá thuê và giá cọc phải được lấy ngay khi quét barcode, KHÔNG được lấy lại tại lúc COMMIT. Điều này ngăn race condition khi Quản lý thay đổi giá trong lúc Lễ tân đang lập phiếu.
2. **Manager PIN (Node PIN):** Đây là Override Flow — hệ thống không tự động block, nhưng ghi audit log đặc biệt với `actorOverride = QUANLY_ID`.
3. **ACID Transaction (TX1–TX6):** Tất cả 5 bước DB phải nằm trong một Transaction. Bất kỳ lỗi nào (ví dụ: barcode đã bị Lễ tân khác checkout trong cùng giây) phải Rollback toàn bộ.

---

## 3. UC-12 — Nhận Trả Đồ & Tất Toán (Check-in & Settlement)

**Bảng Giả định Rẽ nhánh:**

| Biến số Quyết định        | Trường hợp                            | Hành động Hệ thống                              |
| :------------------------ | :------------------------------------ | :---------------------------------------------- |
| **T1: Thời gian trả**     | `thucTeTra > duKienTra + gioChapNhan` | Engine tự động kích hoạt tính phí phạt lũy tiến |
| **T2: Tình trạng vật lý** | Rách / Bẩn / Mất phụ kiện             | Lễ tân can thiệp thủ công, nhập phí đền bù      |
| **T3: Số dư Tất toán**    | Cọc - Tổng chi phí > 0                | Lễ tân trả lại tiền thừa                        |
| **T4: Số dư Tất toán**    | Cọc - Tổng chi phí < 0                | Lễ tân thu thêm tiền từ khách                   |
| **T5: Sự đồng thuận**     | Khách khiếu nại phí phạt              | Vòng lặp thuyết phục hoặc gọi Quản lý Override  |

```mermaid
flowchart TD
    classDef decision fill:#ffdd99,stroke:#d35400,stroke-width:2px;
    classDef sysAction fill:#e1f5fe,stroke:#0288d1,stroke-width:2px;
    classDef uiAction fill:#f3e5f5,stroke:#8e24aa,stroke-width:2px;

    Start((Bắt đầu)) --> A

    subgraph LeTan [Làn UI / Lễ tân POS]
        A[Quét mã Phiếu thuê / SĐT khách]:::uiAction
        C[Kiểm đếm vật lý & Check-list đồ trả]:::uiAction
        F[Nhập mã lỗi & Phí đền bù thỏa thuận]:::uiAction
        I[Xác nhận kết quả tính toán tất toán]:::uiAction
        K{"Khách hàng\nđồng ý với\ntổng phí?"}:::decision
        L[Thuyết phục / Gọi Quản lý\nthỏa thuận lại]:::uiAction
        N{"Kiểm tra\nSố dư Tất toán"}:::decision
        O[Thao tác: Trả lại tiền thừa\ncho khách]:::uiAction
        P[Thao tác: Thu thêm tiền mặt/CK\ntừ khách]:::uiAction
        R[Bấm Hoàn tất & Kích hoạt In Hóa đơn]:::uiAction
    end

    subgraph SYS [Làn Backend / Database]
        B[Truy vấn DB & Tải chi tiết Đơn thuê]:::sysAction
        D{"Kiểm tra thời gian\n(Giờ trả thực tế)"}:::decision
        D1[Tự động tính Phí quá hạn]:::sysAction
        D2[Bỏ qua Phí quá hạn]:::sysAction
        E{"Lễ tân có đánh dấu\nHư hỏng/Mất mát?"}:::decision
        G["SettlementEngine:\nTổng phí = Thuê + Phạt + Đền bù"]:::sysAction
        H[Tính Số dư = Tổng Cọc - Tổng phí]:::sysAction
        M[BEGIN TRANSACTION]:::sysAction
        Q["UPDATE TRANG_PHUC_VAT_LY:\nAWAITING_INSPECTION hoặc DAMAGED"]:::sysAction
        Q1[UPDATE PHIEU_THUE:\nSET trangThai = COMPLETED]:::sysAction
        Q2[COMMIT TRANSACTION]:::sysAction
    end

    A --> B
    B --> C
    C --> D
    D -->|Quá hạn| D1
    D -->|Đúng hạn| D2
    D1 --> E
    D2 --> E
    E -->|Có lỗi| F
    E -->|Hoàn hảo| G
    F --> G
    G --> H
    H --> I
    I --> K
    K -->|Từ chối / Cãi vã| L
    L --> I
    K -->|Đồng ý| N
    N -->|Số dư > 0| O
    N -->|Số dư < 0| P
    N -->|Số dư = 0| M
    O --> M
    P --> M
    M --> Q
    Q --> Q1
    Q1 --> Q2
    Q2 --> R
    R --> End((Kết thúc))
```

**Ghi chú Kỹ thuật:**

1. **Vòng lặp Thỏa thuận (Node L → I):** Dữ liệu tính toán chỉ giữ tạm trong RAM (Frontend State). Chưa Commit DB khi chưa có sự đồng thuận cuối cùng.
2. **ACID (Node M–Q2):** Chỉ mở Transaction khi tiền vật lý đã được xử lý xong và Lễ tân bấm "Hoàn tất".
3. **Separation of Logic:** `SettlementEngine` (Node G, H) phải tách thành `SettlementCalculationStrategy` riêng — 100% Unit-testable.

---

## 4. UC-15/UC-16/UC-17 — Kiểm Định Kho & FSM Vòng Đời Sản Phẩm

**Bảng Giả định Rẽ nhánh:**

| Biến Quyết định                  | Trường hợp              | Hành động Hệ thống                        |
| :------------------------------- | :---------------------- | :---------------------------------------- |
| **T1: Tình trạng sau kiểm định** | Tốt → IN_STORE          | Trực tiếp đưa về kho, khả dụng trên POS   |
| **T2: Tình trạng sau kiểm định** | Cần giặt → WASHING      | Chuyển sang hàng đợi giặt                 |
| **T3: Tình trạng sau kiểm định** | Cần sửa → UNDER_REPAIR  | Bắt buộc tạo bản ghi `LICH_SU_BAO_TRI`    |
| **T4: Kết quả sửa chữa**         | Sửa xong → IN_STORE     | Đóng bản ghi bảo trì, stamp `ngayHoanTat` |
| **T5: Kết quả sửa chữa**         | Không thể sửa → DAMAGED | Terminal state, loại khỏi lưu hành        |

```mermaid
flowchart TD
    classDef decision fill:#ffdd99,stroke:#d35400,stroke-width:2px;
    classDef sysAction fill:#e1f5fe,stroke:#0288d1,stroke-width:2px;
    classDef uiAction fill:#f3e5f5,stroke:#8e24aa,stroke-width:2px;
    classDef terminal fill:#ffcdd2,stroke:#c62828,stroke-width:2px;

    Start((Bắt đầu)) --> A

    subgraph ThuKho [Làn Thủ kho / Kanban UI]
        A[Truy cập Kanban Kho\nXem cột CHO_KIEM_DINH]:::uiAction
        B[Chọn vật phẩm\nKiểm định vật lý]:::uiAction
        DEC1{"Tình trạng\nvật phẩm?"}:::decision
        D1[Drag → IN_STORE\nTrực tiếp đạt chuẩn]:::uiAction
        D2[Drag → DANG_GIAT\nCần giặt / ủi]:::uiAction
        D3[Drag → DANG_SUA\nNhập: Loại lỗi, Mô tả\nChi phí ước tính\nNgày dự kiến hoàn tất]:::uiAction
        D4[Drag → HU_HONG\nNhập lý do loại bỏ\ntài sản]:::uiAction

        WASH_DONE[Giặt ủi hoàn tất\nDrag → IN_STORE]:::uiAction
        REP_DEC{"Sửa chữa\nkết quả?"}:::decision
        REP_OK[Drag → IN_STORE\nHoàn tất bảo trì]:::uiAction
        REP_FAIL[Drag → HU_HONG\nKhông thể phục hồi]:::uiAction
    end

    subgraph SYS [Làn System / Database]
        S1[UPDATE TRANG_PHUC_VAT_LY\nSET trangThai = IN_STORE\nGhi audit log]:::sysAction
        S2[UPDATE TRANG_PHUC_VAT_LY\nSET trangThai = WASHING]:::sysAction
        S3[BEGIN TRANSACTION\nINSERT LICH_SU_BAO_TRI\n(barcodeId, loaiLoi, chiPhi...)\nUPDATE trangThai = UNDER_REPAIR\nCOMMIT]:::sysAction
        S4[UPDATE trangThai = DAMAGED\nGhi audit log vĩnh viễn]:::sysAction

        S_WASH_DONE[UPDATE trangThai = IN_STORE\nGhi audit log]:::sysAction
        S_REP_OK[BEGIN TRANSACTION\nUPDATE LICH_SU_BAO_TRI\nSET ngayHoanTat = NOW()\nUPDATE trangThai = IN_STORE\nCOMMIT]:::sysAction
        S_REP_FAIL[UPDATE trangThai = DAMAGED\nGhi audit log terminal]:::sysAction

        AVAIL[Vật phẩm hiển thị\ntrên màn hình POS\nLễ tân]:::sysAction
        UNAVAIL[Vật phẩm ẩn khỏi POS\nKhông cho thuê được]:::sysAction
        TERMINAL[Loại khỏi lưu hành\nvĩnh viễn]:::terminal
    end

    A --> B
    B --> DEC1

    DEC1 -->|Tốt — Đạt chuẩn| D1
    DEC1 -->|Cần giặt/ủi| D2
    DEC1 -->|Cần sửa chữa| D3
    DEC1 -->|Hư hỏng nặng\nkhông thể dùng| D4

    D1 --> S1 --> AVAIL --> End1((Kết thúc))
    D4 --> S4 --> TERMINAL --> End4((Kết thúc))

    D2 --> S2 --> UNAVAIL
    UNAVAIL --> WASH_DONE
    WASH_DONE --> S_WASH_DONE --> AVAIL

    D3 --> S3 --> UNAVAIL
    UNAVAIL --> REP_DEC
    REP_DEC -->|Sửa thành công| REP_OK
    REP_DEC -->|Không thể sửa| REP_FAIL
    REP_OK --> S_REP_OK --> AVAIL
    REP_FAIL --> S_REP_FAIL --> TERMINAL
```

**Ghi chú Kỹ thuật:**

1. **Bắt buộc tạo LICH_SU_BAO_TRI (Node S3):** Khi chuyển sang `UNDER_REPAIR`, INSERT bản ghi bảo trì trong cùng Transaction với UPDATE trangThai. Nếu bỏ sót, `ngayHoanTat` mãi là `NULL` → báo cáo chi phí bảo trì sai.
2. **Terminal State DAMAGED:** Đây là trạng thái không thể hoàn nguyên. Hệ thống không cung cấp API chuyển từ DAMAGED về bất kỳ trạng thái nào khác.
3. **Audit Log bắt buộc [BR-09]:** Mỗi lần drag Kanban → ghi `(staffId, barcodeId, oldState, newState, timestamp)` vào bảng audit. Phục vụ truy vết mất cắp.

---

## 5. UC-17 — Ghi Nhận Bảo Trì / Hư Hỏng (Maintenance Record)

> **Lưu ý:** UC-17 là `<<extend>>` của UC-15, kích hoạt khi phát hiện SP hư hỏng cần ghi nhận chi tiết bảo trì trước khi chuyển UNDER_REPAIR.

```mermaid
flowchart TD
    classDef decision fill:#ffdd99,stroke:#d35400,stroke-width:2px;
    classDef sysAction fill:#e1f5fe,stroke:#0288d1,stroke-width:2px;
    classDef uiAction fill:#f3e5f5,stroke:#8e24aa,stroke-width:2px;

    Start((Từ UC-15:\nPhát hiện SP hư)) --> A

    subgraph ThuKho [Làn Thủ kho / UI]
        A[Mở form Ghi nhận Bảo trì\ncho barcodeId đang kiểm định]:::uiAction
        B[Chọn Loại lỗi\nVí dụ: Rách vải, Đứt khuy, Bẩn nặng]:::uiAction
        C[Nhập Mô tả chi tiết lỗi]:::uiAction
        D[Nhập Chi phí bảo trì ước tính]:::uiAction
        E[Nhập Ngày dự kiến hoàn tất]:::uiAction
        F[Bấm Xác nhận Ghi nhận]:::uiAction
    end

    subgraph SYS [Làn System / Database]
        G[Validate form:\nLoại lỗi không rỗng\nChi phí >= 0\nNgay hoàn tất > Ngày hiện tại]:::sysAction
        H{"Form\nhợp lệ?"}:::decision
        ERR[Hiển thị lỗi validation\nYêu cầu nhập lại]:::sysAction
        I[BEGIN TRANSACTION]:::sysAction
        J["INSERT LICH_SU_BAO_TRI:\n(barcodeId, nhanVienId, loaiLoi,\nmoTa, chiPhiUocTinh,\nngayDuKienHoanTat,\nngayGhiNhan = NOW())"]:::sysAction
        K[UPDATE TRANG_PHUC_VAT_LY\nSET trangThai = UNDER_REPAIR]:::sysAction
        L[COMMIT TRANSACTION]:::sysAction
        M[Vật phẩm ẩn khỏi POS\nHiển thị trong\nDashboard Bảo trì]:::sysAction
    end

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H -->|Không hợp lệ| ERR
    ERR --> B
    H -->|Hợp lệ| I
    I --> J
    J --> K
    K --> L
    L --> M
    M --> End((Kết thúc\nQuay lại UC-15))
```

**Ghi chú Kỹ thuật:**

1. **Immutable Record [FR-02-07]:** Bản ghi `LICH_SU_BAO_TRI` sau khi INSERT là bất biến — không có API UPDATE hay DELETE. Chỉ được thêm `ngayHoanTatThucTe` khi hoàn tất bảo trì.
2. **Atomic với State Transition:** INSERT bảo trì VÀ UPDATE trạng thái phải trong cùng một Transaction (Nodes I–L). Không được tách ra thành 2 lần gọi riêng biệt.
3. **Chi phí ước tính:** Đây là dữ liệu phục vụ báo cáo DSS (FR-07-02). Phải validate `>= 0`, cho phép `= 0` (bảo trì nội bộ không tốn tiền).
