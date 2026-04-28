# **TÀI LIỆU ĐẶC TẢ YÊU CẦU PHẦN MỀM**

# **HỆ THỐNG QUẢN LÝ CỬA HÀNG CHO THUÊ CỔ PHỤC (QLCP)**
## **1. TỔNG QUAN DỰ ÁN**

### **1.1 Bối cảnh**
Tỉnh Thừa Thiên Huế là địa phương có di sản văn hóa đặc sắc, thu hút lượng lớn du khách trong và ngoài nước, đặc biệt trong các dịp lễ hội và Festival Huế. Làn sóng du lịch di sản bùng nổ kéo theo nhu cầu trải nghiệm cổ phục truyền thống ngày càng tăng cao — đặc biệt các loại y phục tiêu biểu như **Áo Nhật Bình, Áo Giao Lĩnh, Áo Tấc, Áo Ngũ Thân** với giá trị tham chiếu từ 100.000 đến hơn 1.000.000 VNĐ/bộ, kèm theo phụ kiện đính kèm có giá trị từ 50.000 đến 150.000 VNĐ/món.

Trong bối cảnh đó, các cơ sở kinh doanh cho thuê cổ phục tại Huế phải tiếp đón trung bình **30–50 lượt khách/ngày** trong mùa cao điểm, với kho hàng quản lý trên **200 đơn vị sản phẩm vật lý**. Quy mô hoạt động này đặt ra nhu cầu cấp thiết về một hệ thống quản lý hiện đại, có khả năng thay thế toàn bộ quy trình vận hành thủ công hiện tại.
 
### **1.2 Các Vấn đề Hiện tại**
Thông qua khảo sát thực tế quy trình vận hành, bốn nhóm vấn đề nghiêm trọng được xác định như sau:

| Mã | Vấn đề | Hậu quả trực tiếp |
| :---- | :---- | :---- |
| **P1** | **Định danh tài sản:** Không có mã định danh duy nhất (Barcode/QR) cho từng sản phẩm vật lý | Giao nhầm kích cỡ, không thể truy vết lịch sử sử dụng, nguy cơ thất thoát phụ kiện có giá trị |
| **P2** | **Tài chính thủ công:** Việc tính phí thuê, phí phạt quá hạn và hoàn tiền đặt cọc hoàn toàn phụ thuộc vào trí nhớ và kinh nghiệm cá nhân của nhân viên | Sai số tính toán cao, phát sinh tranh chấp với khách hàng, thất thu doanh nghiệp |
| **P3** | **Rủi ro pháp lý từ lưu trữ giấy tờ khách hàng:** Việc lưu trữ, lưu ảnh hoặc quản lý giấy tờ tùy thân không được quy định rõ ràng dễ gây tranh chấp pháp lý  | Rủi ro vi phạm quy định, thất thoát giấy tờ, khiếu nại từ khách hàng, ảnh hưởng uy tín |
| **P4** | **Mù thông tin kho hàng:** Hệ thống không có cơ chế phân biệt giữa sản phẩm sẵn sàng cho thuê với sản phẩm đang giặt, đang sửa chữa hoặc đã hư hỏng | Nhận đặt cọc của khách nhưng không có sản phẩm đủ điều kiện để giao, gây mất uy tín |

### **1.3 Mục tiêu Hệ thống**
Hệ thống QLCP được xây dựng nhằm giải quyết toàn bộ các vấn đề nêu trên, với các mục tiêu cụ thể và chỉ số đo lường như sau:

| Mã MT | Mục tiêu | Chỉ số đo lường thành công |
| :---- | :---- | :---- |
| **MT-01** | **Xóa bỏ điểm mù kho hàng** thông qua hệ thống mã Barcode/QR định danh duy nhất cho từng sản phẩm vật lý, kết hợp Máy trạng thái hữu hạn (FSM) 7 trạng thái | Sai lệch tồn kho thực tế so với hệ thống \< 1% sau 3 tháng vận hành |
| **MT-02** | **Tự động hóa toàn bộ quy trình tài chính** — bao gồm tính tiền đặt cọc, phí thuê, phí phạt quá hạn và tiền hoàn cọc sau khi trả | Thời gian lập phiếu thuê \< 3 phút; sai số trong tính toán tài chính \= 0% |
| **MT-03** | **Tuân thủ đầy đủ quy định pháp luật** — ưu tiên đặt cọc bằng tiền mặt theo tỷ lệ % tùy hạng thành viên; tuyệt đối không lưu hình ảnh CCCD; trường hợp khách không có tiền mặt chỉ ghi số VNeID dạng văn bản và để lại giấy tờ vật lý mà không chụp ảnh | Không phát sinh sự cố bảo mật thông tin; tỷ lệ thất thoát giấy tờ \= 0%  |
| **MT-04** | **Cung cấp công cụ hỗ trợ ra quyết định** thông qua Dashboard tổng hợp — doanh thu, tỷ lệ sử dụng tài sản (Utilization Rate), cảnh báo phiếu quá hạn | Ban quản lý tự tra cứu báo cáo mà không cần nhân viên tổng hợp thủ công |

## **2\. GIẢ ĐỊNH NGHIỆP VỤ** {#2.-giả-định-nghiệp-vụ}
Các giả định dưới đây xác lập nền tảng cho toàn bộ quy tắc nghiệp vụ và thiết kế hệ thống. Mọi quyết định kỹ thuật trong tài liệu này đều dựa trên các giả định này. Các giả định cần được xác nhận bởi chủ sở hữu hệ thống trước khi triển khai chính thức.

| Mã GA | Lĩnh vực | Nội dung giả định | Cơ sở |
| :---- | :---- | :---- | :---- |
| **GA-01** | Quy định Hình thức đặt cọc  | Tuyệt đối **không** giữ CCCD vật lý và không lưu ảnh chụp CCCD để bảo vệ thông tin cá nhân khách hàng. Hình thức bảo đảm ưu tiên là **tiền mặt/chuyển khoản**. Nếu khách không đủ tiền mặt: chấp nhận giữ giấy tờ thay thế (Bằng lái xe, Hộ chiếu, Thẻ SV). Hệ thống chỉ ghi nhận **số VNeID dạng văn bản** để định danh khách và ghi rõ **tên loại giấy tờ đang giữ** để quản lý chống thất thoát  | Quy định nội bộ  |
| **GA-02** | Tính toán tiền cọc | Tiền đặt cọc được tính theo **tỷ lệ % của tổng phí thuê trang phục chính** (không bao gồm phụ kiện vì phụ kiện miễn phí), phản ánh mức độ rủi ro tương ứng theo hạng thành viên: VANG\_LAI \= 50%, THAN\_THIET \= 35%, VIP \= 15%. Tỷ lệ giảm dần thể hiện sự tin tưởng tích lũy, nhưng luôn **lớn hơn 0** vì rủi ro không bao giờ triệt tiêu hoàn toàn. Tiền cọc đóng vai trò **rào cản tâm lý** và **bộ đệm tài chính** khi phát sinh phạt hoặc đền bù — không phải để phủ khoản toàn bộ rủi ro. Rủi ro tài chính đối với phụ kiện được xử lý riêng qua cơ chế đền bù khi trả đồ (tham chiếu BR-14, BR-15) | Chính sách quản trị rủi ro |
| **GA-03** | Phí phạt quá hạn | Phí phạt được tính theo đơn vị **giờ** (làm tròn lên — ceiling). Thời gian châm chước **30 phút** miễn phí kể từ hạn trả. Sau thời gian châm chước: PhiPhat \= TongTienThue × TiLePhiPhatMoiGio × SoGioTre. Trường hợp trễ hơn **8 giờ hoặc qua đêm**, hệ thống tính thêm **1 ngày thuê** thay vì tiếp tục nhân theo giờ. Chỉ Quản lý được phép miễn hoặc giảm phí phạt và phải ghi rõ lý do | Thông lệ kinh doanh tại Huế |
| **GA-04** | Mô hình kinh doanh | Hệ thống phục vụ hình thức **khách hàng đến trực tiếp tại quầy**. Không hỗ trợ đặt lịch trực tuyến, giao hàng tận nơi hay thanh toán điện tử qua cổng thanh toán | Phạm vi dự án |
| **GA-05** | Danh mục cổ phục | Hệ thống hỗ trợ tối thiểu các loại y phục: Áo Nhật Bình, Áo Giao Lĩnh, Áo Tấc, Áo Ngũ Thân, Hanbok | Nghiên cứu nhu cầu thị trường Huế |
| **GA-06** | Vòng đời sản phẩm | Mỗi trang phục vật lý trải qua 7 trạng thái theo Máy trạng thái hữu hạn (FSM): SAN\_SANG → DANG\_THUE → {CHO\_KIEM\_DINH / CHO\_THU\_HOI} → {DANG\_GIAT / DANG\_SUA / SAN\_SANG} hoặc chuyển sang trạng thái kết thúc HU\_HONG. Trạng thái CHO\_THU\_HOI được sử dụng khi phiếu thuê chuyển sang CON\_NO nhưng sản phẩm vẫn chưa được khách hàng trả về kho (tài sản còn ngoài tay) | Luồng vận hành thực tế |
| **GA-07** | Bất biến giá snapshot | Tại thời điểm lập phiếu thuê (check-out), hệ thống **khóa cứng** đơn giá vào các trường ChiTietPhieuThue.giaThueSnapshot và giaCocSnapshot. Mọi thay đổi giá sau thời điểm này đều không ảnh hưởng đến các phiếu thuê đã tạo | Nguyên tắc toàn vẹn dữ liệu tài chính |
| **GA-08** | Quản lý phụ kiện | Phụ kiện được quản lý theo **tồn kho số lượng tổng** (soLuongTon) thay vì theo mã định danh đơn lẻ từng món. Phụ kiện đi kèm (mấn, quạt, trâm, ngọc bội...) **không tính phí thuê** trên hóa đơn (giaThue \= 0) nên không được tính vào cơ sở tính tiền cọc (GA-02). Tuy nhiên, mỗi loại phụ kiện đều có **giá trị đền bù** (giaTriDenBu) riêng được áp dụng khi thanh toán bù trừ nếu khách làm mất hoặc hư hỏng (BR-14, BR-15). Đây là thiết kế có chủ ý: về phía khách hàng, phụ kiện là miễn phí; về phía cửa hàng, rủi ro tài sản phụ kiện được bảo vệ qua cơ chế đền bù — không qua tiền cọc | Thực tế vận hành |
| **GA-09** | Đền bù phụ kiện hư hỏng | Tỷ lệ đền bù \= 100% GiaTriDenBu trong trường hợp mất; tỷ lệ đền bù trong trường hợp hư hỏng do Quản lý cấu hình theo từng mức độ hư hỏng trong CauHinhHeThong | Quy định nghiệp vụ |
| **GA-10** | Hạng thành viên khách hàng | Hệ thống tự động phân loại khách hàng theo lịch sử giao dịch: VANG\_LAI (dưới 3 lần thuê), THAN\_THIET (từ 3 lần trở lên), VIP (từ 10 lần trở lên). Hạng thành viên ảnh hưởng trực tiếp đến tỷ lệ đặt cọc (GA-02) | Chính sách khách hàng |
| **GA-11** | Chính sách giá phụ kiện | Phụ kiện đi kèm được cung cấp **miễn phí về giá thuê** — không xuất hiện dưới dạng mục thu phí trên hóa đơn. Tuy nhiên, hệ thống bắt buộc ghi nhận danh sách phụ kiện vào phiếu thuê và yêu cầu đối chiếu khi nhận trả để truy cứu trách nhiệm vật chất nếu có hư hỏng | Thực tế nghiệp vụ |

## **3. PHẠM VI DỰ ÁN**
### **3.1 Trong Phạm vi (In-Scope)**
| Phân hệ | Chức năng cốt lõi |
| :---- | :---- |
| **Xác thực & Phân quyền** | Đăng nhập theo mô hình RBAC ba vai trò, đổi mật khẩu, quản lý tài khoản nhân viên, ghi audit log |
| **Quản lý Danh mục** | Quản lý đầy đủ (CRUD) Loại trang phục, Mẫu trang phục, Trang phục vật lý (theo Barcode), Phụ kiện |
| **Nghiệp vụ Cho thuê** | Lập phiếu thuê (Check-out), quét mã barcode để thêm sản phẩm, tính tiền cọc tự động, in biên nhận |
| **Nghiệp vụ Nhận Trả** | Nhận trả sản phẩm (Check-in), đối chiếu checklist tình trạng, tính phí phạt quá hạn, tất toán hóa đơn |
| **Quản lý Kho** | Quản lý vòng đời sản phẩm theo FSM 7 trạng thái, kiểm định sau khi khách trả, ghi nhận lịch sử bảo trì |
| **Quản lý Khách hàng** | Quản lý hồ sơ khách hàng, tự động phân hạng thành viên, xem lịch sử thuê |
| **Báo cáo & Dashboard** | Báo cáo doanh thu theo ngày/tháng/năm, chỉ số Utilization Rate, cảnh báo phiếu quá hạn, chốt ca đối soát |
| **Cấu hình Hệ thống** | Quản lý bảng giá thuê, tỉ lệ phí phạt, thời gian châm chước, lưu trữ cấu hình theo cơ chế append-only |

