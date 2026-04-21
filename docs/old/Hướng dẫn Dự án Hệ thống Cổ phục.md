# Báo Cáo Phân Tích, Đặc Tả Yêu Cầu Và Thiết Kế Hệ Thống Quản Lý Cửa Hàng Cho Thuê Cổ Phục Tại Huế

## 1\. Đánh Giá Chuyên Sâu Tình Trạng Dự Án Và Phương Pháp Luận Hiện Tại

Thông qua việc rà soát các tài liệu phân tích hệ thống hiện hành của nhóm nghiên cứu <sup>1</sup>, dự án "Hệ thống Quản lý Cửa hàng Cho thuê Cổ phục tại Huế" đang được tiếp cận theo hướng mô hình tuần tự tuyến tính kết hợp phương pháp phân tích hướng đối tượng (Object-Oriented Analysis and Design - OOAD).<sup>2</sup> Tuy nhiên, dưới góc độ học thuật của bộ môn Kỹ nghệ Phần mềm và kinh nghiệm thực chiến trong việc triển khai các hệ thống quy mô doanh nghiệp, cấu trúc tài liệu và các biểu đồ UML hiện tại đang bộc lộ những khiếm khuyết nghiêm trọng. Việc không tuân thủ các nguyên lý thiết kế cơ bản có thể dẫn đến sự thất bại của dự án khi bước vào giai đoạn cài đặt (Implementation).

### 1.1. Phê Phán Về Khía Cạnh Pháp Lý Và Đạo Đức Nghề Nghiệp Kỹ Sư Phần Mềm

Trong tài liệu đặc tả hiện tại, nhóm đề xuất luồng nghiệp vụ "Giữ tài sản thế chấp (CCCD/Hộ chiếu)" và thiết kế các bảng dữ liệu để lưu trữ thông tin/hình ảnh của các giấy tờ này.<sup>1</sup> Dưới góc độ pháp luật Việt Nam, hành vi cầm cố, giữ hoặc cho thuê Căn cước công dân (CCCD) bị pháp luật cấm tuyệt đối. Theo quy định mới nhất tại Nghị định 144/2021/NĐ-CP (được sửa đổi và cập nhật), hành vi này có thể bị cơ quan chức năng xử phạt hành chính từ 5.000.000 VNĐ đến 10.000.000 VNĐ.<sup>3</sup>

Việc một kỹ sư phần mềm thiết kế hệ thống dung túng và hệ thống hóa một hành vi vi phạm pháp luật là vi phạm quy tắc đạo đức nghề nghiệp (Software Engineering Code of Ethics). Một hệ thống tin học hóa không chỉ phải giải quyết bài toán kinh doanh mà còn phải đảm bảo tính hợp pháp và bảo vệ quyền riêng tư của người dùng.

**Giải pháp công nghệ thay thế:** Hệ thống phải loại bỏ hoàn toàn các thực thể (Entities) và chức năng (Use Cases) liên quan đến việc giữ giấy tờ tùy thân. Luồng nghiệp vụ thế chấp sẽ được tái cấu trúc thành:

1.  Xác thực định danh kỹ thuật số: Quét mã QR trên VNeID hoặc CCCD gắn chip để trích xuất dữ liệu hành chính (Họ tên, Số định danh) nhằm lập hồ sơ khách hàng mà không giữ lại vật lý.<sup>3</sup>
2.  Thế chấp tài chính toàn phần: Áp dụng cơ chế thu tiền cọc (Deposit) bằng tiền mặt hoặc phong tỏa hạn mức thẻ tín dụng tương đương 100% giá trị thay thế (Replacement Value) của trang phục và phụ kiện.

### 1.2. Lỗ Hổng Trong Việc Áp Dụng Ngôn Ngữ Mô Hình Hóa Thống Nhất (UML)

Biểu đồ UML là bản thiết kế kiến trúc (Blueprint) của phần mềm. Sự thiếu chính xác trong UML sẽ dẫn đến mã nguồn bị lỗi cấu trúc. Đánh giá chi tiết các thành phần UML mà nhóm đã thực hiện <sup>1</sup>:

- **Sơ đồ Use Case (Use Case Diagram):** Hiện trạng biểu đồ của nhóm đang vi phạm quy tắc kết nối cơ bản. Có sự xuất hiện của các Use Case "cô đơn" (không được liên kết với bất kỳ tác nhân - Actor nào). Nguyên lý phân tích yêu cầu quy định rõ: không có hành vi nào của hệ thống tự động phát sinh mà không có tác nhân kích hoạt (có thể là người dùng, hệ thống bên ngoài hoặc timer định kỳ).<sup>1</sup> Việc phân chia Use Case cũng thiếu một biểu đồ tổng quan (Overview Diagram) để mô tả ranh giới hệ thống (System Boundary) theo yêu cầu chuẩn hóa.
- **Sơ đồ Lớp (Class Diagram) và Lược đồ Dữ liệu:** Sơ đồ hiện hành thiếu vắng thông tin về kiểu dữ liệu vật lý. Nguyên lý thiết kế dữ liệu yêu cầu các thuộc tính phải được mô tả chi tiết bằng các định dạng cấu trúc (Kiểu chuỗi, số nguyên, kích thước bao nhiêu byte/bit) để phục vụ cho việc cấp phát bộ nhớ của Hệ quản trị cơ sở dữ liệu.<sup>1</sup> Hơn nữa, việc nhóm lạm dụng khóa chính kiểu chuỗi VARCHAR(50) cho các bảng giao dịch lớn như PhieuThue sẽ gây ra sự phân mảnh bộ nhớ và làm chậm quá trình quét chỉ mục (Index Scan) khi hệ thống phình to.
- **Sơ đồ Tuần tự (Sequence Diagram):** Sơ đồ của nhóm hoàn toàn vắng bóng các đối tượng chuyên trách truy xuất dữ liệu. Lập trình hướng đối tượng hiện đại yêu cầu tính đóng gói (Encapsulation) và che giấu thông tin (Information Hiding).<sup>2</sup> Mọi tương tác với cơ sở dữ liệu không được gọi trực tiếp từ tầng giao diện hoặc tầng nghiệp vụ, mà phải đi qua tầng Data Access Object (DAO). Việc thiếu vắng đối tượng DatabaseDao <sup>1</sup> làm cho mã nguồn trở nên dính kết chặt (Tight Coupling), gây khó khăn cực lớn cho việc bảo trì và thay đổi Hệ quản trị CSDL sau này.

### 1.3. Cấu Trúc Dữ Liệu Thiếu Khả Năng Lưu Vết Lịch Sử (Historical Data Tracking)

Mô hình ERD hiện tại lưu giá trị đơn giá trực tiếp trên phiếu thuê thông qua quan hệ với bảng TrangPhuc. Đây là một sai lầm nghiêm trọng trong thiết kế phần mềm tài chính. Khi Quản lý cửa hàng (Admin) thay đổi đơn giá thuê hoặc giá trị đền bù của một bộ Áo Tấc từ 400.000 VNĐ lên 500.000 VNĐ <sup>4</sup> vào tháng sau, toàn bộ các hóa đơn trong quá khứ trỏ đến bảng TrangPhuc này sẽ bị biến đổi giá trị, làm sai lệch hoàn toàn báo cáo doanh thu các tháng trước. Hệ thống bắt buộc phải áp dụng kỹ thuật "Snapshot" để lưu trữ lại giá trị tại thời điểm lập hóa đơn vào một bảng trung gian (ChiTietPhieuThue).

