## Sơ đồ khối/Package: Hệ thống quản lý cửa hàng cổ phục

```mermaid
flowchart LR
    A1((Lễ tân\nA1))
    A2((Thủ kho\nA2))
    A3((Quản lý\nA3))

    subgraph Hệ thống quản lý cửa hàng cổ phục
        direction TB
        S1[Quản trị hệ thống\nUC-01, 02, 03]
        S2[Quản lý tài sản & kho hàng\nUC-10 ➔ 14]
        S3[Quản lý khách hàng\nUC-20 ➔ 23]
        S4[Nghiệp vụ cho thuê\nUC-30 ➔ 38]
        S5[Nghiệp vụ nhận trả đồ\nUC-40 ➔ 47]
        S6[Kiểm định & bảo trì tài sản\nUC-50 ➔ 55]
        S7[Cấu hình & báo cáo\nUC-60 ➔ 65]
    end

    %% Tham gia chính (Nét liền)
    A1 --> S3
    A1 --> S4
    A1 --> S5
    A1 --> S7

    A2 --> S2
    A2 --> S6

    A3 --> S1
    A3 --> S2
    A3 --> S3
    A3 --> S4
    A3 --> S7

    %% Quyền hạn giới hạn (Nét đứt - Tham chiếu từ bản vẽ của bạn)
    A1 -.-> S2
    A2 -.-> S5
``` 
## Use Case: Nhân viên Lễ tân
```mermaid
flowchart LR
    Actor((Nhân viên\nlễ tân))

    subgraph Phần mềm quản lý cửa hàng cho thuê cổ phục
        direction TB
        DN([Đăng nhập])
        DX([Đăng xuất])
        DMK([Thay đổi mật khẩu])

        TCKH([Tra cứu thông tin\nkhách hàng])
        TMKH([Thêm mới\nkhách hàng])
        CNKH([Cập nhật thông tin\nkhách hàng])

        TCSP([Tra cứu thông tin\nsản phẩm])
        CNTSP([Cập nhật trạng thái\ncủa sản phẩm])

        TCPT([Tra cứu\nphiếu thuê])
        TMPT([Thêm mới\nphiếu thuê])
        CNPT([Cập nhật trạng thái\nphiếu thuê])
        GHPT([Gia hạn\nphiếu thuê])
        XPT([Xóa phiếu thuê])

        TCHD([Tra cứu\nhóa đơn])
        TMHD([Thêm mới\nhóa đơn])
        PAKN([Phản ánh\nkhiếu nại])

        %% Các luồng Include (Tất cả đều yêu cầu đăng nhập)
        TCKH -. "<<include>>" .-> DN
        TMKH -. "<<include>>" .-> DN
        TCSP -. "<<include>>" .-> DN
        TCPT -. "<<include>>" .-> DN
        TMPT -. "<<include>>" .-> DN
        TCHD -. "<<include>>" .-> DN
        TMHD -. "<<include>>" .-> DN
        DMK -. "<<include>>" .-> DN
        DX -. "<<include>>" .-> DN

        %% Các luồng Extend (Chức năng mở rộng)
        CNKH -. "<<extend>>" .-> TCKH
        CNTSP -. "<<extend>>" .-> TCSP
        CNPT -. "<<extend>>" .-> TCPT
        GHPT -. "<<extend>>" .-> TCPT
        XPT -. "<<extend>>" .-> TCPT
        PAKN -. "<<extend>>" .-> TCHD
    end

    %% Tương tác của Actor
    Actor --> DN

```
## Use Case: Nhân viên Thủ kho
```mermaid
flowchart LR
    Actor((Nhân viên\nthủ kho))

    subgraph Phần mềm quản lý cửa hàng cho thuê cổ phục
        direction TB
        DN([Đăng nhập])
        DX([Đăng xuất])
        DMK([Thay đổi mật khẩu])

        TMSP([Thêm mới sản phẩm])
        TCSP([Tra cứu sản phẩm])
        XSP([Xóa sản phẩm])
        
        CNTTSP([Cập nhật trạng thái\ncủa sản phẩm])
        CNTRSP([Cập nhật tình trạng\ncủa sản phẩm])
        PATRSP([Phản ánh tình trạng\ncủa sản phẩm])

        %% Includes
        TMSP -. "<<include>>" .-> DN
        TCSP -. "<<include>>" .-> DN
        DMK -. "<<include>>" .-> DN
        DX -. "<<include>>" .-> DN

        %% Extends
        XSP -. "<<extend>>" .-> TCSP
        CNTTSP -. "<<extend>>" .-> TCSP
        CNTRSP -. "<<extend>>" .-> TCSP
        PATRSP -. "<<extend>>" .-> TCSP
    end

    Actor --> DN

```

