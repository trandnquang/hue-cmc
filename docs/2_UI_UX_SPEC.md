# ĐẶC TẢ GIAO DIỆN VÀ TRẢI NGHIỆM NGƯỜI DÙNG (USER INTERFACE & USER EXPERIENCE SPECIFICATION)

Giao diện người sử dụng (HCI - Human-Computer Interaction) là phương tiện giao tiếp cốt lõi giữa hệ thống và con người. Khái niệm thiết kế giao diện không chỉ dừng lại ở mặt thẩm mỹ mà còn phải đáp ứng các yêu cầu về yếu tố con người, thời gian đáp ứng và khả năng phục hồi lỗi. Đối với Hệ thống Quản lý Cửa hàng Cho thuê Cổ phục, giao diện được phát triển dưới dạng ứng dụng Web Đơn trang (Single Page Application) chạy trên mạng cục bộ (LAN), hướng tới mục tiêu tối ưu hóa trải nghiệm tương tác trên màn hình cảm ứng (Touch-friendly UI) nhằm giảm thiểu thời gian đào tạo nhân sự và tăng cường tốc độ xử lý giao dịch.

## 1. Nền Tảng Thiết Kế Và Yếu Tố Con Người (Design Foundations & Human Factors)

Cơ sở thiết kế giao diện được xây dựng dựa trên sự phân tích các nhiệm vụ nhận biết và điều khiển của người sử dụng. Những nhân viên lễ tân và thủ kho thường xuyên làm việc trong môi trường áp lực cao, đặc biệt vào các mùa cao điểm du lịch tại Huế, do đó, hình ảnh hệ thống (System Image) phải phản ánh đúng mô hình nhận thức của họ về quy trình cho thuê truyền thống nhưng với mức độ tự động hóa cao.

Phong cách tương tác chủ đạo được lựa chọn là mô hình Trỏ và Nhặt (Point-and-Tap) kết hợp với giao diện Hướng Cửa Sổ (Window-oriented). Việc nhập liệu bằng bàn phím vật lý được hạn chế tối đa để tránh lỗi đánh máy và sự chậm trễ. Thời gian hệ thống đáp ứng (Response Time) đóng vai trò sống còn; hệ thống cục bộ bảo đảm độ trễ khi tải hình ảnh sản phẩm và thực hiện các truy vấn dữ liệu gần như bằng không (Zero-latency), giúp thao tác quét mã vạch và hiển thị thông tin diễn ra mượt mà. Toàn bộ các tệp hình ảnh, từ ảnh đại diện (thumbnail) của trang phục đến hình ảnh ghi nhận hư hỏng, đều được lưu trữ và phân phối trực tiếp từ một thư mục tĩnh trên máy chủ nội bộ thay vì phụ thuộc vào các dịch vụ lưu trữ đám mây.[1, 22]

Hệ thống xử lý thông báo lỗi (Error Handling) được thiết kế theo nguyên tắc cung cấp phản hồi có ý nghĩa. Các thông báo không mang tính trách móc mà hướng dẫn người dùng cách khắc phục vấn đề, ví dụ như hiển thị cảnh báo trực quan khi kết nối máy quét mã vạch bị gián đoạn hoặc khi không thể tìm thấy dữ liệu khách hàng từ mã e-KYC, kèm theo các tín hiệu thị giác dễ nhận biết.

## 2. Đặc Tả Chi Tiết Các Phân Hệ Giao Diện (Detailed UI Specifications)

Sự phân bổ chức năng được tổ chức theo các vùng màn hình (screen regions) hài hòa, tối ưu hóa theo quy trình nghiệp vụ thay vì ép người dùng phải chuyển đổi qua lại giữa nhiều trang khác nhau.

### 2.1. Phân Hệ Lập Phiếu Thuê (Point of Sale - Checkout Interface)

Màn hình lập phiếu thuê (POS) là trung tâm giao dịch của cửa hàng, được cấu trúc theo dạng chia đôi màn hình (Split-pane layout), một tiêu chuẩn phổ biến trong các hệ thống bán lẻ giúp duy trì ngữ cảnh trực quan cho người sử dụng.[1, 22]

