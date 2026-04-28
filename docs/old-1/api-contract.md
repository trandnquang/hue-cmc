# RESTFUL API CONTRACTS

Tài liệu định nghĩa **toàn bộ** giao ước API cho hệ thống. Tuân thủ:
- **RESTful thuần túy** — Resource-oriented URL, đúng HTTP verb.
- **Stateless JWT** — Mọi request phải kèm `Authorization: Bearer <token>`.
- **Payload tối giản** — Chỉ truyền dữ liệu thay đổi, không dump toàn bộ Object.
- **RFC 7807** — Error response chuẩn hóa với `error`, `message`, `details`.

---

## MỤC LỤC ENDPOINT

| # | Method | URL | Actor | Use Case |
|---|--------|-----|-------|----------|
| 1 | POST | `/api/auth/login` | Public | UC-01 |
| 2 | POST | `/api/auth/logout` | All | UC-02 |
| 3 | PUT | `/api/auth/change-password` | All | UC-03 |
| 4 | POST | `/api/staff` | QUANLY | UC-04 |
| 5 | GET | `/api/staff` | QUANLY | UC-04 |
| 6 | PUT | `/api/staff/{id}` | QUANLY | UC-04 |
| 7 | DELETE | `/api/staff/{id}` | QUANLY | UC-04 (Soft-delete) |
| 8 | POST | `/api/staff/{id}/reset-password` | QUANLY | FR-01-05 |
| 9 | POST | `/api/orders/checkout` | LETAN | UC-10 |
| 10 | POST | `/api/returns/settle` | LETAN | UC-12 |
| 11 | POST | `/api/orders/{id}/force-close` | QUANLY | FORCE_CLOSED flow |
| 12 | PATCH | `/api/inventory/{barcodeId}/state` | THUKHO, QUANLY | UC-15/UC-16 |
| 13 | POST | `/api/maintenance/record` | THUKHO | UC-17 |
| 14 | POST | `/api/customers/{id}/blacklist` | QUANLY | FR-03-04 |
| 15 | DELETE | `/api/customers/{id}/blacklist` | QUANLY | FR-03-04 (Gỡ blacklist) |
| 16 | GET | `/api/reconciliation/daily` | QUANLY | UC-21 |
| 17 | GET | `/api/orders/overdue` | LETAN, QUANLY | UC-20 |

---

## 1. Đăng nhập & Phát hành Token (UC-01)

- **URL:** `/api/auth/login`
- **Method:** `POST`
- **Security:** Public (No Auth)
- **Rate Limit:** 10 requests/phút/IP (chống brute-force tầng network)

### Request Body
```json
{
  "username": "letan_01",
  "password": "SecurePassword123!"
}
```

### Response — 200 OK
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

### Response — 401 Unauthorized
```json
{
  "error": "BAD_CREDENTIALS",
  "message": "Tài khoản hoặc mật khẩu không đúng.",
  "remainingAttempts": 3
}
```

### Response — 423 Locked
```json
{
  "error": "ACCOUNT_LOCKED",
  "message": "Tài khoản bị tạm khóa do nhập sai 5 lần liên tiếp.",
  "lockUntil": "2023-10-27T10:15:00Z"
}
```

### Response — 403 Forbidden
```json
{
  "error": "ACCOUNT_DISABLED",
  "message": "Tài khoản bị vô hiệu hóa. Liên hệ Quản lý."
}
```

---

## 2. Đăng xuất (UC-02)

- **URL:** `/api/auth/logout`
- **Method:** `POST`
- **Security:** `Bearer Token` (All roles)
- **Note:** Server-side JWT là stateless. Endpoint này ghi audit log đăng xuất; client có trách nhiệm xóa token khỏi bộ nhớ.

### Response — 200 OK
```json
{
  "message": "Đăng xuất thành công."
}
```

---

## 3. Đổi Mật Khẩu (UC-03)

- **URL:** `/api/auth/change-password`
- **Method:** `PUT`
- **Security:** `Bearer Token` (All roles)

### Request Body
```json
{
  "currentPassword": "OldPassword123!",
  "newPassword": "NewSecurePass456!",
  "confirmPassword": "NewSecurePass456!"
}
```

### Response — 200 OK
```json
{
  "message": "Đổi mật khẩu thành công. Phiên làm việc sẽ kết thúc."
}
```

### Response — 400 Bad Request
```json
{
  "error": "PASSWORD_REUSE",
  "message": "Mật khẩu mới không được trùng với 3 mật khẩu gần nhất."
}
```