### **3.2 Ngoài Phạm vi (Out-of-Scope)**
Các chức năng dưới đây nằm ngoài phạm vi của hệ thống trong phiên bản hiện tại và không được đưa vào thiết kế:
- Đặt lịch trực tuyến và ứng dụng di động dành cho khách hàng
- Tích hợp cổng thanh toán điện tử (Momo, VNPAY, v.v.)
- Quản lý nhân sự, chấm công và tính lương
- Điều phối giao nhận hàng và quản lý shipper
- Kế toán thuế và tài chính doanh nghiệp chuyên sâu
- Quản lý nhập hàng từ nhà cung cấp và công nợ sản xuất

## **4. TÁC NHÂN & PHÂN QUYỀN**
Hệ thống xác định ba tác nhân chính, mỗi tác nhân đại diện cho một vai trò nghiệp vụ với trách nhiệm và quyền hạn riêng biệt:

| Tác nhân | Mô tả nghiệp vụ | Quyền hạn | Giới hạn |
| :---- | :---- | :---- | :---- |
| **A1 — Nhân viên Lễ tân** | Là người trực tiếp tiếp đón khách hàng, tư vấn sản phẩm, thực hiện toàn bộ quy trình lập phiếu thuê, nhận trả sản phẩm và quản lý hồ sơ khách hàng | Tạo, sửa, xem phiếu thuê; quản lý thông tin khách hàng (thêm mới và cập nhật); tra cứu kho; xem cảnh báo phiếu quá hạn | Không được xóa phiếu đã hoàn tất; không xem báo cáo doanh thu tổng hợp; không tự ý điều chỉnh đơn giá; không cập nhật trạng thái sản phẩm trong hệ thống kho |
| **A2 — Nhân viên Thủ kho** | Là người chịu trách nhiệm kiểm định tình trạng tất cả sản phẩm sau khi khách hàng trả, cập nhật trạng thái theo FSM và ghi nhận các yêu cầu bảo trì | Cập nhật trạng thái sản phẩm theo FSM; ghi nhận lịch sử bảo trì; xem thông tin tồn kho (chỉ đọc) | Không lập phiếu thuê; không can thiệp vào các thao tác tài chính; không xem báo cáo doanh thu |
| **A3 — Quản lý Cửa hàng** | Là người có thẩm quyền cao nhất, chịu trách nhiệm giám sát toàn bộ hoạt động kinh doanh, quản lý tài sản chiến lược và cấu hình hệ thống | Toàn quyền trên toàn hệ thống; quản lý danh mục sản phẩm; cấu hình bảng giá và phí phạt; quản lý tài khoản nhân viên; xem tất cả báo cáo; thực hiện chốt ca | Không được xóa phiếu thuê đã hoàn tất nhằm bảo toàn chuỗi kiểm toán (audit trail); bị ràng buộc bởi các nguyên tắc toàn vẹn dữ liệu |

## **5. CẤU TRÚC THỰC THỂ CỐT LÕI**
Phần này mô tả các thực thể dữ liệu trung tâm của hệ thống, bao gồm sơ đồ lớp tổng quan và đặc tả chi tiết từng thực thể. Tên thực thể trong tài liệu này sử dụng ký hiệu tiếng Việt không dấu theo chuẩn đặt tên của hệ thống.

### **5.1 Sơ đồ Lớp Tổng quan (Mermaid UML)**

```mermaid
classDiagram
    direction TB

    %% ENUMS
    class VaiTroEnum {
        <<enumeration>>
        LE_TAN
        THU_KHO
        QUAN_LY
    }

    class TrangThaiTrangPhuc {
        <<enumeration>>
        SAN_SANG
        DANG_THUE
        CHO_KIEM_DINH
        CHO_THU_HOI
        DANG_GIAT
        DANG_SUA
        HU_HONG
    }

    class TrangThaiPhieu {
        <<enumeration>>
        DANG_THUE
        HOAN_TAT
        DA_HUY
        DONG_CUONG_BUC
        CON_NO
    }

    class TrangThaiTra {
        <<enumeration>>
        BINH_THUONG
        HU_HONG
        MAT
    }

    class HinhThucCoc {
        <<enumeration>>
        TIEN_MAT
        GIAY_TO
    }

    class HangThanhVien {
        <<enumeration>>
        VANG_LAI
        THAN_THIET
        VIP
    }

    %% CORE CLASSES
    class NguoiDung {
        +String maNguoiDung PK
        +String tenDangNhap UNIQUE
        +String matKhauHash
        +String hoTen
        +VaiTroEnum vaiTro
        +Boolean dangHoatDong
        +Int soLanNhapSai
        +DateTime khoaTaiKhoanDen
        +DateTime ngayTao
        +DateTime ngayCapNhat
        +Boolean isDeleted
    }

    class KhachHang {
        +Int maKhachHang PK
        +String hoTen
        +String soDienThoai UNIQUE
        +String soVNeID
        +HangThanhVien hangThanhVien
        +Int soLanThue
        +String diaChi
        +String email
        +DateTime ngayTao
        +DateTime ngayCapNhat

    }

    class LoaiTrangPhuc {
        +Int maLoai PK
        +String tenLoai UNIQUE
        +String moTa
        +Boolean isDeleted
        +DateTime ngayTao
    }

    class MauTrangPhuc {
        +Int maMau PK
        +Int maLoai FK
        +String tenMau
        +String moTa
        +String urlHinhAnh
        +Decimal giaThue
        +Decimal giaTriDenBu
        +Boolean isDeleted
        +DateTime ngayTao
        +String maNguoiCapNhat FK
        +DateTime ngayCapNhat

    }

    class TrangPhucVatLy {
        +String barcodeId PK
        +Int maMau FK
        +String kichCo
        +TrangThaiTrangPhuc trangThai
        +String ghiChuLoi
        +String maNguoiCapNhatTrangThai FK
        +DateTime ngayCapNhatTrangThai
        +DateTime ngayTao

    }

    class PhuKien {
        +Int maPhuKien PK
        +String tenPhuKien
        +Decimal giaThue
        +Decimal giaTriDenBu
        +Int soLuongTon
        +Int soLuongKhaDung
        +Boolean isDeleted
        +DateTime ngayTao

    }

    class PhieuThue {
        +String maPhieuThue PK
        +Int maKhachHang FK
        +String maNhanVienLap FK
        +DateTime ngayTao
        +DateTime ngayTraDuKien
        +DateTime ngayTraThucTe
        +HinhThucCoc hinhThucCoc
        +String loaiGiayToGiuLai
        +Decimal tongTienCoc
        +Decimal tongTienThue
        +Decimal tongPhiPhat
        +Decimal phiDenBu
        +Decimal duNo
        +TrangThaiPhieu trangThai
        +String ghiChu
        +String lyDoHuy
 
    }

    class ChiTietPhieuThue {
        +Int maChiTiet PK
        +String maPhieuThue FK
        +String barcodeId FK
        +Decimal giaThueSnapshot
        +Decimal giaCocSnapshot
        +String tinhTrangTruocThue
        +TrangThaiTra tinhTrangTra
        +Decimal phiDenBu
        +DateTime ngayTra
        +String maNhanVienXacNhan FK

    }

    class ChiTietPhuKienPhieuThue {
        +Int maChiTietPK PK
        +String maPhieuThue FK
        +Int maPhuKien FK
        +Decimal giaThueSnapshot
        +Decimal giaCocSnapshot
        +Int soLuong
        +Int slTraBinhThuong
        +Int slTraHuHong
        +Int slMat
        +Decimal phiDenBuHuHong
        +Decimal phiDenBuMat
    }

    class LichSuBaoTri {
        +Int maBaoTri PK
        +String barcodeId FK
        +String loaiLoi
        +String moTaChiTiet
        +Decimal chiPhiBaoTri
        +DateTime ngayBaoTri
        +DateTime ngayDuKienXong
        +DateTime ngayHoanTatThucTe
        +String maNhanVienGhiNhan FK
        +DateTime ngayTao

    }

    class LichSuThanhToan {
        +String maGiaoDich PK
        +String maPhieuThue FK
        +String loaiGiaoDich
        +String phuongThuc
        +Decimal soTien
        +String ghiChu
        +DateTime thoiGian
        +String maNhanVien FK
    }

    class CauHinhHeThong {
        +Int maConfig PK
        +String tenThamSo
        +Decimal giaTri
        +String moTa
        +DateTime capNhatLuc
        +String maNguoiCapNhat FK

    }

    %% RELATIONSHIPS
    NguoiDung ..|> VaiTroEnum
    TrangPhucVatLy ..|> TrangThaiTrangPhuc
    PhieuThue ..|> TrangThaiPhieu
    ChiTietPhieuThue ..|> TrangThaiTra
    PhieuThue ..|> HinhThucCoc
    KhachHang ..|> HangThanhVien

    NguoiDung "1" -- "0..*" CauHinhHeThong : cap nhat
    LoaiTrangPhuc "1" --o "0..*" MauTrangPhuc : phan loai
    MauTrangPhuc "1" *-- "1..*" TrangPhucVatLy : chua (Composition)
    KhachHang "1" -- "0..*" PhieuThue : thuc hien
    NguoiDung "1" -- "0..*" PhieuThue : lap phieu
    PhieuThue "1" *-- "1..*" ChiTietPhieuThue : bao gom
    TrangPhucVatLy "1" -- "0..*" ChiTietPhieuThue : nam trong
    PhieuThue "1" *-- "0..*" ChiTietPhuKienPhieuThue : bao gom phu kien
    PhuKien "1" -- "0..*" ChiTietPhuKienPhieuThue : duoc thue
    PhieuThue "1" *-- "0..*" LichSuThanhToan : co giao dich
    TrangPhucVatLy "1" -- "0..*" LichSuBaoTri : co lich su
    NguoiDung "1" -- "0..*" LichSuBaoTri : ghi nhan
```
 
#### **5.2.1 NguoiDung — Người dùng hệ thống (Nhân viên)**
Thực thể lưu trữ thông tin tài khoản của tất cả nhân viên có quyền truy cập hệ thống, bao gồm thông tin xác thực và phân quyền vai trò.

| Thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :---- | :---- | :---- | :---- |
| maNguoiDung | VARCHAR(20) | PK | Mã định danh nhân viên (ví dụ: NV001) |
| tenDangNhap | VARCHAR(50) | NOT NULL, UNIQUE | Tên đăng nhập, duy nhất trong toàn hệ thống |
| matKhauHash | VARCHAR(255) | NOT NULL | Mật khẩu được mã hóa bằng BCrypt, hệ số cost ≥ 12 |
| hoTen | VARCHAR(100) | NOT NULL | Họ và tên đầy đủ của nhân viên |
| vaiTro | ENUM | NOT NULL | Một trong ba vai trò: LE\_TAN / THU\_KHO / QUAN\_LY |
| dangHoatDong | BOOLEAN | DEFAULT TRUE | Trạng thái hoạt động; đặt FALSE để vô hiệu hóa tài khoản (soft-delete) |
| isDeleted | BOOLEAN | DEFAULT FALSE | Cờ xóa mềm; tài khoản bị xóa không xuất hiện trong danh sách |
| soLanNhapSai | INT | DEFAULT 0 | Số lần nhập sai mật khẩu liên tiếp; đặt về 0 khi đăng nhập thành công |
| khoaTaiKhoanDen | DATETIME | NULLABLE | Thời điểm hết hiệu lực khóa tài khoản; NULL nếu không bị khóa |
| ngayTao | DATETIME | DEFAULT NOW() | Thời điểm tạo tài khoản | 

#### **5.2.2 KhachHang — Khách hàng**
Thực thể lưu trữ hồ sơ của khách hàng đã từng hoặc đang sử dụng dịch vụ cho thuê. Số điện thoại là khóa tra cứu chính khi tiếp đón khách.

| Thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :---- | :---- | :---- | :---- |
| maKhachHang | INT | PK, AUTO\_INCREMENT | Mã định danh khách hàng, tự tăng |
| hoTen | VARCHAR(100) | NOT NULL | Họ và tên đầy đủ |
| soDienThoai | VARCHAR(15) | NOT NULL, UNIQUE | Số điện thoại 10 chữ số, bắt đầu bằng số 0; đây là khóa tra cứu chính |
| soVNeID | VARCHAR(20) | NULLABLE | Số VNeID lưu dưới dạng văn bản; không lưu hình ảnh căn cước (tuân thủ GA-01) |
| hangThanhVien | ENUM | DEFAULT VANG\_LAI | Hạng thành viên: VANG\_LAI / THAN\_THIET / VIP (tự động cập nhật theo GA-10) |
| soLanThue | INT | DEFAULT 0 | Tổng số lần thuê thành công, dùng để tính hạng thành viên |
| diaChi | TEXT | NULLABLE | Địa chỉ liên hệ |
| email | VARCHAR(100) | NULLABLE | Địa chỉ email (nếu cung cấp, phải đúng định dạng) |
| ngayTao | DATETIME | DEFAULT NOW() | Thời điểm tạo hồ sơ khách hàng |
| ngayCapNhat | DATETIME | DEFAULT NOW() | Thời điểm cập nhật hồ sơ gần nhất |