Khu vực bên trái (chiếm khoảng 60% diện tích màn hình) dành riêng cho danh mục sản phẩm (Catalog Pane). Phần trên cùng là thanh công cụ tìm kiếm và lọc dữ liệu, nơi con trỏ chuột luôn được ưu tiên tự động kích hoạt (auto-focus) vào ô nhập mã để sẵn sàng tiếp nhận tín hiệu từ thiết bị quét mã vạch hoặc mã RFID phần cứng.[23] Hệ thống phân loại thông tin bằng các thẻ lọc (chips) như "Nhật Bình", "Áo Tấc", "Phụ Kiện", cho phép nhân viên thu hẹp phạm vi tìm kiếm một cách nhanh chóng.

Bên dưới thanh tìm kiếm là một lưới (grid) hiển thị các thẻ sản phẩm (Product Cards). Mỗi thẻ sản phẩm là một biểu diễn đồ họa trực quan bao gồm ảnh đại diện có độ phân giải cao được tải trực tiếp từ máy chủ cục bộ, chiếm phần lớn không gian thẻ nhằm tối ưu hóa sự nhận diện thị giác. Các thông tin văn bản như tên mẫu, màu sắc, kích cỡ và mã định danh (Unique ID) được gộp nhóm gọn gàng ở phần dưới của thẻ. Tính hiệu quả của việc hiển thị dữ liệu được kiểm soát chặt chẽ: chỉ những thực thể đang ở trạng thái "Sẵn sàng" (AVAILABLE) mới được phép xuất hiện trên lưới này, ngăn chặn việc nhân viên chọn nhầm sản phẩm đang được bảo trì hoặc đã cho thuê.

Khu vực bên phải (chiếm 40% diện tích) đóng vai trò là Giỏ hàng và Bảng tính toán quyết toán (Cart & Calculation Board). Tại đây, mọi sản phẩm được chọn từ khu vực danh mục sẽ xuất hiện dưới dạng một danh sách động. Nhân viên có thể dễ dàng tăng giảm số lượng ngày thuê thông qua các nút bấm cộng/trừ trực quan. Bảng tính toán tự động cập nhật tổng chi phí thuê và giá trị tiền cọc dự kiến theo thời gian thực (Real-time calculation), loại bỏ hoàn toàn các lỗi sai số do tính nhẩm thủ công.

Khi quy trình chuyển sang bước định danh và thanh toán, giao diện sử dụng các cửa sổ nổi (Modal/Dialog) để đóng khung thông tin. Modal e-KYC kích hoạt luồng dữ liệu từ camera cục bộ để quét thẻ CCCD, đi kèm với các thông báo trấn an về quyền riêng tư dữ liệu.[3, 4] Tương tự, Modal Ký quỹ hiển thị mã VietQR động được phóng to chiếm trung tâm màn hình, đảm bảo khách hàng có thể quét mã từ khoảng cách thuận tiện, cùng với hiệu ứng tải (loading spinner) chờ tín hiệu xác nhận từ Webhook.

### 2.2. Phân Hệ Trả Đồ Và Đánh Giá Hư Hỏng (Check-in & Verification Interface)

Màn hình hoàn trả trang phục được thiết kế nhằm tối ưu hóa nhiệm vụ đối chiếu và nhận biết thông tin. Thay vì bố cục chia đôi bất đối xứng như màn hình POS, màn hình Check-in sử dụng bố cục song song để người dùng có thể so sánh tình trạng quá khứ và hiện tại của sản phẩm.

Khu vực trên cùng là thanh công cụ truy xuất nhanh, cho phép tìm kiếm hóa đơn thông qua số điện thoại khách hàng, mã hóa đơn hoặc bằng cách quét trực tiếp mã vạch trên sản phẩm đang được trả lại. Khi một hóa đơn được kích hoạt, khu vực trung tâm màn hình sẽ hiển thị thông tin đối chứng theo từng sản phẩm.

Cột bên trái của giao diện đối chứng cung cấp hình ảnh và trạng thái của trang phục tại thời điểm bàn giao cho khách (ảnh lưu trữ cục bộ), bao gồm các ghi chú về những lỗi nhỏ đã tồn tại từ trước. Cột bên phải cung cấp một bộ công cụ đánh giá tình trạng hiện tại, với các nút trạng thái được gán nhãn rõ ràng: "Nguyên vẹn", "Hư hỏng", "Mất phụ kiện".