## 2\. Đặc Tả Yêu Cầu Hệ Thống (Software Requirements Specification - SRS)

Dựa trên việc tái cấu trúc các lỗ hổng đã được phân tích, dưới đây là tài liệu Đặc tả Yêu cầu Hệ thống được viết lại với sự chặt chẽ của ngôn ngữ học thuật, đóng vai trò như một văn bản cam kết (Contract) giữa nhóm phát triển và người sử dụng cuối.<sup>2</sup>

### 2.1. Giới Thiệu Và Bối Cảnh Lĩnh Vực (Domain Context)

Trong những năm gần đây, Thừa Thiên Huế đang chứng kiến sự bùng nổ của trào lưu du lịch di sản, đặc biệt là xu hướng trải nghiệm các loại trang phục cung đình và dân gian như Áo Nhật Bình, Áo Giao Lĩnh, Áo Tấc. Giá trị của các loại y phục này rất đa dạng, có thể dao động từ 100.000 VNĐ đến hơn 1.000.000 VNĐ tùy thuộc vào chất liệu tơ tằm và độ tinh xảo.<sup>4</sup> Đi kèm với đó là hàng loạt phụ kiện vật lý kích thước nhỏ nhưng có giá trị cao như trâm cài, mấn, ngọc bội (trị giá 50.000 - 150.000 VNĐ/món).<sup>5</sup>

Mô hình kinh doanh của các cửa hàng cho thuê hiện tại phụ thuộc hoàn toàn vào trí nhớ con người và các sổ sách tĩnh (Static Ledger). Với lưu lượng tiếp đón lên đến 50 khách mỗi ngày trong mùa cao điểm <sup>1</sup>, cấu trúc vận hành thủ công này dẫn đến sự đứt gãy thông tin nghiêm trọng, làm chậm thời gian phục vụ (Response Time), và trực tiếp gây thất thoát tài sản do không kiểm soát được vòng đời luân chuyển vật lý của từng đơn vị sản phẩm.

### 2.2. Phát Biểu Bài Toán (Problem Statement)

Hệ thống quản lý dữ liệu hiện hành của cửa hàng là một hệ thống phân mảnh, thiếu tính toàn vẹn dữ liệu (Data Integrity). Vấn đề cốt lõi không chỉ nằm ở việc ghi chép chậm chạp, mà là sự thiếu hụt siêu dữ liệu (Metadata) định danh cho từng thực thể hàng hóa. Việc gộp chung các bộ quần áo cùng loại thành một biến số số lượng khiến người quản lý không thể truy vết được tình trạng hư hỏng, lịch sử bảo trì hoặc chu kỳ khấu hao của từng sản phẩm vật lý đơn lẻ.<sup>1</sup> Đồng thời, logic tính toán tài chính (phí trễ hạn, tiền đền bù) không được số hóa, dẫn đến sự thiếu minh bạch và tranh chấp với khách hàng.

### 2.3. Mục Tiêu Của Hệ Thống Mới

Hệ thống phần mềm Kỹ thuật số được đề xuất sẽ là một nền tảng quản trị nguồn lực tập trung (Centralized Resource Management Platform), giải quyết bài toán thông qua bốn mục tiêu học thuật và thực tiễn:

1.  **Thiết lập tính toàn vẹn tham chiếu (Referential Integrity) đối với hàng hóa:** Áp dụng định danh duy nhất (Unique Identifier/Barcode) cho mọi thực thể trang phục vật lý. Xóa bỏ hoàn toàn "điểm mù" tồn kho bằng cách đồng bộ hóa trạng thái vật lý của sản phẩm với cơ sở dữ liệu thời gian thực.
2.  **Tự động hóa luồng quy trình (Workflow Automation):** Số hóa toàn bộ chuỗi sự kiện Check-out (cho thuê) và Check-in (nhận trả). Loại bỏ các phép tính nhẩm thủ công, thay bằng thuật toán tính toán hóa đơn, tiền cọc và phí phạt quá hạn được lập trình cứng trong phần mềm nhằm giảm sai số xuống 0%.
3.  **Chuẩn hóa khung pháp lý và Quản trị rủi ro:** Khai tử quy trình thu giữ giấy tờ cá nhân, chuyển đổi sang cơ chế thu tiền cọc tương đương 100% chi phí đền bù tổn thất (Replacement Value) kết hợp định danh số hóa bằng mã VNeID, tuân thủ tuyệt đối Nghị định 144/2021/NĐ-CP.<sup>3</sup>
4.  **Cung cấp Hệ thống Hỗ trợ Ra Quyết định (Decision Support System - DSS):** Tích hợp phân hệ Dashboard giúp nhà quản trị theo dõi dòng tiền (Cash flow), đo lường tần suất khai thác tài sản (Utilization Rate) để từ đó quyết định tái đầu tư hoặc thanh lý trang phục lỗi thời.<sup>1</sup>

### 2.4. Khảo Sát Và Định Nghĩa Yêu Cầu Chức Năng (Functional Requirements)

Dựa trên các đặc tính dữ liệu (Data Characteristics) bao gồm tính định hướng thời gian, tính cấu trúc, và độ lớn của dữ liệu <sup>2</sup>, các yêu cầu chức năng (FR) được quy định nghiêm ngặt cho từng tác nhân (Actor) trong hệ thống như sau:

