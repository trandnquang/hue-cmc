# USE CASE

## USE CASE DIAGRAM TỔNG QUAN (Overview)

### Bản Plantuml
```plantuml
@startuml UC_Overview
left to right direction
skinparam actorStyle awesome
skinparam packageStyle rectangle
skinparam defaultFontSize 13
skinparam usecase {
    BackgroundColor #FFFDE7
    BorderColor #F57F17
    ArrowColor #546E7A
}
skinparam actor {
    BorderColor #1A237E
    BackgroundColor #E8EAF6
}

actor "Nhân viên\nLễ Tân (A1)" as LT #E3F2FD
actor "Nhân viên\nThủ Kho (A2)" as TK #E8F5E9
actor "Quản lý\nCửa Hàng (A3)" as QL #FBE9E7

rectangle "Phần mềm Quản lý Cửa hàng Cho thuê Cổ phục - Huế" {

    package "Nhóm UC: Xác Thực Hệ Thống" as PKG_AUTH {
        usecase "UC-01\nĐăng nhập" as UC01
        usecase "UC-02\nĐăng xuất" as UC02
        usecase "UC-03\nĐổi mật khẩu" as UC03
    }

    package "Nhóm UC: Nghiệp Vụ Lễ Tân" as PKG_LT {
        usecase "UC-09\nQuản lý Hồ sơ KH" as UC09
        usecase "UC-10\nLập Phiếu Thuê\n(Check-out)" as UC10
        usecase "UC-11\nTính Tiền Cọc\nTự Động" as UC11
        usecase "UC-12\nNhận Trả Đồ\n(Check-in)" as UC12
        usecase "UC-13\nTính Phí Phạt\nQuá Hạn" as UC13
        usecase "UC-14\nTất Toán Hóa Đơn" as UC14
        usecase "UC-20\nCảnh Báo\nPhiếu Quá Hạn" as UC20
    }

    package "Nhóm UC: Nghiệp Vụ Thủ Kho" as PKG_TK {
        usecase "UC-15\nKiểm Định SP\nSau Trả" as UC15
        usecase "UC-16\nCập Nhật\nTrạng Thái SP (FSM)" as UC16
        usecase "UC-17\nGhi Nhận\nBảo Trì / Hư Hỏng" as UC17
    }

    package "Nhóm UC: Quản Lý Danh Mục & Kho" as PKG_DM {
        usecase "UC-07\nTra Cứu Sản Phẩm" as UC07
        usecase "UC-05\nQuản Lý Danh Mục\nTrang Phục" as UC05
        usecase "UC-06\nQuản Lý SP Vật Lý\n(Barcode)" as UC06
        usecase "UC-08\nQuản Lý Phụ Kiện" as UC08
    }

    package "Nhóm UC: Quản Trị Hệ Thống" as PKG_QT {
        usecase "UC-04\nQuản Lý Tài Khoản\nNhân Viên" as UC04
        usecase "UC-18\nXem Báo Cáo\n& Dashboard" as UC18
        usecase "UC-19\nCấu Hình\nTham Số Tài Chính" as UC19
        usecase "UC-21\nChốt Ca\n/ Đối soát Dòng Tiền" as UC21
    }
}

' =====================
' ACTOR — UC ASSOCIATIONS
' =====================
LT --> UC01
LT --> UC02
LT --> UC03
LT --> UC07
LT --> UC09
LT --> UC10
LT --> UC12
LT --> UC20

TK --> UC01
TK --> UC02
TK --> UC03
TK --> UC07
TK --> UC15

QL --> UC01
QL --> UC02
QL --> UC03
QL --> UC04
QL --> UC05
QL --> UC06
QL --> UC07
QL --> UC08
QL --> UC09
QL --> UC16
QL --> UC18
QL --> UC19
QL --> UC20
QL --> UC21

' =====================
' <<include>> — MŨI TÊN TỪ UC GỐC → UC ĐƯỢC GỌI BẮT BUỘC
' =====================
UC10 ..> UC09 : <<include>>
UC10 ..> UC07 : <<include>>
UC10 ..> UC11 : <<include>>
UC12 ..> UC14 : <<include>>
UC15 ..> UC07 : <<include>>
UC15 ..> UC16 : <<include>>
UC06 ..> UC05 : <<include>>

' =====================
' <<extend>> — MŨI TÊN TỪ UC MỞ RỘNG → UC CƠ SỞ (có điều kiện)
' =====================
UC12 <.. UC13 : <<extend>>\n[trả trễ > GioChapNhan]
UC15 <.. UC17 : <<extend>>\n[SP hư hỏng khi kiểm định]

@enduml
```
### Bản Mermaid
```mermaid
graph LR
    A1["👤 Lễ Tân (A1)"]
    A2["👤 Thủ Kho (A2)"]
    A3["👤 Quản Lý (A3)"]

    subgraph SYS["Phần mềm Quản lý Cổ phục Huế"]
        subgraph AUTH["Xác Thực"]
            UC01(["UC-01 Đăng nhập"])
            UC02(["UC-02 Đăng xuất"])
            UC03(["UC-03 Đổi mật khẩu"])
        end
        subgraph LT_PKG["Nghiệp Vụ Lễ Tân"]
            UC09(["UC-09 Quản lý Hồ sơ KH"])
            UC10(["UC-10 Lập Phiếu Thuê"])
            UC11(["UC-11 Tính Tiền Cọc"])
            UC12(["UC-12 Nhận Trả Đồ"])
            UC13(["UC-13 Tính Phí Phạt"])
            UC14(["UC-14 Tất Toán"])
            UC20(["UC-20 Cảnh Báo Quá Hạn"])
        end
        subgraph TK_PKG["Nghiệp Vụ Thủ Kho"]
            UC15(["UC-15 Kiểm Định SP"])
            UC16(["UC-16 Cập Nhật FSM"])
            UC17(["UC-17 Ghi Nhận Bảo Trì"])
        end
        subgraph DM_PKG["Danh Mục & Kho"]
            UC05(["UC-05 Quản Lý Danh Mục"])
            UC06(["UC-06 Quản Lý SP Vật Lý"])
            UC07(["UC-07 Tra Cứu SP"])
            UC08(["UC-08 Quản Lý Phụ Kiện"])
        end
        subgraph QT_PKG["Quản Trị"]
            UC04(["UC-04 Quản Lý NV"])
            UC18(["UC-18 Báo Cáo Dashboard"])
            UC19(["UC-19 Cấu Hình Tài Chính"])
            UC21(["UC-21 Chốt Ca / Đối Soát"])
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
    UC13 -..->|extend trả trễ| UC12
    UC17 -..->|extend SP hư| UC15
```