Nếu nhân viên lễ tân nhấn chọn nút "Hư hỏng", một quy trình phụ (sub-process) sẽ được khởi tạo thông qua một cửa sổ nổi. Cửa sổ này kết nối với webcam tại quầy, cho phép nhân viên chụp ảnh bằng chứng về các vết rách hoặc vết ố mới. Một danh sách thả xuống (Dropdown) phân loại mức độ nghiêm trọng (Nhẹ, Trung bình, Nặng) sẽ được hiển thị để nhân viên lựa chọn, qua đó hệ thống sẽ tự động ánh xạ vào cấu trúc dữ liệu để áp dụng mức phí bồi thường tương ứng. Toàn bộ bảng tính toán quyết toán ở góc dưới màn hình sẽ tự động cập nhật các khoản khấu trừ hoặc yêu cầu thu thêm dựa trên sự tương tác này, đảm bảo tính minh bạch tuyệt đối trước khi kết xuất hóa đơn cuối cùng.

### 2.3. Phân Hệ Bảng Điểu Khiển Kho Hàng (Warehouse Kanban Board)

Đối với nghiệp vụ của thủ kho, việc quản lý vòng đời sản phẩm đòi hỏi một cái nhìn tổng quan và khả năng điều hướng trạng thái linh hoạt. Giao diện được xây dựng dưới dạng Bảng Kanban (Kanban Board), một công cụ trực quan hóa luồng công việc vô cùng hiệu quả.

Bảng Kanban được chia thành các cột thẳng đứng, mỗi cột đại diện cho một trạng thái cụ thể trong không gian trạng thái của trang phục: "Chờ kiểm định" (IN_INSPECTION), "Đang giặt" (WASHING), "Đang sửa chữa" (REPAIRING) và "Sẵn sàng" (AVAILABLE). Mỗi sản phẩm vật lý được biểu diễn bằng một thẻ (Card) nhỏ, chứa ảnh đại diện, mã Unique ID và nhãn cảnh báo nếu sản phẩm đó đang gặp lỗi nghiêm trọng.

Người dùng (thủ kho) có thể sử dụng thao tác kéo-thả (Drag & Drop) để di chuyển các thẻ giữa các cột. Hành động kéo thả này không chỉ thay đổi vị trí hiển thị trên màn hình mà còn tự động kích hoạt các lệnh gọi API ngầm phía sau để cập nhật trạng thái của thực thể trong cơ sở dữ liệu. Giao diện này cung cấp một hình ảnh hệ thống (System Image) hoàn hảo cho việc theo dõi tiến độ bảo trì, giúp loại bỏ các điểm mù trong quy trình hậu cần mà không yêu cầu thủ kho phải nhập liệu phức tạp.

## 3. Hệ Thống Màu Sắc Và Kiểu Chữ (Visual Theming & Typography)

Tính thẩm mỹ và sự nhất quán trong thiết kế không chỉ làm tăng giá trị thương hiệu mà còn đóng vai trò quan trọng trong việc hỗ trợ nhận thức và giảm thiểu sự mệt mỏi thị giác cho nhân viên.

Bảng màu (Color Palette) được lựa chọn cẩn thận để dung hòa giữa tính hiện đại của một phần mềm quản lý và bản sắc văn hóa đặc trưng của cửa hàng cổ phục tại Huế. Các màu sắc chủ đạo bao gồm Đỏ tía (Burgundy) và Vàng đồng (Gold) được sử dụng cho các yếu tố nhận diện thương hiệu và các nút hành động chính (Call to Action). Nền của ứng dụng sử dụng các tông màu Xám nhạt (Light Grey) và Trắng để tối đa hóa độ tương phản (Contrast), đảm bảo dữ liệu văn bản và hình ảnh sản phẩm nổi bật, dễ đọc trong môi trường ánh sáng phức tạp của cửa hàng. Màu sắc tín hiệu cũng được tuân thủ nghiêm ngặt: Xanh lá cây cho thành công, Vàng cam cho cảnh báo và Đỏ cho các thông báo lỗi nghiêm trọng.

Về kiểu chữ (Typography), hệ thống ưu tiên sử dụng các phông chữ San-serif (không có chân) như Inter hoặc Roboto. Các phông chữ này được thiết kế đặc biệt để tối ưu hóa khả năng hiển thị trên màn hình kỹ thuật số, duy trì độ sắc nét ngay cả ở các kích thước chữ nhỏ. Hệ thống sử dụng chữ hoa, chữ thường và khoảng cách thụt lề một cách nhất quán để phân nhóm thông tin, giúp người dùng quét và hấp thụ dữ liệu một cách nhanh chóng và chính xác.