### Response — 422 Unprocessable Entity
```json
{
  "error": "VALIDATION_FAILED",
  "details": [
    { "field": "newPassword", "message": "Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ hoa và số." },
    { "field": "confirmPassword", "message": "Xác nhận mật khẩu không khớp." }
  ]
}
```

---

## 4. Quản lý Nhân viên — Tạo mới (UC-04)

- **URL:** `/api/staff`
- **Method:** `POST`
- **Security:** `Bearer Token` (Role: `QUANLY`)

### Request Body
```json
{
  "username": "thukho_02",
  "hoTen": "Trần Thị B",
  "role": "THUKHO",
  "temporaryPassword": "TempPass789!"
}
```

### Response — 201 Created
```json
{
  "id": "f1b2c3d4-e5f6-7890-1234-56789abcdef5",
  "username": "thukho_02",
  "hoTen": "Trần Thị B",
  "role": "THUKHO",
  "isActive": true,
  "createdAt": "2023-10-27T09:00:00Z"
}
```

### Response — 409 Conflict
```json
{
  "error": "USERNAME_TAKEN",
  "message": "Username 'thukho_02' đã tồn tại trong hệ thống."
}
```

---

## 5. Quản lý Nhân viên — Danh sách (UC-04)

- **URL:** `/api/staff`
- **Method:** `GET`
- **Security:** `Bearer Token` (Role: `QUANLY`)
- **Query Params:** `?role=LETAN&isActive=true&page=0&size=20`

### Response — 200 OK
```json
{
  "content": [
    {
      "id": "a1b2c3d4-e5f6-7890-1234-56789abcdef0",
      "username": "letan_01",
      "hoTen": "Nguyễn Văn A",
      "role": "LETAN",
      "isActive": true
    }
  ],
  "totalElements": 5,
  "totalPages": 1,
  "currentPage": 0
}
```

---

## 6. Quản lý Nhân viên — Cập nhật (UC-04)

- **URL:** `/api/staff/{id}`
- **Method:** `PUT`
- **Security:** `Bearer Token` (Role: `QUANLY`)

### Request Body
```json
{
  "hoTen": "Nguyễn Văn A (Cập nhật)",
  "role": "LETAN",
  "isActive": true
}
```

### Response — 200 OK
```json
{
  "id": "a1b2c3d4-e5f6-7890-1234-56789abcdef0",
  "hoTen": "Nguyễn Văn A (Cập nhật)",
  "role": "LETAN",
  "isActive": true,
  "updatedAt": "2023-10-27T10:00:00Z"
}
```

---

## 7. Quản lý Nhân viên — Vô hiệu hóa (UC-04 Soft-delete)

- **URL:** `/api/staff/{id}`
- **Method:** `DELETE`
- **Security:** `Bearer Token` (Role: `QUANLY`)
- **Note:** Không xóa vật lý. Đặt `is_deleted = true`, `is_active = false`. Trả về 409 nếu nhân viên đang có phiếu thuê ACTIVE.

### Response — 200 OK
```json
{
  "message": "Tài khoản 'letan_01' đã bị vô hiệu hóa.",
  "id": "a1b2c3d4-e5f6-7890-1234-56789abcdef0"
}
```

### Response — 409 Conflict
```json
{
  "error": "STAFF_HAS_ACTIVE_ORDERS",
  "message": "Không thể vô hiệu hóa nhân viên đang có phiếu thuê chưa tất toán.",
  "activeOrderCount": 2
}
```

---

## 8. Đặt lại Mật khẩu Nhân viên (FR-01-05)

- **URL:** `/api/staff/{id}/reset-password`
- **Method:** `POST`
- **Security:** `Bearer Token` (Role: `QUANLY`)
- **Note:** Sinh mật khẩu tạm. Ghi `LICH_SU_MAT_KHAU`. Nhân viên bắt buộc đổi mật khẩu khi đăng nhập lần tiếp.

### Request Body
```json
{
  "managerPin": "1234"
}
```

### Response — 200 OK
```json
{
  "message": "Mật khẩu đã được đặt lại thành công.",
  "temporaryPassword": "Temp@2023X",
  "forceChangeOnLogin": true
}
```

---

## 9. Lập Phiếu Thuê — POS Checkout (UC-10)

- **URL:** `/api/orders/checkout`
- **Method:** `POST`
- **Security:** `Bearer Token` (Role: `LETAN`)

### Request Body
```json
{
  "khachHangId": "b1b2c3d4-e5f6-7890-1234-56789abcdef1",
  "ngayTraDuKien": "2023-10-28T18:00:00Z",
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
    "phuongThuc": "CHUYEN_KHOAN",
    "soTienKhachDua": 1500000.00
  },
  "managerPinOverride": null
}
```

