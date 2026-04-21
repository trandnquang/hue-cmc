```mermaid
stateDiagram-v2
    %% Định nghĩa các trạng thái
    state "Sẵn sàng (Có thể cho thuê)" as San_sang
    state "Đang thuê (Khách đang giữ)" as Dang_thue
    state "Chờ kiểm định (Thủ kho đang xét)" as Cho_kiem_dinh
    state "Đang giặt (Tại tiệm giặt ủi)" as Dang_giat
    state "Đang sửa (Tại thợ sửa đồ)" as Dang_sua

    %% Điểm khởi tạo
    [*] --> San_sang : Nhập kho mới

    %% Luồng chuyển trạng thái thông thường
    San_sang --> Dang_thue : A1 · UC-36 (Chốt phiếu thuê)
    Dang_thue --> Cho_kiem_dinh : A1 · UC-42 (Nhận đồ từ khách)
    Cho_kiem_dinh --> San_sang : A2 · UC-51 (Kiểm định OK)
    Cho_kiem_dinh --> Dang_giat : A2 · UC-51 (Cần giặt)
    Cho_kiem_dinh --> Dang_sua : A2 · UC-51 (Cần sửa)

    %% Luồng chuyển sau khi hoàn tất xử lý ngoài (nét đứt)
    %% Note: Mermaid StateDiagram rendering mặc định mũi tên liền, 
    %% nhưng logic vẫn đảm bảo đúng chiều như bản vẽ.
    Dang_giat --> San_sang : A2 · UC-12 (Nhận lại từ giặt)
    Dang_sua --> Cho_kiem_dinh : A2 · UC-12 (Nhận lại từ sửa)
```


### Vòng đời trạng thái trang phục

Mỗi trang phục tại bất kỳ thời điểm nào đều phải thuộc đúng một trong 5 trạng thái dưới đây. Hệ thống chỉ cho phép các chuyển trạng thái hợp lệ được liệt kê trong bảng — mọi chuyển trạng thái ngoài danh sách đều bị chặn.

**Định nghĩa 5 trạng thái:**

| Trạng thái | Ý nghĩa | Hiển thị kho |
| :--- | :--- | :--- |
| **Sẵn sàng** | Đồ sạch, đủ phụ kiện, treo trên giá — có thể cho thuê ngay | Tính vào tồn kho khả dụng |
| **Đang thuê** | Khách đang giữ, phiếu thuê đang mở | Không hiển thị để chọn |
| **Chờ kiểm định** | Khách vừa trả, Thủ kho chưa kiểm tra xong | Không hiển thị để chọn |
| **Đang giặt** | Đang ở tiệm giặt ủi bên ngoài | Không hiển thị để chọn |
| **Đang sửa** | Đang ở thợ sửa đồ, có ghi nhận lỗi cụ thể | Không hiển thị để chọn |

**Bảng chuyển trạng thái hợp lệ:**

| Từ trạng thái | Sang trạng thái | Actor | Trigger | Tự động? |
| :--- | :--- | :--- | :--- | :--- |
| Sẵn sàng | Đang thuê | System | A1 chốt phiếu thuê (UC-36) | Tự động |
| Đang thuê | Chờ kiểm định | System | A1 hoàn thành UC-42 (nhận đồ từ khách) | Tự động |
| Chờ kiểm định | Sẵn sàng | A2 (Thủ kho) | Kiểm định xong, đồ không hư hỏng (UC-51) | Thủ công |
| Chờ kiểm định | Đang giặt | A2 (Thủ kho) | Đồ cần giặt, gửi tiệm (UC-51) | Thủ công |
| Chờ kiểm định | Đang sửa | A2 (Thủ kho) | Phát hiện hư hỏng, gửi thợ sửa (UC-51, UC-52) | Thủ công |
| Đang giặt | Sẵn sàng | A2 (Thủ kho) | Nhận lại đồ từ tiệm giặt, đạt chuẩn (UC-12) | Thủ công |
| Đang sửa | Chờ kiểm định | A2 (Thủ kho) | Nhận lại từ thợ sửa — BẮT BUỘC qua kiểm định lại | Thủ công |
| Nhập kho mới | Sẵn sàng | A3 (Quản lý) | Thêm trang phục mới vào hệ thống (UC-10, UC-11) | Thủ công |

**Các chuyển trạng thái bị chặn (hệ thống phải từ chối):**

| Chuyển trạng thái bị cấm | Lý do |
| :--- | :--- |
| Đang sửa → Sẵn sàng **(Bị chặn)** | Đồ vừa sửa xong phải qua kiểm định lại trước khi cho thuê, tránh giao đồ chưa đạt chuẩn |
| Đang thuê → Sẵn sàng **(Bị chặn)** | Không thể bỏ qua bước nhận đồ và kiểm định |
| Sẵn sàng → Chờ kiểm định **(Bị chặn)** | Trạng thái này chỉ được gán sau khi có phiếu thuê thực sự |
| Đang giặt → Đang sửa **(Bị chặn)** | Phải nhận lại đồ từ tiệm giặt trước, không chuyển trực tiếp sang sửa |

*Ràng buộc hệ thống quan trọng:* Chỉ có trạng thái "Sẵn sàng" mới được hiển thị trong giao diện chọn trang phục của Lễ tân (UC-31). Hệ thống phải lọc tự động — Lễ tân không cần (và không thể) thủ công kiểm tra trạng thái từng bộ đồ.

---

### BR-08 — Quy tắc đồng thời (Concurrency)

Khi 2 nhân viên cùng lúc chọn cùng 1 bộ đồ cho 2 khách khác nhau — bộ đó có trạng thái "Sẵn sàng" với cả hai — ai được ưu tiên? Hệ thống phải có quy tắc:
* First-come-first-served theo timestamp?
* Bộ đồ bị "giữ chỗ" ngay khi Lễ tân chọn (UC-31) hay chỉ khi chốt (UC-36)?