| **Mã FR** | **Phân Hệ** | **Tên Chức Năng** | **Đặc Tả Kỹ Thuật Và Ràng Buộc Nghiệp Vụ (Business Rules)** | **Tác Nhân** |
| --- | --- | --- | --- | --- |
| **FR-01** | Lễ tân | Lập Phiếu Thuê (Check-out) | Cung cấp giao diện Point-of-Sale (POS) cho phép quét mã Barcode sản phẩm. Khóa tính năng (Disable) đối với các mã đang ở trạng thái RENTED hoặc MAINTENANCE. Bắt buộc nhập định danh khách hàng (SĐT/VNeID). Phần mềm tự động trích xuất tổng giá trị thay thế của hàng hóa để tính ra mức "Tiền cọc bắt buộc". Hệ thống phải ghi nhận Timestamp thời điểm lập phiếu. | Nhân viên Lễ tân |
| --- | --- | --- | --- | --- |
| **FR-02** | Lễ tân | Nhận Trả Đồ (Check-in) & Tất Toán | Lễ tân nhập mã Hóa đơn để đối chiếu Checklist số lượng phụ kiện và y phục. Hệ thống tự động kích hoạt thuật toán tính phí trễ hạn (Overdue Penalty) nếu Actual_Return_Time > Expected_Return_Time + Tolerant_Time. Số tiền hoàn trả được phần mềm tự động tính theo công thức: Tiền Cọc - Tổng Tiền Thuê - Phí Phạt. Chuyển trạng thái sản phẩm sang PENDING_INSPECTION. | Nhân viên Lễ tân |
| --- | --- | --- | --- | --- |
| **FR-03** | Kho | Cập Nhật Vòng Đời Trạng Thái | Hiển thị màn hình theo dõi luồng công việc (Kanban board) của các tài sản đang ở trạng thái PENDING_INSPECTION. Cho phép thủ kho chuyển đổi trạng thái (State Transition) sang AVAILABLE (nếu sạch sẽ), LAUNDRY (nếu bẩn), hoặc MAINTENANCE (nếu rách/lỗi). | Nhân viên Thủ kho |
| --- | --- | --- | --- | --- |
| **FR-04** | Kho | Ghi Nhận Lịch Sử Bảo Trì | Yêu cầu form nhập liệu chi tiết mô tả lỗi (rách, đứt chỉ, hỏng mấn). Dữ liệu này được gán trực tiếp vào mã Unique ID của sản phẩm, giúp phần mềm tính toán chu kỳ sống của y phục. Các bản ghi bảo trì có tính chất Immutable (không thể xóa). | Nhân viên Thủ kho |
| --- | --- | --- | --- | --- |
| **FR-05** | Quản trị | Quản Lý Danh Mục Khách Hàng | Tìm kiếm, thêm mới, hoặc cập nhật thông tin khách hàng. Lưu trữ lịch sử tín dụng (tần suất hư hỏng đồ, trả trễ). Báo động đỏ (Alert) trên giao diện nếu số điện thoại nằm trong Blacklist. | Quản lý / Lễ tân |
| --- | --- | --- | --- | --- |
| **FR-06** | Quản trị | Cấu Hình Cấu Trúc Giá (Pricing) | Cho phép thiết lập đơn giá thuê cơ bản, giá trị đền bù tối đa của mỗi mẫu trang phục (VD: Áo Giao Lĩnh giá 400.000đ <sup>4</sup>), và tỷ lệ phạt % quá hạn theo giờ. Việc thay đổi giá không được tạo ra hiệu ứng lan truyền (Ripple Effect) làm biến đổi tổng tiền của các Hóa đơn đã đóng trong quá khứ. | Quản lý |
| --- | --- | --- | --- | --- |
| **FR-07** | Quản trị | Hệ Thống Báo Cáo (Dashboard) | Khai xuất dữ liệu (Data Export) dưới dạng báo cáo thống kê doanh thu theo ngày/tháng, tỷ lệ hoạt động của hàng hóa. Giao diện tích hợp đồ thị trực quan (Pie chart, Bar chart). Truy vấn SQL tính tổng doanh thu dựa trên các hóa đơn có trạng thái COMPLETED. | Quản lý |
| --- | --- | --- | --- | --- |

### 2.5. Đặc Tả Yêu Cầu Phi Chức Năng (Non-Functional Requirements)

Bên cạnh chức năng cốt lõi, việc định lượng các thuộc tính phi chức năng là bắt buộc để đảm bảo sự ổn định và tính khả dụng của kiến trúc phần mềm.<sup>2</sup>

| **Tiêu Chí** | **Đặc Tả Mức Độ Đo Lường Khách Quan** |
| --- | --- |
| **1\. Hiệu Năng (Performance)** | \- Thời gian đáp ứng (Response Time) cho truy vấn Barcode sản phẩm phải dưới 0.5 giây đối với khối lượng cơ sở dữ liệu  100,000 bản ghi.<br><br>\- Hệ thống phải đảm bảo thông lượng (Throughput) xử lý ít nhất 50 phiên giao dịch đồng thời mà không bị treo (Deadlock) hay tranh chấp dữ liệu.<sup>2</sup> |
| --- | --- |
| **2\. Bảo Mật & Phân Quyền (Security & RBAC)** | \- Mật khẩu người dùng trong cơ sở dữ liệu phải được băm (hash) kết hợp mã muối (salt) bằng thuật toán chuẩn như BCrypt hoặc Argon2. Tuyệt đối không lưu văn bản thô (plain-text).<br><br>\- Tầng truy cập dữ liệu phải chống lại lỗ hổng chèn mã SQL (SQL Injection) thông qua cơ chế Parameterized Queries.<br><br>\- Nhân viên Lễ tân bị vô hiệu hóa hoàn toàn quyền (Access Denied) truy cập vào màn hình thống kê doanh thu tổng hoặc chức năng xóa hóa đơn.<sup>1</sup> |
| --- | --- |
| **3\. Tính Toàn Vẹn Dữ Liệu (Data Integrity)** | \- Tuân thủ nguyên tắc ACID của cơ sở dữ liệu. Bất kỳ giao dịch lập phiếu thuê nào (bao gồm việc insert hóa đơn, insert chi tiết sản phẩm, update trạng thái tồn kho) phải được gói gọn trong một khối Transaction. Nếu bất kỳ thao tác nào thất bại, toàn bộ tiến trình phải Rollback về trạng thái an toàn ban đầu (Lập trình phòng thủ - Defensive Programming).<sup>2</sup> |
| --- | --- |
| **4\. Giao Diện Người Dùng (Usability)** | \- Áp dụng nguyên tắc tương tác người-máy (HCI) <sup>2</sup>: Cung cấp giao diện hỗ trợ tìm kiếm bằng từ khóa (Fuzzy search) kết hợp thiết bị quét Barcode quang học tại quầy POS.<br><br>\- Các thông báo lỗi phải tuân thủ hướng dẫn: Hiển thị lỗi rõ ràng bằng tiếng Việt có dấu, không mang hàm ý trách móc người dùng, và cung cấp cách phục hồi thao tác nhanh chóng.<sup>2</sup> |
| --- | --- |

## 3\. Lựa Chọn Chiến Lược Thiết Kế Và Kiến Trúc Hệ Thống (System Architecture Design)

### 3.1. Phân Tích Lựa Chọn Mô Hình Kiến Trúc (Architectural Pattern)

Kiến trúc phần mềm là sự phân hoạch (Partitioning) giải pháp phần mềm thành các thành phần độc lập.<sup>2</sup> Đối với một hệ thống quản lý tại điểm bán (Point-of-Sale) kết hợp quản trị kho của cửa hàng cổ phục, kiến trúc cần phải giải quyết được bài toán đồng bộ dữ liệu thời gian thực và dễ dàng mở rộng.

- **Không sử dụng kiến trúc Monolithic (Đơn khối tĩnh):** Việc nhúng toàn bộ giao diện, logic nghiệp vụ và mã truy cập cơ sở dữ liệu vào một ứng dụng nguyên khối chạy trên desktop (như WinForms hoặc Java Swing thế hệ cũ) tạo ra sự gắn kết chặt (Tight Coupling). Khi cửa hàng mở rộng chi nhánh hoặc muốn tích hợp thêm ứng dụng cho khách hàng kiểm tra kho trên điện thoại, kiến trúc này sẽ sụp đổ.
- **Giải pháp đề xuất: Kiến Trúc Client-Server (Mô hình MVC Đa Tầng - Layered Architecture)**. Theo mô hình khách-phục vụ (Client-Server Model) được định nghĩa trong sách kỹ nghệ phần mềm <sup>2</sup>, việc tách bạch các lớp xử lý sẽ tạo ra sự độc lập cao. Hệ thống được chia thành 4 tầng cốt lõi:

