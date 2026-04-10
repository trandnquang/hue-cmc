-- CreateEnum
CREATE TYPE "CostumeStatus" AS ENUM ('SAN_SANG', 'DANG_CHO_THUE', 'DANG_GIAT', 'DANG_SUA', 'HU_HONG');

-- CreateEnum
CREATE TYPE "RentalStatus" AS ENUM ('DANG_THUE', 'DA_TRA_DU', 'QUA_HAN', 'HUY_BO');

-- CreateEnum
CREATE TYPE "DepositType" AS ENUM ('TIEN_MAT', 'CHUYEN_KHOAN');

-- CreateEnum
CREATE TYPE "DepositStatus" AS ENUM ('CHUA_HOAN_TRA', 'DA_HOAN_TRA');

-- CreateEnum
CREATE TYPE "MaintenanceStatus" AS ENUM ('CHUA_XU_LY', 'DANG_SUA_CHUA', 'HOAN_TAT', 'KHONG_THE_SUA');

-- CreateTable
CREATE TABLE "roles" (
    "id_vai_tro" SERIAL NOT NULL,
    "ten_vai_tro" VARCHAR(50) NOT NULL,
    "mo_ta" VARCHAR(255),
    "quyen" TEXT[],

    CONSTRAINT "roles_pkey" PRIMARY KEY ("id_vai_tro")
);

-- CreateTable
CREATE TABLE "users" (
    "id_nguoi_dung" TEXT NOT NULL,
    "ten_dang_nhap" VARCHAR(50) NOT NULL,
    "mat_khau_hash" TEXT NOT NULL,
    "email" TEXT,
    "id_vai_tro" INTEGER NOT NULL,
    "kich_hoat" BOOLEAN NOT NULL DEFAULT true,
    "thoi_gian_tao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id_nguoi_dung")
);

-- CreateTable
CREATE TABLE "pricing_configs" (
    "id_cau_hinh" SERIAL NOT NULL,
    "gia_thue_co_ban" DECIMAL(12,2) NOT NULL,
    "phi_phat_qua_han_moi_ngay" DECIMAL(12,2) NOT NULL,
    "phi_hu_hong_toi_da_percent" DECIMAL(5,2) NOT NULL,
    "ti_le_de_so_coc_percent" DECIMAL(5,2) NOT NULL,
    "thoi_gian_cap_nhat" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "id_nguoi_dung_cap_nhat" TEXT NOT NULL,

    CONSTRAINT "pricing_configs_pkey" PRIMARY KEY ("id_cau_hinh")
);

-- CreateTable
CREATE TABLE "costume_categories" (
    "id_loai_trang_phuc" SERIAL NOT NULL,
    "ten_loai" VARCHAR(100) NOT NULL,

    CONSTRAINT "costume_categories_pkey" PRIMARY KEY ("id_loai_trang_phuc")
);

-- CreateTable
CREATE TABLE "costume_designs" (
    "id_mau_trang_phuc" SERIAL NOT NULL,
    "id_loai_trang_phuc" INTEGER NOT NULL,
    "ten_mau" VARCHAR(100) NOT NULL,
    "duong_dan_hinh_anh_mau" TEXT,
    "gia_thue_co_ban_default" DECIMAL(12,2) NOT NULL,
    "phi_phat_qua_han_default" DECIMAL(12,2) NOT NULL,

    CONSTRAINT "costume_designs_pkey" PRIMARY KEY ("id_mau_trang_phuc")
);

-- CreateTable
CREATE TABLE "costume_units" (
    "id_trang_phuc" TEXT NOT NULL,
    "id_mau_trang_phuc" INTEGER NOT NULL,
    "mau_sac" VARCHAR(50),
    "kich_co" VARCHAR(10),
    "trang_thai_hien_tai" "CostumeStatus" NOT NULL DEFAULT 'SAN_SANG',
    "duong_dan_hinh_anh_trang_phuc" TEXT,
    "id_nguoi_dung_cap_nhat_trang_thai" TEXT,

    CONSTRAINT "costume_units_pkey" PRIMARY KEY ("id_trang_phuc")
);

-- CreateTable
CREATE TABLE "accessories" (
    "id_phuc_kien" SERIAL NOT NULL,
    "ten_phuc_kien" VARCHAR(100) NOT NULL,
    "tri_gia_co_ban" DECIMAL(12,2) NOT NULL,
    "kich_hoat" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "accessories_pkey" PRIMARY KEY ("id_phuc_kien")
);

-- CreateTable
CREATE TABLE "accessory_inventories" (
    "id_ton_kho" SERIAL NOT NULL,
    "id_phuc_kien" INTEGER NOT NULL,
    "so_luong_hien_co" INTEGER NOT NULL DEFAULT 0,
    "so_luong_hong" INTEGER NOT NULL DEFAULT 0,
    "so_luong_mat" INTEGER NOT NULL DEFAULT 0,
    "id_nguoi_dung_cap_nhat" TEXT NOT NULL,

    CONSTRAINT "accessory_inventories_pkey" PRIMARY KEY ("id_ton_kho")
);

