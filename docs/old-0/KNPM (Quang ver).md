# Vấn đề

Trong tài liệu đặc tả hiện tại, nhóm đề xuất luồng nghiệp vụ "Giữ tài sản thế chấp (CCCD/Hộ chiếu)" và thiết kế các bảng dữ liệu để lưu trữ thông tin/hình ảnh của các giấy tờ này. Dưới góc độ pháp luật Việt Nam, hành vi cầm cố, giữ hoặc cho thuê Căn cước công dân (CCCD) bị pháp luật cấm tuyệt đối. Theo quy định mới nhất tại Nghị định 144/2021/NĐ-CP (được sửa đổi và cập nhật), hành vi này có thể bị cơ quan chức năng xử phạt hành chính từ 5.000.000 VNĐ đến 10.000.000 VNĐ.

Việc một kỹ sư phần mềm thiết kế hệ thống dung túng và hệ thống hóa một hành vi vi phạm pháp luật là vi phạm quy tắc đạo đức nghề nghiệp (Software Engineering Code of Ethics). Một hệ thống tin học hóa không chỉ phải giải quyết bài toán kinh doanh mà còn phải đảm bảo tính hợp pháp và bảo vệ quyền riêng tư của người dùng.

**Giải pháp công nghệ thay thế:** Hệ thống phải loại bỏ hoàn toàn các thực thể (Entities) và chức năng (Use Cases) liên quan đến việc giữ giấy tờ tùy thân. Luồng nghiệp vụ thế chấp sẽ được tái cấu trúc thành:

1.  Xác thực định danh kỹ thuật số: Quét mã QR trên VNeID hoặc CCCD gắn chip để trích xuất dữ liệu hành chính (Họ tên, Số định danh) nhằm lập hồ sơ khách hàng mà không giữ lại vật lý.
2.  Thế chấp tài chính toàn phần: Áp dụng cơ chế thu tiền cọc (Deposit) bằng tiền mặt hoặc phong tỏa hạn mức thẻ tín dụng tương đương 100% giá trị thay thế (Replacement Value) của trang phục và phụ kiện.

### **Mục Tiêu Của Hệ Thống Mới**

Hệ thống phần mềm Kỹ thuật số được đề xuất sẽ là một nền tảng quản trị nguồn lực tập trung (Centralized Resource Management Platform), giải quyết bài toán thông qua bốn mục tiêu học thuật và thực tiễn:

1.  **Thiết lập tính toàn vẹn tham chiếu (Referential Integrity) đối với hàng hóa:** Áp dụng định danh duy nhất (Unique Identifier/Barcode) cho mọi thực thể trang phục vật lý. Xóa bỏ hoàn toàn "điểm mù" tồn kho bằng cách đồng bộ hóa trạng thái vật lý của sản phẩm với cơ sở dữ liệu thời gian thực.
2.  **Tự động hóa luồng quy trình (Workflow Automation):** Số hóa toàn bộ chuỗi sự kiện Check-out (cho thuê) và Check-in (nhận trả). Loại bỏ các phép tính nhẩm thủ công, thay bằng thuật toán tính toán hóa đơn, tiền cọc và phí phạt quá hạn được lập trình cứng trong phần mềm nhằm giảm sai số xuống 0%.
3.  **Chuẩn hóa khung pháp lý và Quản trị rủi ro:** Khai tử quy trình thu giữ giấy tờ cá nhân, chuyển đổi sang cơ chế thu tiền cọc tương đương 100% chi phí đền bù tổn thất (Replacement Value) kết hợp định danh số hóa bằng mã VNeID, tuân thủ tuyệt đối Nghị định 144/2021/NĐ-CP.
4.  **Cung cấp Hệ thống Hỗ trợ Ra Quyết định (Decision Support System - DSS):** Tích hợp phân hệ Dashboard giúp nhà quản trị theo dõi dòng tiền (Cash flow), đo lường tần suất khai thác tài sản (Utilization Rate) để từ đó quyết định tái đầu tư hoặc thanh lý trang phục lỗi thời.

# Công việc cần làm

**Phân tích thiết kế hệ thống theo hướng uml**

- ~~Kiểm tra lại actor và vai trò của nó trong hệ thống~~
- ~~Danh sách các usecase~~ **~~( hiện tại đã có bản mẫu, có thể chỉnh sửa và viết lại chi tiết hơn ) Nếu coi như ổn các việc trên rồi thì thực hiện các công việc ở dưới theo thứ tự~~**
- Thiết kế lại Class Diagram (dựa trên các chức năng ở usecase, bài toán)
- Viết bảng mô tả class diagram
- Lập erd ( có domain model thì lập erd )
- Biểu đồ hoạt động (Activity Diagram) của từng Usecase sau khi đã thực hiện xong Làm giống như thầy Trung ????
- Đặc tả Use Case ????
- Sequence Diagram giống thầy trung (Gồm Tên database , DatabaseDao, …..)

Ngoài ra:

- **Thiết kế ra cái thuật toán để tính quá hạn**
- **Nêu quy định phạt thế nào**
- **Trả muộn thì phạt thế nào?.......**
- **Xác định phải cọc bao nhiêu tiền để thuê đồ (20%?, 30%?, 50%)**

## **Note: Những gì thầy nói trước đây**

Mô tả vấn đề cần thiết

Usecase diagram

Sd lược đồ usecase

Condition usecase

overview diagram yêu cầu tối thiểu

\+ Kiểm tra đối tượng sd, không có một usecase nào cô đơn

\+ Sắp xếp một cách có thứ tự, Đứng giữa usecase overview diagram

\+ Kết thừa ( giải thích)

Trong mỗi bản usecase

Mô tả usecase

Đối với từng lược đồ usecase

Cần 1 overview diagram tổng thể

Bao nhiêu usecase là có bấy nhiêu đặc tả usecase

Class diagram

Lược đồ, biểu đồ quan hệ, giúp cài đặt dữ liệu

Bảng thông tin chi tiết từng thực thể

Kiểu chuỗi sâu, int, bao nhiêu byte, bits

Thuộc tính nào là khóa trong, ngoài

Sơ đồ sequence diagram

bao nhiêu chức năng, bao nhiêu sequence diagram

Luồng dữ liệu

Vẽ hết

# Mô tả bài toán**1\. Giới thiệu**

## **1.1. Bối cảnh hiện tại:**

Bối cảnh hiện tại của Cửa hàng \[Tên Cửa Hàng\]:

Thừa Thiên Huế đang chứng kiến sự bùng nổ mạnh mẽ của trào lưu du lịch văn hóa, đặc biệt là xu hướng trải nghiệm và lưu giữ hình ảnh với các trang phục truyền thống như Áo dài ngũ thân, Nhật Bình, Áo Tấc.

Trong dòng chảy đó, Cửa hàng Cổ phục \[Tên Cửa Hàng\] đã vươn lên trở thành một trong những điểm đến quen thuộc của du khách nội địa lẫn quốc tế. Hiện tại, cửa hàng đang sở hữu một kho lưu trữ quy mô với hơn 200 đơn vị sản phẩm, bao gồm cả y phục chính và hàng loạt phụ kiện đi kèm (mấn, quạt, kiềng cổ, ngọc bội, guốc mộc).

Vào các mùa cao điểm du lịch, dịp lễ Tết hoặc cuối tuần, cửa hàng tiếp đón trung bình từ 30 đến 50 lượt khách mỗi ngày. Dù có tiềm năng phát triển doanh thu rất lớn, nhưng sự tăng trưởng nóng về lượng khách đang tạo ra một áp lực khổng lồ lên hệ thống vận hành nội bộ của cửa hàng.

## **1.2. Những khó khăn của cửa hàng:**