1.  **Tầng Trình Diễn (Presentation / Client Layer - Frontend):** Được xây dựng bằng công nghệ **React.js** dạng Single Page Application (SPA). Hệ thống cung cấp các màn hình (View) tương tác tốc độ cao, xử lý hiển thị DOM phía trình duyệt để giảm tải cho máy chủ.
2.  **Tầng Điều Khiển & Nghiệp Vụ (Controller & Service / Business Logic Layer - Backend):** Chạy bằng **Java Spring Boot** (hoặc Node.js). Tầng này phơi bày các RESTful API. Mọi thuật toán (tính tiền cọc, tính quá hạn) được cô lập tại lớp Service (Trừu tượng hóa thủ tục).<sup>2</sup>
3.  **Tầng Truy Xuất Dữ Liệu (Data Access Layer - DatabaseDao):** Sử dụng kỹ thuật ORM (Object-Relational Mapping) thông qua Spring Data JPA hoặc Hibernate. Tầng này đáp ứng đúng yêu cầu của Thầy Trung <sup>1</sup> về việc phải có DatabaseDao nhằm tách biệt các câu lệnh SQL tĩnh (như findById, save, updateStatus) ra khỏi khối nghiệp vụ logic.
4.  **Tầng Lưu Trữ (Data Persistence / Database Layer):** Quản lý bởi hệ quản trị cơ sở dữ liệu quan hệ (RDBMS) mạnh mẽ như **PostgreSQL 14+** để đảm bảo khả năng khóa cấp hàng (Row-level Locking) nhằm xử lý tranh chấp khi khách đông.

### 3.2. Che Giấu Thông Tin (Information Hiding) và Tính Module Hóa

Việc áp dụng kiến trúc đa tầng trên đảm bảo đặc tính **Che Giấu Thông Tin**.<sup>2</sup> Tầng Frontend (View) không hề biết dữ liệu được lưu trong cấu trúc bảng nào; nó chỉ giao tiếp thông qua việc gửi các thông báo (JSON request) đến Controller. Lớp Service thực thi các logic mà không cần quan tâm cơ sở dữ liệu đang dùng PostgreSQL hay MySQL, bởi mọi thao tác đã được đa hình hóa thông qua giao diện (Interface) của DatabaseDao.

## 4\. Thiết Kế Cơ Sở Dữ Liệu Tối Ưu (Optimized Database Schema)

Việc thiết kế cấu trúc dữ liệu đòi hỏi sự tinh giản, loại bỏ dư thừa (đạt Chuẩn hóa 3NF) và phải hỗ trợ việc mở rộng trong tương lai. Dựa trên yêu cầu cụ thể từ Thầy Trung về việc phải cung cấp bảng thông tin chi tiết bao gồm kiểu dữ liệu, kích thước (byte/bit), và định danh khóa (Khóa chính - PK, Khóa ngoại - FK) <sup>1</sup>, dưới đây là Schema chuẩn xác.

**Tại sao sử dụng BIGINT thay vì VARCHAR(50) cho Khóa chính (PK)?** Việc nhóm hiện tại dùng chuỗi VARCHAR làm khóa chính <sup>1</sup> là một thực hành tồi. VARCHAR(50) tiêu tốn 50 bytes bộ nhớ cho mỗi bản ghi, việc truy vấn JOIN giữa các bảng bằng dữ liệu chuỗi tốn cực kỳ nhiều chi phí CPU. Ngược lại, BIGINT UNSIGNED chỉ tốn 8 bytes (64 bits), tăng tốc độ index scan lên hàng chục lần. Mã chuỗi định danh (như TP-001) chỉ nên được thiết kế dưới dạng Secondary Unique Index phục vụ cho Barcode, không phải làm PK.

### 4.1. Bảng Quản Trị Hệ Thống Và Danh Mục Cơ Sở

**Table: Users (Người dùng hệ thống)**

| **Tên Thuộc Tính** | **Kiểu Dữ Liệu** | **Kích Thước** | **Ràng Buộc** | **Mô Tả / Chú Thích** |
| --- | --- | --- | --- | --- |
| id  | BIGINT | 8 bytes | PK, AUTO_INCREMENT | Khóa chính tự tăng |
| --- | --- | --- | --- | --- |
| username | VARCHAR | Tối đa 50 bytes | UNIQUE, NOT NULL | Tên đăng nhập (Chỉ chứa chữ/số) |
| --- | --- | --- | --- | --- |
| password_hash | VARCHAR | 255 bytes | NOT NULL | Chứa chuỗi mật khẩu đã băm (Bcrypt) |
| --- | --- | --- | --- | --- |
| role | VARCHAR | 20 bytes | NOT NULL | Enum: ADMIN, RECEPTIONIST, INVENTORY |
| --- | --- | --- | --- | --- |
| is_active | BOOLEAN | 1 bit | DEFAULT TRUE | Trạng thái (Xóa mềm - Soft delete) |
| --- | --- | --- | --- | --- |

**Table: System_Configs (Cấu hình tham số hệ thống)**

Lưu trữ các tỷ lệ phạt và cấu hình động.

| **Tên Thuộc Tính** | **Kiểu Dữ Liệu** | **Kích Thước** | **Ràng Buộc** | **Mô Tả / Chú Thích** |
| --- | --- | --- | --- | --- |
| id  | INT | 4 bytes | PK, AUTO_INCREMENT | Khóa chính |
| --- | --- | --- | --- | --- |
| config_key | VARCHAR | 50 bytes | UNIQUE, NOT NULL | Khóa cấu hình (VD: LATE_FEE_RATE) |
| --- | --- | --- | --- | --- |
| config_value | DECIMAL(10,2) | 5 bytes | NOT NULL | Giá trị định lượng (VD: 0.10 tức 10%) |
| --- | --- | --- | --- | --- |

### 4.2. Bảng Quản Lý Chuỗi Sản Phẩm (Tách Biệt Model và Item)

Theo nguyên tắc Khớp nối Lỏng lẻo (Loose Coupling), ta không lưu mọi thứ vào một bảng TrangPhuc. Thay vào đó, tách thành Mẫu Trang Phục (Model) chứa dữ liệu chung và Bản sao Vật lý (Item) chứa dữ liệu vòng đời.

**Table: Costume_Models (Danh mục mẫu thiết kế)**

| **Tên Thuộc Tính** | **Kiểu Dữ Liệu** | **Kích Thước** | **Ràng Buộc** | **Mô Tả / Chú Thích** |
| --- | --- | --- | --- | --- |
| id  | BIGINT | 8 bytes | PK, AUTO_INCREMENT | Khóa chính |
| --- | --- | --- | --- | --- |
| category | VARCHAR | 50 bytes | NOT NULL | Phân loại (VD: Áo Nhật Bình, Áo Tấc) |
| --- | --- | --- | --- | --- |
| model_name | VARCHAR | 255 bytes | NOT NULL | Tên mẫu (VD: Nhật Bình Tơ Tằm Đỏ) |
| --- | --- | --- | --- | --- |
| base_rental_price | DECIMAL(12,2) | 6 bytes | NOT NULL | Giá cho thuê cơ bản (VD: 500,000) <sup>5</sup> |
| --- | --- | --- | --- | --- |
| replacement_value | DECIMAL(12,2) | 6 bytes | NOT NULL | Trị giá gốc để làm chuẩn thế chấp đền bù |
| --- | --- | --- | --- | --- |

**Table: Costume_Items (Đơn vị trang phục vật lý)**