> **Tech Note:** `tinhTrangTruocThue` — Ghi chú tình trạng VẬT LÝ của item trước khi giao. `null` = hoàn hảo. `managerPinOverride` — Bắt buộc khác null nếu khách trong Blacklist.

### Response — 201 Created
```json
{
  "orderId": "d1b2c3d4-e5f6-7890-1234-56789abcdef3",
  "tongTienThue": 500000.00,
  "tongTienCoc": 1000000.00,
  "trangThai": "ACTIVE",
  "ngayTao": "2023-10-27T09:30:00Z",
  "ngayTraDuKien": "2023-10-28T18:00:00Z",
  "lichSuThanhToanId": "pay-001-uuid"
}
```

### Response — 409 Conflict (Inventory)
```json
{
  "error": "INVENTORY_CONFLICT",
  "message": "Một hoặc nhiều vật phẩm không sẵn sàng.",
  "conflicts": {
    "trangPhuc": [
      { "barcodeId": "NBL-M-001", "trangThaiHienTai": "RENTED" }
    ],
    "phuKien": [
      { "phuKienId": "c1b2...", "tenPhuKien": "Mấn", "yeuCau": 3, "tonKho": 1 }
    ]
  }
}
```

### Response — 403 Forbidden (Blacklist không có PIN)
```json
{
  "error": "BLACKLIST_PIN_REQUIRED",
  "message": "Khách hàng trong danh sách đen. Yêu cầu Quản lý xác nhận bằng PIN.",
  "khachHangId": "b1b2c3d4-e5f6-7890-1234-56789abcdef1",
  "blacklistReason": "Đã bỏ đồ lần thuê 15/09/2023"
}
```

---

## 10. Nhận Trả Đồ & Tất Toán (UC-12)

- **URL:** `/api/returns/settle`
- **Method:** `POST`
- **Security:** `Bearer Token` (Role: `LETAN`)