Tình trạng "thắt cổ chai" và sai sót trong giờ cao điểm: Việc nhân viên phải tự tay ghi chép mã từng bộ đồ, từng loại phụ kiện lắt nhắt ra biên lai giấy khiến thời gian xử lý một đơn thuê kéo dài. Khi khách đoàn đông vào cùng lúc, nhân viên thường xuyên rơi vào cảnh quá tải, ghi chú cẩu thả, dẫn đến việc giao nhầm size đồ.

Thất thoát tài sản có giá trị và phụ kiện đính kèm: Một bộ cổ phục hoàn chỉnh thường đi kèm 3-4 món phụ kiện nhỏ. Khi khách trả đồ, việc nhân viên đối chiếu bằng mắt thường với cuốn sổ ghi chép lộn xộn dẫn đến việc đếm sót. Hậu quả là cửa hàng thường xuyên bị thất lạc các phụ kiện đắt tiền (như trâm cài, ngọc bội) mà không thể truy cứu trách nhiệm do không có bằng chứng rõ ràng.

Rủi ro trong quản lý tài sản thế chấp (Cọc/CCCD): Khách hàng thuê đồ thường để lại Giấy tờ tùy thân (CCCD/Hộ chiếu) hoặc tiền mặt giá trị cao làm cọc. Việc lưu trữ hàng chục giấy tờ trong ngăn kéo kèm theo những mảnh giấy ghi chú rời rạc đã từng dẫn đến sự cố trả nhầm CCCD cho du khách, gây ra rắc rối lớn về mặt pháp lý và đánh mất uy tín của cửa hàng. Tính toán phí phạt trả trễ giờ cũng hoàn toàn dựa vào trí nhớ và cảm tính của nhân viên.

Điểm mù trong quản lý vòng đời và bảo trì sản phẩm: Chủ cửa hàng hiện không thể nắm bắt được tình trạng theo thời gian thực của kho hàng. Việc không phân định rõ ràng các trạng thái sản phẩm (Ví dụ: Đồ nào đang nằm ở tiệm giặt ủi, đồ nào đang rách cần đem đi sửa, đồ nào thực sự có sẵn ở giá treo) dẫn đến tình trạng không có đồ để giao.

## **1.3. Phát biểu bài toán**

Hệ thống quản lý hiện tại của cửa hàng đang phụ thuộc hoàn toàn vào năng lực cá nhân và các công cụ quản lý dữ liệu tĩnh (Sổ tay/Excel), không đáp ứng được yêu cầu về Quản lý trạng thái động và Tính nhất quán dữ liệu trong môi trường kinh doanh dịch vụ.

Vấn đề cốt lõi cần giải quyết: Cửa hàng cần một giải pháp phần mềm tích hợp để tin học hóa toàn diện quy trình từ Check-out (cho thuê) đến Check-in (nhận đồ), xóa bỏ các "điểm mù" kho hàng thông qua mã định danh, tự động hóa tính toán tài chính và đảm bảo an toàn tuyệt đối cho tài sản cũng như hồ sơ khách hàng

## **1.4. Mục tiêu của hệ thống mới**

Mục tiêu tổng quát của hệ thống là xây dựng một nền tảng quản lý tích hợp nhằm số hóa toàn diện quy trình kinh doanh, loại bỏ các sai sót thủ công và tối ưu hóa hiệu suất khai thác tài sản tại cửa hàng

1.  Tin học hóa và Quản lý dữ liệu tập trung: Thiết lập hệ quản trị cơ sở dữ liệu đồng nhất thay thế hoàn toàn sổ tay và Excel lộn xộn. Đảm bảo tính toàn vẹn (Data Integrity), bảo mật thông tin khách hàng và lưu vết lịch sử giao dịch.
2.  Tối ưu hóa hiệu suất vận hành tại quầy: Triển khai giao diện trực quan, giúp rút ngắn thời gian lập phiếu thuê. Tự động hóa toàn bộ logic tính toán hóa đơn, tiền phạt quá hạn và quản lý tiền cọc để giảm thiểu sai sót do con người.
3.  Kiểm soát vòng đời tài sản qua Unique ID: Áp dụng mã định danh duy nhất cho từng trang phục. Cho phép quản lý trạng thái thực tế theo thời gian thực (Sẵn sàng, Đang thuê, Chờ kiểm định, Đang giặt, Đang sửa), xóa bỏ hoàn toàn “điểm mù” kho hàng và chống thất thoát tài sản.
4.  Tăng cường năng lực quản trị và Hỗ trợ ra quyết định: Cung cấp hệ thống báo cáo thông minh (Dashboard) giúp quản lý dòng tiền minh bạch. Phân tích tần suất sử dụng trang phục để dự báo xu hướng thị trường, hỗ trợ chủ cửa hàng ra quyết định nhập hàng hoặc thanh lý tài sản dựa trên dữ liệu thực tế

# **2\. Phạm vi dự án**

## **2.1 Phạm vi nghiệp vụ (In-scope)**

| **Quản lý Danh mục & Kho** | \- Quản lý thông tin chi tiết trang phục: Tên, loại (Nhật Bình, Áo Tấc...), kích cỡ, hình ảnh minh họa.<br><br>\- Quản lý theo mã định danh duy nhất: Theo dõi lịch sử từng trang phục<br><br>\- Cập nhật trạng thái tồn kho theo thời gian thực: _Sẵn sàng, Đang thuê, Đang giặt, Đang sửa_**. (có thể thêm trạng thái mới để giải quyết 1 quy trình nào đó)** |
| --- | --- |
| **Nghiệp vụ Cho thuê** | \- Giao diện giao dịch nhanh chóng từ danh mục hình ảnh.<br><br>\- Ghi nhận thông tin khách hàng và lịch hẹn trả đồ.<br><br>\- Quản lý đặt cọc: Lưu giữ tài sản thế chấp vật lý (tiền mặt/CCCD/Hộ chiếu) kết hợp lưu vết hình ảnh đối chứng trên hệ thống; liên kết tài sản cọc với phiếu thuê tương ứng. |
| --- | --- |
| **Quản lý Khách hàng** | Số hóa hồ sơ khách hàng; tra cứu nhanh lịch sử thuê/trả; phân loại khách hàng thân thiết. |
| --- | --- |
| **Nghiệp vụ Nhận đồ** | Checklist: Đối chiếu số lượng và ghi nhận tình trạng trả đồ.<br><br>Tất toán tài sản thế chấp: Hoàn trả tiền mặt/CCCD sau khi trừ phí phát sinh (nếu có) dựa trên xác nhận từ Thủ kho.<br><br>Tự động tính toán chi phí: Tổng tiền thuê + Phí phát sinh (quá hạn, hư hỏng) - Tiền cọc. |
| --- | --- |
| **Cảnh báo & Báo cáo** | Báo cáo doanh thu theo ngày, tháng, năm.<br><br>Thống kê tần suất sử dụng trang phục để hỗ trợ quyết định nhập hàng.<br><br>Lịch sử bảo trì<br><br>Ghi nhận lịch sử bảo trì chi tiết: loại lỗi (rách, bẩn, hỏng phụ kiện), ngày gửi sửa, ngày nhận lại, và số lần bảo trì tích lũy của từng bộ đồ. |
| --- | --- |
| **Quản trị hệ thống** | Phân quyền người dùng (RBAC).<br><br>Cấu hình tài chính: Thiết lập đơn giá thuê, phí phạt quá hạn và phí đền bù hư hỏng. |
| --- | --- |

## **2.2. Giới hạn dự án (Out-scope)**