| **Tên Thuộc Tính** | **Kiểu Dữ Liệu** | **Kích Thước** | **Ràng Buộc** | **Mô Tả / Chú Thích** |
| --- | --- | --- | --- | --- |
| id  | BIGINT | 8 bytes | PK, AUTO_INCREMENT | Khóa chính nội bộ (Surrogate Key) |
| --- | --- | --- | --- | --- |
| model_id | BIGINT | 8 bytes | FK -> Costume_Models(id) | Liên kết tới mẫu gốc |
| --- | --- | --- | --- | --- |
| barcode | VARCHAR | 50 bytes | UNIQUE, NOT NULL | Mã in trên thẻ tag của áo (VD: NB-RED-001) |
| --- | --- | --- | --- | --- |
| size | VARCHAR | 10 bytes | NOT NULL | Kích cỡ (S, M, L, XL, Freesize) |
| --- | --- | --- | --- | --- |
| status | VARCHAR | 30 bytes | NOT NULL | Enum: AVAILABLE, RENTED, LAUNDRY... |
| --- | --- | --- | --- | --- |

**Table: Accessories (Phụ kiện đi kèm)** Phụ kiện (mấn, quạt, kiềng cổ) <sup>1</sup> không quản lý theo Barcode đơn lẻ do số lượng quá lớn và kích thước nhỏ, mà quản lý theo số lượng tổng tồn kho.

| **Tên Thuộc Tính** | **Kiểu Dữ Liệu** | **Kích Thước** | **Ràng Buộc** | **Mô Tả / Chú Thích** |
| --- | --- | --- | --- | --- |
| id  | INT | 4 bytes | PK, AUTO_INCREMENT | Khóa chính |
| --- | --- | --- | --- | --- |
| name | VARCHAR | 100 bytes | NOT NULL | Tên phụ kiện (VD: Trâm cài hoa cúc) |
| --- | --- | --- | --- | --- |
| rental_price | DECIMAL(12,2) | 6 bytes | DEFAULT 0.00 | Giá thuê thêm (VD: 50,000) <sup>5</sup> |
| --- | --- | --- | --- | --- |
| replacement_value | DECIMAL(12,2) | 6 bytes | NOT NULL | Giá trị đền bù làm cọc (VD: 150,000) |
| --- | --- | --- | --- | --- |
| total_qty | INT | 4 bytes | NOT NULL | Tổng số lượng trong kho |
| --- | --- | --- | --- | --- |
| available_qty | INT | 4 bytes | NOT NULL | Số lượng khả dụng cho thuê |
| --- | --- | --- | --- | --- |

### 4.3. Bảng Khách Hàng Và Giao Dịch Chốt Khối (Snapshot Transaction)

**Table: Customers (Hồ sơ Khách hàng)**

| **Tên Thuộc Tính** | **Kiểu Dữ Liệu** | **Kích Thước** | **Ràng Buộc** | **Mô Tả / Chú Thích** |
| --- | --- | --- | --- | --- |
| id  | BIGINT | 8 bytes | PK, AUTO_INCREMENT | Khóa chính |
| --- | --- | --- | --- | --- |
| phone_number | VARCHAR | 15 bytes | UNIQUE, NOT NULL | Định danh chính để liên hệ |
| --- | --- | --- | --- | --- |
| vneid_number | VARCHAR | 20 bytes | UNIQUE, NULL | Số Căn cước lưu số hóa (Không giữ thẻ) <sup>3</sup> |
| --- | --- | --- | --- | --- |
| full_name | VARCHAR | 100 bytes | NOT NULL | Tên khách hàng |
| --- | --- | --- | --- | --- |

**Table: Rental_Contracts (Phiếu Thuê Chính)**

| **Tên Thuộc Tính** | **Kiểu Dữ Liệu** | **Kích Thước** | **Ràng Buộc** | **Mô Tả / Chú Thích** |
| --- | --- | --- | --- | --- |
| id  | BIGINT | 8 bytes | PK, AUTO_INCREMENT | Khóa chính hóa đơn |
| --- | --- | --- | --- | --- |
| customer_id | BIGINT | 8 bytes | FK -> Customers(id) | Mã khách hàng |
| --- | --- | --- | --- | --- |
| receptionist_id | BIGINT | 8 bytes | FK -> Users(id) | Lễ tân lập phiếu |
| --- | --- | --- | --- | --- |
| checkout_time | TIMESTAMP | 8 bytes | NOT NULL | Giờ xuất đồ khỏi quầy |
| --- | --- | --- | --- | --- |
| expected_return | TIMESTAMP | 8 bytes | NOT NULL | Giờ dự kiến trả đồ (Để tính trễ hạn) |
| --- | --- | --- | --- | --- |
| actual_return | TIMESTAMP | 8 bytes | NULL | Giờ thực trả (Trống khi đang thuê) |
| --- | --- | --- | --- | --- |
| deposit_amount | DECIMAL(12,2) | 6 bytes | NOT NULL | Tổng cọc (100% replacement value) |
| --- | --- | --- | --- | --- |
| status | VARCHAR | 20 bytes | NOT NULL | ACTIVE, COMPLETED, CANCELED |
| --- | --- | --- | --- | --- |

**Table: Contract_Details (Chi tiết Phiếu thuê - Snapshot Price)**

_Bắt buộc phải lưu giá tại thời điểm chốt đơn (snapshot_price) để bảo toàn dữ liệu lịch sử nếu cấu hình giá ở bảng Model bị Admin thay đổi sau này._

| **Tên Thuộc Tính** | **Kiểu Dữ Liệu** | **Kích Thước** | **Ràng Buộc** | **Mô Tả / Chú Thích** |
| --- | --- | --- | --- | --- |
| id  | BIGINT | 8 bytes | PK, AUTO_INCREMENT | Khóa chính chi tiết |
| --- | --- | --- | --- | --- |
| contract_id | BIGINT | 8 bytes | FK -> Rental_Contracts(id) | Liên kết về hóa đơn gốc |
| --- | --- | --- | --- | --- |
| item_id | BIGINT | 8 bytes | FK -> Costume_Items(id) | Vật phẩm được thuê (có Barcode) |
| --- | --- | --- | --- | --- |
| snapshot_price | DECIMAL(12,2) | 6 bytes | NOT NULL | Giá thuê chốt cứng tại thời điểm checkout |
| --- | --- | --- | --- | --- |

**Table: Maintenance_Logs (Ghi nhận bảo trì sản phẩm)** Phục vụ chức năng xóa "điểm mù" luồng hoạt động kho.<sup>1</sup>

| **Tên Thuộc Tính** | **Kiểu Dữ Liệu** | **Kích Thước** | **Ràng Buộc** | **Mô Tả / Chú Thích** |
| --- | --- | --- | --- | --- |
| id  | BIGINT | 8 bytes | PK, AUTO_INCREMENT | Khóa chính |
| --- | --- | --- | --- | --- |
| item_id | BIGINT | 8 bytes | FK -> Costume_Items(id) | Vật phẩm bị lỗi |
| --- | --- | --- | --- | --- |
| logged_by | BIGINT | 8 bytes | FK -> Users(id) | Thủ kho ghi nhận |
| --- | --- | --- | --- | --- |
| issue_desc | TEXT | 65,535 bytes | NOT NULL | Mô tả chi tiết (Rách tà áo, hỏng cúc...) |
| --- | --- | --- | --- | --- |
| created_at | TIMESTAMP | 8 bytes | DEFAULT NOW() | Thời gian ghi nhận |
| --- | --- | --- | --- | --- |

