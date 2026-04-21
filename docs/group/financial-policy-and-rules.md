### Chính sách tài chính & Quy tắc nghiệp vụ

#### BR-01 — Chính sách đặt cọc
Áp dụng cho mô hình thuê trong ngày (2–4 giờ), trả tại quầy.
* **Tiền_cọc** = Tổng_giá_trị_đơn_thuê × Tỷ_lệ_cọc (%)

| Phân khúc khách | Tỷ lệ cọc đề xuất | Lý do |
| :--- | :--- | :--- |
| **Khách lần đầu / vãng lai** | 50% Mặc định | Phù hợp thị trường; đủ bảo vệ phụ kiện đắt tiền |
| **Khách thân thiết (≥ 3 lần)** | 30% | Ưu đãi; khuyến khích quay lại |
| **Khách VIP (≥ 10 lần)** | 0% hoặc CCCD | Miễn cọc tiền, chỉ giữ giấy tờ |
| **Không có tiền mặt** | CCCD / Hộ chiếu | Chấp nhận thay thế; bắt buộc chụp ảnh đối chứng |

**Ràng buộc hệ thống:** Hệ thống KHÔNG cho phép chốt phiếu thuê (UC-36) nếu chưa ghi nhận ít nhất một hình thức cọc hợp lệ. Khi khách là VIP (≥ 10 lần), hệ thống tự động đề xuất miễn cọc nhưng vẫn yêu cầu Lễ tân xác nhận thủ công trước khi chốt.

---

#### BR-02 — Chính sách phí quá hạn
* **Số_giờ_trễ** = Thời Điểm Trả Thực Tế − Hạn Trả Đã Hẹn (làm tròn LÊN đến giờ nguyên)
* **Phí Quá Hạn** = Số_giờ_trễ × Đơn Giá Phạt Mỗi Giờ (VNĐ)

| Mức trễ | Xử lý đề xuất | Quy đổi tương đương thị trường |
| :--- | :--- | :--- |
| **≤ 30 phút** | Grace period — không tính phí | Giảm ma sát, giữ thiện cảm khách |
| **30 phút → 4 giờ** | 15.000đ / giờ Mặc định | ≈ 30% đơn 200k / 4 giờ trễ |
| **4 giờ → 8 giờ** | 20.000đ / giờ | Tăng dần để có tính răn đe |
| **> 8 giờ / qua đêm** | Tính thêm 1 ngày thuê | = 100% giá trị đơn thuê thêm 1 ngày |

**Ràng buộc hệ thống:** Phí quá hạn được tính TỰ ĐỘNG dựa trên timestamp hệ thống tại UC-44. Lễ tân không được tự ý miễn phí — chỉ Quản lý có quyền override và phải ghi lý do.
*Ví dụ:* Khách hẹn trả lúc 14:00, thực tế trả lúc 17:45. Số giờ trễ = 3 giờ 45 phút → làm tròn lên = 4 giờ. Phí = 4 × 15.000đ = 60.000đ. (Nếu trả lúc 23:00 → trễ 9 giờ → tính thêm 1 ngày thuê thay vì tính giờ.)

---

#### BR-03 — Chính sách phí đền bù hư hỏng

| Mức độ | Loại hư hỏng điển hình | Mức đền bù đề xuất |
| :--- | :--- | :--- |
| **Nhẹ** | Bẩn thường, cần giặt thêm | 20.000 – 50.000đ |
| **Trung bình** | Rách nhỏ, đứt chỉ, mất ghim / quạt | 50.000 – 200.000đ |
| **Nặng** | Rách lớn, mất trâm cài / ngọc bội | 200.000đ – giá trị thực tế |
| **Mất toàn bộ** | Mất cả bộ hoặc phụ kiện không thu hồi | Theo giá định giá sản phẩm trong hệ thống |

**Ràng buộc hệ thống:** Chỉ Thủ kho (A2) được phép nhập mức đền bù tại UC-53. Lễ tân chỉ hiển thị kết quả và đưa vào hóa đơn tại UC-44. Quản lý thiết lập khung giá tham chiếu tại UC-62.

---