- **Vận chuyển:** Không hỗ trợ điều phối shipper hoặc tính phí giao nhận; khách hàng thực hiện thuê và trả trực tiếp tại quầy.
- **Quản lý nhập hàng:** Không quản lý quy trình đặt mua hàng từ nhà cung cấp hay quản lý công nợ với bên sản xuất.
- **Kế toán chuyên sâu:** Không thay thế các phần mềm kế toán thuế hoặc quản lý dòng tiền nội bộ phức tạp.
- **Đặt lịch trực tuyến:** Không hỗ trợ đặt trước lịch hẹn qua app hoặc website; toàn bộ giao dịch thực hiện trực tiếp tại quầy.

# **3\. Các tác nhân**

1\. Actor: Nhân viên Lễ tân:

- Mô tả vai trò : Là tác nhân trực tiếp tương tác với khách hàng tại quầy giao dịch; chịu trách nhiệm tiếp đón, tư vấn mẫu trang phục, thực hiện các quy trình nghiệp vụ từ Check-out (cho thuê) đến Check-in (nhận đồ) và thu hồi tài sản ban đầu.
- Chức năng trong hệ thống:
    - Lập phiếu thuê đồ: Thực hiện thao tác nhanh chóng trên giao diện hình ảnh.
    - Quản lý hồ sơ thuê: Ghi nhận thông tin khách hàng và tài sản thế chấp (CCCD/Tiền cọc).
    - Xử lý trả đồ (Check-in): Đối chiếu checklist số lượng phụ kiện; ghi nhận tình trạng vật lý sơ bộ và chuyển trạng thái kho sang **Chờ kiểm định**; bàn giao vật lý cho Thủ kho.
    - Quy trình Hoàn cọc: Thực hiện hoàn trả tiền mặt hoặc tài sản thế chấp (CCCD/Hộ chiếu) cho khách sau khi có xác nhận đồ không hư hại từ Thủ kho.
    - Quản lý Khách hàng: Tra cứu hồ sơ qua số điện thoại; tạo mới hoặc cập nhật thông tin khách hàng; xem lịch sử giao dịch cá nhân.
- Quyền hạn và Ràng buộc:
    - Được phép: Tạo, xem và cập nhật trạng thái phiếu thuê; tra cứu trạng thái kho hàng; quản lý hồ sơ khách hàng (Thêm/Sửa); xem lại các hóa đơn do chính mình lập.
    - Bị giới hạn: Tuyệt đối không được xóa hóa đơn đã chốt dữ liệu; không được quyền sửa đơn giá sản phẩm hoặc xem báo cáo tổng doanh thu tháng/năm.

2\. Actor: Nhân viên Thủ kho

- Mô tả vai trò : Chịu trách nhiệm bảo toàn giá trị vật lý và chất lượng của trang phục; thực hiện các nghiệp vụ hậu cần sau khi nhận đồ từ Lễ tân.
- Chức năng trong hệ thống:
    - Cập nhật vòng đời sản phẩm: Chuyển trạng thái chi tiết của từng sản phẩm sang: Đang giặt, Đang sửa, hoặc Sẵn sàng.
    - Ghi nhận bảo trì: Cập nhật chi tiết các lỗi vật lý (rách, bẩn) và lịch sử sửa chữa cho từng bộ đồ.
- Quyền hạn và Ràng buộc :
    - Được phép: Chuyển trạng thái sản phẩm từ **Chờ kiểm định** sang: Đang giặt, Đang sửa, hoặc Sẵn sàng; ghi nhận và theo dõi lịch sử hư hỏng vật lý chi tiết của từng bộ đồ.
    - Bị giới hạn: Không có quyền lập hóa đơn, thu tiền từ khách hàng hoặc can thiệp vào luồng dữ liệu tài chính của cửa hàng.

3\. Actor: Quản lý Cửa hàng

- Mô tả vai trò : Là chủ sở hữu hoặc người điều hành cấp cao; tập trung vào việc giám sát luồng tiền, quản lý tài sản chiến lược và tối ưu hóa hiệu quả kinh doanh dựa trên dữ liệu.
- Chức năng trong hệ thống:
    - Cấu hình hệ thống: Thiết lập các tham số về giá thuê, phí phạt quá hạn và phí đền bù hư hỏng.
    - Quản trị nhân sự: Cấp phát, thu hồi và phân quyền (RBAC) cho tài khoản Lễ tân và Thủ kho.
    - Phân tích Dashboard: Theo dõi báo cáo doanh thu và thống kê tần suất sử dụng trang phục để dự báo xu hướng thị trường.
- Quyền hạn và Ràng buộc :
    - Được phép (Toàn quyền): Truy cập menu Cấu hình để thiết lập bảng giá/phí; Thêm/Sửa/Ẩn sản phẩm (Soft-delete); xem toàn bộ báo cáo tài chính và doanh thu.
    - Bị giới hạn: Bị ràng buộc bởi tính toàn vẹn dữ liệu (Data Integrity), không được thao tác làm xung đột dữ liệu khi các Actor khác đang tương tác với cùng một sản phẩm.

# **4\. Định nghĩa yêu cầu Chức năng (các usecase???)**

## 

### **Nhân viên Lễ tân**

| Mã UC | Tên Use Case | Mô tả tóm tắt |
| --- | --- | --- |
| UC01 | Đăng nhập | Truy cập vào hệ thống theo tài khoản cá nhân. |
| --- | --- | --- |
| UC02 | Quản lý Hồ sơ Khách hàng | Tra cứu, thêm mới hoặc cập nhật thông tin (SĐT, CCCD) của khách hàng. |
| --- | --- | --- |
| UC03 | Tra cứu Sản phẩm | Kiểm tra trạng thái thực tế của trang phục trong kho (Sẵn sàng/Đang thuê...). |
| --- | --- | --- |
| UC04 | Lập Phiếu thuê (Check-out) | Tạo đơn thuê, ghi nhận sản phẩm và thực hiện thu cọc (tiền/CCCD). |
| --- | --- | --- |
| UC05 | Nhận trả đồ (Check-in) | Đối chiếu số lượng khi khách trả, chuyển trạng thái kho sang "Chờ kiểm định". |
| --- | --- | --- |
| UC06 | Tất toán Tài sản cọc | Tính toán hóa đơn cuối cùng, trừ phí phát sinh và hoàn trả tiền cọc/CCCD. |
| --- | --- | --- |
| UC07 | Xem Lịch sử Giao dịch | Tra cứu lại các hóa đơn đã lập để giải quyết khiếu nại hoặc kiểm ca. |
| --- | --- | --- |

### **Nhân viên Thủ kho**

| Mã UC | Tên Use Case | Mô tả tóm tắt |
| --- | --- | --- |
| UC08 | Kiểm định Trang phục | Kiểm tra chất lượng vật lý đồ vừa trả để xác nhận hư hại hoặc sạch/bẩn. |
| --- | --- | --- |
| UC09 | Cập nhật Trạng thái Kho | Chuyển trạng thái từ "Chờ kiểm định" sang "Sẵn sàng", "Đang giặt" hoặc "Đang sửa". |
| --- | --- | --- |
| UC10 | Ghi nhận Bảo trì/Hư hỏng | Cập nhật chi tiết lỗi (rách, bẩn) và lịch sử sửa chữa vào từng mã sản phẩm. |
| --- | --- | --- |

### **Quản lý Cửa hàng**

| Mã UC | Tên Use Case | Mô tả tóm tắt |
| --- | --- | --- |
| UC11 | Cấu hình Hệ thống | Thiết lập bảng giá thuê, phí phạt quá hạn và phí đền bù hư hỏng. |
| --- | --- | --- |
| UC12 | Quản lý Danh mục Sản phẩm | Thêm mới trang phục, chỉnh sửa thông tin hoặc ẩn sản phẩm (Soft-delete). |
| --- | --- | --- |
| UC13 | Quản trị Nhân sự | Cấp phát tài khoản và cấu hình quyền hạn cho Lễ tân, Thủ kho. |
| --- | --- | --- |
| UC14 | Xem Báo cáo & Dashboard | Theo dõi doanh thu tổng, dòng tiền và thống kê tần suất sử dụng trang phục. |
| --- | --- | --- |