## 5\. Mô Hình Hóa Hệ Thống - Biểu Đồ UML

Ứng dụng Phương pháp Thiết kế Hướng đối tượng, kiến trúc hệ thống được làm rõ qua các biểu đồ Mermaid tiêu chuẩn quốc tế. Đây là mã nguồn cho phép máy phân tích (Parser) trực tiếp render ra ảnh để nhóm đính kèm vào báo cáo.

### 5.1. Biểu Đồ Use Case Tổng Quan (Overview Use Case Diagram)

Khắc phục các nhược điểm "use case cô đơn" và "thiếu biểu đồ tổng thể" <sup>1</sup>, biểu đồ này gom nhóm (Package) các tính năng theo phân hệ chuyên trách, áp dụng ràng buộc &lt;<include&gt;> (Bắt buộc) và &lt;<extend&gt;> (Điều kiện mở rộng).

Code snippet

usecaseDiagram  
actor "Lễ Tân (Receptionist)" as LT  
actor "Thủ Kho (Inventory)" as TK  
actor "Quản Lý (Admin)" as ADM  
<br/>package "Phân Hệ Bán Hàng (POS)" {  
usecase "Lập Phiếu Thuê (Checkout)" as UC_Checkout  
usecase "Xác Thực VNeID" as UC_Verify  
usecase "Thu Tiền Cọc Toàn Phần" as UC_Deposit  
usecase "Nhận Đồ & Tất Toán (Check-in)" as UC_Checkin  
usecase "Tính Phí Phạt Quá Hạn" as UC_Overdue  
usecase "Tra Cứu Hồ Sơ KH" as UC_SearchKH  
}  
<br/>package "Phân Hệ Quản Trị Kho" {  
usecase "Điều Phối Trạng Thái (FSM)" as UC_ChangeState  
usecase "Kiểm Định Tình Trạng Trả" as UC_Inspect  
usecase "Ghi Lịch Sử Bảo Trì" as UC_LogMaintenance  
}  
<br/>package "Phân Hệ Quản Trị Hệ Thống" {  
usecase "Cấu Hình Bảng Giá & Phí" as UC_Config  
usecase "Quản Lý Danh Mục (CRUD)" as UC_ManageItems  
usecase "Khai Xuất Báo Cáo (Dashboard)" as UC_Report  
}  
<br/>usecase "Đăng Nhập Phân Quyền (RBAC)" as UC_Login  
<br/>%% Quan hệ Actor và Đăng nhập chung  
LT --> UC_Login  
TK --> UC_Login  
ADM --> UC_Login  
<br/>%% Lễ tân tương tác  
LT --> UC_SearchKH  
LT --> UC_Checkout  
LT --> UC_Checkin  
<br/>%% Ràng buộc Include / Extend  
UC_Checkout..> UC_Verify : &lt;<include&gt;>  
UC_Checkout..> UC_Deposit : &lt;<include&gt;>  
UC_Checkin..> UC_Overdue : &lt;<extend&gt;> (Nếu trả trễ)  
<br/>%% Thủ kho tương tác  
TK --> UC_Inspect  
TK --> UC_ChangeState  
TK --> UC_LogMaintenance  
<br/>%% Quản lý tương tác  
ADM --> UC_Config  
ADM --> UC_ManageItems  
ADM --> UC_Report  

### 5.2. Biểu Đồ Lớp Cấu Trúc (Class Diagram)

Được thiết kế dựa trên nguyên lý Che dấu Thông tin (Information Hiding) và Trừu tượng hóa Thủ tục (Procedural Abstraction).<sup>2</sup> Mọi thuộc tính đều được đóng gói private (hiệu -) và chỉ truy cập qua các phương thức public (hiệu +). Sự xuất hiện của giao diện DatabaseDao xử lý nghiệp vụ truy xuất làm lỏng sự dính kết (Loose Coupling) giữa nghiệp vụ và cơ sở dữ liệu.<sup>1</sup>

Code snippet

classDiagram  
class User {  
\-BigInt id  
\-String username  
\-String passwordHash  
\-String role  
\-boolean isActive  
+login(username: String, pass: String): boolean  
+changePassword(newPass: String): void  
}  
<br/>class Customer {  
\-BigInt id  
\-String phoneNumber  
\-String vneidNumber  
\-String fullName  
+getRentalHistory(): List~RentalContract~  
+isBlacklisted(): boolean  
}  
<br/>class CostumeItem {  
\-BigInt id  
\-String barcode  
\-String size  
\-String status  
+changeStatus(newState: String): void  
+logMaintenance(desc: String): void  
}  
<br/>class CostumeModel {  
\-BigInt id  
\-String category  
\-String modelName  
\-Decimal baseRentalPrice  
\-Decimal replacementValue  
}  
<br/>class RentalContract {  
\-BigInt id  
\-Timestamp checkoutTime  
\-Timestamp expectedReturn  
\-Timestamp actualReturn  
\-Decimal depositAmount  
\-String status  
+calculateTotalFee(): Decimal  
+calculateOverduePenalty(configRate: Decimal): Decimal  
+processReturnCheckin(): void  
}  
<br/>class DatabaseDao {  
&lt;<interface&gt;>  
+save(entity: Object): boolean  
+findById(id: BigInt): Object  
+update(entity: Object): boolean  
+delete(id: BigInt): boolean  
+executeQuery(sql: String): ResultSet  
}  
<br/>%% Mối quan hệ giữa các Lớp (Relationships)  
User "1" --> "0..\*" RentalContract : "Creates"  
Customer "1" --> "0..\*" RentalContract : "Owns"  
CostumeModel "1" \*-- "0..\*" CostumeItem : "Has physical instances"  
RentalContract "1" \*-- "1..\*" CostumeItem : "Contains items"  
<br/>DatabaseDao <|-- RentalContract : "Uses DAO for Persistence"  
DatabaseDao <|-- CostumeItem : "Uses DAO for Persistence"  

### 5.3. Biểu Đồ Tuần Tự (Sequence Diagram) - Luồng Lập Phiếu Thuê (Check-out)

Theo yêu cầu của môn học <sup>1</sup>, thiết kế này tuân thủ luồng kiến trúc Client-Server, thể hiện rõ chuỗi sự kiện được tuần tự hóa (Sequencing) với sự tham gia của đối tượng tầng CSDL DatabaseDao.

Code snippet

