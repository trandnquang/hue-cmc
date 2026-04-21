### S1 · Quản trị hệ thống — 3 UC

| ID mới | Tên use case | Actor | Mô tả vai trò |
| :--- | :--- | :--- | :--- |
| UC-01 | Đăng nhập / Đăng xuất | A1, A2, A3 | Xác thực danh tính và khởi tạo phiên làm việc cho mọi actor trong hệ thống |
| UC-02 | Quản lý người dùng | A3 | Tạo mới, chỉnh sửa thông tin hoặc khóa tài khoản nhân viên |
| UC-03 | Phân quyền vai trò (RBAC) | A3 | Gán vai trò Lễ tân / Thủ kho / Quản lý cho từng tài khoản, kiểm soát quyền truy cập toàn hệ thống |

---

### S2 · Quản lý tài sản & kho hàng — 5 UC

| ID mới | Tên use case | Actor | Mô tả vai trò |
| :--- | :--- | :--- | :--- |
| UC-10 | Quản lý danh mục & thông tin trang phục | A3 | Thêm, sửa, ẩn trang phục trong danh mục; quản lý thông tin chi tiết gồm loại, kích cỡ và hình ảnh minh họa |
| UC-11 | Gán / quản lý Unique ID | A3 | Cấp mã định danh duy nhất cho từng đơn vị trang phục vật lý, là nền tảng để theo dõi vòng đời |
| UC-12 | Cập nhật trạng thái trang phục | A2, A3 | Chuyển trạng thái thủ công (Sẵn sàng / Đang giặt / Đang sửa) khi nhập kho mới hoặc xử lý ngoại lệ |
| UC-13 | Tra cứu tồn kho theo trạng thái | A1, A2, A3 | Lọc và hiển thị danh sách trang phục theo trạng thái thực tế tại bất kỳ thời điểm nào |
| UC-14 | Xem lịch sử vòng đời theo Unique ID | A1, A2, A3 | Tra cứu toàn bộ lịch sử thuê, trả và bảo trì của một đơn vị trang phục cụ thể qua mã định danh |

---

### S3 · Quản lý khách hàng — 4 UC

| ID mới | Tên use case | Actor | Mô tả vai trò |
| :--- | :--- | :--- | :--- |
| UC-20 | Tra cứu khách hàng | A1 | Tìm kiếm hồ sơ khách hàng theo số điện thoại hoặc định danh để kiểm tra trước khi giao dịch |
| UC-21 | Tạo mới / cập nhật hồ sơ khách hàng | A1 | Nhập thông tin khách hàng mới hoặc cập nhật dữ liệu hiện có vào hệ thống |
| UC-22 | Xem lịch sử thuê / trả | A1, A3 | Xem toàn bộ các giao dịch đã thực hiện của một khách hàng, hỗ trợ tư vấn và kiểm tra nợ |
| UC-23 | Phân loại khách hàng thân thiết | A1, A3 | Gắn nhãn và phân hạng khách hàng dựa trên tần suất thuê, hỗ trợ chính sách ưu đãi |

---

### S4 · Nghiệp vụ cho thuê — 8 UC

| ID mới | Tên use case | Actor | Mô tả vai trò |
| :--- | :--- | :--- | :--- |
| UC-30 | Lập phiếu thuê | A1 | UC gốc khởi tạo toàn bộ giao dịch cho thuê; bao gồm (include) các UC-31 đến UC-37 |
| UC-31 | Chọn trang phục từ danh mục | A1 | Duyệt danh mục hình ảnh, chọn trang phục và tự động kiểm tra khả dụng rồi giữ chỗ |
| UC-32 | Ghi nhận lịch hẹn trả | A1 | Xác định thời hạn thuê, làm cơ sở tính phí quá hạn về sau |
| UC-33 | Ghi nhận tài sản thế chấp | A1 | Lưu thông tin tiền cọc hoặc giấy tờ tùy thân khách để lại, liên kết với phiếu thuê |
| UC-34 | Lưu ảnh đối chứng tài sản thế chấp | A1 | Chụp và đính kèm hình ảnh CCCD / tiền cọc vào hồ sơ, làm bằng chứng tranh chấp |
| UC-35 | Tính tiền thuê dự kiến | System | Tự động tính tổng tiền thuê theo bảng giá cấu hình sẵn khi lập phiếu |
| UC-36 | Chốt phiếu thuê & phát hành biên nhận | A1 | Xác nhận toàn bộ thông tin, khóa phiếu thuê và in biên nhận giao cho khách |
| UC-37 | Tra cứu / xem lại hóa đơn | A1 | Cho phép Lễ tân tìm lại các phiếu thuê đã lập trong ca làm việc để đối soát |