---

## PHẦN 2.2 — USE CASE DIAGRAM: NHÂN VIÊN LỄ TÂN (A1)

```plantuml
@startuml UC_LeTan
left to right direction
skinparam actorStyle awesome
skinparam defaultFontSize 12
skinparam usecase {
    BackgroundColor #E3F2FD
    BorderColor #1565C0
    ArrowColor #37474F
}

actor "Nhân viên\nLễ Tân" as LT #E3F2FD

rectangle "Phần mềm Quản lý Cổ phục — Phân Hệ Lễ Tân" {

    package "Xác Thực" {
        usecase "UC-01\nĐăng nhập" as UC01
        usecase "UC-02\nĐăng xuất" as UC02
        usecase "UC-03\nĐổi mật khẩu" as UC03
    }

    package "Quản Lý Khách Hàng" {
        usecase "UC-09\nQuản lý Hồ sơ\nKhách Hàng" as UC09
        usecase "Thêm mới KH" as UC09a
        usecase "Cập nhật\nthông tin KH" as UC09b
        usecase "Xem lịch sử\nthuê của KH" as UC09c
    }

    package "Nghiệp Vụ Cho Thuê" {
        usecase "UC-07\nTra cứu\nSản phẩm" as UC07
        usecase "UC-10\nLập Phiếu Thuê\n(Check-out)" as UC10
        usecase "UC-11\nTính Tiền Cọc\nTự Động" as UC11
    }

    package "Nghiệp Vụ Nhận Trả" {
        usecase "UC-12\nNhận Trả Đồ\n(Check-in)" as UC12
        usecase "UC-13\nTính Phí Phạt\nQuá Hạn" as UC13
        usecase "UC-14\nTất Toán\nHóa Đơn" as UC14
    }

    usecase "UC-20\nXem Cảnh Báo\nPhiếu Quá Hạn" as UC20
}

' Actor connections
LT --> UC01
LT --> UC02
LT --> UC03
LT --> UC07
LT --> UC09
LT --> UC10
LT --> UC12
LT --> UC20

' Include (bắt buộc, không thể thiếu)
UC10 ..> UC09 : <<include>>
UC10 ..> UC07 : <<include>>
UC10 ..> UC11 : <<include>>
UC12 ..> UC14 : <<include>>

' Extend (có điều kiện, tùy ngữ cảnh)
UC09 <.. UC09a : <<extend>>\n[KH chưa có hồ sơ]
UC09 <.. UC09b : <<extend>>\n[KH yêu cầu cập nhật]
UC09 <.. UC09c : <<extend>>\n[Xem lịch sử trước khi tạo phiếu]
UC12 <.. UC13 : <<extend>>\n[Điều kiện: thucTeTra >\n duKienTra + gioChapNhan]

note right of UC11
  TienCoc = Σ GiaTriDenBu(SP)
  + Σ (GiaTriDenBu(PK) × SoLuong)
  Lưu snapshot giá tại thời điểm checkout
end note

note right of UC13
  PhiPhat = TongTienThue × TiLe × SoGioTre
  Giới hạn: PhiPhat ≤ TienCoc
end note

@enduml
```