-- CreateTable
CREATE TABLE "customers" (
    "id_khach_hang" SERIAL NOT NULL,
    "ho_ten" VARCHAR(100) NOT NULL,
    "so_dien_thoai" VARCHAR(10) NOT NULL,
    "dia_chi" VARCHAR(255),

    CONSTRAINT "customers_pkey" PRIMARY KEY ("id_khach_hang")
);

-- CreateTable
CREATE TABLE "rental_orders" (
    "id_phieu_thue" TEXT NOT NULL,
    "id_khach_hang" INTEGER NOT NULL,
    "id_nguoi_dung_cho_thue" TEXT NOT NULL,
    "thoi_gian_cho_thue" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "gio_hen_tra_du_kien" TIMESTAMP(3) NOT NULL,
    "thoi_gian_tra_thuc_te" TIMESTAMP(3),
    "so_tien_coc" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "id_nguoi_dung_nhan_lai" TEXT,
    "phi_phat_qua_han" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "phi_hu_hong_trang_phuc" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "tong_tien_thue" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "tien_tra_lai" DECIMAL(12,2),
    "trang_thai_phieu" "RentalStatus" NOT NULL DEFAULT 'DANG_THUE',
    "ghi_chu" TEXT,

    CONSTRAINT "rental_orders_pkey" PRIMARY KEY ("id_phieu_thue")
);

-- CreateTable
CREATE TABLE "rental_order_items" (
    "id_chi_tiet" SERIAL NOT NULL,
    "id_phieu_thue" TEXT NOT NULL,
    "id_trang_phuc" TEXT NOT NULL,
    "trang_thai_truoc_cho_thue" VARCHAR(50),
    "trang_thai_sau_khach_tra" VARCHAR(50),
    "gia_thue_check_out" DECIMAL(12,2) NOT NULL,
    "phi_den_bu_hu_hong" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "ghi_chu_chi_tiet" TEXT,

    CONSTRAINT "rental_order_items_pkey" PRIMARY KEY ("id_chi_tiet")
);

-- CreateTable
CREATE TABLE "rental_accessory_items" (
    "id_chi_tiet_pk" SERIAL NOT NULL,
    "id_phieu_thue" TEXT NOT NULL,
    "id_phuc_kien" INTEGER NOT NULL,
    "so_luong_yeu_cau" INTEGER NOT NULL,
    "so_luong_tra_ve" INTEGER NOT NULL DEFAULT 0,
    "tri_gia_moi_cai" DECIMAL(12,2) NOT NULL,
    "trang_thai_phuc_kien" VARCHAR(50),

    CONSTRAINT "rental_accessory_items_pkey" PRIMARY KEY ("id_chi_tiet_pk")
);

-- CreateTable
CREATE TABLE "digital_deposits" (
    "id_thong_tin_coc" SERIAL NOT NULL,
    "id_phieu_thue" TEXT NOT NULL,
    "loai_coc" "DepositType" NOT NULL,
    "so_cccd" VARCHAR(12) NOT NULL,
    "ho_ten_tren_cccd" VARCHAR(100) NOT NULL,
    "so_tien_coc" DECIMAL(12,2) NOT NULL,
    "ngay_nhan_coc" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ngay_hoan_tra" TIMESTAMP(3),
    "trang_thai_coc" "DepositStatus" NOT NULL DEFAULT 'CHUA_HOAN_TRA',
    "id_nguoi_dung_nhan_coc" TEXT NOT NULL,
    "id_nguoi_dung_hoan_tra" TEXT,
    "ghi_chu" TEXT,

    CONSTRAINT "digital_deposits_pkey" PRIMARY KEY ("id_thong_tin_coc")
);

-- CreateTable
CREATE TABLE "maintenance_logs" (
    "id_lich_su_bao_tri" SERIAL NOT NULL,
    "id_trang_phuc" TEXT NOT NULL,
    "ngay_bao_tri" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "loai_loi" VARCHAR(100) NOT NULL,
    "chi_phi_bao_tri" DECIMAL(12,2),
    "trang_thai_sua_chua" "MaintenanceStatus" NOT NULL DEFAULT 'CHUA_XU_LY',
    "id_nguoi_dung_ghi_nhan" TEXT NOT NULL,
    "id_nguoi_dung_sua_chua" TEXT,
    "mo_ta_chi_tiet" TEXT,
    "du_kien_hoan_tat" TIMESTAMP(3),
    "ngay_hoan_tat_thuc_te" TIMESTAMP(3),

    CONSTRAINT "maintenance_logs_pkey" PRIMARY KEY ("id_lich_su_bao_tri")
);

-- CreateIndex
CREATE UNIQUE INDEX "roles_ten_vai_tro_key" ON "roles"("ten_vai_tro");

-- CreateIndex
CREATE UNIQUE INDEX "users_ten_dang_nhap_key" ON "users"("ten_dang_nhap");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "costume_categories_ten_loai_key" ON "costume_categories"("ten_loai");

-- CreateIndex
CREATE UNIQUE INDEX "costume_designs_id_loai_trang_phuc_ten_mau_key" ON "costume_designs"("id_loai_trang_phuc", "ten_mau");