sequenceDiagram  
autonumber  
actor LễTân as Nhân viên Lễ Tân  
participant View as ReactJS POS View  
participant Controller as RentalController (API)  
participant Service as RentalService (Business Logic)  
participant Dao as RentalDatabaseDao (Data Access)  
participant DB as PostgreSQL (DBMS)  
<br/>LễTân ->> View: Nhập SĐT KH & Quét mã Barcode áo Nhật Bình  
View ->> Controller: POST /api/checkout {phone, barcodes}  
Controller ->> Service: processCheckoutRequest(phone, barcodes)  
<br/>%% Kiểm tra khách hàng  
Service ->> Dao: findCustomerByPhone(phone)  
Dao ->> DB: SELECT \* FROM customers WHERE phone_number =?  
DB -->> Dao: Trả về Entity Customer  
Dao -->> Service: Customer Object  
<br/>%% Kiểm tra tính khả dụng của sản phẩm  
Service ->> Dao: checkItemAvailability(barcodes)  
Dao ->> DB: SELECT status FROM costume_items WHERE barcode IN (...)  
DB -->> Dao: Trả về list Status  
Dao -->> Service: Items đều ở trạng thái 'AVAILABLE'  
<br/>%% Xử lý Logic Nghiệp Vụ (Tiền cọc 100%)  
Service ->> Service: Tính toán Deposit = Tổng Replacement Value  
<br/>%% Lưu dữ liệu Transaction  
Service ->> Dao: saveContract(RentalContract)  
Dao ->> DB: BEGIN TRANSACTION; INSERT INTO rental_contracts...  
DB -->> Dao: Trả về Contract_ID  
<br/>%% Cập nhật trạng thái Kho  
Service ->> Dao: updateItemStatuses(barcodes, 'RENTED')  
Dao ->> DB: UPDATE costume_items SET status = 'RENTED'...; COMMIT;  
DB -->> Dao: Cập nhật thành công  
Dao -->> Service: Trạng thái chốt (Committed)  
<br/>Service -->> Controller: CheckoutResponse(Success, DepositAmount, ContractDetails)  
Controller -->> View: 200 OK (JSON Payload)  
View -->> LễTân: Hiển thị thông báo Thu Tiền Cọc & In Hóa Đơn  

### 5.4. Biểu Đồ Hoạt Động (Activity Diagram) - Luồng Nghiệp Vụ Check-in Trả Đồ

Biểu đồ thể hiện tính tuyến tính (Linearity) kết hợp cấu trúc điều kiện (Selection Structure) của việc đánh giá phạt trễ giờ và thất thoát tài sản.<sup>2</sup>

Code snippet

stateDiagram-v2  
state "Khởi tạo tiến trình Check-in" as StartCheckin  
\[\*\] --> StartCheckin  
StartCheckin --> NhapMaHoaDon : Lễ tân nhập Barcode Hóa Đơn  
<br/>state "Hệ thống truy xuất dữ liệu Hóa Đơn" as FetchData  
NhapMaHoaDon --> FetchData  
FetchData --> TinhToanThoiGian : Trích xuất Expected_Return & Actual_Return  
<br/>state "Kiểm tra Quá Hạn (Overdue)" as CheckOverdue  
TinhToanThoiGian --> CheckOverdue  
<br/>CheckOverdue --> PhatTreGio : Trả trễ > 1 giờ (Tolerant Time)  
CheckOverdue --> KiemKeVatLy : Trả đúng giờ  
PhatTreGio --> KiemKeVatLy : Cộng dồn phí phạt vào hệ thống  
<br/>state "Đánh giá checklist vật lý" as CheckPhysical  
KiemKeVatLy --> CheckPhysical  
CheckPhysical --> PhatHuHong : Thiếu phụ kiện / Quần áo rách  
CheckPhysical --> TinhToanCuoi : Đủ số lượng, chất lượng tốt  
PhatHuHong --> TinhToanCuoi : Cộng dồn phí đền bù (Trừ vào cọc)  
<br/>state "Tất toán & Hoàn cọc" as FinalSettlement  
TinhToanCuoi --> FinalSettlement : Tiền Trả Lại = Cọc - Tiền Thuê - Phí Phạt  
<br/>FinalSettlement --> ChuyenTrangThaiKho : Khách hàng đồng ý hóa đơn  
<br/>state "Cập nhật Kho về PENDING_INSPECTION" as UpdateStatus  
ChuyenTrangThaiKho --> UpdateStatus  
UpdateStatus --> \[\*\] : Hoàn thành Check-in  

## 6\. Mô Hình Trạng Thái Máy Hữu Hạn Quản Lý Vòng Đời Tài Sản (Finite State Machine)

Yêu cầu phi chức năng lớn nhất của chủ cửa hàng là xóa bỏ điểm mù trong kho.<sup>1</sup> Mỗi một CostumeItem (VD: Một tà Áo Tấc màu xanh Ngọc) là một thực thể độc lập có vòng đời riêng. Việc áp dụng mô hình trạng thái (State Pattern) giúp ngăn chặn các luồng phi logic (Ví dụ: Cho thuê một chiếc áo đang nằm trong máy giặt).

**Quy Tắc Chuyển Trạng Thái (State Transition Rules):**

1.  **\[Mới Nhập Kho\]** Khởi tạo sinh mã Barcode  Chuyển thành AVAILABLE.
2.  **\[Đang Phục Vụ\]** Lễ tân xuất phiếu thuê  Sản phẩm chuyển từ AVAILABLE sang RENTED.
3.  **\[Chờ Xử Lý\]** Lễ tân nhận lại từ khách  Trạng thái tự động khóa ở mức PENDING_INSPECTION. Sản phẩm lúc này không thể được quét bằng súng Barcode để lập phiếu mới.
4.  **\[Phân Luồng Hậu Cần\]** Thủ kho kiểm tra lô hàng vừa trả. Nếu sạch sẽ, chuyển AVAILABLE. Nếu dính mồ hôi/bẩn, chuyển LAUNDRY (Giặt ủi). Nếu đứt khuy/rách, chuyển MAINTENANCE (Bảo trì).
5.  **\[Phục Hồi\]** Xử lý giặt ủi/sửa chữa xong  Đưa trở lại kệ kho AVAILABLE.
6.  \*\*\*\* Hư hỏng không thể phục hồi (bị cháy, rách nát)  Chuyển vào trạng thái cuối RETIRED (Đã thanh lý).

Code snippet

stateDiagram-v2  
\[\*\] --> AVAILABLE : Khởi tạo (Nhập kho Barcode mới)  
<br/>AVAILABLE --> RENTED : (Lễ Tân) - Check-out đưa cho Khách  
RENTED --> PENDING_INSPECTION : (Lễ Tân) - Khách trả lại đồ  
<br/>PENDING_INSPECTION --> AVAILABLE : (Thủ Kho) - Kiểm định đạt, xếp lên kệ  
PENDING_INSPECTION --> LAUNDRY : (Thủ Kho) - Đồ dơ, cần giặt ủi  
PENDING_INSPECTION --> MAINTENANCE : (Thủ Kho) - Hư hỏng vật lý, cần sửa chữa  
<br/>LAUNDRY --> AVAILABLE : (Thủ Kho) - Giặt xong, treo lên kệ  
MAINTENANCE --> AVAILABLE : (Thủ Kho) - Sửa chữa hoàn tất  
MAINTENANCE --> RETIRED : (Quản Lý) - Hư hỏng quá nặng, thanh lý vĩnh viễn  
<br/>RETIRED --> \[\*\]  

## 7\. Giải Pháp Thuật Toán Thực Chiến Cho Nghiệp Vụ Cốt Lõi (Core Algorithms)

Để biến các lý thuyết thiết kế thành mã thực thi hiệu quả trên thực tế (nhằm chuẩn bị cho dự án demo sinh viên <sup>1</sup>), dưới đây là cấu trúc giả mã (Pseudocode/Java) thể hiện trừu tượng hóa thuật toán cho các quy tắc kinh doanh khắt khe nhất của hệ thống.

### 7.1. Thuật Toán Chống Lỗi Kép & Tính Tiền Cọc Tự Động