---

## PHẦN 2.3 — USE CASE DIAGRAM: NHÂN VIÊN THỦ KHO (A2)

```plantuml
@startuml UC_ThuKho
left to right direction
skinparam actorStyle awesome
skinparam defaultFontSize 12
skinparam usecase {
    BackgroundColor #E8F5E9
    BorderColor #2E7D32
    ArrowColor #37474F
}

actor "Nhân viên\nThủ Kho" as TK #E8F5E9

rectangle "Phần mềm Quản lý Cổ phục — Phân Hệ Thủ Kho" {

    package "Xác Thực" {
        usecase "UC-01\nĐăng nhập" as UC01
        usecase "UC-02\nĐăng xuất" as UC02
        usecase "UC-03\nĐổi mật khẩu" as UC03
    }

    package "Tra Cứu Tồn Kho" {
        usecase "UC-07\nTra cứu\nSản phẩm" as UC07
        usecase "Xem danh sách SP\nđang bảo trì" as UC07a
    }

    package "Quản Lý Vòng Đời Sản Phẩm" {
        usecase "UC-15\nKiểm Định SP\nSau Trả Đồ" as UC15
        usecase "UC-16\nCập Nhật Trạng Thái SP\n(Finite State Machine)" as UC16
        usecase "UC-17\nGhi Nhận Bảo Trì\n/ Hư Hỏng" as UC17
        usecase "Hoàn Tất\nBảo Trì" as UC17a
    }
}

' Actor connections
TK --> UC01
TK --> UC02
TK --> UC03
TK --> UC07
TK --> UC07a
TK --> UC15

' Include
UC15 ..> UC07 : <<include>>
UC15 ..> UC16 : <<include>>

' Extend
UC15 <.. UC17 : <<extend>>\n[Điều kiện: SP hư hỏng\nkhi kiểm định]
UC17 <.. UC17a : <<extend>>\n[Sau khi sửa chữa\nhoàn tất]

note bottom of UC16
  Luật FSM hợp lệ:
  SAN_SANG → DANG_THUE (Lễ Tân)
  DANG_THUE → CHO_KIEM_DINH (Lễ Tân)
  CHO_KIEM_DINH → SAN_SANG
  CHO_KIEM_DINH → DANG_GIAT
  CHO_KIEM_DINH → DANG_SUA
  DANG_GIAT → SAN_SANG
  DANG_SUA → SAN_SANG
  DANG_SUA → HU_HONG
end note

note right of UC17
  Bản ghi LichSuBaoTri là
  IMMUTABLE — không xóa, không sửa
  sau khi tạo
end note

@enduml
```

---

## PHẦN 2.4 — USE CASE DIAGRAM: QUẢN LÝ CỬA HÀNG (A3)