#### **5.2.3 LoaiTrangPhuc — Danh mục Loại trang phục (Cấp cha)**
Thực thể định nghĩa các nhóm loại trang phục cổ phục lớn, đóng vai trò danh mục cha trong cấu trúc phân cấp hai cấp của sản phẩm.

| Thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :---- | :---- | :---- | :---- |
| maLoai | INT | PK, AUTO\_INCREMENT | Mã loại trang phục |
| tenLoai | VARCHAR(100) | NOT NULL, UNIQUE | Tên loại trang phục, ví dụ: Áo Nhật Bình, Áo Tấc, Hanbok |
| moTa | TEXT | NULLABLE | Mô tả đặc điểm, nguồn gốc của loại trang phục |
| isDeleted | BOOLEAN | DEFAULT FALSE | Cờ xóa mềm |
| ngayTao | DATETIME | DEFAULT NOW() | Thời điểm tạo danh mục |

#### **5.2.4 MauTrangPhuc — Mẫu trang phục (Catalog)**
Thực thể đại diện cho một thiết kế cụ thể (mẫu) thuộc một Loại trang phục. Mỗi mẫu có giá thuê và giá trị đền bù riêng, đây là đơn vị xác lập giá cho toàn bộ trang phục vật lý thuộc mẫu đó.

| Thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :---- | :---- | :---- | :---- |
| maMau | INT | PK, AUTO\_INCREMENT | Mã mẫu trang phục |
| maLoai | INT | FK(LoaiTrangPhuc) | Loại trang phục cha |
| tenMau | VARCHAR(100) | NOT NULL | Tên mẫu; phải duy nhất trong cùng một Loại |
| moTa | TEXT | NULLABLE | Mô tả chi tiết về chất liệu, màu sắc, hình dáng |
| urlHinhAnh | VARCHAR(500) | NOT NULL | Đường dẫn URL đến hình ảnh minh họa của mẫu |
| giaThue | DECIMAL(10,2) | NOT NULL, \> 0 | Giá thuê cơ bản (VNĐ/lần thuê) |
| giaTriDenBu | DECIMAL(10,2) | NOT NULL, \> 0 | Giá trị tài sản (VNĐ) dùng để tính tiền đặt cọc và phí đền bù |
| isDeleted | BOOLEAN | DEFAULT FALSE | Cờ xóa mềm |
| ngayTao | DATETIME | DEFAULT NOW() | Thời điểm tạo mẫu |
| maNguoiCapNhat | VARCHAR(20) | FK(NguoiDung) | Mã nhân viên thực hiện cập nhật gần nhất (audit) |
| ngayCapNhat | DATETIME | DEFAULT NOW() | Thời điểm cập nhật gần nhất (audit) |

#### **5.2.5 TrangPhucVatLy — Trang phục vật lý (Đơn vị theo Barcode)**
Thực thể đại diện cho **một bộ trang phục cụ thể**, duy nhất trong kho vật lý, được định danh bởi mã Barcode hoặc QR Code in trên nhãn. Đây là đơn vị quản lý kho cơ bản nhất của hệ thống.

| Thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :---- | :---- | :---- | :---- |
| barcodeId | VARCHAR(50) | PK, UNIQUE toàn cục | Mã Barcode/QR Code định danh đơn vị vật lý; không thể thay đổi sau khi nhập kho |
| maMau | INT | FK(MauTrangPhuc), NOT NULL | Mẫu trang phục mà đơn vị này thuộc về |
| kichCo | VARCHAR(20) | NOT NULL | Kích cỡ của sản phẩm: XS, S, M, L, XL, ... |
| trangThai | ENUM | DEFAULT SAN\_SANG | Trạng thái hiện tại trong FSM 7 trạng thái (xem GA-06 và Mục 5.3) |
| ghiChuLoi | TEXT | NULLABLE | Ghi chú mô tả lỗi hoặc tình trạng bất thường hiện tại |
| maNguoiCapNhatTrangThai | VARCHAR(20) | FK(NguoiDung) | Mã nhân viên thực hiện chuyển trạng thái gần nhất |
| ngayCapNhatTrangThai | DATETIME | NOT NULL | Thời điểm chuyển trạng thái gần nhất |
| ngayTao | DATETIME | DEFAULT NOW() | Thời điểm nhập kho |
   
**Ràng buộc FSM**: Việc chuyển trạng thái chỉ được phép thực hiện theo các chiều hợp lệ được định nghĩa trong sơ đồ FSM (Mục 5.3). Trạng thái HU\_HONG là **trạng thái kết thúc** (terminal state) — không thể chuyển sang trạng thái khác.

#### **5.2.6 PhuKien — Phụ kiện (Quản lý theo số lượng)**
Thực thể quản lý các loại phụ kiện đi kèm với trang phục (mấn, quạt, guốc, dây lưng, kiềng cổ, v.v.). Phụ kiện được quản lý theo tồn kho số lượng thay vì barcode đơn lẻ, phản ánh thực tế vận hành (GA-08).

| Thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :---- | :---- | :---- | :---- |
| maPhuKien | INT | PK, AUTO\_INCREMENT | Mã định danh phụ kiện |
| tenPhuKien | VARCHAR(100) | NOT NULL | Tên phụ kiện, ví dụ: Mấn, Quạt, Guốc, Kiềng cổ |
| giaThue | DECIMAL(10,2) | NOT NULL, ≥ 0 | Giá thuê phụ kiện trên mỗi lần thuê |
| giaTriDenBu | DECIMAL(10,2) | NOT NULL, ≥ 0 | Giá trị đền bù khi phụ kiện bị mất hoặc hư hỏng |
| soLuongTon | INT | NOT NULL, ≥ 0 | Tổng số lượng phụ kiện trong kho |
| soLuongKhaDung | INT | NOT NULL, ≤ soLuongTon | Số lượng phụ kiện chưa được cho thuê, sẵn sàng xuất kho |
| isDeleted | BOOLEAN | DEFAULT FALSE | Cờ xóa mềm |
| ngayTao | DATETIME | DEFAULT NOW() | Thời điểm tạo phụ kiện |
   
Trường soLuongKhaDung đóng vai trò semaphore kiểm soát đồng thời — giảm khi xuất kho và tăng khi thu hồi.

#### **5.2.7 PhieuThue — Phiếu Thuê (Aggregate Root)**
Thực thể trung tâm của nghiệp vụ cho thuê, tổng hợp toàn bộ thông tin về một giao dịch thuê: khách hàng, sản phẩm, thời gian, tài chính và trạng thái vòng đời. Mỗi phiếu thuê đại diện cho một phiên giao dịch hoàn chỉnh từ khi check-out đến khi tất toán.

| Thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :---- | :---- | :---- | :---- |
| maPhieuThue | VARCHAR(50) | PK | Mã phiếu thuê theo format PHT \+ ngày \+ số thứ tự (ví dụ: PHT20260421001) |
| maKhachHang | INT | FK(KhachHang), NOT NULL | Khách hàng thực hiện giao dịch |
| maNhanVienLap | VARCHAR(20) | FK(NguoiDung), NOT NULL | Nhân viên lễ tân lập phiếu |
| ngayTao | DATETIME | DEFAULT NOW() | Thời điểm lập phiếu (check-out) |
| ngayTraDuKien | DATETIME | NOT NULL | Hạn trả sản phẩm theo thỏa thuận |
| ngayTraThucTe | DATETIME | NULLABLE | Thời điểm khách hàng trả thực tế; NULL khi phiếu còn đang thuê |
| hinhThucCoc | ENUM | DEFAULT TIEN\_MAT | Hình thức bảo đảm: TIEN\_MAT hoặc GIAY\_TO |
| loaiGiayToGiuLai | VARCHAR(100) | NULLABLE | Tên loại giấy tờ đang giữ (Bằng lái xe, Thẻ SV...); Bắt buộc nhập nếu hinhThucCoc \= GIAY\_TO |
| tongTienCoc | DECIMAL(12,2) | NOT NULL, ≥ 0 | Tổng tiền đặt cọc đã thu tại thời điểm check-out (có thể \= 0 nếu dùng giấy tờ) |
| tongTienThue | DECIMAL(12,2) | NOT NULL, ≥ 0 | Tổng phí thuê (đã snapshot tại thời điểm check-out) |
| tongPhiPhat | DECIMAL(12,2) | DEFAULT 0 | Tổng phí phạt quá hạn được tính khi check-in |
| phiDenBu | DECIMAL(12,2) | DEFAULT 0 | Tổng phí đền bù do hư hỏng hoặc mất sản phẩm/phụ kiện |
| duNo | DECIMAL(12,2) | DEFAULT 0 | Số tiền còn nợ sau tất toán; giá trị âm có nghĩa cần hoàn lại cho khách |
| trangThai | ENUM | DEFAULT DANG\_THUE | Vòng đời của phiếu thuê |
| ghiChu | TEXT | NULLABLE | Ghi chú bổ sung từ nhân viên lễ tân |
| lyDoHuy | TEXT | NULLABLE | Lý do hủy phiếu (bắt buộc nhập nếu hủy) |

Phiếu thuê ở trạng thái HOAN\_TAT là bất biến — không được sửa đổi hay xóa dưới bất kỳ hình thức nào để bảo toàn chuỗi kiểm toán. Toàn bộ phép tính tiền phải sử dụng kiểu BigDecimal.

#### **5.2.8 ChiTietPhieuThue — Chi tiết theo từng trang phục vật lý**
Mỗi bản ghi đại diện cho một đơn vị trang phục vật lý (một barcode) trong một phiếu thuê, lưu snapshot giá tại thời điểm cho thuê và kết quả kiểm định khi trả.

| Thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :---- | :---- | :---- | :---- |
| maChiTiet | INT | PK, AUTO\_INCREMENT | Mã chi tiết phiếu |
| maPhieuThue | VARCHAR(50) | FK(PhieuThue), NOT NULL | Phiếu thuê chứa dòng chi tiết này |
| barcodeId | VARCHAR(50) | FK(TrangPhucVatLy), NOT NULL | Trang phục vật lý được cho thuê |
| giaThueSnapshot | DECIMAL(10,2) | NOT NULL, IMMUTABLE | Đơn giá thuê được khóa cứng tại thời điểm check-out |
| giaCocSnapshot | DECIMAL(10,2) | NOT NULL, IMMUTABLE | Giá trị đặt cọc được khóa cứng tại thời điểm check-out |
| tinhTrangTruocThue | TEXT | NULLABLE | Ghi chú tình trạng sản phẩm trước khi giao cho khách |
| tinhTrangTra | ENUM | NULLABLE | Kết quả kiểm định khi trả: BINH\_THUONG / HU\_HONG / MAT |
| phiDenBu | DECIMAL(10,2) | DEFAULT 0 | Phí đền bù áp dụng cho sản phẩm này (nếu hư hoặc mất) |
| ngayTra | DATETIME | NULLABLE | Thời điểm khách trả sản phẩm này |
| maNhanVienXacNhan | VARCHAR(20) | FK(NguoiDung), NULLABLE | Nhân viên xác nhận việc trả |

#### **5.2.9 ChiTietPhuKienPhieuThue — Chi tiết phụ kiện theo phiếu**
Mỗi bản ghi theo dõi số lượng một loại phụ kiện trong một phiếu thuê, bao gồm snapshot giá, số lượng xuất và kết quả kiểm kê khi khách hàng trả.

| Thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :---- | :---- | :---- | :---- |
| maChiTietPK | INT | PK, AUTO\_INCREMENT | Mã chi tiết phụ kiện |
| maPhieuThue | VARCHAR(50) | FK(PhieuThue), NOT NULL | Phiếu thuê liên quan |
| maPhuKien | INT | FK(PhuKien), NOT NULL | Loại phụ kiện được thuê |
| giaThueSnapshot | DECIMAL(10,2) | NOT NULL | Đơn giá thuê tại thời điểm check-out |
| giaCocSnapshot | DECIMAL(10,2) | NOT NULL | Giá trị đặt cọc tại thời điểm check-out |
| soLuong | INT | NOT NULL, \> 0 | Số lượng phụ kiện xuất cho khách |
| slTraBinhThuong | INT | DEFAULT 0 | Số lượng trả về nguyên vẹn |
| slTraHuHong | INT | DEFAULT 0 | Số lượng trả về trong tình trạng hư hỏng |
| slMat | INT | DEFAULT 0 | Số lượng bị mất |
| phiDenBuHuHong | DECIMAL(10,2) | DEFAULT 0 | Phí đền bù cho các phụ kiện hư hỏng |
| phiDenBuMat | DECIMAL(10,2) | DEFAULT 0 | Phí đền bù cho các phụ kiện bị mất |