### Request Body
```json
{
  "orderId": "d1b2c3d4-e5f6-7890-1234-56789abcdef3",
  "ngayTraThucTe": "2023-10-28T19:30:00Z",
  "trangPhucChecklist": [
    {
      "barcodeId": "NBL-M-001",
      "tinhTrangTra": "NORMAL"
    },
    {
      "barcodeId": "ATC-L-002",
      "tinhTrangTra": "DAMAGED",
      "phiDenBu": 200000.00,
      "ghiChu": "Rách tà áo trái"
    }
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

### Response — 200 OK
```json
{
  "orderId": "d1b2c3d4-e5f6-7890-1234-56789abcdef3",
  "trangThai": "COMPLETED",
  "ngayTraThucTe": "2023-10-28T19:30:00Z",
  "settlement": {
    "tongCocDaThu": 1000000.00,
    "tongTienThue": 500000.00,
    "tongPhiTraTre": 50000.00,
    "tongPhiDenBuTrangPhuc": 200000.00,
    "tongPhiDenBuPhuKien": 50000.00,
    "tongPhiPhat": 300000.00,
    "soTienCanTraKhach": 200000.00,
    "loaiGiaoDich": "CHI",
    "lichSuThanhToanId": "pay-002-uuid"
  }
}
```

> **Công thức:** `soTienCanTraKhach = tongCocDaThu - tongTienThue - tongPhiPhat`. Dương → hoàn khách. Âm → thu thêm.

### Response — 400 Bad Request (Checklist không đủ)
```json
{
  "error": "INCOMPLETE_CHECKLIST",
  "message": "Chưa đối chiếu đủ tất cả vật phẩm trong phiếu.",
  "missing": ["NBL-M-002"]
}
```

---

## 11. Đóng Cưỡng Bức Phiếu Thuê — Force Close (FORCE_CLOSED Flow) [M-16]

Dành cho tình huống khách bỏ đi không trả đồ hoặc tranh chấp không giải quyết được.

- **URL:** `/api/orders/{id}/force-close`
- **Method:** `POST`
- **Security:** `Bearer Token` (Role: `QUANLY`)

### Request Body
```json
{
  "lyDo": "Khách rời địa điểm, không liên lạc được. CCCD: 046xxxxxxx. SĐT: 0123456789.",
  "managerPin": "1234",
  "duNoGhiNhan": 500000.00
}
```

### Response — 200 OK
```json
{
  "orderId": "d1b2c3d4-e5f6-7890-1234-56789abcdef3",
  "trangThai": "FORCE_CLOSED",
  "duNo": 500000.00,
  "lyDo": "Khách rời địa điểm...",
  "khachHangBlacklisted": true,
  "itemsChuyenVe": "AWAITING_INSPECTION",
  "processedAt": "2023-10-28T20:00:00Z"
}
```

> **Side effects tự động:** (1) `PHIEU_THUE.trang_thai = FORCE_CLOSED`, (2) Mọi item → `AWAITING_INSPECTION`, (3) `KHACH_HANG.is_blacklisted = true` với reason được auto-fill từ `lyDo`, (4) INSERT `LICH_SU_THANH_TOAN` với `loai_giao_dich = 'THU'`, `so_tien = duNoGhiNhan` (ghi nhận khoản chưa thu được).

### Response — 403 Forbidden
```json
{
  "error": "WRONG_MANAGER_PIN",
  "message": "PIN Quản lý không đúng. Hành động Force Close yêu cầu xác nhận PIN."
}
```

---

## 12. Cập nhật Trạng thái Sản phẩm — Kanban (UC-15/UC-16)

- **URL:** `/api/inventory/{barcodeId}/state`
- **Method:** `PATCH`
- **Security:** `Bearer Token` (Role: `THUKHO`, `QUANLY`)

### Request Body
```json
{
  "targetState": "IN_STORE"
}
```

> **Các chuyển trạng thái hợp lệ qua endpoint này (Thủ kho):**
> - `AWAITING_INSPECTION → IN_STORE` (đạt chuẩn ngay)
> - `AWAITING_INSPECTION → WASHING` (cần giặt)
> - `AWAITING_INSPECTION → DAMAGED` (hỏng không thể phục hồi, kèm lý do)
> - `WASHING → IN_STORE` (giặt xong)
> - `UNDER_REPAIR → IN_STORE` (sửa xong — auto-stamp `ngay_hoan_tat` trong `LICH_SU_BAO_TRI`)
> - `UNDER_REPAIR → DAMAGED` (không thể sửa — terminal state)

### Response — 200 OK
```json
{
  "barcodeId": "ATC-L-002",
  "previousState": "UNDER_REPAIR",
  "currentState": "IN_STORE",
  "maintenanceRecordClosed": true,
  "updatedAt": "2023-10-29T10:00:00Z"
}
```

### Response — 409 Conflict (FSM violation)
```json
{
  "error": "INVALID_STATE_TRANSITION",
  "message": "Không thể chuyển từ 'RENTED' sang 'IN_STORE' qua endpoint này.",
  "currentState": "RENTED",
  "targetState": "IN_STORE",
  "validTransitions": ["AWAITING_INSPECTION"]
}
```

---

## 13. Ghi Nhận Hư Hỏng / Bảo Trì (UC-17)

- **URL:** `/api/maintenance/record`
- **Method:** `POST`
- **Security:** `Bearer Token` (Role: `THUKHO`)
- **Precondition:** `barcodeId` phải đang ở trạng thái `AWAITING_INSPECTION`.

### Request Body
```json
{
  "barcodeId": "ATC-L-002",
  "hanhDong": "SUA_CHUA",
  "moTaLoi": "Rách tà áo trái 5cm, đứt 2 khuy cổ",
  "chiPhiUocTinh": 150000.00,
  "ngayDuKienHoanTat": "2023-10-31T17:00:00Z"
}
```

### Response — 201 Created
```json
{
  "maintenanceId": "e1b2c3d4-e5f6-7890-1234-56789abcdef4",
  "barcodeId": "ATC-L-002",
  "currentState": "UNDER_REPAIR",
  "hanhDong": "SUA_CHUA",
  "ngayDuKienHoanTat": "2023-10-31T17:00:00Z",
  "createdAt": "2023-10-29T09:00:00Z"
}
```

---

## 14. Blacklist Khách Hàng (FR-03-04) [M-13]

- **URL:** `/api/customers/{id}/blacklist`
- **Method:** `POST`
- **Security:** `Bearer Token` (Role: `QUANLY`)

### Request Body
```json
{
  "lyDo": "Khách trả đồ hư hỏng nặng, không chịu bồi thường. Phiếu thuê #d1b2...",
  "managerPin": "1234"
}
```

### Response — 200 OK
```json
{
  "khachHangId": "b1b2c3d4-e5f6-7890-1234-56789abcdef1",
  "hoTen": "Khách X",
  "isBlacklisted": true,
  "blacklistReason": "Khách trả đồ hư hỏng nặng...",
  "blacklistedAt": "2023-10-29T09:30:00Z",
  "blacklistedBy": "a1b2c3d4-e5f6-7890-1234-56789abcdef0"
}
```

### Response — 403 Forbidden
```json
{
  "error": "WRONG_MANAGER_PIN",
  "message": "PIN Quản lý không đúng."
}
```

---

## 15. Gỡ Blacklist Khách Hàng (FR-03-04) [M-13 inverse]

- **URL:** `/api/customers/{id}/blacklist`
- **Method:** `DELETE`
- **Security:** `Bearer Token` (Role: `QUANLY`)

### Request Body
```json
{
  "lyDo": "Khách đã thanh toán đủ khoản nợ tồn đọng. Biên lai CK #REF2023...",
  "managerPin": "1234"
}
```

### Response — 200 OK
```json
{
  "khachHangId": "b1b2c3d4-e5f6-7890-1234-56789abcdef1",
  "isBlacklisted": false,
  "removedAt": "2023-10-30T10:00:00Z",
  "removedBy": "a1b2c3d4-e5f6-7890-1234-56789abcdef0"
}
```

---

## 16. Chốt Ca / Đối Soát Dòng Tiền (UC-21) [M-15]

- **URL:** `/api/reconciliation/daily`
- **Method:** `GET`
- **Security:** `Bearer Token` (Role: `QUANLY`)
- **Query Params:** `?date=2023-10-27` (ISO 8601 date. Default: today)

### Response — 200 OK
```json
{
  "ngayChot": "2023-10-27",
  "tongHop": {
    "thu": {
      "tienMat": 3500000.00,
      "chuyenKhoan": 2000000.00,
      "tongThu": 5500000.00
    },
    "chi": {
      "tienMat": 800000.00,
      "chuyenKhoan": 0.00,
      "tongChi": 800000.00
    },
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
      "ghiChu": "Thu cọc - Phiếu thuê #PT20231027001",
      "thoiGian": "2023-10-27T09:30:00Z",
      "nhanVienThucHien": "Nguyễn Văn A"
    }
  ],
  "exportUrl": "/api/reconciliation/daily/export?date=2023-10-27&format=xlsx"
}
```

> **Công thức:** `soTienMatThucTeTrongKet = SUM(so_tien WHERE loai='THU' AND phuong_thuc='TIEN_MAT') - SUM(so_tien WHERE loai='CHI' AND phuong_thuc='TIEN_MAT')`. Số này phải khớp với kiểm đếm tiền mặt vật lý trong két.

---

## 17. Cảnh Báo Phiếu Quá Hạn (UC-20)

- **URL:** `/api/orders/overdue`
- **Method:** `GET`
- **Security:** `Bearer Token` (Role: `LETAN`, `QUANLY`)
- **Query Params:** `?page=0&size=20`
- **Note:** Auto-refresh mỗi 15 phút theo SRS FR-07-03.

### Response — 200 OK
```json
{
  "content": [
    {
      "orderId": "d1b2c3d4-e5f6-7890-1234-56789abcdef3",
      "khachHang": {
        "id": "b1b2...",
        "hoTen": "Khách Y",
        "soDienThoai": "0987654321"
      },
      "ngayTraDuKien": "2023-10-27T18:00:00Z",
      "soGioQuaHan": 3.5,
      "phiPhatUocTinh": 75000.00,
      "danhSachBarcode": ["NBL-M-001", "ATC-L-002"]
    }
  ],
  "totalElements": 3,
  "asOf": "2023-10-27T21:30:00Z"
}
```

---

## PHỤ LỤC: CHUẨN ERROR RESPONSE (RFC 7807)

Mọi lỗi đều trả về cấu trúc nhất quán:
```json
{
  "error": "ERROR_CODE_SNAKE_UPPER",
  "message": "Mô tả lỗi thân thiện với người dùng (tiếng Việt).",
  "details": [],
  "timestamp": "2023-10-27T09:30:00Z",
  "path": "/api/orders/checkout"
}
```

| HTTP Code | Ý nghĩa | Error Code mẫu |
|-----------|---------|----------------|
| 400 | Validation failed | `VALIDATION_FAILED` |
| 401 | Token hết hạn / không hợp lệ | `TOKEN_EXPIRED` |
| 403 | Không đủ quyền | `FORBIDDEN`, `WRONG_MANAGER_PIN` |
| 404 | Resource không tồn tại | `ORDER_NOT_FOUND` |
| 409 | Xung đột nghiệp vụ | `INVENTORY_CONFLICT`, `INVALID_STATE_TRANSITION` |
| 423 | Tài khoản bị khóa | `ACCOUNT_LOCKED` |
| 500 | Lỗi hệ thống (rollback) | `TRANSACTION_FAILED` |