```plantuml
@startuml UC_QuanLy
left to right direction
skinparam actorStyle awesome
skinparam defaultFontSize 12
skinparam usecase {
    BackgroundColor #FBE9E7
    BorderColor #BF360C
    ArrowColor #37474F
}

actor "Quản Lý\nCửa Hàng" as QL #FBE9E7

rectangle "Phần mềm Quản lý Cổ phục — Phân Hệ Quản Lý" {

    package "Xác Thực" {
        usecase "UC-01\nĐăng nhập" as UC01
        usecase "UC-02\nĐăng xuất" as UC02
        usecase "UC-03\nĐổi mật khẩu" as UC03
    }

    package "Quản Trị Nhân Sự & RBAC" {
        usecase "UC-04\nQuản Lý Tài Khoản\nNhân Viên" as UC04
        usecase "Thêm mới\nnhân viên" as UC04a
        usecase "Gán vai trò\n(RBAC)" as UC04b
        usecase "Vô hiệu hóa\ntài khoản" as UC04c
        usecase "Đặt lại\nmật khẩu NV" as UC04d
    }

    package "Quản Lý Danh Mục Tài Sản" {
        usecase "UC-05\nQuản Lý Danh Mục\nLoại & Mẫu Trang Phục" as UC05
        usecase "UC-06\nQuản Lý SP Vật Lý\n(Barcode / In nhãn)" as UC06
        usecase "UC-07\nTra Cứu\nSản Phẩm" as UC07
        usecase "UC-08\nQuản Lý\nPhụ Kiện" as UC08
    }

    package "Quản Lý Khách Hàng" {
        usecase "UC-09\nQuản Lý Hồ Sơ\nKhách Hàng" as UC09
        usecase "Quản lý\nBlacklist" as UC09d
        usecase "Xem lịch sử\nthuê toàn bộ" as UC09e
    }

    package "Giám Sát Kho Hàng" {
        usecase "UC-16\nCập Nhật Trạng Thái\nSP (Override)" as UC16
        usecase "UC-20\nXem Cảnh Báo\nPhiếu Quá Hạn" as UC20
    }

    package "Báo Cáo & Cấu Hình" {
        usecase "UC-18\nXem Báo Cáo\n& Dashboard DSS" as UC18
        usecase "Xuất báo cáo\nExcel / PDF" as UC18a
        usecase "Thống kê\ntần suất SP" as UC18b
        usecase "UC-19\nCấu Hình Tham Số\nTài Chính" as UC19
        usecase "UC-21\nChốt Ca\n/ Đối Soát Dòng Tiền" as UC21
    }
}

' Actor connections
QL --> UC01
QL --> UC02
QL --> UC03
QL --> UC04
QL --> UC05
QL --> UC06
QL --> UC07
QL --> UC08
QL --> UC09
QL --> UC16
QL --> UC18
QL --> UC19
QL --> UC20

' Include
UC06 ..> UC05 : <<include>>

' Extend
UC04 <.. UC04a : <<extend>>\n[Tạo NV mới]
UC04 <.. UC04b : <<extend>>\n[Thay đổi quyền]
UC04 <.. UC04c : <<extend>>\n[Khóa NV]
UC04 <.. UC04d : <<extend>>\n[Reset mật khẩu]
UC09 <.. UC09d : <<extend>>\n[Bật/tắt blacklist]
UC09 <.. UC09e : <<extend>>\n[Xem toàn bộ lịch sử]
UC18 <.. UC18a : <<extend>>\n[Xuất file]
UC18 <.. UC18b : <<extend>>\n[Phân tích tần suất]

note bottom of UC19
  Mỗi lần thay đổi → INSERT bản ghi mới
  vào CauHinhHeThong, KHÔNG UPDATE
  Hệ thống đọc bản có NgayHieuLuc lớn nhất
end note

@enduml
```

---

## PHẦN 2.5 — DANH SÁCH USE CASE ĐẦY ĐỦ