Ràng buộc toàn vẹn dữ liệu: slTraBinhThuong \+ slTraHuHong \+ slMat \= soLuong phải được đảm bảo tại cấp cơ sở dữ liệu khi phiếu hoàn tất.

#### **5.2.10 LichSuBaoTri — Lịch sử bảo trì (Bất biến)**
Thực thể ghi nhận toàn bộ lịch sử bảo trì, sửa chữa của từng trang phục vật lý. Mỗi lần gửi bảo trì tạo thành một bản ghi riêng biệt và không thể thay đổi sau khi tạo, đảm bảo tính trung thực của nhật ký bảo trì.

| Thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :---- | :---- | :---- | :---- |
| maBaoTri | INT | PK, AUTO\_INCREMENT | Mã bản ghi bảo trì |
| barcodeId | VARCHAR(50) | FK(TrangPhucVatLy), NOT NULL | Trang phục được gửi bảo trì |
| loaiLoi | VARCHAR(100) | NOT NULL | Phân loại lỗi: Rách, Bẩn, Nhăn, Hỏng khóa, v.v. |
| moTaChiTiet | TEXT | NOT NULL | Mô tả chi tiết tình trạng cần bảo trì |
| chiPhiBaoTri | DECIMAL(10,2) | DEFAULT 0, ≥ 0 | Chi phí sửa chữa tại cơ sở bên ngoài (nếu có) |
| ngayBaoTri | DATETIME | NOT NULL | Thời điểm chuyển sản phẩm đi bảo trì |
| ngayDuKienXong | DATETIME | NULLABLE | Ngày dự kiến hoàn tất bảo trì |
| ngayHoanTatThucTe | DATETIME | NULLABLE | Ngày thực tế hoàn tất bảo trì |
| maNhanVienGhiNhan | VARCHAR(20) | FK(NguoiDung), NOT NULL | Nhân viên thủ kho ghi nhận sự kiện bảo trì |
| ngayTao | DATETIME | DEFAULT NOW() | Timestamp tạo bản ghi |

Quy tắc bảo toàn: Bản ghi LichSuBaoTri **không được phép sửa đổi hoặc xóa** sau khi đã tạo.

#### **5.2.11 LichSuThanhToan — Sổ cái thanh toán (Bất biến)**
Thực thể ghi nhận từng giao dịch tài chính phát sinh trong vòng đời của một phiếu thuê, bao gồm thu phí thuê, thu tiền phạt và hoàn trả cọc. Đây là sổ cái bất biến phục vụ mục đích kiểm toán tài chính.

| Thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :---- | :---- | :---- | :---- |
| maGiaoDich | VARCHAR(50) | PK | Mã giao dịch duy nhất |
| maPhieuThue | VARCHAR(50) | FK(PhieuThue), NOT NULL | Phiếu thuê liên quan đến giao dịch |
| loaiGiaoDich | ENUM | NOT NULL | Phân loại: THU (thu tiền) / CHI (chi tiền) / HOAN\_COC (hoàn cọc) |
| phuongThuc | ENUM | NOT NULL | Hình thức: TIEN\_MAT / CHUYEN\_KHOAN |
| soTien | DECIMAL(12,2) | NOT NULL | Số tiền của giao dịch |
| ghiChu | TEXT | NULLABLE | Ghi chú bổ sung về giao dịch |
| thoiGian | DATETIME | DEFAULT NOW() | Thời điểm thực hiện giao dịch |
| maNhanVien | VARCHAR(20) | FK(NguoiDung) | Nhân viên thực hiện giao dịch |

#### **5.2.12 CauHinhHeThong — Kho tham số tài chính (Append-only)**
Thực thể lưu trữ các tham số cấu hình tài chính của hệ thống như tỉ lệ phí phạt, thời gian miễn phạt. Mỗi lần thay đổi một tham số, hệ thống tạo một bản ghi mới thay vì cập nhật bản ghi cũ, đảm bảo toàn vẹn lịch sử cấu hình.

| Thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :---- | :---- | :---- | :---- |
| maConfig | INT | PK, AUTO\_INCREMENT | Mã cấu hình |
| tenThamSo | VARCHAR(100) | NOT NULL | Tên tham số, ví dụ: TiLePhiPhatMoiGio, GioChapNhan |
| giaTri | DECIMAL(10,4) | NOT NULL | Giá trị của tham số |
| moTa | TEXT | NULLABLE | Diễn giải mục đích và đơn vị của tham số |
| capNhatLuc | DATETIME | DEFAULT NOW() | Thời điểm tạo bản ghi cấu hình này |
| maNguoiCapNhat | VARCHAR(20) | FK(NguoiDung), NOT NULL | Quản lý thực hiện cập nhật (chỉ vai trò QUAN\_LY được ghi) |
   
Cơ chế append-only: Mỗi lần thay đổi giá trị tham số → INSERT bản ghi mới, không UPDATE bản ghi cũ. Hệ thống đọc bản ghi có capNhatLuc mới nhất cho mỗi tenThamSo. Chỉ vai trò QUAN_LY được phép ghi vào bảng này.

### **5.3 Vòng đời Trạng thái Trang phục Vật lý**
Sơ đồ dưới đây mô tả toàn bộ các trạng thái và phép chuyển trạng thái hợp lệ của một trang phục vật lý trong hệ thống. Mỗi phép chuyển trạng thái phải được ghi nhận vào audit log kèm thông tin người thực hiện và thời điểm.

```mermaid
stateDiagram-v2
   [*] --> SAN_SANG : Nhập kho (tạo TrangPhucVatLy)
   SAN_SANG --> DANG_THUE : Check-out (Lễ tân lập phiếu thuê)
   DANG_THUE --> CHO_KIEM_DINH : Check-in — Khách hàng trả đồ
   DANG_THUE --> CHO_THU_HOI : Phiếu chuyển CON_NO — Tài sản chưa về kho
   CHO_KIEM_DINH --> DANG_GIAT : Thủ kho xác định cần giặt
   CHO_KIEM_DINH --> DANG_SUA : Thủ kho xác định cần sửa chữa
   CHO_KIEM_DINH --> SAN_SANG : Thủ kho xác nhận tình trạng tốt
   CHO_KIEM_DINH --> HU_HONG : Hư hỏng nghiêm trọng không thể phục hồi
   CHO_THU_HOI --> CHO_KIEM_DINH : Khách hàng quay lại trả đồ
   CHO_THU_HOI --> HU_HONG : Xác định tài sản mất vĩnh viễn
   DANG_GIAT --> SAN_SANG : Hoàn tất giặt, ủi, kiểm tra
   DANG_SUA --> SAN_SANG : Hoàn tất sửa chữa
   DANG_SUA --> HU_HONG : Không thể sửa chữa phục hồi
   HU_HONG --> [*] : Trạng thái kết thúc — loại khỏi lưu hành

``` 

## **6. QUY TẮC NGHIỆP VỤ CỐT LÕI**

### **6.1 Nhóm BR-01: Xác thực & Bảo mật**

| Mã | Quy tắc | Đặc tả chi tiết |
| :---- | :---- | :---- |
| **BR-01** | Mã hóa mật khẩu | Mật khẩu bắt buộc được mã hóa bằng BCrypt với hệ số cost ≥ 12\. Tuyệt đối không lưu mật khẩu dạng plaintext. Không tồn tại phương thức getPassword() trong toàn bộ hệ thống |
| **BR-02** | Khóa tài khoản tự động | Tài khoản bị khóa tự động trong 15 phút sau khi nhập sai mật khẩu từ 5 lần liên tiếp trở lên. Sự kiện khóa phải được ghi vào audit log |
| **BR-03** | Chính sách đổi mật khẩu | Mật khẩu mới tối thiểu 8 ký tự, chứa ít nhất một chữ hoa và một chữ số. Không được trùng với 3 mật khẩu gần nhất |
| **BR-04** | Quản lý phiên đăng nhập | Sử dụng JWT Token hoặc Server-side Session với thời gian timeout 30 phút không hoạt động |
| **BR-05** | Phân quyền phía máy chủ | Kiểm tra quyền truy cập phải được thực hiện tại lớp máy chủ, không chỉ ẩn giao diện phía máy khách. Yêu cầu truy cập endpoint không có quyền sẽ nhận phản hồi HTTP 403 |

### **6.2 Nhóm BR-02: Quản lý Tài sản**

| Mã | Quy tắc | Đặc tả chi tiết |
| :---- | :---- | :---- |
| **BR-06** | Tính bất biến của Barcode | barcodeId của trang phục vật lý không được phép thay đổi sau khi đã tạo, đảm bảo tính liên tục của lịch sử sản phẩm |
| **BR-07** | Xóa mềm toàn cục | Không thực hiện lệnh DELETE vật lý đối với bất kỳ bản ghi nào. Tất cả thao tác xóa chỉ đặt cờ isDeleted \= TRUE |
| **BR-08** | Kiểm soát trạng thái khi cho thuê | Chỉ trang phục ở trạng thái SAN\_SANG mới được phép đưa vào phiếu thuê. Thao tác kiểm tra và cập nhật trạng thái phải nằm trong phạm vi ACID Transaction |
| **BR-09** | Ghi log chuyển trạng thái | Mỗi lần chuyển trạng thái FSM của sản phẩm phải ghi audit log đầy đủ: nhân viên thực hiện, thời điểm, trạng thái trước và trạng thái sau |
| **BR-10** | Bảo toàn lịch sử bảo trì | Bản ghi LichSuBaoTri là bất biến sau khi tạo — hoàn toàn không được phép sửa đổi hoặc xóa |

### **6.3 Nhóm BR-03: Tài chính & Tính toán**

| Mã | Quy tắc | Đặc tả chi tiết |
| :---- | :---- | :---- |
| **BR-11** | Công thức tính tiền đặt cọc | Tiền cọc \= Tổng tiền thuê × Tỷ lệ cọc theo hạng thành viên: VANG\_LAI → 50%, THAN\_THIET → 35%, VIP → 15%. Hệ thống tự động tính và hiển thị mức cọc đề xuất; Lễ tân không được tự ý thay đổi. Tỷ lệ này có thể được Quản lý điều chỉnh qua CauHinhHeThong. Phiếu thuê không được chốt nếu chưa ghi nhận ít nhất một hình thức bảo đảm hợp lệ. Nếu khách đặt cọc bằng giấy tờ (hinhThucCoc \= GIAY\_TO), tongTienCoc được ghi nhận bằng 0 và bắt buộc nhập loaiGiayToGiuLai |
| **BR-12** | Bất biến snapshot giá | Các trường giaThueSnapshot và giaCocSnapshot trong ChiTietPhieuThue không được phép thay đổi sau khi phiếu thuê đã được tạo |
| **BR-13** | Công thức phí phạt quá hạn | Thời gian châm chước **30 phút** kể từ hạn trả — không tính phí. Sau 30 phút: PhiPhat \= TongTienThue × TiLePhiPhatMoiGio × SoGioTre (làm tròn lên — ceiling). Trường hợp đặc biệt: nếu số giờ trễ **\> 8 giờ hoặc qua đêm**, hệ thống tính thêm **1 ngày thuê** thay vì tiếp tục tích lũy theo giờ. Chỉ Quản lý được phép ghi đè (override) kết quả tính tự động và phải nhập lý do vào hệ thống |
| **BR-14** | Công thức tất toán hóa đơn | SoTienThanhToan \= TongTienThue \+ PhiPhat \+ PhiDenBu − TienCoc. Nếu kết quả \> 0: khách hàng thanh toán phần còn lại. Nếu kết quả \< 0: cửa hàng hoàn lại tiền. Nếu kết quả \= 0: giao dịch cân bằng. Điều kiện kích hoạt tất toán: (1) Checklist đối chiếu đã hoàn thành đủ số lượng, (2) Thủ kho đã xác nhận kết quả kiểm định hoặc xác nhận không hư hỏng, (3) Phí phạt đã được hệ thống tính tự động. Thiếu bất kỳ điều kiện nào → nút Tất toán bị vô hiệu hóa |
| **BR-15** | Phí đền bù hư hỏng sản phẩm và phụ kiện | Mức đền bù áp dụng theo phân loại mức độ hư hỏng do Thủ kho xác định. Khung tham chiếu mặc định như sau: (1) **Nhẹ** — bẩn thông thường, cần giặt thêm: 20.000–50.000đ; (2) **Trung bình** — rách nhỏ, đứt chỉ, mất phụ kiện nhỏ: 50.000–200.000đ; (3) **Nặng** — rách lớn, mất phụ kiện có giá trị: 200.000đ đến giá trị thực tế; (4) **Mất toàn bộ** — mất cả bộ hoặc phụ kiện không thu hồi: 100% GiaTriDenBu theo hệ thống. Chỉ Thủ kho được nhập mức đền bù; Lễ tân chỉ hiển thị và đưa vào hóa đơn; Quản lý thiết lập khung giá tham chiếu trong CauHinhHeThong |
| **BR-16** | Kiểu dữ liệu tính toán tiền | Tất cả các phép tính liên quan đến tiền tệ sử dụng kiểu BigDecimal — tuyệt đối không dùng float hoặc double để tránh sai số làm tròn |
| **BR-17** | Quyền override của Quản lý | Chỉ Quản lý (A3) được phép ghi đè các kết quả tính toán tự động (phí phạt, tiền cọc, mức đền bù). Mọi thao tác override bắt buộc nhập lý do và được ghi vào audit log với thông tin: nhân viên thực hiện, giá trị gốc, giá trị sau override, lý do và thời điểm |
| **BR-18** | Ghi nhận phụ kiện bắt buộc | Khi lập phiếu thuê, Lễ tân bắt buộc liệt kê đầy đủ tất cả phụ kiện đi kèm vào phiếu. Khi nhận trả, hệ thống hiển thị lại danh sách phụ kiện trong phiếu để Lễ tân đối chiếu từng món. Phụ kiện không xuất hiện trên dòng giá thuê nhưng phải có trong danh sách kiểm kê |