## **4.2. Quy tắc nghiệp vụ**

# **5\. Định nghĩa yêu cầu phi Chức năng**

Hiệu năng:

Thời gian đáp ứng (Response Time): Thời gian phản hồi cho các truy vấn tra cứu trạng thái trang phục phải dưới 3 giây.

Tốc độ giao dịch: Thời gian hoàn tất một phiếu thuê đồ không quá 3 phút/đơn hàng nhằm giảm thiểu tình trạng "thắt cổ chai" vào giờ cao điểm.

Khả năng chịu tải: Hệ thống phải đảm bảo hoạt động ổn định khi có ít nhất 5 nhân viên thao tác đồng thời trên cùng một cơ sở dữ liệu tập trung.

Tính bảo mật và Toàn vẹn (Security & Integrity):

Phân quyền (RBAC): Hệ thống phải kiểm soát truy cập dựa trên vai trò. Nhân viên Lễ tân tuyệt đối không được xóa lịch sử giao dịch hoặc xem báo cáo doanh thu tổng hợp.

Bảo mật dữ liệu: Hình ảnh Căn cước công dân (CCCD) của khách hàng phải được lưu trữ trong thư mục bảo mật, không được phép truy cập trực tiếp từ bên ngoài phần mềm.

Tính toàn vẹn dữ liệu: Đảm bảo không xảy ra tình trạng xung đột dữ liệu khi hai nhân viên cùng truy cập vào một mã Unique ID tại cùng một thời điểm.

Tính dễ sử dụng (Usability):

Giao diện trực quan: Giao diện phải tuân thủ triết lý "Chạm và chọn" (Touch-friendly UI) với các biểu tượng hình ảnh minh họa cho trang phục, giúp nhân viên mới có thể làm quen trong vòng 30 phút đào tạo.

Ngôn ngữ: Sử dụng 100% tiếng Việt chuyên ngành cho tất cả các thông báo và chỉ dẫn trên giao diện.

Độ tin cậy (Reliability):

Khả năng phục hồi (Recovery): Hệ thống phải có cơ chế sao lưu (Backup) dữ liệu định kỳ mỗi ngày. Trong trường hợp mất điện đột ngột hoặc hỏng máy, dữ liệu phải có khả năng khôi phục lại trạng thái gần nhất trong vòng 15 phút

# **Phân tích và thiết kế**

Biểu đồ hoạt động (Activity Diagram)

# Usecase diagram

**File StarUML:**

**Overview**

**Nhân viên lễ tân**

**Nhân viên thủ kho**

**Quản lý cửa hàng**

# Class diagram

**PHẦN 1: NHÓM USERS & ROLES**

**1\. VaiTro (Role)**

**Vai trò:** Định nghĩa các loại vai trò người dùng trong hệ thống (Admin, Nhân viên, Quản lý…).  
Chức năng**:** Kiểm soát quyền hạn truy cập của từng NguoiDung thông qua danh sách quyền.

_Attributes_

| Attribute | Kiểu | Khóa | FK → | Nullable | Giá trị mặc định | Mô tả |
| --- | --- | --- | --- | --- | --- | --- |
| ID_VaiTro | int | PK  | —   | No  | Auto-increment | Mã định danh vai trò, tự tăng |
| --- | --- | --- | --- | --- | --- | --- |
| TenVaiTro | string | Unique | —   | No  | —   | Tên vai trò (VD: Admin, NhanVien) |
| --- | --- | --- | --- | --- | --- | --- |
| MoTa | string | —   | —   | Yes | —   | Mô tả ngắn về vai trò |
| --- | --- | --- | --- | --- | --- | --- |
| Quyen | string\[\] | —   | —   | No  | \[\] | Mảng các quyền (VD: \[“XemPhieu”, “TaoPhieu”\]) |
| --- | --- | --- | --- | --- | --- | --- |

_Phương thức (Operations)_

| Phương thức | Mô tả |
| --- | --- |
| themQuyen(quyen: string) | Thêm một quyền mới vào danh sách Quyen |
| --- | --- |
| xoaQuyen(quyen: string) | Xóa một quyền khỏi danh sách Quyen |
| --- | --- |
| kiemTraQuyen(quyen) | Kiểm tra quyền cụ thể của vai trò |
| --- | --- |

_Ràng buộc nghiệp vụ_

- TenVaiTro phải là duy nhất, độ dài 2–50 ký tự, không chứa ký tự đặc biệt.
- Quyen không được null; nếu không có quyền thì là mảng rỗng \[\].
- Không cho phép xóa VaiTro nếu có FK references từ NguoiDung.

**2\. NguoiDung (User)**

**Vai trò:** Đại diện cho tài khoản nhân viên/quản lý sử dụng hệ thống.  
Chức năng**:** Xác thực đăng nhập, phân quyền thao tác và theo dõi lịch sử hành động.

_Attributes_

| Attribute | Kiểu | Khóa | FK → | Nullable | Giá trị mặc định | Mô tả |
| --- | --- | --- | --- | --- | --- | --- |
| ID_NguoiDung | string | PK  | —   | No  | —   | Mã người dùng (VD: ND-XXX) |
| --- | --- | --- | --- | --- | --- | --- |
| TenDangNhap | string | Unique | —   | No  | —   | Tên đăng nhập |
| --- | --- | --- | --- | --- | --- | --- |
| MatKhauHash | string | —   | —   | No  | —   | Mật khẩu đã hash, không lưu plaintext |
| --- | --- | --- | --- | --- | --- | --- |
| Email | string | Unique | —   | Yes | —   | Email liên lạc |
| --- | --- | --- | --- | --- | --- | --- |
| ID_VaiTro | int | FK  | VaiTro | No  | —   | Vai trò của người dùng |
| --- | --- | --- | --- | --- | --- | --- |
| KichHoat | boolean | —   | —   | No  | true | Trạng thái hoạt động |
| --- | --- | --- | --- | --- | --- | --- |
| ThoiGianTao | datetime | —   | —   | No  | NOW() | Thời điểm tạo tài khoản |
| --- | --- | --- | --- | --- | --- | --- |

_Phương thức (Operations)_

| Phương thức | Mô tả |
| --- | --- |
| dangNhap(user, pass) | Xác thực thông tin đăng nhập |
| --- | --- |
| doiMatKhau(old, new) | Đổi mật khẩu sau khi xác thực |
| --- | --- |
| voHieuHoaTaiKhoan() | Đặt KichHoat = false |
| --- | --- |

_Ràng buộc nghiệp vụ_

- TenDangNhap phải có độ dài 5-50 ký tự.
- MatKhauHash phải được hash trước lưu (không được lưu plaintext).
- Email phải hợp lệ (RFC 5322).
- Nếu KichHoat = false, người dùng không thể đăng nhập.
- Không cho phép xóa NguoiDung nếu có FK references.

**PHẦN 2: NHÓM CONFIGURATION**

**3\. CauHinhGiaCoban**

**Vai trò:** Lưu trữ thông số cấu hình giá và phí toàn hệ thống.  
Chức năng**:** Cung cấp tham số tính toán phí phạt, hư hỏng, tỉ lệ cọc.

_Attributes_