| Mã UC     | Tên Use Case                           | Actor chính | Actor phụ | Quan hệ                                        | Độ phức tạp |
| --------- | -------------------------------------- | :---------: | :-------: | ---------------------------------------------- | :---------: |
| **UC-01** | Đăng nhập hệ thống                     | A1, A2, A3  |     —     | Độc lập                                        |  🟡 Trung   |
| **UC-02** | Đăng xuất                              | A1, A2, A3  |     —     | Độc lập                                        |   🟢 Thấp   |
| **UC-03** | Đổi mật khẩu                           | A1, A2, A3  |     —     | Độc lập                                        |   🟢 Thấp   |
| **UC-04** | Quản lý tài khoản nhân viên            |     A3      |     —     | `<<extend>>` Thêm/Gán quyền/Khóa/Reset         |  🟡 Trung   |
| **UC-05** | Quản lý danh mục Loại & Mẫu trang phục |     A3      |     —     | Độc lập                                        |  🟡 Trung   |
| **UC-06** | Quản lý sản phẩm vật lý (Barcode)      |     A3      |     —     | `<<include>>` UC-05                            |  🟡 Trung   |
| **UC-07** | Tra cứu sản phẩm                       | A1, A2, A3  |     —     | Được gọi bởi UC-10, UC-15                      |   🟢 Thấp   |
| **UC-08** | Quản lý phụ kiện & tồn kho             |     A3      |     —     | Độc lập                                        |  🟡 Trung   |
| **UC-09** | Quản lý hồ sơ khách hàng               |   A1, A3    |     —     | `<<extend>>` Blacklist/Lịch sử                 |  🟡 Trung   |
| **UC-10** | Lập phiếu thuê — Check-out             |     A1      |  System   | `<<include>>` UC-07, UC-09, UC-11              |   🔴 Cao    |
| **UC-11** | Tính tiền cọc tự động                  |   System    |     —     | `<<include>>` từ UC-10                         |  🟡 Trung   |
| **UC-12** | Nhận trả đồ — Check-in                 |     A1      |  System   | `<<include>>` UC-14; `<<extend>>` UC-13        |   🔴 Cao    |
| **UC-13** | Tính phí phạt quá hạn                  |   System    |     —     | `<<extend>>` UC-12 [có điều kiện]              |  🟡 Trung   |
| **UC-14** | Tất toán hóa đơn                       |     A1      |     —     | `<<include>>` từ UC-12                         |  🟡 Trung   |
| **UC-15** | Kiểm định sản phẩm sau trả             |     A2      |     —     | `<<include>>` UC-07, UC-16; `<<extend>>` UC-17 |   🔴 Cao    |
| **UC-16** | Cập nhật trạng thái SP theo FSM        |   A2, A3    |     —     | `<<include>>` từ UC-15                         |  🟡 Trung   |
| **UC-17** | Ghi nhận bảo trì / hư hỏng             |     A2      |     —     | `<<extend>>` UC-15 [điều kiện]                 |  🟡 Trung   |
| **UC-18** | Xem báo cáo & Dashboard DSS            |     A3      |     —     | `<<extend>>` Xuất Excel/Thống kê               |  🟡 Trung   |
| **UC-19** | Cấu hình tham số tài chính             |     A3      |     —     | Độc lập                                        |   🟢 Thấp   |
| **UC-20** | Xem cảnh báo phiếu quá hạn             |   A1, A3    |     —     | Độc lập                                        |   🟢 Thấp   |
| **UC-21** | Chốt Ca / Đối soát Dòng Tiền           |     A3      |     —     | `<<include>>` UC-18; Đọc `LICH_SU_THANH_TOAN`  |  🟡 Trung   |

---

## PHẦN 2.6 — BẢNG QUAN HỆ INCLUDE / EXTEND TỔNG HỢP

```mermaid
graph LR
    subgraph "<<include>> — Bắt buộc gọi"
        UC10 -->|include| UC09
        UC10 -->|include| UC07
        UC10 -->|include| UC11
        UC12 -->|include| UC14
        UC15 -->|include| UC07
        UC15 -->|include| UC16
        UC06 -->|include| UC05
    end

    subgraph "<<extend>> — Có điều kiện"
        UC13 -.->|extend khi trả trễ| UC12
        UC17 -.->|extend khi SP hư| UC15
    end

    style UC10 fill:#E3F2FD
    style UC12 fill:#E3F2FD
    style UC15 fill:#E8F5E9
    style UC06 fill:#FBE9E7
```