### **6.4 Nhóm BR-04: Xử lý Trường hợp Đặc biệt**

| Mã | Tình huống | Quy trình xử lý |
| :---- | :---- | :---- |
| **EC-01** | **Sản phẩm bị hư hỏng khi trả** | Lễ tân ghi tinhTrangTra \= HU\_HONG. Sản phẩm chuyển sang CHO\_KIEM\_DINH. Thủ kho kiểm định và xác định mức độ hư hỏng theo bảng phân loại trong BR-15, nhập phiDenBu tương ứng. Hệ thống đưa phí đền bù vào tổng tất toán. Thủ kho quyết định chuyển sang DANG\_SUA hoặc HU\_HONG. Nút Tất toán bị khóa cho đến khi Thủ kho xác nhận xong kết quả kiểm định |
| **EC-02** | **Khách hàng trả trễ hạn** | Hệ thống tự động tính phí phạt theo BR-13 khi mở phiếu trả. Nếu trễ \> 8 giờ, áp dụng quy tắc cộng thêm 1 ngày thuê. Phiếu được đánh dấu quá hạn và hiển thị cảnh báo nổi bật. Lễ tân không được miễn phí; trường hợp ngoại lệ cần Quản lý xác nhận và ghi lý do |
| **EC-03** | **Phụ kiện bị mất** | Lễ tân cập nhật slMat trong ChiTietPhuKienPhieuThue. Hệ thống tự tính phiDenBuMat \= slMat × GiaTriDenBu(PhuKien). Số lượng mất không được hoàn về soLuongKhaDung, đồng thời hệ thống tự động trừ vào soLuongTon (soLuongTon \= soLuongTon \- slMat) khi chốt tất toán |
| **EC-05** | **Khách hàng nợ tiền sau tất toán** | Giao diện hiển thị bôi đỏ thông báo "Thu thêm \[Số tiền\]". Lễ tân phải xác nhận **tình trạng tài sản** trước khi chuyển phiếu sang CON\_NO:\<br\>\<br\>**Nhánh \[a\] — Khách đã trả sản phẩm tại quầy:**\<br\>• Sản phẩm: DANG\_THUE → CHO\_KIEM\_DINH\<br\>• Phiếu: DANG\_THUE → CON\_NO\<br\>• Hành động: Tiếp tục quy trình kiểm định bình thường\<br\>\<br\>**Nhánh \[b\] — Khách chưa trả sản phẩm (rời đi / bỏ lại):**\<br\>• Sản phẩm: DANG\_THUE → CHO\_THU\_HOI (chờ thu hồi)\<br\>• Phiếu: DANG\_THUE → CON\_NO\<br\>• Ghi nhận: Số dư nợ (duNo \> 0\) trên hồ sơ khách\<br\>\<br\>**Khi khách quay lại (nhánh \[b\]):**\<br\>• Sản phẩm: CHO\_THU\_HOI → CHO\_KIEM\_DINH\<br\>• Hành động: Tiếp tục quy trình kiểm định bình thường |
| **EC-06** | **Xung đột khi chọn cùng một Barcode** | ACID Transaction với Row-level Locking ngăn chặn đồng thời. Phiếu xử lý sau nhận thông báo lỗi "Sản phẩm đang được xử lý" |
| **EC-07** | **Sản phẩm hư hỏng hoàn toàn** | Thủ kho chuyển sản phẩm sang trạng thái HU\_HONG (terminal). Hệ thống yêu cầu nhập lý do. Sản phẩm không còn xuất hiện trong danh sách cho thuê trên POS |
| **EC-08** | **Khách hàng bỏ trốn, không trả đồ** | Quản lý sử dụng chức năng đóng phiếu cưỡng bức:\<br\>\<br\>**Phiếu thuê:**\<br\>• Trạng thái: DANG\_THUE → DONG\_CUONG\_BUC\<br\>• Ghi nhận số tiền nợ vào duNo\<br\>\<br\>**Trang phục vật lý — 2 tùy chọn:**\<br\>1. **Chờ thu hồi (mặc định):** DANG\_THUE → CHO\_THU\_HOI\<br\>\&nbsp;\&nbsp;\&nbsp;→ Hệ thống theo dõi tài sản chưa thu hồi; nếu khách quay lại → CHO\_KIEM\_DINH\<br\>2. **Xác định mất hoàn toàn (do Quản lý quyết định):** DANG\_THUE → HU\_HONG\<br\>\&nbsp;\&nbsp;\&nbsp;→ Loại khỏi lưu thông; phải ghi nhận lý do trong hệ thống |
| **EC-09** | **Phụ kiện hết tồn kho** | Hệ thống ngăn không cho thêm phụ kiện vào phiếu khi soLuongKhaDung \= 0. Hiển thị thông báo: "Phụ kiện \[Tên\] tạm thời không có sẵn" |
| **EC-10** | **Thay đổi giá sau khi phiếu đã tạo** | Snapshot đã khóa cứng (BR-12). Giá mới không ảnh hưởng đến phiếu thuê đã tạo trước đó |
| **EC-11** | **Khách không có tiền mặt đặt cọc** | Lễ tân chọn hình thức bảo đảm bằng giấy tờ thay thế (tuyệt đối không nhận giữ CCCD để bảo mật thông tin). Gán hinhThucCoc \= GIAY\_TO, tongTienCoc \= 0 và **bắt buộc nhập** tên giấy tờ vào trường loaiGiayToGiuLai (VD: "Bằng lái xe máy", "Thẻ sinh viên"). Khi khách trả đồ, hệ thống hiển thị nổi bật loaiGiayToGiuLai để nhắc Lễ tân trả đúng giấy tờ cho khách |
| **EC-12** | **Yêu cầu thay đổi mức cọc ngoại lệ** | Hệ thống tính tự động theo tỷ lệ 50-35-15 tương ứng hạng KH. Nếu khách hàng có lý do chính đáng yêu cầu giảm thêm hoặc miễn cọc hoàn toàn, Lễ tân không thể tự quyết định. Quản lý sử dụng quyền override (BR-17) bằng mã PIN để thay đổi mức cọc và bắt buộc nhập lý do vào audit log |

## **7. USE CASES CHÍNH THỨC**

### **7.1 Sơ đồ Use Case Tổng quan**

```mermaid
graph TB
    subgraph Actors
        A1[👤 Lễ Tân]
        A2[👤 Thủ Kho]
        A3[👤 Quản Lý]
        SYS[⚙️ Hệ thống]
    end

    subgraph S1[S1 · Xác thực & Quản trị]
        UC01[UC-01 Đăng nhập]
        UC02[UC-02 Đăng xuất]
        UC03[UC-03 Đổi mật khẩu]
        UC04[UC-04 Quản lý tài khoản NV]
    end

    subgraph S2[S2 · Quản lý Danh mục & Kho]
        UC05[UC-05 Quản lý Loại trang phục]
        UC06[UC-06 Quản lý Mẫu trang phục]
        UC07[UC-07 Quản lý Trang phục vật lý]
        UC08[UC-08 Quản lý Phụ kiện]
        UC09[UC-09 Tra cứu sản phẩm]
    end

    subgraph S3[S3 · Quản lý Khách hàng]
        UC10[UC-10 Tra cứu / Tạo mới KH]
        UC11[UC-11 Cập nhật hồ sơ KH]
        UC12[UC-12 Xem lịch sử thuê]
    end

    subgraph S4[S4 · Nghiệp vụ Cho thuê]
        UC13[UC-13 Lập phiếu thuê Check-out]
        UC14[UC-14 Tính tiền cọc tự động]
        UC15[UC-15 In biên nhận]
    end

    subgraph S5[S5 · Nghiệp vụ Nhận Trả]
        UC16[UC-16 Mở phiếu trả Check-in]
        UC17[UC-17 Đối chiếu checklist]
        UC18[UC-18 Tính phí phạt quá hạn]
        UC19[UC-19 Tất toán hóa đơn]
    end

    subgraph S6[S6 · Kiểm định & Bảo trì]
        UC20[UC-20 Xem DS chờ kiểm định]
        UC21[UC-21 Kiểm định sản phẩm]
        UC22[UC-22 Ghi nhận bảo trì]
        UC23[UC-23 Hoàn tất bảo trì]
    end

    subgraph S7[S7 · Báo cáo & Cấu hình]
        UC24[UC-24 Dashboard doanh thu]
        UC25[UC-25 Thống kê tần suất SP]
        UC26[UC-26 Cảnh báo phiếu quá hạn]
        UC27[UC-27 Cấu hình tham số tài chính]
        UC28[UC-28 Xuất báo cáo Excel]
        UC29[UC-29 Chốt ca / Đối soát dòng tiền]
    end

    A1 --> UC01; A2 --> UC01; A3 --> UC01
    A3 --> UC04
    A3 --> UC05; A3 --> UC06; A3 --> UC07; A3 --> UC08
    A1 --> UC09; A2 --> UC09; A3 --> UC09
    A1 --> UC10; A1 --> UC11; A1 --> UC12
    A1 --> UC13
    SYS --> UC14; SYS --> UC18
    A1 --> UC16; A1 --> UC17; A1 --> UC19; A1 --> UC15
    A2 --> UC20; A2 --> UC21; A2 --> UC22; A2 --> UC23
    A3 --> UC24; A3 --> UC25; A1 --> UC26; A3 --> UC26
    A3 --> UC27; A3 --> UC28; A3 --> UC29
```

### **7.2 Bảng Use Case Đầy đủ**

| Mã UC | Tên Use Case | Actor chính | Quan hệ UML |
| :---- | :---- | :---- | :---- |
| **UC-01** | Đăng nhập hệ thống | A1, A2, A3 | Độc lập |
| **UC-02** | Đăng xuất | A1, A2, A3 | Độc lập |
| **UC-03** | Đổi mật khẩu | A1, A2, A3 | Độc lập |
| **UC-04** | Quản lý tài khoản nhân viên | A3 | Độc lập |
| **UC-05** | Quản lý Loại trang phục | A3 | Độc lập |
| **UC-06** | Quản lý Mẫu trang phục | A3 | \<\<include\>\> UC-05 |
| **UC-07** | Quản lý Trang phục vật lý (Barcode) | A3 | \<\<include\>\> UC-06 |
| **UC-08** | Quản lý Phụ kiện | A3 | Độc lập |
| **UC-09** | Tra cứu sản phẩm | A1, A2, A3 | Độc lập |
| **UC-10** | Tra cứu / Tạo mới khách hàng | A1, A3 | Độc lập |
| **UC-11** | Cập nhật hồ sơ khách hàng | A1, A3 | Độc lập |
| **UC-12** | Xem lịch sử thuê | A1, A3 | \<\<extend\>\> UC-10 |
| **UC-13** | Lập phiếu thuê (Check-out) | A1 | \<\<include\>\> UC-09, UC-10 |
| **UC-14** | Tính tiền cọc tự động | System | \<\<include\>\> từ UC-13 |
| **UC-15** | In biên nhận / hóa đơn | A1 | \<\<include\>\> từ UC-13 |
| **UC-16** | Mở phiếu để xử lý trả (Check-in) | A1 | Độc lập |
| **UC-17** | Đối chiếu checklist trang phục | A1 | \<\<include\>\> từ UC-16 |
| **UC-18** | Tính phí phạt quá hạn | System | \<\<extend\>\> từ UC-16 \[điều kiện: trả trễ hạn\] |
| **UC-19** | Tất toán hóa đơn | A1 | \<\<include\>\> từ UC-16 |
| **UC-20** | Xem danh sách sản phẩm chờ kiểm định | A2 | Độc lập |
| **UC-21** | Kiểm định sản phẩm (cập nhật FSM) | A2 | \<\<include\>\> từ UC-20 |
| **UC-22** | Ghi nhận hư hỏng & bảo trì | A2 | \<\<extend\>\> từ UC-21 \[điều kiện: sản phẩm hư\] |
| **UC-23** | Hoàn tất bảo trì | A2 | \<\<include\>\> từ UC-22 |
| **UC-24** | Dashboard doanh thu | A3 | Độc lập |
| **UC-25** | Thống kê tần suất sử dụng sản phẩm | A3 | Độc lập |
| **UC-26** | Xem cảnh báo phiếu quá hạn | A1, A3 | Độc lập |
| **UC-27** | Cấu hình tham số tài chính | A3 | Độc lập |
| **UC-28** | Xuất báo cáo (.xlsx) | A3 | \<\<include\>\> UC-24, UC-25 |
| **UC-29** | Chốt ca / Đối soát dòng tiền | A3 | \<\<include\>\> UC-24; đọc LichSuThanhToan |