| Attribute | Kiểu | Khóa | FK → | Nullable | Mô tả |
| --- | --- | --- | --- | --- | --- |
| ID_CauHinh | int | PK  | —   | No  | Mã cấu hình, tự tăng |
| --- | --- | --- | --- | --- | --- |
| GiaThueCoban | decimal | —   | —   | No  | Giá thuê cơ bản mặc định |
| --- | --- | --- | --- | --- | --- |
| PhiPhatQuaHanMoiNgay | decimal | —   | —   | No  | Phí phạt mỗi ngày trả trễ |
| --- | --- | --- | --- | --- | --- |
| PhiHuHongToiDa_Percent | decimal | —   | —   | No  | % tối đa phí hư hỏng (0–100) |
| --- | --- | --- | --- | --- | --- |
| TiLeDesoCocPercent | decimal | —   | —   | No  | % tiền cọc (0–100) |
| --- | --- | --- | --- | --- | --- |
| ThoiGianCapNhat | datetime | —   | —   | No  | Thời điểm hiệu lực |
| --- | --- | --- | --- | --- | --- |
| ID_NguoiDung_CapNhat | string | FK  | NguoiDung | No  | Người thực hiện cập nhật |
| --- | --- | --- | --- | --- | --- |

_Ràng buộc nghiệp vụ_

- Mỗi lần thay đổi cấu hình → **INSERT bản ghi mới**, không UPDATE bản ghi cũ.
- Hệ thống luôn đọc bản ghi có ThoiGianCapNhat lớn nhất làm cấu hình hiện hành.
- PhiHuHongToiDa_Percent và TiLeDesoCocPercent phải trong khoảng \[0, 100\].
- Không cho phép xóa bản ghi cấu hình.

**PHẦN 3: NHÓM PRODUCTS**

**4\. LoaiTrangPhuc**

**Vai trò:** Phân loại trang phục (Áo dài, Hanbok, Vest…).  
Chức năng**:** Phân loại và nhóm các mẫu trang phục theo loại.

_Attributes_

| Attribute | Kiểu | Khóa | FK → | Nullable | Mô tả |
| --- | --- | --- | --- | --- | --- |
| ID_LoaiTrangPhuc | int | PK  | —   | No  | Mã loại trang phục, tự tăng |
| --- | --- | --- | --- | --- | --- |
| TenLoai | string | Unique | —   | No  | Tên loại (VD: Áo dài, Hanbok) |
| --- | --- | --- | --- | --- | --- |

_Ràng buộc nghiệp vụ_

- TenLoai duy nhất, độ dài 2–100 ký tự.
- Không xóa nếu có FK references từ MauTrangPhuc.

**5\. MauTrangPhuc**

**Vai trò:** Đại diện cho một mẫu thiết kế cụ thể.  
Chức năng**:** Nhóm các trang phục vật lý cùng thiết kế, định giá thuê và phí phạt.

_Attributes_

| Attribute | Kiểu | Khóa | FK → | Nullable | Mô tả |
| --- | --- | --- | --- | --- | --- |
| ID_MauTrangPhuc | int | PK  | —   | No  | Mã mẫu trang phục, tự tăng |
| --- | --- | --- | --- | --- | --- |
| ID_LoaiTrangPhuc | int | FK  | LoaiTrangPhuc | No  | Loại trang phục |
| --- | --- | --- | --- | --- | --- |
| TenMau | string | —   | —   | No  | Tên mẫu (VD: Mẫu A, Mẫu B) |
| --- | --- | --- | --- | --- | --- |
| DuongDanHinhAnhMau | string | —   | —   | Yes | Đường dẫn hình ảnh mẫu |
| --- | --- | --- | --- | --- | --- |
| GiaThueCoban_Default | decimal | —   | —   | No  | Giá thuê cơ bản cho mẫu này |
| --- | --- | --- | --- | --- | --- |
| PhiPhatQuaHan_Default | decimal | —   | —   | No  | Phí phạt quá hạn mặc định |
| --- | --- | --- | --- | --- | --- |

_Ràng buộc nghiệp vụ_

- GiaThueCoban_Default và PhiPhatQuaHan_Default phải > 0.
- TenMau unique trong cùng một LoaiTrangPhuc.
- Không xóa nếu có FK references từ TrangPhuc.

**6\. TrangPhuc**

**Vai trò:** Một đơn vị trang phục vật lý duy nhất.  
Chức năng**:** Đơn vị được cho thuê trực tiếp, theo dõi trạng thái vật lý.

_Attributes_

| Attribute | Kiểu | Khóa | FK → | Nullable | Mô tả |
| --- | --- | --- | --- | --- | --- |
| ID_TrangPhuc | string | PK  | —   | No  | Mã vật lý (VD: TP-XXX) |
| --- | --- | --- | --- | --- | --- |
| ID_MauTrangPhuc | int | FK  | MauTrangPhuc | No  | Mẫu trang phục |
| --- | --- | --- | --- | --- | --- |
| MauSac | string | —   | —   | Yes | Màu sắc trang phục |
| --- | --- | --- | --- | --- | --- |
| KichCo | string | —   | —   | Yes | Kích cỡ trang phục |
| --- | --- | --- | --- | --- | --- |
| TrangThaiHienTai | string | —   | —   | No  | SanSang, DangChoThue, BaoTri, HuHong… |
| --- | --- | --- | --- | --- | --- |
| DuongDanHinhAnhTrangPhuc | string | —   | —   | Yes | Đường dẫn hình ảnh trang phục |
| --- | --- | --- | --- | --- | --- |
| ID_NguoiDung_CapNhatTrangThai | string | FK  | NguoiDung | Yes | Người cập nhật trạng thái cuối cùng |
| --- | --- | --- | --- | --- | --- |

_Ràng buộc nghiệp vụ_

- TrangThaiHienTai chỉ nhận các giá trị hợp lệ.
- Chuyển trạng thái: SanSang → DangChoThue khi lập phiếu.
- Bắt buộc cập nhật người thay đổi trạng thái.

**7\. PhucKien**

**Vai trò:** Quản lý phụ kiện đi kèm hỗ trợ cho trang phục.  
Chức năng**:** Định nghĩa các loại phụ kiện (vòng đeo, cài, băng đô…) và giá trị.

_Attributes_

| Attribute | Kiểu | Khóa | FK → | Nullable | Mô tả |
| --- | --- | --- | --- | --- | --- |
| ID_PhucKien | int | PK  | —   | No  | Mã phụ kiện, tự tăng |
| --- | --- | --- | --- | --- | --- |
| TenPhucKien | string | Unique | —   | No  | Tên phụ kiện |
| --- | --- | --- | --- | --- | --- |
| TriGiaCoban | decimal | —   | —   | No  | Giá trị cơ bản của phụ kiện |
| --- | --- | --- | --- | --- | --- |
| KichHoat | boolean | —   | —   | No  | true |
| --- | --- | --- | --- | --- | --- |

_Ràng buộc nghiệp vụ_

- TenPhucKien duy nhất, độ dài 2–100 ký tự.
- TriGiaCoban phải > 0.
- Không xóa khỏi DB, chỉ dùng KichHoat = false.

**8\. TonKhoPhucKien**

**Vai trò:** Quản lý tồn kho phụ kiện toàn hệ thống.  
Chức năng**:** Theo dõi số lượng sẵn sàng, hỏng, mất cho từng phụ kiện.

_Attributes_

| Attribute | Kiểu | Khóa | FK → | Nullable | Mô tả |
| --- | --- | --- | --- | --- | --- |
| ID_TonKho | int | PK  | —   | No  | Mã tồn kho, tự tăng |
| --- | --- | --- | --- | --- | --- |
| ID_PhucKien | int | FK  | PhucKien | No  | Phụ kiện |
| --- | --- | --- | --- | --- | --- |
| SoLuongHienCo | int | —   | —   | No  | Số lượng còn lại sẵn sàng |
| --- | --- | --- | --- | --- | --- |
| SoLuongHong | int | —   | —   | No  | Số lượng bị hỏng |
| --- | --- | --- | --- | --- | --- |
| SoLuongMat | int | —   | —   | No  | Số lượng mất tích |
| --- | --- | --- | --- | --- | --- |
| ID_NguoiDung_CapNhat | string | FK  | NguoiDung | No  | Người cập nhật tồn kho |
| --- | --- | --- | --- | --- | --- |