---

### S5 · Nghiệp vụ nhận trả đồ — 8 UC

| ID mới | Tên use case | Actor | Mô tả vai trò |
| :--- | :--- | :--- | :--- |
| UC-40 | Nhận đồ theo phiếu thuê | A1 | UC gốc khởi tạo quy trình nhận trả; tra cứu phiếu thuê gốc để đối chiếu |
| UC-41 | Checklist đối chiếu số lượng & phụ kiện | A1 | Xác nhận từng món trang phục và phụ kiện được trả đủ theo danh sách trong phiếu thuê |
| UC-42 | Ghi nhận tình trạng trả đồ sơ bộ | A1 | Lễ tân ghi nhận quan sát ban đầu về tình trạng đồ trước khi bàn giao Thủ kho kiểm định |
| UC-43 | Chuyển trạng thái sang Chờ kiểm định | System | Hệ thống tự động cập nhật trạng thái trang phục ngay khi UC-42 hoàn thành |
| UC-44 | Tính phí phát sinh | A1 | Tính phí quá hạn tự động theo thời gian; phí hư hỏng chờ xác nhận từ UC-54 (Thủ kho) |
| UC-45 | Tất toán hóa đơn | A1 | Tổng hợp tiền thuê + phí phát sinh − tiền cọc, chốt số tiền khách cần thanh toán |
| UC-46 | Hoàn cọc / trả giấy tờ thế chấp | A1 | Trả lại CCCD hoặc tiền cọc cho khách sau khi có xác nhận đủ điều kiện từ UC-55 (Thủ kho) |
| UC-47 | In / phát hành biên lai tất toán | A1 | Xuất biên lai cuối cùng xác nhận giao dịch đã hoàn tất cho khách giữ |

---

### S6 · Kiểm định & bảo trì tài sản — 5 UC

| ID mới | Tên use case | Actor | Mô tả vai trò |
| :--- | :--- | :--- | :--- |
| UC-50 | Kiểm định sản phẩm sau trả | A2 | Thủ kho kiểm tra kỹ tình trạng vật lý trang phục từ trạng thái Chờ kiểm định |
| UC-51 | Cập nhật trạng thái vòng đời | A2 | Chuyển trang phục sang Đang giặt, Đang sửa hoặc Sẵn sàng dựa trên kết quả kiểm định |
| UC-52 | Ghi nhận lỗi, hư hỏng & lịch sử bảo trì | A2 | Mô tả loại lỗi, ghi ngày gửi sửa / ngày nhận lại và tích lũy lịch sử bảo trì cho từng bộ đồ |
| UC-53 | Xác nhận phí đền bù hư hỏng | A2 | Thủ kho xác định mức đền bù dựa trên mức độ hư hại, làm căn cứ để UC-44 tính phí phát sinh |
| UC-54 | Xác nhận đủ điều kiện hoàn cọc | A2 | Thủ kho phát tín hiệu cho phép Lễ tân thực hiện UC46 sau khi xác nhận đồ không hư hỏng hoặc đã xử lý xong phát sinh |

---

### S7 · Cấu hình & báo cáo — 6 UC

| ID mới | Tên use case | Actor | Mô tả vai trò |
| :--- | :--- | :--- | :--- |
| UC-60 | Thiết lập đơn giá thuê | A3 | Cấu hình bảng giá theo loại trang phục và thời hạn thuê, áp dụng cho UC-35 |
| UC-61 | Thiết lập phí phạt quá hạn | A3 | Định nghĩa mức phí tính theo giờ hoặc ngày quá hạn, áp dụng cho UC-44 |
| UC-62 | Thiết lập phí đền bù hư hỏng | A3 | Định nghĩa khung mức đền bù theo loại lỗi, làm tham chiếu cho UC-53 |
| UC-63 | Báo cáo doanh thu | A3 | Tổng hợp và hiển thị doanh thu theo ngày, tháng, năm với bộ lọc linh hoạt |
| UC-64 | Thống kê tần suất sử dụng trang phục | A3 | Phân tích số lần thuê của từng bộ đồ, hỗ trợ quyết định nhập thêm hoặc thanh lý |
| UC-65 | Danh sách / cảnh báo phiếu thuê quá hạn | A1, A3 | Hiển thị danh sách phiếu đã quá hạn trả; cảnh báo tự động khi đến giờ trả |