## **8. MA TRẬN PHÂN QUYỀN RBAC**

Ma trận dưới đây xác định quyền truy cập của từng vai trò đối với từng chức năng trong hệ thống. Ký hiệu: ✅ \= Được phép | ❌ \= Bị từ chối | R \= Chỉ đọc | RW \= Đọc và ghi | CRUD \= Tạo, Đọc, Cập nhật, Xóa mềm.

| Chức năng | Lễ tân (A1) | Thủ kho (A2) | Quản lý (A3) |
| :---- | :---- | :---- | :---- |
| Đăng nhập / Đăng xuất / Đổi mật khẩu | ✅ | ✅ | ✅ |
| Tra cứu sản phẩm | ✅ R | ✅ R | ✅ RW |
| CRUD Loại trang phục / Mẫu trang phục | ❌ | ❌ | ✅ CRUD |
| Quản lý Trang phục vật lý | ❌ | ❌ | ✅ CRUD |
| Cập nhật trạng thái sản phẩm (FSM) | ❌ | ✅ | ✅ |
| Ghi nhận bảo trì | ❌ | ✅ | ✅ R |
| Quản lý Phụ kiện | ❌ | ❌ | ✅ CRUD |
| Quản lý Khách hàng | ✅ CR/U | ❌ | ✅ CRUD |
| **Lập phiếu thuê (Check-out)** | ✅ | ❌ | ❌ |
| **Nhận trả sản phẩm (Check-in)** | ✅ | ❌ | ❌ |
| Xem lịch sử giao dịch | ✅ (của mình) | ❌ | ✅ (tất cả) |
| Xem cảnh báo phiếu quá hạn | ✅ | ❌ | ✅ |
| Xem báo cáo doanh thu | ❌ | ❌ | ✅ |
| Thống kê tần suất sử dụng sản phẩm | ❌ | ❌ | ✅ |
| Chốt ca / Đối soát dòng tiền | ❌ | ❌ | ✅ |
| Cấu hình tham số tài chính | ❌ | ❌ | ✅ |
| Quản lý nhân viên (RBAC) | ❌ | ❌ | ✅ CRUD |

## **9\. YÊU CẦU PHI CHỨC NĂNG**

### **9.1 Hiệu năng (Performance)**
Hệ thống phải đáp ứng các tiêu chí hiệu năng sau để đảm bảo trải nghiệm vận hành thông suốt trong giờ cao điểm:

| Tiêu chí | Ngưỡng yêu cầu | Kỹ thuật đảm bảo |
| :---- | :---- | :---- |
| Thời gian phản hồi tra cứu | \< **500ms** với bảng dữ liệu ≤ 100.000 bản ghi | Chỉ mục (Index) trên barcodeId, soDienThoai, trangThai |
| Thời gian tạo phiếu thuê | \< **2 giây** (bao gồm toàn bộ thời gian Transaction cơ sở dữ liệu) | Connection pooling; I/O bất đồng bộ không chặn |
| Thông lượng giao dịch đồng thời | ≥ **50 giao dịch đồng thời** không phát sinh deadlock | Row-level Locking; Optimistic Locking |
| Tải trang Dashboard | \< **3 giây** với dữ liệu tổng hợp 12 tháng | Aggregate query được tính sẵn (pre-compute) hoặc cache |

### **9.2 Bảo mật (Security)**

| Tiêu chí | Đặc tả |
| :---- | :---- |
| **Xác thực mật khẩu** | BCrypt với salt và hệ số cost ≥ 12; tuyệt đối không lưu plaintext |
| **Chống SQL Injection** | 100% truy vấn sử dụng Parameterized Queries / Prepared Statements; không dùng string concatenation |
| **Phân quyền RBAC** | Kiểm tra quyền tại lớp máy chủ; trả về HTTP 403 khi có vi phạm |
| **Quản lý phiên đăng nhập** | JWT Token hoặc Server-side Session; timeout 30 phút không hoạt động |
| **Audit Log** | Ghi đầy đủ mọi thao tác thay đổi dữ liệu: định danh người dùng, hành động, thời điểm, giá trị cũ và giá trị mới |
| **Bảo vệ dữ liệu nhạy cảm** | Tuyệt đối không lưu hình ảnh Căn cước công dân; số VNeID chỉ được lưu dưới dạng văn bản thuần túy |

### **9.3 Toàn vẹn Dữ liệu (Data Integrity)**

| Tiêu chí | Đặc tả |
| :---- | :---- |
| **ACID Transaction** | Toàn bộ nghiệp vụ phức tạp (lập phiếu thuê, tất toán) phải được bao bọc trong một Transaction; tự động Rollback khi phát sinh ngoại lệ |
| **Snapshot giá bất biến** | Các trường giaThueSnapshot và giaCocSnapshot không thể thay đổi sau khi phiếu thuê đã được tạo |
| **Bản ghi bất biến** | LichSuBaoTri, LichSuThanhToan và phiếu thuê ở trạng thái HOAN\_TAT không được phép sửa đổi hoặc xóa |
| **Toàn vẹn tham chiếu** | Toàn bộ ràng buộc Khóa ngoại (Foreign Key) được thực thi tại cấp cơ sở dữ liệu |
| **Kiểm soát đồng thời** | Không cho phép hai phiếu thuê cùng lúc chọn trùng một barcodeId trong cùng một Transaction |
| **Cấu hình Append-only** | Bảng CauHinhHeThong chỉ cho phép INSERT, không cho phép UPDATE — bảo toàn toàn bộ lịch sử thay đổi tham số |

### **9.4 Khả dụng (Usability)**

| Tiêu chí | Đặc tả |
| :---- | :---- |
| **Ngôn ngữ giao diện** | 100% tiếng Việt trên toàn bộ giao diện người dùng |
| **Thông báo lỗi** | Thông báo lỗi mô tả rõ vấn đề và hướng dẫn khắc phục; sử dụng ngôn ngữ trung lập, không mang hàm ý trách móc người dùng |
| **Thời gian đào tạo** | Nhân viên mới có thể làm quen và thao tác cơ bản trong thời gian dưới 30 phút |
| **Hỗ trợ thiết bị Barcode** | Tương thích với thiết bị quét barcode quang học USB chuẩn HID thông dụng |
| **Giao diện POS** | Hỗ trợ duyệt danh mục theo hình ảnh trực quan và quét barcode trực tiếp để thêm sản phẩm vào phiếu thuê |

### **9.5 Độ Tin cậy (Reliability)**

| Tiêu chí | Đặc tả |
| :---- | :---- |
| **Sao lưu tự động** | Hệ thống tự động sao lưu cơ sở dữ liệu hàng ngày lúc 22:00; lưu giữ 30 bản sao gần nhất |
| **Phục hồi dữ liệu** | Có khả năng khôi phục dữ liệu từ bản sao lưu trong thời gian dưới 15 phút |
| **Tính sẵn sàng** | Đảm bảo thời gian hoạt động ≥ 99% trong giờ kinh doanh (08:00–20:00 hàng ngày) |

### **9.6 Khả năng Bảo trì (Maintainability)**

| Tiêu chí | Đặc tả |
| :---- | :---- |
| **Kiến trúc phân tầng** | Bắt buộc tách biệt các lớp Controller → Service → DAO. Không gọi cơ sở dữ liệu trực tiếp từ lớp UI hoặc Controller |
| **Khả năng kiểm thử** | Logic tính toán tài chính phải có khả năng kiểm thử đơn vị 100% — không có side-effect, đầu vào và đầu ra là Value Object thuần túy, các method tính toán nên tách riêng để dễ mock và test |
| **Cấu hình bên ngoài** | Tham số tài chính không được hardcode trong mã nguồn; tất cả lấy từ bảng CauHinhHeThong |
| **Logging chuẩn hóa** | Mọi ngoại lệ phải được ghi Structured Log bao gồm: mức độ (ERROR), stack trace và request context |

### **9.7 Khả năng Mở rộng (Scalability)**

| Tiêu chí | Đặc tả |
| :---- | :---- |
| **Chỉ mục cơ sở dữ liệu** | Xây dựng đầy đủ chỉ mục trên các cột thường xuyên được sử dụng trong điều kiện tìm kiếm và lọc |
| **Thiết kế module hóa** | Phân hệ Báo cáo và Dashboard được thiết kế tách biệt khỏi nghiệp vụ core, có khả năng mở rộng độc lập |
| **Chuẩn bị tích hợp** | API được thiết kế theo chuẩn RESTful để thuận tiện tích hợp thanh toán điện tử hoặc ứng dụng di động trong các phiên bản tương lai |

## **10. SƠ ĐỒ KIẾN TRÚC HỆ THỐNG**
Hệ thống được tổ chức theo mô hình kiến trúc **phân tầng bốn lớp** (Four-tier Layered Architecture), đảm bảo sự tách biệt rõ ràng về trách nhiệm giữa các thành phần:

```mermaid
graph TB
    subgraph "Presentation Layer — Lớp Giao diện"
        UI[ReactJS / Desktop POS UI\nGiao diện POS + Dashboard Quản lý]
    end

    subgraph "Application Layer — Lớp Ứng dụng"
        CTRL[Controllers\nRentalController · InventoryController\nReportController · AuthController]
        SVC[Service Layer\nRentalService · CheckinService\nInventoryService · ReportService]
    end

    subgraph "Data Access Layer — Lớp Truy cập Dữ liệu"
        DAO[Repository / DAO Interface\nPhieuThueRepo · TrangPhucRepo\nKhachHangRepo · ConfigRepo]
    end

    subgraph "Persistence Layer — Lớp Lưu trữ"
        DB[(PostgreSQL 14+\nRow-level Locking\nACID Transactions\nFull FK Constraints)]
    end

    subgraph "Cross-Cutting Concerns — Mối quan tâm Xuyên suốt"
        AUTH[JWT Auth / RBAC Filter\nServer-side Permission Check]
        LOG[Audit Logger\nAOP / Interceptor]
        CFG[CauHinhHeThong Service\nAppend-only Config Store]
        BACKUP[Scheduled Backup\n22:00 daily · 30 versions]
    end

    UI -->|REST API / HTTPS| CTRL
    CTRL --> SVC
    SVC --> ENGINE
    SVC --> DAO
    DAO --> DB
    AUTH -..->|Intercept all requests| CTRL
    LOG -..->|AOP around write ops| SVC
    CFG -..->|Read config params| ENGINE
    BACKUP -..->|Auto backup| DB
```

**Các quy tắc kiến trúc bắt buộc:** 

| \# | Quy tắc |
| :---- | :---- |
| 1 | **Không** gọi cơ sở dữ liệu trực tiếp từ lớp Controller hoặc UI |
| 2 | Mọi truy vấn cơ sở dữ liệu **bắt buộc** đi qua lớp Repository/DAO |
| 3 | Nghiệp vụ phức tạp **bắt buộc** được bao bọc trong annotation @Transactional |
| 4 | Kiểm tra phân quyền RBAC **bắt buộc** thực hiện tại lớp máy chủ trong CTRL layer, không chỉ ẩn thành phần UI phía máy khách |

## **11\. API SPECIFICATION**
Hệ thống cung cấp các endpoint RESTful theo chuẩn REST API. Tất cả request/response sử dụng JSON format. Base URL: https://qlcp-server:8443/api/v1.

### **11.1 Authentication Endpoints**

| Method | Endpoint | Tác nhân | Mô tả | Request | Response |
| :---- | :---- | :---- | :---- | :---- | :---- |
| POST | /auth/login | Public | Đăng nhập | {tenDangNhap, matKhau} | {token, expiresIn, vaiTro} |
| POST | /auth/logout | All | Đăng xuất | {} | {message: "OK"} |
| POST | /auth/change-password | All | Đổi mật khẩu | {matKhauCu, matKhauMoi} | {message: "OK"} |
| GET | /auth/me | All | Lấy thông tin người dùng hiện tại | \- | {maNguoiDung, tenDangNhap, hoTen, vaiTro} |

### **11.2 Danh Mục Endpoints**