Vì hệ thống hủy bỏ hoàn toàn việc thu giữ CCCD vật lý theo quy định của pháp luật <sup>3</sup>, "Tín chấp" sẽ được thay bằng 100% "Thế chấp tài chính".

**Nguyên lý thuật toán:** Duyệt qua (Iterate) cấu trúc dữ liệu của các mảng đối tượng CostumeItem và Accessory được quét mã. Truy xuất lên cây dữ liệu để lấy ReplacementValue (Giá đền bù gốc) và cộng dồn.

Java

// Ngôn ngữ mô phỏng: Java (Áp dụng tại Lớp RentalService)  
public BigDecimal calculateDepositRequirement(List&lt;CostumeItem&gt; scannedItems, List&lt;Accessory&gt; accessories) {  
BigDecimal totalDepositRequired = BigDecimal.ZERO;  
<br/>// 1. Tính tổng cọc cho các y phục chính  
for(CostumeItem item : scannedItems) {  
// Áp dụng thiết kế OOP: Gọi phương thức từ Model cha  
BigDecimal itemValue = item.getCostumeModel().getReplacementValue();  
totalDepositRequired = totalDepositRequired.add(itemValue);  
}  
<br/>// 2. Tính tổng cọc cho các phụ kiện đính kèm  
for(Accessory acc : accessories) {  
BigDecimal accValue = acc.getReplacementValue();  
// Giả sử có mảng lưu số lượng thuê accessory tương ứng  
int quantity = acc.getRequestedQuantity();  
BigDecimal totalAccValue = accValue.multiply(new BigDecimal(quantity));  
<br/>totalDepositRequired = totalDepositRequired.add(totalAccValue);  
}  
<br/>return totalDepositRequired;  
}  

### 7.2. Thuật Toán Xử Lý Khấu Trừ Phí Phạt Quá Hạn (Overdue Penalty Algorithm)

Tính chính xác và tính toàn vẹn (Integrity) được nhấn mạnh trong việc thiết kế thuật toán phạt tiền.<sup>2</sup> Thay vì để Lễ tân tính nhẩm dễ sai sót <sup>1</sup>, thuật toán tính theo giờ vượt ngưỡng châm chước (Tolerant Time).

**Logic Ràng Buộc (Constraints):**

- Thời gian châm chước miễn phí (Tolerant Hours): Được cấu hình (VD: 1 giờ).
- Tỷ lệ phạt trên mỗi giờ: VD 10% (0.1) trên Tổng Tiền Thuê của Bill (Configurable).<sup>1</sup>
- Ràng buộc tối đa (Max Boundary): Phí phạt không bao giờ được tính vượt quá Tổng Tiền Cọc khách đã nộp.

Java

public BigDecimal calculateOverduePenalty(RentalContract contract, SystemConfig config) {  
LocalDateTime expected = contract.getExpectedReturnTime();  
LocalDateTime actual = contract.getActualReturnTime();  
<br/>// Nếu khách trả sớm hoặc nằm trong giờ châm chước -> Không phạt  
long tolerantHours = config.getTolerantHours(); // Ví dụ: 1  
if (actual.isBefore(expected.plusHours(tolerantHours))) {  
return BigDecimal.ZERO;  
}  
<br/>// Tính số giờ trễ thực tế  
long hoursLate = ChronoUnit.HOURS.between(expected, actual);  
<br/>// Lấy hệ số phạt từ bảng cấu hình động (Ví dụ: 0.1 cho 10%)  
BigDecimal penaltyRate = config.getPenaltyRatePerHour();  
BigDecimal totalRentalFee = contract.getTotalRentalFee();  
<br/>// Công thức: Phí Phạt = (Tổng phí thuê) \* (Tỷ lệ phạt/giờ) \* (Số giờ trễ)  
BigDecimal calculatedPenalty = totalRentalFee.multiply(penaltyRate).multiply(new BigDecimal(hoursLate));  
<br/>// Ràng buộc giới hạn trần: Không được phạt lớn hơn số tiền cọc đang giữ  
BigDecimal maxPenaltyAllowed = contract.getDepositAmount();  
if (calculatedPenalty.compareTo(maxPenaltyAllowed) > 0) {  
return maxPenaltyAllowed;  
}  
<br/>return calculatedPenalty;  
}  

## 8\. Kế Hoạch Triển Khai Kiểm Thử Phần Mềm (Software Testing Strategy)

Chất lượng của bản thiết kế chỉ được chứng minh khi vượt qua quá trình kiểm thử phần mềm (Software Testing). Dựa trên nguyên lý kỹ nghệ <sup>2</sup>, để chuẩn bị cho việc đánh giá đồ án cuối kỳ, nhóm cần lập trình và tiến hành kiểm tra trên hệ thống dựa theo hai phương pháp chủ lực:

1.  **Kiểm tra hộp đen (Black-box Testing) tại Giao diện:** Lễ tân không biết logic thuật toán. Kịch bản kiểm thử (Test Case) sẽ mô phỏng việc Lễ tân quét mã của một chiếc Áo Nhật Bình đang ở trạng thái RENTED. Hệ thống đáp ứng hợp lệ (Valid Output) là phải hiển thị cảnh báo (Exception) cấm đưa vào giỏ hàng.
2.  **Kiểm tra từ trên xuống (Top-down Testing) tại Backend:** Khung sườn hệ thống (Skeleton) sẽ được lập trình với các hàm API giả lập (Stub) từ Controller. Đầu tiên kiểm tra luồng bảo mật RBAC (Đăng nhập phân quyền) hoàn tất, sau đó mới gắn ráp module DatabaseDao truy cập CSDL để tạo Phiếu thuê thực tế vào khung sườn.<sup>2</sup> Kỹ thuật này giúp phát hiện lỗi cấu trúc sớm nhất mà không phải chờ viết xong toàn bộ code.

Với bản báo cáo này, kiến trúc dữ liệu và mô hình UML đã được làm rõ bằng tư duy hàn lâm kết hợp kinh nghiệm xử lý cấp độ Senior Engineer. Hệ thống không chỉ khắc phục được sự rối loạn dữ liệu, xóa bỏ nhược điểm pháp lý mà còn sẵn sàng để cài đặt mã nguồn (Coding) vận hành bản demo ngay lập tức.

#### Works cited

1.  KNPM (Quang ver)
2.  8952138816dd0ef724b567b29c8bf254_GiaoTrinhKyThuatPhanMem.pdf
3.  Cấm tuyệt đối hành vi cầm cố, cho thuê căn cước công dân – vi phạm có, accessed April 20, 2026, https://mhm.vn/blogs/tin-cong-nghe/cam-tuyet-doi-hanh-vi-cam-co-cho-thue-can-cuoc-cong-dan-vi-pham-co
4.  Giá thuê áo dài cổ phục ở Huế chụp ảnh bao nhiêu tiền năm 2024-2025 - Top Studio, accessed April 20, 2026, https://topstudio.com.vn/gia-thue-ao-dai-co-phuc-o-hue-chup-anh-bao-nhieu-tien/
5.  \[Cập Nhật\] Bảng giá thuê cổ phục ở Huế 2024-2025 mới nhất, accessed April 20, 2026, https://weddingbook.com.vn/cap-nhat-bang-gia-thue-co-phuc-o-hue-moi-nhat/