-- CreateIndex
CREATE UNIQUE INDEX "accessories_ten_phuc_kien_key" ON "accessories"("ten_phuc_kien");

-- CreateIndex
CREATE UNIQUE INDEX "accessory_inventories_id_phuc_kien_key" ON "accessory_inventories"("id_phuc_kien");

-- CreateIndex
CREATE UNIQUE INDEX "customers_so_dien_thoai_key" ON "customers"("so_dien_thoai");

-- CreateIndex
CREATE UNIQUE INDEX "digital_deposits_id_phieu_thue_key" ON "digital_deposits"("id_phieu_thue");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_id_vai_tro_fkey" FOREIGN KEY ("id_vai_tro") REFERENCES "roles"("id_vai_tro") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pricing_configs" ADD CONSTRAINT "pricing_configs_id_nguoi_dung_cap_nhat_fkey" FOREIGN KEY ("id_nguoi_dung_cap_nhat") REFERENCES "users"("id_nguoi_dung") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "costume_designs" ADD CONSTRAINT "costume_designs_id_loai_trang_phuc_fkey" FOREIGN KEY ("id_loai_trang_phuc") REFERENCES "costume_categories"("id_loai_trang_phuc") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "costume_units" ADD CONSTRAINT "costume_units_id_mau_trang_phuc_fkey" FOREIGN KEY ("id_mau_trang_phuc") REFERENCES "costume_designs"("id_mau_trang_phuc") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "costume_units" ADD CONSTRAINT "costume_units_id_nguoi_dung_cap_nhat_trang_thai_fkey" FOREIGN KEY ("id_nguoi_dung_cap_nhat_trang_thai") REFERENCES "users"("id_nguoi_dung") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accessory_inventories" ADD CONSTRAINT "accessory_inventories_id_phuc_kien_fkey" FOREIGN KEY ("id_phuc_kien") REFERENCES "accessories"("id_phuc_kien") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accessory_inventories" ADD CONSTRAINT "accessory_inventories_id_nguoi_dung_cap_nhat_fkey" FOREIGN KEY ("id_nguoi_dung_cap_nhat") REFERENCES "users"("id_nguoi_dung") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rental_orders" ADD CONSTRAINT "rental_orders_id_khach_hang_fkey" FOREIGN KEY ("id_khach_hang") REFERENCES "customers"("id_khach_hang") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rental_orders" ADD CONSTRAINT "rental_orders_id_nguoi_dung_cho_thue_fkey" FOREIGN KEY ("id_nguoi_dung_cho_thue") REFERENCES "users"("id_nguoi_dung") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rental_orders" ADD CONSTRAINT "rental_orders_id_nguoi_dung_nhan_lai_fkey" FOREIGN KEY ("id_nguoi_dung_nhan_lai") REFERENCES "users"("id_nguoi_dung") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rental_order_items" ADD CONSTRAINT "rental_order_items_id_phieu_thue_fkey" FOREIGN KEY ("id_phieu_thue") REFERENCES "rental_orders"("id_phieu_thue") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rental_order_items" ADD CONSTRAINT "rental_order_items_id_trang_phuc_fkey" FOREIGN KEY ("id_trang_phuc") REFERENCES "costume_units"("id_trang_phuc") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rental_accessory_items" ADD CONSTRAINT "rental_accessory_items_id_phieu_thue_fkey" FOREIGN KEY ("id_phieu_thue") REFERENCES "rental_orders"("id_phieu_thue") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rental_accessory_items" ADD CONSTRAINT "rental_accessory_items_id_phuc_kien_fkey" FOREIGN KEY ("id_phuc_kien") REFERENCES "accessories"("id_phuc_kien") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "digital_deposits" ADD CONSTRAINT "digital_deposits_id_phieu_thue_fkey" FOREIGN KEY ("id_phieu_thue") REFERENCES "rental_orders"("id_phieu_thue") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "digital_deposits" ADD CONSTRAINT "digital_deposits_id_nguoi_dung_nhan_coc_fkey" FOREIGN KEY ("id_nguoi_dung_nhan_coc") REFERENCES "users"("id_nguoi_dung") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "digital_deposits" ADD CONSTRAINT "digital_deposits_id_nguoi_dung_hoan_tra_fkey" FOREIGN KEY ("id_nguoi_dung_hoan_tra") REFERENCES "users"("id_nguoi_dung") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "maintenance_logs" ADD CONSTRAINT "maintenance_logs_id_trang_phuc_fkey" FOREIGN KEY ("id_trang_phuc") REFERENCES "costume_units"("id_trang_phuc") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "maintenance_logs" ADD CONSTRAINT "maintenance_logs_id_nguoi_dung_ghi_nhan_fkey" FOREIGN KEY ("id_nguoi_dung_ghi_nhan") REFERENCES "users"("id_nguoi_dung") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "maintenance_logs" ADD CONSTRAINT "maintenance_logs_id_nguoi_dung_sua_chua_fkey" FOREIGN KEY ("id_nguoi_dung_sua_chua") REFERENCES "users"("id_nguoi_dung") ON DELETE SET NULL ON UPDATE CASCADE;