| Method | Endpoint | Tác nhân | Mô tả |
| :---- | :---- | :---- | :---- |
| GET | /categories/loai-trang-phuc | All | Danh sách loại trang phục |
| POST | /categories/loai-trang-phuc | QL | Tạo loại trang phục |
| GET | /categories/loai-trang-phuc/{maLoai} | All | Chi tiết loại trang phục |
| PUT | /categories/loai-trang-phuc/{maLoai} | QL | Cập nhật loại trang phục |
| GET | /categories/mau-trang-phuc?maLoai={id} | All | Danh sách mẫu trang phục |
| POST | /categories/mau-trang-phuc | QL | Tạo mẫu trang phục |
| GET | /categories/mau-trang-phuc/{maMau} | All | Chi tiết mẫu |
| PUT | /categories/mau-trang-phuc/{maMau} | QL | Cập nhật mẫu |
| GET | /inventory/trang-phuc?status=SAN\_SANG | All | Danh sách trang phục vật lý |
| POST | /inventory/trang-phuc | QL | Nhập trang phục mới |
| GET | /inventory/trang-phuc/{barcodeId} | All | Chi tiết trang phục |
| PATCH | /inventory/trang-phuc/{barcodeId}/status | TK | Cập nhật trạng thái FSM |
| GET | /inventory/phu-kien | All | Danh sách phụ kiện |
| POST | /inventory/phu-kien | QL | Tạo phụ kiện |
| PUT | /inventory/phu-kien/{maPhuKien} | QL | Cập nhật phụ kiện |

### **11.3 Khách Hàng Endpoints**

| Method | Endpoint | Tác nhân | Mô tả |
| :---- | :---- | :---- | :---- |
| GET | /customers?phone={phone} | LT, QL | Tra cứu khách hàng |
| POST | /customers | LT, QL | Tạo khách hàng mới |
| GET | /customers/{maKhachHang} | LT, QL | Chi tiết khách hàng |
| PUT | /customers/{maKhachHang} | LT, QL | Cập nhật hồ sơ khách |
| GET | /customers/{maKhachHang}/rental-history | LT, QL | Lịch sử thuê |

### **11.4 Phiếu Thuê & Nhận Trả (Core Endpoints)**

| Method | Endpoint | Tác nhân | Mô tả |
| :---- | :---- | :---- | :---- |
| **POST** | /rentals | LT | **Lập phiếu thuê (Check-out)** |
| GET | /rentals?status=DANG\_THUE | All | Danh sách phiếu đang thuê |
| GET | /rentals/{maPhieuThue} | All | Chi tiết phiếu |
| **POST** | /rentals/{maPhieuThue}/checkin | LT | **Nhận trả sản phẩm (Check-in)** |
| PATCH | /rentals/{maPhieuThue}/settle | LT | Tất toán hóa đơn |
| GET | /rentals/search?phone={phone} | LT | Tìm kiếm phiếu theo khách hàng |
| GET | /rentals?status=CON\_NO | QL | Danh sách phiếu còn nợ |

### **11.5 Kiểm Định & Bảo Trì Endpoints**

| Method | Endpoint | Tác nhân | Mô tả |
| :---- | :---- | :---- | :---- |
| GET | /warehouse/inspection-queue?status=CHO\_KIEM\_DINH | TK | Danh sách chờ kiểm định |
| POST | /warehouse/inspect/{barcodeId} | TK | Kiểm định sản phẩm |
| POST | /warehouse/maintenance | TK | Ghi nhận bảo trì |
| GET | /warehouse/maintenance-history/{barcodeId} | TK, QL | Lịch sử bảo trì |

### **11.6 Báo Cáo & Cấu Hình Endpoints**

| Method | Endpoint | Tác nhân | Mô tả |
| :---- | :---- | :---- | :---- |
| GET | /reports/revenue?month={month}\&year={year} | QL | Báo cáo doanh thu |
| GET | /reports/utilization-rate | QL | Tỷ lệ sử dụng tài sản |
| GET | /reports/overdue-rentals | QL, LT | Cảnh báo phiếu quá hạn |
| GET | /config/parameters | QL | Lấy cấu hình hệ thống |
| POST | /config/parameters | QL | Cập nhật cấu hình |
| POST | /reports/settlement | QL | Chốt ca / Đối soát |
| GET | /reports/export/excel?type=revenue | QL | Xuất báo cáo Excel |

### **11.7 Cấu Hình Nhân Viên Endpoints**

| Method | Endpoint | Tác nhân | Mô tả |
| :---- | :---- | :---- | :---- |
| GET | /staff | QL | Danh sách nhân viên |
| POST | /staff | QL | Tạo tài khoản nhân viên |
| PUT | /staff/{maNguoiDung} | QL | Cập nhật thông tin nhân viên |
| PATCH | /staff/{maNguoiDung}/disable | QL | Vô hiệu hóa tài khoản |

### **11.8 Response Format & Error Handling**

**Success Response (HTTP 200/201):**

```json
 	{	  
       "success": true,	  
       "data": { /\* entity object \*/ },	  
       "timestamp": "2026-04-22T10:30:00Z"	  
 	}	  
```

**Error Response (HTTP 400/403/500):**

```json	  
 	{	  
       "success": false,	  
       "errorCode": "E001",	  
       "errorMessage": "Số điện thoại không hợp lệ",	  
       "details": \[ /\* validation errors \*/ \],	  
       "timestamp": "2026-04-22T10:30:00Z"	  
 	}	  
```  	

**Common Error Codes:**

- E001: Validation error (input không hợp lệ)

- E002: Authentication failed (đăng nhập thất bại)

- E003: Permission denied (không có quyền)

- E004: Resource not found (không tìm thấy)

- E005: Business logic violated (vi phạm quy tắc)

- E006: Concurrent modification (xung đột cập nhật)

- S001: Database error

- S002: Internal server error


## **12. DATABASE SCHEMA SQL**

### **12.1 CREATE TABLE Statements**