_Ràng buộc nghiệp vụ_

- SoLuongHienCo, SoLuongHong, SoLuongMat không được âm.
- Số lượng tồn kho không được âm.

**PHẦN 4: NHÓM CUSTOMERS**

**9\. KhachHang**

**Vai trò:** Lưu trữ thông tin khách hàng.  
Chức năng**:** Định danh khách và theo dõi lịch sử giao dịch.

_Attributes_

| Attribute | Kiểu | Khóa | FK → | Nullable | Mô tả |
| --- | --- | --- | --- | --- | --- |
| ID_KhachHang | int | PK  | —   | No  | Mã khách hàng, tự tăng |
| --- | --- | --- | --- | --- | --- |
| HoTen | string | —   | —   | No  | Họ và tên khách hàng |
| --- | --- | --- | --- | --- | --- |
| SoDienThoai | string | Unique | —   | No  | Số điện thoại liên lạc |
| --- | --- | --- | --- | --- | --- |
| DiaChi | string | —   | —   | Yes | Địa chỉ khách hàng |
| --- | --- | --- | --- | --- | --- |

_Ràng buộc nghiệp vụ_

- SoDienThoai duy nhất, định dạng 10 số, bắt đầu bằng 0.
- HoTen độ dài 2–100 ký tự.
- Không xóa nếu có FK references từ PhieuThue.

**PHẦN 5: NHÓM RENTAL TRANSACTIONS**

**10\. PhieuThue (Trung tâm nghiệp vụ)**

**Vai trò:** Lưu trữ toàn bộ thông tin một giao dịch cho thuê.  
**Chức năng:** Liên kết khách, nhân viên, hàng hóa và các khoản phí.

_Attributes_

| Attribute | Kiểu | Khóa | FK → | Nullable | Mô tả |
| --- | --- | --- | --- | --- | --- |
| ID_PhieuThue | string | PK  | —   | No  | Mã phiếu thuê (VD: PT-XXX) |
| --- | --- | --- | --- | --- | --- |
| ID_KhachHang | int | FK  | KhachHang | No  | Khách hàng |
| --- | --- | --- | --- | --- | --- |
| ID_NguoiDung_ChoThue | string | FK  | NguoiDung | No  | Nhân viên lập phiếu |
| --- | --- | --- | --- | --- | --- |
| ThoiGianChoThue | datetime | —   | —   | No  | Thời điểm lập phiếu |
| --- | --- | --- | --- | --- | --- |
| GioHenTraDuKien | datetime | —   | —   | No  | Thời gian dự kiến trả |
| --- | --- | --- | --- | --- | --- |
| ThoiGianNhanLaiThucTe | datetime | —   | —   | Yes | Thời gian thực tế nhận lại |
| --- | --- | --- | --- | --- | --- |
| SoTienCoc | decimal | —   | —   | No  | Tiền cọc ban đầu |
| --- | --- | --- | --- | --- | --- |
| ID_NguoiDung_NhanLai | string | FK  | NguoiDung | Yes | Nhân viên nhận lại |
| --- | --- | --- | --- | --- | --- |
| PhiPhatQuaHan | decimal | —   | —   | No  | 0   |
| --- | --- | --- | --- | --- | --- |
| PhiHuHongTrangPhuc | decimal | —   | —   | No  | 0   |
| --- | --- | --- | --- | --- | --- |
| TongTienThue | decimal | —   | —   | No  | Tổng tiền thuê |
| --- | --- | --- | --- | --- | --- |
| TienTraLai | decimal | —   | —   | Yes | Tiền hoàn lại khách |
| --- | --- | --- | --- | --- | --- |
| TrangThaiPhieu | string | —   | —   | No  | DangThue, DaTraDu, QuaHan, HuyBo |
| --- | --- | --- | --- | --- | --- |
| GhiChu | string | —   | —   | Yes | Ghi chú thêm |
| --- | --- | --- | --- | --- | --- |

_Ràng buộc nghiệp vụ_

- GioHenTraDuKien > ThoiGianChoThue (ít nhất 1 giờ).
- PhiPhatQuaHan tính theo số ngày trễ thực tế.
- Phiếu ở trạng thái DaTraDu hoặc HuyBo không được chỉnh sửa.

**11\. ChiTietPhieuThue**

**Vai trò:** Chi tiết từng trang phục vật lý trong phiếu thuê.  
**Chức năng:** Lưu trạng thái và giá tại lúc checkout.

_Attributes_

| Attribute | Kiểu | Khóa | FK → | Nullable | Mô tả |
| --- | --- | --- | --- | --- | --- |
| ID_ChiTiet | int | PK  | —   | No  | Mã chi tiết, tự tăng |
| --- | --- | --- | --- | --- | --- |
| ID_PhieuThue | string | FK  | PhieuThue | No  | Phiếu thuê |
| --- | --- | --- | --- | --- | --- |
| ID_TrangPhuc | string | FK  | TrangPhuc | No  | Trang phục thuê |
| --- | --- | --- | --- | --- | --- |
| TrangThaiTruocThueChodien | string | —   | —   | Yes | Tình trạng trước khi cho thuê |
| --- | --- | --- | --- | --- | --- |
| TrangThaiSauKhachTraVe | string | —   | —   | Yes | Tình trạng sau khi nhận lại |
| --- | --- | --- | --- | --- | --- |
| GiaThueCheckOut | decimal | —   | —   | No  | Giá thuê snapshot tại checkout |
| --- | --- | --- | --- | --- | --- |
| PhiDenBuHuHong | decimal | —   | —   | No  | 0   |
| --- | --- | --- | --- | --- | --- |
| GhiChuChiTiet | string | —   | —   | Yes | Ghi chú chi tiết |
| --- | --- | --- | --- | --- | --- |

_Ràng buộc nghiệp vụ_

- Snapshot giá thuê tại thời điểm checkout.
- PhiDenBuHuHong không vượt quá % tối đa quy định từ CauHinhGiaCoban.

**12\. ChiTietPhucKienPhieu**

**Vai trò:** Chi tiết phụ kiện yêu cầu và trả về trong phiếu thuê.  
Chức năng**:** Theo dõi số lượng và tình trạng phụ kiện.

_Attributes_

| Attribute | Kiểu | Khóa | FK → | Nullable | Mô tả |
| --- | --- | --- | --- | --- | --- |
| ID_ChiTietPK | int | PK  | —   | No  | Mã chi tiết phụ kiện, tự tăng |
| --- | --- | --- | --- | --- | --- |
| ID_PhieuThue | string | FK  | PhieuThue | No  | Phiếu thuê |
| --- | --- | --- | --- | --- | --- |
| ID_PhucKien | int | FK  | PhucKien | No  | Phụ kiện |
| --- | --- | --- | --- | --- | --- |
| SoLuongYeuCau | int | —   | —   | No  | Số lượng yêu cầu |
| --- | --- | --- | --- | --- | --- |
| SoLuongTraVe | int | —   | —   | No  | 0   |
| --- | --- | --- | --- | --- | --- |
| TriGia_MoiCai | decimal | —   | —   | No  | Giá trị mỗi cái phụ kiện |
| --- | --- | --- | --- | --- | --- |
| TrangThaiPhucKien | string | —   | —   | Yes | Tình trạng (Tốt, Hỏng, Mất…) |
| --- | --- | --- | --- | --- | --- |