## Use Case: Quản lý cửa hàng
```mermaid
flowchart LR
    Actor((Quản lý\ncửa hàng))

    subgraph Phần mềm quản lý cửa hàng cho thuê cổ phục
        direction TB
        DN([Đăng nhập])
        DX([Đăng xuất])
        DMK([Thay đổi mật khẩu])
        XTK([Xem thống kê\ndoanh thu])

        TCKH([Tra cứu thông tin\nkhách hàng])
        TMKH([Thêm mới\nkhách hàng])
        CNKH([Cập nhật thông tin\nkhách hàng])
        XKH([Xóa thông tin\nkhách hàng])
        XLST([Xem lịch sử thuê\ncủa khách hàng])

        TCSP([Tra cứu thông tin\nsản phẩm])
        TMSP([Thêm mới\nsản phẩm])
        PATRSP([Phản ánh tình trạng\ncủa sản phẩm])
        CNTRSP([Cập nhật trình trạng\nsản phẩm])
        CNTTSP([Cập nhật trạng thái\nsản phẩm])
        CNTTSP_2([Cập nhật thông tin\nsản phẩm])
        XSP([Xóa thông tin\nsản phẩm])

        TCPT([Tra cứu\nphiếu thuê])
        TMPT([Tạo mới\nphiếu thuê])
        CNPT([Cập nhật trạng thái\nphiếu thuê])
        GHPT([Gia hạn\nphiếu thuê])
        XPT([Xóa phiếu thuê])

        TCNV([Tra cứu thông tin\nnhân viên])
        TMNV([Thêm mới\nnhân viên])
        DLMK([Đặt lại mật khẩu])
        CNNV([Cập nhật thông tin\nnhân viên])
        XNV([Xóa thông tin\nnhân viên])
        XLSTT([Xem lịch sử thao tác\ncủa nhân viên])

        %% Includes
        TCKH -. "<<include>>" .-> DN
        TMKH -. "<<include>>" .-> DN
        TCSP -. "<<include>>" .-> DN
        TMSP -. "<<include>>" .-> DN
        TCPT -. "<<include>>" .-> DN
        TMPT -. "<<include>>" .-> DN
        TCNV -. "<<include>>" .-> DN
        TMNV -. "<<include>>" .-> DN
        XTK -. "<<include>>" .-> DN
        DMK -. "<<include>>" .-> DN
        DX -. "<<include>>" .-> DN

        %% Extends
        CNKH -. "<<extend>>" .-> TCKH
        XKH -. "<<extend>>" .-> TCKH
        XLST -. "<<extend>>" .-> TCKH

        PATRSP -. "<<extend>>" .-> TCSP
        CNTRSP -. "<<extend>>" .-> TCSP
        CNTTSP -. "<<extend>>" .-> TCSP
        CNTTSP_2 -. "<<extend>>" .-> TCSP
        XSP -. "<<extend>>" .-> TCSP

        CNPT -. "<<extend>>" .-> TCPT
        GHPT -. "<<extend>>" .-> TCPT
        XPT -. "<<extend>>" .-> TCPT

        DLMK -. "<<extend>>" .-> TCNV
        CNNV -. "<<extend>>" .-> TCNV
        XNV -. "<<extend>>" .-> TCNV
        XLSTT -. "<<extend>>" .-> TCNV
    end

    Actor --> DN
```