```sql     	  
 	\-- 1\. NguoiDung (Users)	  
 	CREATE TABLE nguoi\_dung (	  
       ma\_nguoi\_dung VARCHAR(20) PRIMARY KEY,     
       ten\_dang\_nhap VARCHAR(50) NOT NULL UNIQUE,	  
       mat\_khau\_hash VARCHAR(255) NOT NULL,     
   	ho\_ten VARCHAR(100) NOT NULL,	  
   	vai\_tro VARCHAR(20) NOT NULL, \-- LE\_TAN, THU\_KHO, QUAN\_LY	  
       dang\_hoat\_dong BOOLEAN DEFAULT TRUE,     
       is\_deleted BOOLEAN DEFAULT FALSE,     
       so\_lan\_nhap\_sai INT DEFAULT 0,	  
       khoa\_tai\_khoan\_den TIMESTAMP NULL,     
       ngay\_tao TIMESTAMP DEFAULT CURRENT\_TIMESTAMP,	  
       ngay\_cap\_nhat TIMESTAMP DEFAULT CURRENT\_TIMESTAMP ON UPDATE CURRENT\_TIMESTAMP,	  
   	INDEX idx\_ten\_dang\_nhap (ten\_dang\_nhap),	  
   	INDEX idx\_vai\_tro (vai\_tro)	  
 	);	  
      	  
 	\-- 2\. KhachHang (Customers)	  
 	CREATE TABLE khach\_hang (	  
       ma\_khach\_hang INT PRIMARY KEY AUTO\_INCREMENT,	  
   	ho\_ten VARCHAR(100) NOT NULL,	  
       so\_dien\_thoai VARCHAR(15) NOT NULL UNIQUE,	  
   	so\_vneid VARCHAR(20) NULL,	  
       hang\_thanh\_vien VARCHAR(20) DEFAULT 'VANG\_LAI', \-- VANG\_LAI, THAN\_THIET, VIP     
       so\_lan\_thue INT DEFAULT 0,	  
   	dia\_chi TEXT NULL,	  
   	email VARCHAR(100) NULL,	  
   	ngay\_tao TIMESTAMP DEFAULT CURRENT\_TIMESTAMP,	  
       ngay\_cap\_nhat TIMESTAMP DEFAULT CURRENT\_TIMESTAMP ON UPDATE CURRENT\_TIMESTAMP,	  
   	INDEX idx\_so\_dien\_thoai (so\_dien\_thoai),	  
   	INDEX idx\_hang\_thanh\_vien (hang\_thanh\_vien)	  
 	);	  
      	  
 	\-- 3\. LoaiTrangPhuc (Clothing Types)	  
 	CREATE TABLE loai\_trang\_phuc (	  
   	ma\_loai INT PRIMARY KEY AUTO\_INCREMENT,	  
   	ten\_loai VARCHAR(100) NOT NULL UNIQUE,	  
   	mo\_ta TEXT NULL,	  
       is\_deleted BOOLEAN DEFAULT FALSE,     
   	ngay\_tao TIMESTAMP DEFAULT CURRENT\_TIMESTAMP	  
 	);	  
      	  
 	\-- 4\. MauTrangPhuc (Clothing Models/Catalog)     
 	CREATE TABLE mau\_trang\_phuc (	  
   	ma\_mau INT PRIMARY KEY AUTO\_INCREMENT,	  
   	ma\_loai INT NOT NULL,	  
   	ten\_mau VARCHAR(100) NOT NULL,	  
   	mo\_ta TEXT NULL,	  
       url\_hinh\_anh VARCHAR(500) NOT NULL,     
   	gia\_thue DECIMAL(10,2) NOT NULL,	  
       gia\_tri\_den\_bu DECIMAL(10,2) NOT NULL,     
       is\_deleted BOOLEAN DEFAULT FALSE,     
   	ngay\_tao TIMESTAMP DEFAULT CURRENT\_TIMESTAMP,	  
   	ma\_nguoi\_cap\_nhat VARCHAR(20),	  
       ngay\_cap\_nhat TIMESTAMP DEFAULT CURRENT\_TIMESTAMP ON UPDATE CURRENT\_TIMESTAMP,	  
   	FOREIGN KEY (ma\_loai) REFERENCES loai\_trang\_phuc(ma\_loai),	  
   	FOREIGN KEY (ma\_nguoi\_cap\_nhat) REFERENCES nguoi\_dung(ma\_nguoi\_dung),	  
   	INDEX idx\_ma\_loai (ma\_loai),	  
   	UNIQUE KEY uk\_ma\_mau\_loai (ma\_mau, ma\_loai)	  
 	);	  
      	  
 	\-- 5\. TrangPhucVatLy (Physical Costumes)	  
 	CREATE TABLE trang\_phuc\_vat\_ly (	  
       barcode\_id VARCHAR(50) PRIMARY KEY,     
   	ma\_mau INT NOT NULL,	  
   	kich\_co VARCHAR(20) NOT NULL,	  
       trang\_thai VARCHAR(20) DEFAULT 'SAN\_SANG', \-- FSM: SAN\_SANG, DANG\_THUE, CHO\_KIEM\_DINH, CHO\_THU\_HOI, DANG\_GIAT, DANG\_SUA, HU\_HONG	  
       ghi\_chu\_loi TEXT NULL,	  
       ma\_nguoi\_cap\_nhat\_trang\_thai VARCHAR(20),	  
       ngay\_cap\_nhat\_trang\_thai TIMESTAMP NOT NULL,	  
   	ngay\_tao TIMESTAMP DEFAULT CURRENT\_TIMESTAMP,	  
   	FOREIGN KEY (ma\_mau) REFERENCES mau\_trang\_phuc(ma\_mau),	  
   	FOREIGN KEY (ma\_nguoi\_cap\_nhat\_trang\_thai) REFERENCES nguoi\_dung(ma\_nguoi\_dung),	  
   	INDEX idx\_ma\_mau (ma\_mau),	  
   	INDEX idx\_trang\_thai (trang\_thai),	  
   	INDEX idx\_kich\_co (kich\_co)	  
 	);	  
      	  
 	\-- 6\. PhuKien (Accessories)	  
 	CREATE TABLE phu\_kien (	  
       ma\_phu\_kien INT PRIMARY KEY AUTO\_INCREMENT,	  
       ten\_phu\_kien VARCHAR(100) NOT NULL,     
   	gia\_thue DECIMAL(10,2) NOT NULL DEFAULT 0,	  
       gia\_tri\_den\_bu DECIMAL(10,2) NOT NULL,     
       so\_luong\_ton INT NOT NULL DEFAULT 0,     
       so\_luong\_kha\_dung INT NOT NULL DEFAULT 0,	  
       is\_deleted BOOLEAN DEFAULT FALSE,     
   	ngay\_tao TIMESTAMP DEFAULT CURRENT\_TIMESTAMP,	  
   	INDEX idx\_ten\_phu\_kien (ten\_phu\_kien)	  
 	);	  
      	  
 	\-- 7\. PhieuThue (Rental Invoices)	  
 	CREATE TABLE phieu\_thue (	  
       ma\_phieu\_thue VARCHAR(50) PRIMARY KEY,     
       ma\_khach\_hang INT NOT NULL,	  
       ma\_nhan\_vien\_lap VARCHAR(20) NOT NULL,     
   	ngay\_tao TIMESTAMP DEFAULT CURRENT\_TIMESTAMP,	  
       ngay\_tra\_du\_kien DATETIME NOT NULL,     
       ngay\_tra\_thuc\_te DATETIME NULL,     
       hinh\_thuc\_coc VARCHAR(20) DEFAULT 'TIEN\_MAT', \-- TIEN\_MAT, GIAY\_TO	  
       loai\_giay\_to\_giu\_lai VARCHAR(100) NULL,	  
       tong\_tien\_coc DECIMAL(12,2) NOT NULL DEFAULT 0,	  
       tong\_tien\_thue DECIMAL(12,2) NOT NULL DEFAULT 0,	  
       tong\_phi\_phat DECIMAL(12,2) DEFAULT 0,     
       phi\_den\_bu DECIMAL(12,2) DEFAULT 0,     
   	du\_no DECIMAL(12,2) DEFAULT 0,	  
       trang\_thai VARCHAR(20) DEFAULT 'DANG\_THUE', \-- DANG\_THUE, HOAN\_TAT, DA\_HUY, DONG\_CUONG\_BUC, CON\_NO	  
   	ghi\_chu TEXT NULL,	  
       ly\_do\_huy TEXT NULL,	  
   	FOREIGN KEY (ma\_khach\_hang) REFERENCES khach\_hang(ma\_khach\_hang),	  
   	FOREIGN KEY (ma\_nhan\_vien\_lap) REFERENCES nguoi\_dung(ma\_nguoi\_dung),	  
   	INDEX idx\_ma\_khach\_hang (ma\_khach\_hang),	  
   	INDEX idx\_trang\_thai (trang\_thai),	  
   	INDEX idx\_ngay\_tao (ngay\_tao)	  
 	);	  
      	  
 	\-- 8\. ChiTietPhieuThue (Rental Line Items)	  
 	CREATE TABLE chi\_tiet\_phieu\_thue (	  
       ma\_chi\_tiet INT PRIMARY KEY AUTO\_INCREMENT,	  
       ma\_phieu\_thue VARCHAR(50) NOT NULL,     
       barcode\_id VARCHAR(50) NOT NULL,     
       gia\_thue\_snapshot DECIMAL(10,2) NOT NULL,	  
       gia\_coc\_snapshot DECIMAL(10,2) NOT NULL,	  
       tinh\_trang\_truoc\_thue TEXT NULL,     
       tinh\_trang\_tra VARCHAR(20) NULL, \-- BINH\_THUONG, HU\_HONG, MAT	  
       phi\_den\_bu DECIMAL(10,2) DEFAULT 0,     
   	ngay\_tra DATETIME NULL,	  
       ma\_nhan\_vien\_xac\_nhan VARCHAR(20) NULL,	  
   	FOREIGN KEY (ma\_phieu\_thue) REFERENCES phieu\_thue(ma\_phieu\_thue),	  
   	FOREIGN KEY (barcode\_id) REFERENCES trang\_phuc\_vat\_ly(barcode\_id),	  
   	FOREIGN KEY (ma\_nhan\_vien\_xac\_nhan) REFERENCES nguoi\_dung(ma\_nguoi\_dung),	  
   	INDEX idx\_ma\_phieu\_thue (ma\_phieu\_thue),	  
   	INDEX idx\_barcode\_id (barcode\_id)	  
 	);	  
      	  
 	\-- 9\. ChiTietPhuKienPhieuThue (Accessories in Rental)	  
 	CREATE TABLE chi\_tiet\_phu\_kien\_phieu\_thue (	  
       ma\_chi\_tiet\_pk INT PRIMARY KEY AUTO\_INCREMENT,	  
       ma\_phieu\_thue VARCHAR(50) NOT NULL,     
       ma\_phu\_kien INT NOT NULL,	  
       gia\_thue\_snapshot DECIMAL(10,2) NOT NULL,	  
       gia\_coc\_snapshot DECIMAL(10,2) NOT NULL,	  
   	so\_luong INT NOT NULL,	  
       sl\_tra\_binh\_thuong INT DEFAULT 0,     
       sl\_tra\_hu\_hong INT DEFAULT 0,	  
   	sl\_mat INT DEFAULT 0,	  
       phi\_den\_bu\_hu\_hong DECIMAL(10,2) DEFAULT 0,	  
       phi\_den\_bu\_mat DECIMAL(10,2) DEFAULT 0,	  
   	FOREIGN KEY (ma\_phieu\_thue) REFERENCES phieu\_thue(ma\_phieu\_thue),	  
   	FOREIGN KEY (ma\_phu\_kien) REFERENCES phu\_kien(ma\_phu\_kien),	  
   	INDEX idx\_ma\_phieu\_thue (ma\_phieu\_thue)	  
 	);	  
      	  
 	\-- 10\. LichSuBaoTri (Maintenance History)	  
 	CREATE TABLE lich\_su\_bao\_tri (	  
       ma\_bao\_tri INT PRIMARY KEY AUTO\_INCREMENT,	  
       barcode\_id VARCHAR(50) NOT NULL,     
   	loai\_loi VARCHAR(100) NOT NULL,	  
       mo\_ta\_chi\_tiet TEXT NOT NULL,	  
       chi\_phi\_bao\_tri DECIMAL(10,2) DEFAULT 0,	  
       ngay\_bao\_tri TIMESTAMP NOT NULL,     
       ngay\_du\_kien\_xong DATETIME NULL,     
       ngay\_hoan\_tat\_thuc\_te DATETIME NULL,     
       ma\_nhan\_vien\_ghi\_nhan VARCHAR(20) NOT NULL,	  
   	ngay\_tao TIMESTAMP DEFAULT CURRENT\_TIMESTAMP,	  
   	FOREIGN KEY (barcode\_id) REFERENCES trang\_phuc\_vat\_ly(barcode\_id),	  
   	FOREIGN KEY (ma\_nhan\_vien\_ghi\_nhan) REFERENCES nguoi\_dung(ma\_nguoi\_dung),	  
   	INDEX idx\_barcode\_id (barcode\_id),	  
   	INDEX idx\_ngay\_bao\_tri (ngay\_bao\_tri)	  
 	);	  
      	  
 	\-- 11\. LichSuThanhToan (Transaction Ledger)	  
 	CREATE TABLE lich\_su\_thanh\_toan (	  
       ma\_giao\_dich VARCHAR(50) PRIMARY KEY,     
       ma\_phieu\_thue VARCHAR(50) NOT NULL,     
       loai\_giao\_dich VARCHAR(20) NOT NULL, \-- THU, CHI, HOAN\_COC	  
       phuong\_thuc VARCHAR(20) NOT NULL, \-- TIEN\_MAT, CHUYEN\_KHOAN	  
   	so\_tien DECIMAL(12,2) NOT NULL,	  
   	ghi\_chu TEXT NULL,	  
       thoi\_gian TIMESTAMP DEFAULT CURRENT\_TIMESTAMP,	  
       ma\_nhan\_vien VARCHAR(20),	  
   	FOREIGN KEY (ma\_phieu\_thue) REFERENCES phieu\_thue(ma\_phieu\_thue),	  
   	FOREIGN KEY (ma\_nhan\_vien) REFERENCES nguoi\_dung(ma\_nguoi\_dung),	  
   	INDEX idx\_ma\_phieu\_thue (ma\_phieu\_thue),	  
   	INDEX idx\_thoi\_gian (thoi\_gian)	  
 	);	  
      	  
 	\-- 12\. CauHinhHeThong (Configuration Parameters \- Append-only)	  
 	CREATE TABLE cau\_hinh\_he\_thong (	  
       ma\_config INT PRIMARY KEY AUTO\_INCREMENT,	  
       ten\_tham\_so VARCHAR(100) NOT NULL,     
   	gia\_tri DECIMAL(10,4) NOT NULL,      
   	mo\_ta TEXT NULL,	  
       cap\_nhat\_luc TIMESTAMP DEFAULT CURRENT\_TIMESTAMP,	  
       ma\_nguoi\_cap\_nhat VARCHAR(20) NOT NULL,	  
   	FOREIGN KEY (ma\_nguoi\_cap\_nhat) REFERENCES nguoi\_dung(ma\_nguoi\_dung),	  
   	INDEX idx\_ten\_tham\_so (ten\_tham\_so),	  
   	INDEX idx\_cap\_nhat\_luc (cap\_nhat\_luc)	  
 	);	  
```

### **12.2 Seed Data (Cấu hình ban đầu)**

```sql  	  
 	\-- Insert configuration parameters	  
 	INSERT INTO cau\_hinh\_he\_thong (ten\_tham\_so, gia\_tri, mo\_ta, ma\_nguoi\_cap\_nhat)	  
     VALUES	  
       ('TiLePhiPhatMoiGio', 0.05, 'Tỷ lệ phí phạt quá hạn (%) mỗi giờ', 'ADMIN001'),	  
       ('GioChapNhan', 0.5, 'Thời gian châm chước (giờ) không tính phạt', 'ADMIN001'),	  
       ('TiLePhiCocVangLai', 0.50, 'Tỷ lệ tiền cọc khách hàng VANG\_LAI (50%)', 'ADMIN001'),	  
       ('TiLePhiCocThanThiet', 0.35, 'Tỷ lệ tiền cọc khách hàng THAN\_THIET (35%)', 'ADMIN001'),	  
       ('TiLePhiCocVIP', 0.15, 'Tỷ lệ tiền cọc khách hàng VIP (15%)', 'ADMIN001'),	  
       ('SoLanThueVangLai', 3, 'Ngưỡng để nâng lên THAN\_THIET', 'ADMIN001'),	  
       ('SoLanThueVIP', 10, 'Ngưỡng để nâng lên VIP', 'ADMIN001');	  
      	  
 	\-- Insert staff account	  
 	INSERT INTO nguoi\_dung (ma\_nguoi\_dung, ten\_dang\_nhap, mat\_khau\_hash, ho\_ten, vai\_tro)	  
     VALUES	  
       ('ADMIN001', 'admin', '$2a$12$...', 'Quản Lý Hệ Thống', 'QUAN\_LY');	  
      	  
 	\-- Insert sample clothing types	  
 	INSERT INTO loai\_trang\_phuc (ten\_loai, mo\_ta)     
     VALUES	  
   	('Áo Nhật Bình', 'Trang phục truyền thống Việt Nam'),     
   	('Áo Giao Lĩnh', 'Trang phục cổ phục phương Đông'),	  
       ('Hanbok', 'Trang phục truyền thống Hàn Quốc');	  
```

### **12.3 Indexes & Performance Tuning**

```sql
 	\-- Frequently used searches	  
 	CREATE INDEX idx\_phieu\_thue\_status\_ngay ON phieu\_thue(trang\_thai, ngay\_tao);	  
 	CREATE INDEX idx\_phieu\_thue\_khach ON phieu\_thue(ma\_khach\_hang, ngay\_tao);	  
 	CREATE INDEX idx\_trang\_phuc\_status ON trang\_phuc\_vat\_ly(trang\_thai, ma\_mau);	  
 	CREATE INDEX idx\_khach\_hang\_phone ON khach\_hang(so\_dien\_thoai);	  
 	CREATE INDEX idx\_chi\_tiet\_phieu ON chi\_tiet\_phieu\_thue(ma\_phieu\_thue, barcode\_id);	  
```

## **PHỤ LỤC: BẢNG ÁNH XẠ THUẬT NGỮ**
Bảng dưới đây cung cấp sự ánh xạ tương đương giữa tên thuật ngữ nghiệp vụ sử dụng trong tài liệu đặc tả (tiếng Việt) và tên định danh kỹ thuật sử dụng trong mã nguồn và cơ sở dữ liệu (tiếng Anh).

| Tên nghiệp vụ (SRS/UCD) | Định danh kỹ thuật (Code/DB) | Ý nghĩa nghiệp vụ |
| :---- | :---- | :---- |
| SAN\_SANG | IN\_STORE | Sản phẩm sẵn sàng cho thuê tại kho |
| DANG\_THUE | RENTED | Sản phẩm đang ở tay khách hàng |
| CHO\_KIEM\_DINH | AWAITING\_INSPECTION | Sản phẩm vừa được trả, đang chờ thủ kho kiểm định |
| CHO\_THU\_HOI | PENDING\_RECOVERY | Sản phẩm vẫn ngoài kho (chưa trả), phiếu thuê đã chuyển CON\_NO, chờ khách hàng quay lại trả |
| DANG\_GIAT | WASHING | Sản phẩm đang trong quá trình giặt và ủi |
| DANG\_SUA | UNDER\_REPAIR | Sản phẩm đang được sửa chữa |
| HU\_HONG | DAMAGED | Trạng thái kết thúc — sản phẩm bị hư hỏng hoặc thất lạc, loại khỏi lưu thông |
| HOAN\_TAT | COMPLETED | Phiếu thuê đã tất toán hoàn tất |
| DONG\_CUONG\_BUC | FORCE\_CLOSED | Phiếu thuê bị đóng cưỡng bức do khách hàng bỏ trốn hoặc vi phạm |
| CON\_NO | UNSETTLED\_DEBT | Phiếu thuê còn tồn tại khoản nợ chưa giải quyết |
| LE\_TAN | LETAN | Vai trò nhân viên lễ tân |
| THU\_KHO | THUKHO | Vai trò nhân viên thủ kho |
| QUAN\_LY | QUANLY | Vai trò quản lý cửa hàng |