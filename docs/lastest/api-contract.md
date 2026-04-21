# [BƯỚC 6] — RESTFUL API CONTRACTS (OPENAPI / SWAGGER SPECS)

Tài liệu này định nghĩa giao ước API (API Contract) cho 5 luồng nghiệp vụ lõi (Core Flows) đã được thiết kế trong Sequence Diagram. Thiết kế tuân thủ nguyên tắc **RESTful thuần túy**, **Stateless JWT**, và **Tối ưu hóa Payload** (chỉ truyền ID và thay đổi, không truyền toàn bộ Object).

---

## 1. Đăng nhập & Phát hành Token (UC-01)

Endpoint xử lý xác thực và trả về JWT để client sử dụng cho các request sau.

- **URL:** `/api/auth/login`
- **Method:** `POST`
- **Security:** Public (No Auth)

### Request Payload (`application/json`)
```json
{
  "username": "letan_01",
  "password": "SecurePassword123!"
}
```

### Response Payload
**200 OK**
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

**401 Unauthorized / 423 Locked**
```json
{
  "error": "ACCOUNT_LOCKED",
  "message": "Tài khoản bị khóa do nhập sai 5 lần. Vui lòng thử lại sau 15 phút.",
  "lockUntil": "2023-10-27T10:15:00Z"
}
```

---

## 2. Lập Phiếu Thuê - POS Checkout (UC-10)

Endpoint chịu trách nhiệm ghi nhận giỏ hàng, trừ kho, và tạo phiếu thuê (ACID Transaction).

- **URL:** `/api/orders/checkout`
- **Method:** `POST`
- **Security:** `Bearer Token` (Role: `LETAN`)

### Request Payload (`application/json`)
```json
{
  "khachHangId": "b1b2c3d4-e5f6-7890-1234-56789abcdef1",
  "ngayTraDuKien": "2023-10-28T18:00:00Z",
  "chiTietTrangPhuc": [
    "NBL-M-001",
    "ATC-L-002"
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
  }
}
```

### Response Payload
**200 OK** (Dùng để in biên lai)
```json
{
  "orderId": "d1b2c3d4-e5f6-7890-1234-56789abcdef3",
  "tongTienThue": 500000.00,
  "tongTienCoc": 1000000.00,
  "trangThai": "ACTIVE",
  "ngayTao": "2023-10-27T09:30:00Z"
}
```

**409 Conflict** (Kho không đủ hoặc vật phẩm đang được thuê)
```json
{
  "error": "INVENTORY_CONFLICT",
  "message": "Các vật phẩm sau không sẵn sàng",
  "conflicts": {
    "barcodes": ["NBL-M-001"],
    "phuKien": []
  }
}
```

---

## 3. Nhận Trả Đồ & Tất Toán (UC-12)

Endpoint nhận checklist tình trạng đồ từ Lễ tân, chạy Calculation Engine để tính toán tiền bồi thường/phạt, và trả về kết quả tất toán.

- **URL:** `/api/returns/settle`
- **Method:** `POST`
- **Security:** `Bearer Token` (Role: `LETAN`)

### Request Payload (`application/json`)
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
      "phiDenBu": 200000.00
    }
  ],
  "phuKienChecklist": [
    {
      "phuKienId": "c1b2c3d4-e5f6-7890-1234-56789abcdef2",
      "slTraBt": 1,
      "slTraHuHong": 1,
      "slMat": 0
    }
  ]
}
```

### Response Payload
**200 OK**
```json
{
  "orderId": "d1b2c3d4-e5f6-7890-1234-56789abcdef3",
  "trangThai": "COMPLETED",
  "settlement": {
    "tongCocDaThu": 1000000.00,
    "tongPhiTraTre": 50000.00,
    "tongPhiDenBu": 250000.00,
    "soTienCanTraKhach": 700000.00,
    "loaiGiaoDich": "CHI"
  }
}
```

---

## 4. Hoàn Tất Bảo Trì (UC-15)

Endpoint dùng cho màn hình Kanban, kéo thẻ từ cột ĐANG SỬA/GIẶT sang cột SẴN SÀNG.

- **URL:** `/api/inventory/{barcodeId}/state`
- **Method:** `PATCH`
- **Security:** `Bearer Token` (Role: `THUKHO`, `QUANLY`)

### Request Payload (`application/json`)
```json
{
  "targetState": "IN_STORE"
}
```

### Response Payload
**200 OK**
```json
{
  "barcodeId": "ATC-L-002",
  "previousState": "UNDER_REPAIR",
  "currentState": "IN_STORE",
  "updatedAt": "2023-10-29T10:00:00Z"
}
```

---

## 5. Ghi Nhận Hư Hỏng / Bảo Trì (UC-17)

Endpoint lưu lịch sử bảo trì và đổi trạng thái vật phẩm sang `UNDER_REPAIR` hoặc `WASHING`.

- **URL:** `/api/maintenance/record`
- **Method:** `POST`
- **Security:** `Bearer Token` (Role: `THUKHO`)

### Request Payload (`application/json`)
```json
{
  "barcodeId": "ATC-L-002",
  "hanhDong": "SUA_CHUA",
  "moTaLoi": "Rách tà áo trái 5cm",
  "chiPhiUocTinh": 150000.00,
  "ngayDuKienHoanTat": "2023-10-31T17:00:00Z"
}
```

### Response Payload
**201 Created**
```json
{
  "maintenanceId": "e1b2c3d4-e5f6-7890-1234-56789abcdef4",
  "barcodeId": "ATC-L-002",
  "currentState": "UNDER_REPAIR",
  "ngayDuKienHoanTat": "2023-10-31T17:00:00Z"
}
```