_Ràng buộc nghiệp vụ_

- SoLuongTraVe không vượt quá SoLuongYeuCau.
- Phụ kiện mất tích → phải tính phí bù.

**13\. TaiSanCoc**

**Vai trò:** Quản lý tài sản/giấy tờ ký gửi (CCCD, Hộ chiếu…).  
Chức năng**:** Giữ giấy tờ hoặc tài sản của khách hàng làm bảo đảm.

_Attributes_

| Attribute | Kiểu | Khóa | FK → | Nullable | Mô tả |
| --- | --- | --- | --- | --- | --- |
| ID_TaiSanCoc | int | PK  | —   | No  | Mã tài sản cọc, tự tăng |
| --- | --- | --- | --- | --- | --- |
| ID_PhieuThue | string | FK  | PhieuThue | No  | Phiếu thuê |
| --- | --- | --- | --- | --- | --- |
| LoaiTaiSan | string | —   | —   | No  | Loại (CCCD, HoChieu, TacCaLai…) |
| --- | --- | --- | --- | --- | --- |
| SoCCCD_HoChieu | string | —   | —   | Yes | Số CCCD/Hộ chiếu |
| --- | --- | --- | --- | --- | --- |
| DuongDanHinhAnh | string | —   | —   | Yes | Đường dẫn ảnh chứng thực |
| --- | --- | --- | --- | --- | --- |
| NgayGuiCoc | datetime | —   | —   | No  | Ngày gửi tài sản |
| --- | --- | --- | --- | --- | --- |
| NgayNgayTra | datetime | —   | —   | Yes | Ngày trả tài sản |
| --- | --- | --- | --- | --- | --- |
| TrangThaiCoc | string | —   | —   | No  | DangGiu, DaTraLai, ThuGiu |
| --- | --- | --- | --- | --- | --- |
| ID_NguoiDung_GuiCoc | string | FK  | NguoiDung | No  | Người tiếp nhận cọc |
| --- | --- | --- | --- | --- | --- |
| ID_NguoiDung_TraLai | string | FK  | NguoiDung | Yes | Người trả lại cọc |
| --- | --- | --- | --- | --- | --- |
| GhiChu | string | —   | —   | Yes | Ghi chú thêm |
| --- | --- | --- | --- | --- | --- |

_Ràng buộc nghiệp vụ_

- Mỗi phiếu tối đa một bản ghi tài sản cọc.
- Bắt buộc có SoCCCD_HoChieu nếu LoaiTaiSan là giấy tờ.
- NgayNgayTra >= NgayGuiCoc nếu đã trả.
- Không được xóa, chỉ cập nhật trạng thái.

**PHẦN 6: NHÓM MAINTENANCE**

**14\. LichSuBaoTri**

**Vai trò:** Ghi nhận lệnh sửa chữa và bảo trì trang phục.  
Chức năng**:** Quản lý quy trình bảo trì từ phát hiện lỗi đến hoàn tất.

_Attributes_

| Attribute | Kiểu | Khóa | FK → | Nullable | Mô tả |
| --- | --- | --- | --- | --- | --- |
| ID_LichSuBaoTri | int | PK  | —   | No  | Mã lịch sử bảo trì, tự tăng |
| --- | --- | --- | --- | --- | --- |
| ID_TrangPhuc | string | FK  | TrangPhuc | No  | Trang phục cần bảo trì |
| --- | --- | --- | --- | --- | --- |
| NgayBaoTri | datetime | —   | —   | No  | Ngày phát hiện lỗi |
| --- | --- | --- | --- | --- | --- |
| LoaiLoi | string | —   | —   | No  | Loại lỗi (Nước, Rách, Mất nút…) |
| --- | --- | --- | --- | --- | --- |
| ChiPhiBaoTri | decimal | —   | —   | Yes | Chi phí sửa chữa |
| --- | --- | --- | --- | --- | --- |
| TrangThaiSuaChua | string | —   | —   | No  | ChuaXuLy, DangSuaChua, HoanTat, KhongTheSua |
| --- | --- | --- | --- | --- | --- |
| ID_NguoiDung_GhiNhan | string | FK  | NguoiDung | No  | Người phát hiện và ghi nhận |
| --- | --- | --- | --- | --- | --- |
| ID_NguoiDung_SuaChua | string | FK  | NguoiDung | Yes | Người thực hiện sửa chữa |
| --- | --- | --- | --- | --- | --- |
| MoTaChiTiet | string | —   | —   | Yes | Mô tả chi tiết lỗi và cách sửa |
| --- | --- | --- | --- | --- | --- |
| DuKienHoanTat | datetime | —   | —   | Yes | Dự kiến hoàn tất |
| --- | --- | --- | --- | --- | --- |
| NgayHoanTatThucTe | datetime | —   | —   | Yes | Ngày hoàn tất thực tế |
| --- | --- | --- | --- | --- | --- |

_Ràng buộc nghiệp vụ_

- NgayHoanTatThucTe >= NgayBaoTri nếu đã hoàn tất.
- Hoàn tất bảo trì → tự động cập nhật trang phục về SanSang.
- Không thể sửa → chuyển trang phục sang HuHong.
- ChiPhiBaoTri phải > 0 nếu có chi phí.

**PHẦN 7: PHỤ LỤC & LƯU Ý KỸ THUẬT**

**7.1 Thứ tự cài đặt dữ liệu (Insert Order)**

Để đảm bảo toàn vẹn dữ liệu, các bảng nên được cài đặt theo thứ tự sau:

1\. VaiTro

2\. NguoiDung (cần VaiTro)

3\. CauHinhGiaCoban, LoaiTrangPhuc, PhucKien, KhachHang

4\. MauTrangPhuc (cần LoaiTrangPhuc)

5\. TrangPhuc (cần MauTrangPhuc, NguoiDung)

6\. TonKhoPhucKien (cần PhucKien, NguoiDung)

7\. PhieuThue (cần KhachHang, NguoiDung)

8\. ChiTietPhieuThue, ChiTietPhucKienPhieu, TaiSanCoc

9\. LichSuBaoTri

**7.2 Transaction Management**

- **Khi tạo PhieuThue:** Phải thực hiện transaction (Tạo phiếu + Thêm chi tiết + Cập nhật DangChoThue cho trang phục).
- **Khi hoàn tất (NhanLai):** Phải thực hiện transaction (Cập nhật phiếu + Tính phí + Cập nhật SanSang cho trang phục).

**7.3 Tóm tắt Giá trị Enum**

| Thực thể | Field | Giá trị hợp lệ |
| --- | --- | --- |
| TrangPhuc | TrangThaiHienTai | SanSang, DangChoThue, BaoTri, HuHong |
| --- | --- | --- |
| PhieuThue | TrangThaiPhieu | DangThue, DaTraDu, QuaHan, HuyBo |
| --- | --- | --- |
| TaiSanCoc | TrangThaiCoc | DangGiu, DaTraLai, ThuGiu |
| --- | --- | --- |
| LichSuBaoTri | TrangThaiSuaChua | ChuaXuLy, DangSuaChua, HoanTat, KhongTheSua |
| --- | --- | --- |

# ERD

**Đây là text mermaid uml, cần triển khai lại trên starUml**

erDiagram

%% NHÓM 1: USERS & ROLES