#### BR-04 — Công thức tất toán cuối cùng System tự động
**BUSINESS RULE · UC-45**
* **Số Tiền Thanh Toán** = Tiền Thuê + Phí Quá Hạn + Phí Đền Bù − Tiền_cọc
    * Nếu kết quả > 0 → Khách thanh toán phần còn lại
    * Nếu kết quả < 0 → Cửa hàng hoàn lại tiền cho khách
    * Nếu kết quả = 0 → Giao dịch cân bằng, hoàn CCCD (nếu có)

**Lưu ý quan trọng:** Phí Đền Bù chỉ được đưa vào công thức SAU KHI có xác nhận từ UC-53 (Thủ kho). Nếu Thủ kho chưa xác nhận, hệ thống hiển thị trạng thái "Chờ kiểm định" và CHẶN UC-45 lẫn UC-46.

**Precondition để UC-45 được kích hoạt:**
* Checklist UC-41 đã hoàn thành (đủ số lượng trang phục)
* UC-53 đã có kết quả từ Thủ kho (hoặc Thủ kho xác nhận "không hư hỏng")
* Phí quá hạn đã được hệ thống tính tự động (UC-44)
* Nếu thiếu bất kỳ điều kiện nào → nút "Tất toán" bị disable trên giao diện.

---

#### BR-05 — Cấu trúc định giá thuê
Phụ kiện đi kèm (mấn, quạt, trâm, ngọc bội...) được cung cấp miễn phí — không xuất hiện trong cột giá trên hóa đơn. Tuy nhiên khách vẫn chịu trách nhiệm vật chất nếu mất hoặc hư hỏng (áp dụng BR-03).

**Công thức tính tiền thuê:**
* **Tiền Thuê** = Giá_y_phục Chính *(Phụ kiện đi kèm = 0đ trên hóa đơn — không có hạng mục này)*

**Đơn giá y phục chính theo loại (Quản lý cấu hình tại UC-60):**

| Loại y phục | Giá tham khảo / lượt | Ghi chú |
| :--- | :--- | :--- |
| **Áo Ngũ Thân** | 150.000 – 250.000đ | Phổ biến nhất |
| **Áo Nhật Bình** | 200.000 – 350.000đ | Phụ kiện đi kèm nhiều hơn |
| **Áo Tấc / Quan phục** | 250.000 – 500.000đ | Bộ cao cấp |

*(Bảng giá trên là ví dụ tham khảo. Quản lý thiết lập giá thực tế qua giao diện cấu hình mà không cần can thiệp kỹ thuật. Size (S/M/L/XL) không phân biệt giá.)*

*Ví dụ minh họa:*
Khách chọn: 1 bộ Nhật Bình + trâm cài + ngọc bội + quạt
* Tiền_thuê = 250.000đ ← chỉ tính y phục chính
* Tiền Cọc = 250.000 × 50% = 125.000đ
* Hóa đơn ghi: "Nhật Bình — 250.000đ" (phụ kiện không hiện giá)

**Ràng buộc hệ thống (UC-60, UC-35):** Lễ tân không được sửa đơn giá trực tiếp trên phiếu thuê. Chỉ chọn loại y phục — hệ thống tự áp giá. Nếu cần giá đặc biệt (đoàn, sự kiện), chỉ Quản lý được override và phải ghi lý do.

#### Quy tắc phụ kiện
Phụ kiện miễn phí về giá nhưng không miễn trách nhiệm vật chất. Hệ thống phải tách rõ hai luồng dữ liệu này.

| Khía cạnh | Quy tắc | Hệ thống xử lý |
| :--- | :--- | :--- |
| **Giá trên hóa đơn** | 0đ — không hiển thị *(Miễn phí)* | UC-35 không tính phụ kiện vào Tiền_thuê |
| **Ghi nhận khi cho thuê** | Bắt buộc liệt kê đủ vào phiếu *(Bắt buộc)* | UC-33: Lễ tân chọn checklist phụ kiện đi kèm, lưu vào phiếu thuê |
| **Đối chiếu khi trả** | Bắt buộc kiểm tra từng món *(Bắt buộc)* | UC-41: Hệ thống hiển thị lại danh sách phụ kiện trong phiếu để Lễ tân tick từng món |
| **Mất / hư hỏng phụ kiện** | Áp dụng đền bù theo BR-03 *(Vẫn đền)* | Thủ kho nhập mức đền bù tại UC-53; hệ thống cộng vào UC-44 |