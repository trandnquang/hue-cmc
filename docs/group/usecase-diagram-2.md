# 1. Sơ đồ Use Case Tổng Quát Hệ Thống
```mermaid
flowchart LR
    LT((Lễ tân))
    TK((Thủ kho))
    QL((Quản lý))

    subgraph Hệ thống quản lý cửa hàng cổ phục
        direction TB
        UC1([Quản trị hệ thống])
        UC2([Quản lý tài sản & kho hàng])
        UC3([Quản lý khách hàng])
        UC4([Nghiệp vụ cho thuê])
        UC5([Nghiệp vụ nhận trả đồ])
        UC6([Kiểm định & bảo trì tài sản])
        UC7([Cấu hình và báo cáo])
    end

    %% Các đường nối của Lễ tân
    LT --- UC1
    LT --- UC2
    LT --- UC3
    LT --- UC4
    LT --- UC5
    LT --- UC7

    %% Các đường nối của Thủ kho
    TK --- UC1
    TK --- UC2
    TK --- UC5
    TK --- UC6

    %% Các đường nối của Quản lý
    QL --- UC1
    QL --- UC2
    QL --- UC3
    QL --- UC7
```

# 2. Phân hệ: Quản trị hệ thống

```mermaid
flowchart LR
    LT((Lễ tân))
    TK((Thủ kho))
    QL((Quản lý))

    subgraph Quản trị hệ thống
        direction TB
        DN([Đăng nhập])
        DX([Đăng xuất])
        QLND([Quản lý người dùng])
        PQ([Phân quyền vai trò])
    end

    LT --- DN
    LT --- DX
    
    TK --- DN
    TK --- DX
    
    QL --- DN
    QL --- DX
    QL --- QLND
    QL --- PQ
```

# 3. Phân hệ: Quản lý tài sản & kho hàng

```mermaid
flowchart LR
    LT((Lễ tân))
    TK((Thủ kho))
    QL((Quản lý))

    subgraph Quản lý tài sản & kho hàng
        direction TB
        DM([Quản lý danh mục])
        TT([Quản lý thông tin trang phục])
        UID([Quản lý Unique ID])
        TTTP([Cập nhật trạng thái trang phục])
        TCTK([Tra cứu tồn kho theo trạng thái])
        LSTT([Xem lịch sử vòng đời theo Unique ID])
    end

    LT --- TCTK
    LT --- LSTT
    
    TK --- TTTP
    TK --- TCTK
    TK --- LSTT
    
    QL --- DM
    QL --- TT
    QL --- UID
    QL --- TTTP
    QL --- TCTK
    QL --- LSTT
```

# 4. Phân hệ: Quản lý khách hàng

```mermaid
flowchart LR
    LT((Lễ tân))
    QL((Quản lý))

    subgraph Quản lý khách hàng
        direction TB
        TC([Tra cứu khách hàng])
        TM([Tạo mới hồ sơ khách hàng])
        CN([Cập nhật hồ sơ khách hàng])
        LST([Xem lịch sử thuê])
        LSTr([Xem lịch sử trả])
        PL([Phân loại khách hàng thân thiết])
    end

    LT --- TC
    LT --- TM
    LT --- CN
    LT --- LST
    LT --- LSTr
    LT --- PL
    
    QL --- LST
    QL --- PL
```

# 5. Phân hệ: Nghiệp vụ cho thuê

```mermaid
flowchart LR
    LT((Lễ tân))
    HT[/"Hệ thống"\]

    subgraph Nghiệp vụ cho thuê
        direction TB
        LPT([Lập phiếu thuê])
        C([Chọn trang phục từ danh mục])
        GHL([Ghi nhận lịch hẹn trả])
        GHTC([Ghi nhận tài sản thế chấp])
        LA([Lưu ảnh đối chứng tài sản thế chấp])
        TT([Tính tiền thuê dự kiến])
        IN([In biên nhận])
        TCHD([Tra cứu hóa đơn])
    end

    LT --- LPT
    
    LPT -. "<<include>>" .-> C
    LPT -. "<<include>>" .-> GHL
    LPT -. "<<include>>" .-> GHTC
    LPT -. "<<include>>" .-> LA
    LPT -. "<<include>>" .-> TT
    LPT -. "<<include>>" .-> IN
    LPT -. "<<include>>" .-> TCHD
    
    TT --- HT
```