VaiTro ||--o{ NguoiDung : "có"

VaiTro {

INT ID_VaiTro PK

VARCHAR(50) TenVaiTro "NOT NULL UNIQUE"

VARCHAR(255) MoTa

TEXT Quyen

}

NguoiDung {

VARCHAR(50) ID_NguoiDung PK

VARCHAR(50) TenDangNhap "NOT NULL UNIQUE"

VARCHAR(255) MatKhauHash "NOT NULL"

VARCHAR(100) Email "UNIQUE"

INT ID_VaiTro FK "NOT NULL"

BIT KichHoat "NOT NULL"

DATETIME ThoiGianTao "NOT NULL"

}

%% NHÓM 2: CONFIGURATION

NguoiDung ||--o{ CauHinhGiaCoban : "cập nhật"

CauHinhGiaCoban {

INT ID_CauHinh PK

DECIMAL GiaThueCoban "NOT NULL"

DECIMAL PhiPhatQuaHanMoiNgay "NOT NULL"

DECIMAL PhiHuHongToiDa_Percent "NOT NULL"

DECIMAL PhiGiuCoThemMoiNgay "NOT NULL"

DECIMAL TiLeDesoCocPercent "NOT NULL"

DATETIME ThoiGianCapNhat "NOT NULL"

VARCHAR(50) ID_NguoiDung_CapNhat FK "NOT NULL"

}

%% NHÓM 3: PRODUCTS

LoaiTrangPhuc ||--o{ MauTrangPhuc : "thuộc"

LoaiTrangPhuc {

INT ID_LoaiTrangPhuc PK

VARCHAR(100) TenLoai "NOT NULL"

}

MauTrangPhuc ||--o{ TrangPhuc : "có"

MauTrangPhuc {

INT ID_MauTrangPhuc PK

INT ID_LoaiTrangPhuc FK "NOT NULL"

VARCHAR(100) TenMau "NOT NULL"

VARCHAR(500) DuongDanHinhAnhMau

DECIMAL GiaThueCoban_Default "NOT NULL"

DECIMAL PhiPhatQuaHan_Default "NOT NULL"

}

TrangPhuc {

VARCHAR(50) ID_TrangPhuc PK

INT ID_MauTrangPhuc FK "NOT NULL"

VARCHAR(50) MauSac

VARCHAR(10) KichCo

VARCHAR(50) TrangThaiHienTai "NOT NULL"

VARCHAR(500) DuongDanHinhAnhTrangPhuc

VARCHAR(50) ID_NguoiDung_CapNhatTrangThai FK

}

PhucKien ||--|| TonKhoPhucKien : "theo dõi"

PhucKien {

INT ID_PhucKien PK

VARCHAR(100) TenPhucKien "NOT NULL"

DECIMAL TriGiaCoban "NOT NULL"

BIT KichHoat "NOT NULL"

}

TonKhoPhucKien {

INT ID_TonKho PK

INT ID_PhucKien FK "NOT NULL UNIQUE"

INT SoLuongHienCo "NOT NULL"

INT SoLuongHong "NOT NULL"

INT SoLuongMat "NOT NULL"

VARCHAR(50) ID_NguoiDung_CapNhat FK

}

NguoiDung ||--o{ TonKhoPhucKien : "quản lý"

NguoiDung ||--o{ TrangPhuc : "cập nhật trạng thái"

%% NHÓM 4: CUSTOMERS

KhachHang ||--o{ PhieuThue : "lập"

KhachHang {

INT ID_KhachHang PK

VARCHAR(100) HoTen "NOT NULL"

VARCHAR(20) SoDienThoai "NOT NULL UNIQUE"

VARCHAR(255) DiaChi

}

%% NHÓM 5: RENTAL TRANSACTIONS

NguoiDung ||--o{ PhieuThue : "cho thuê/nhận lại"

PhieuThue {

VARCHAR(50) ID_PhieuThue PK

INT ID_KhachHang FK "NOT NULL"

VARCHAR(50) ID_NguoiDung_ChoThue FK "NOT NULL"

DATETIME ThoiGianChoThue "NOT NULL"

DATETIME GioHenTraDuKien "NOT NULL"

DATETIME ThoiGianNhanLaiThucTe

DECIMAL SoTienCoc "NOT NULL"

VARCHAR(50) ID_NguoiDung_NhanLai FK

DECIMAL PhiPhatQuaHan

DECIMAL PhiHuHongTrangPhuc

DECIMAL TongTienThue

DECIMAL TienTraLai

VARCHAR(50) TrangThaiPhieu "NOT NULL"

TEXT GhiChu

}

PhieuThue ||--o{ ChiTietPhieuThue : "gồm"

TrangPhuc ||--o{ ChiTietPhieuThue : "được thuê"

ChiTietPhieuThue {

INT ID_ChiTiet PK

VARCHAR(50) ID_PhieuThue FK "NOT NULL"

VARCHAR(50) ID_TrangPhuc FK "NOT NULL"

VARCHAR(50) TrangThaiTruocThue "NOT NULL"

VARCHAR(50) TrangThaiSauThue

DECIMAL GiaThueCheckOut "NOT NULL"

DECIMAL PhiDenBuHuHong

TEXT GhiChuChiTiet

}

PhieuThue ||--o{ ChiTietPhucKienPhieu : "gồm"

PhucKien ||--o{ ChiTietPhucKienPhieu : "được thuê"

ChiTietPhucKienPhieu {

INT ID_ChiTietPK PK

VARCHAR(50) ID_PhieuThue FK "NOT NULL"

INT ID_PhucKien FK "NOT NULL"

INT SoLuongYeuCau "NOT NULL"

INT SoLuongTraVe

DECIMAL TriGia_MoiCai "NOT NULL"

VARCHAR(50) TrangThaiPhucKien

}

PhieuThue ||--o| TaiSanCoc : "có"

TaiSanCoc {

INT ID_TaiSanCoc PK

VARCHAR(50) ID_PhieuThue FK "NOT NULL UNIQUE"

VARCHAR(100) LoaiTaiSan "NOT NULL"

VARCHAR(50) SoCCCD_HoChieu

VARCHAR(500) DuongDanHinhAnh

DATETIME NgayGuiCoc "NOT NULL"

DATETIME NgayTra

VARCHAR(50) TrangThaiCoc "NOT NULL"

VARCHAR(50) ID_NguoiDung_GuiCoc FK "NOT NULL"

VARCHAR(50) ID_NguoiDung_TraLai FK

TEXT GhiChu

}

NguoiDung ||--o{ TaiSanCoc : "bàn giao"

%% NHÓM 6: MAINTENANCE & AUDIT

TrangPhuc ||--o{ LichSuBaoTri : "có"

NguoiDung ||--o{ LichSuBaoTri : "ghi nhận/sửa chữa"

LichSuBaoTri {

INT ID_LichSuBaoTri PK

VARCHAR(50) ID_TrangPhuc FK "NOT NULL"

DATETIME NgayBaoTri "NOT NULL"

VARCHAR(100) LoaiLoi "NOT NULL"

DECIMAL ChiPhiBaoTri

VARCHAR(50) TrangThaiSuaChua "NOT NULL"

VARCHAR(50) ID_NguoiDung_GhiNhan FK "NOT NULL"

VARCHAR(50) ID_NguoiDung_SuaChua FK

TEXT MoTaChiTiet

DATETIME DuKienHoanTat

DATETIME NgayHoanTatThucTe

}

**Link file gốc:** https://drive.google.com/file/d/1z-hsa4BFb1pLTWHxVnxwEZSLRvIsJTMW/view?usp=sharing

# Sequence diagram

Nhìn có vẻ đơn giản hơn trong học phần AnD???

# Activity diagram

**Biểu đồ hoạt động của thầy??? -> Làm hết cho tất cả chức năng???**

**Cho thuê cổ phục**

**Trả đồ**

**Quản lý vòng đời & bảo trì trang phục**

**Biểu đồ hoạt động thanh toán**

Biểu đồ hoạt độngChức năng đặt thuê cổ phục

**Biểu đồ hoạt độngChức năng thống kê doanh thu**