import "dotenv/config";
import { PrismaClient, CostumeStatus, RentalStatus, DepositType, DepositStatus } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import bcrypt from "bcryptjs";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Bắt đầu seed dữ liệu...\n");

  // ============================================================
  // 1. VAI TRÒ (Roles)
  // ============================================================
  console.log("1/9 — Tạo vai trò...");
  const roleManager = await prisma.role.upsert({
    where: { name: "ROLE_MANAGER" },
    update: {},
    create: {
      name: "ROLE_MANAGER",
      description: "Quản lý cửa hàng — toàn quyền",
      permissions: [
        "DASHBOARD", "CRUD_CATEGORY", "CRUD_DESIGN", "CRUD_UNIT",
        "VIEW_INVENTORY", "UPDATE_STATUS", "CRUD_CUSTOMER",
        "VIEW_RENTAL", "CONFIG_PRICING", "VIEW_REPORT",
        "MANAGE_ACCOUNTS", "VIEW_AUDIT_LOG", "VIEW_OVERDUE",
      ],
    },
  });

  const roleReceptionist = await prisma.role.upsert({
    where: { name: "ROLE_RECEPTIONIST" },
    update: {},
    create: {
      name: "ROLE_RECEPTIONIST",
      description: "Nhân viên lễ tân — tạo phiếu thuê, trả đồ",
      permissions: [
        "VIEW_INVENTORY", "CRUD_CUSTOMER", "CREATE_RENTAL",
        "VIEW_RENTAL", "RETURN_RENTAL", "VIEW_OVERDUE",
      ],
    },
  });

  const roleWarehouse = await prisma.role.upsert({
    where: { name: "ROLE_WAREHOUSE" },
    update: {},
    create: {
      name: "ROLE_WAREHOUSE",
      description: "Nhân viên thủ kho — cập nhật trạng thái, bảo trì",
      permissions: [
        "VIEW_INVENTORY", "UPDATE_STATUS", "CRUD_MAINTENANCE",
        "VIEW_MAINTENANCE_REPORT",
      ],
    },
  });

  // ============================================================
  // 2. NGƯỜI DÙNG (Users)
  // ============================================================
  console.log("2/9 — Tạo tài khoản nhân viên...");
  const passwordHash = await bcrypt.hash("password123", 10);

  const admin = await prisma.user.upsert({
    where: { id: "ND-001" },
    update: {},
    create: {
      id: "ND-001",
      username: "admin",
      passwordHash,
      email: "admin@cophuchue.vn",
      roleId: roleManager.id,
    },
  });

  const letan1 = await prisma.user.upsert({
    where: { id: "ND-002" },
    update: {},
    create: {
      id: "ND-002",
      username: "letan01",
      passwordHash,
      email: "letan01@cophuchue.vn",
      roleId: roleReceptionist.id,
    },
  });

  const letan2 = await prisma.user.upsert({
    where: { id: "ND-003" },
    update: {},
    create: {
      id: "ND-003",
      username: "letan02",
      passwordHash,
      email: "letan02@cophuchue.vn",
      roleId: roleReceptionist.id,
    },
  });

  const thukho = await prisma.user.upsert({
    where: { id: "ND-004" },
    update: {},
    create: {
      id: "ND-004",
      username: "thukho01",
      passwordHash,
      email: "thukho01@cophuchue.vn",
      roleId: roleWarehouse.id,
    },
  });

  // ============================================================
  // 3. CẤU HÌNH GIÁ (Pricing Config — append-only)
  // ============================================================
  console.log("3/9 — Tạo cấu hình giá...");
  await prisma.pricingConfig.create({
    data: {
      baseRentalPrice: 200000,
      lateFeePerDay: 50000,
      maxDamagePercent: 80,
      depositPercent: 30,
      updatedByUserId: admin.id,
    },
  });

  // ============================================================
  // 4. LOẠI TRANG PHỤC (Categories)
  // ============================================================
  console.log("4/9 — Tạo danh mục trang phục...");
  const categories = await Promise.all([
    prisma.costumeCategory.upsert({ where: { name: "Nhật Bình" }, update: {}, create: { name: "Nhật Bình" } }),
    prisma.costumeCategory.upsert({ where: { name: "Áo Tấc" }, update: {}, create: { name: "Áo Tấc" } }),
    prisma.costumeCategory.upsert({ where: { name: "Áo Dài Ngũ Thân" }, update: {}, create: { name: "Áo Dài Ngũ Thân" } }),
    prisma.costumeCategory.upsert({ where: { name: "Áo Giao Lĩnh" }, update: {}, create: { name: "Áo Giao Lĩnh" } }),
  ]);

  // ============================================================
  // 5. MẪU TRANG PHỤC (Designs) — 2 mẫu/loại
  // ============================================================
  console.log("5/9 — Tạo mẫu trang phục...");
  const designs = await Promise.all([
    // Nhật Bình
    prisma.costumeDesign.create({
      data: { categoryId: categories[0].id, name: "Nhật Bình Hoa Sen", baseRentalPrice: 350000, lateFeePerDay: 70000, imageUrl: "/images/nhat-binh-hoa-sen.jpg" },
    }),
    prisma.costumeDesign.create({
      data: { categoryId: categories[0].id, name: "Nhật Bình Vân Mây", baseRentalPrice: 400000, lateFeePerDay: 80000, imageUrl: "/images/nhat-binh-van-may.jpg" },
    }),
    // Áo Tấc
    prisma.costumeDesign.create({
      data: { categoryId: categories[1].id, name: "Áo Tấc Cổ Điển", baseRentalPrice: 250000, lateFeePerDay: 50000, imageUrl: "/images/ao-tac-co-dien.jpg" },
    }),
    prisma.costumeDesign.create({
      data: { categoryId: categories[1].id, name: "Áo Tấc Thêu Phượng", baseRentalPrice: 300000, lateFeePerDay: 60000, imageUrl: "/images/ao-tac-theu-phuong.jpg" },
    }),
    // Áo Dài Ngũ Thân
    prisma.costumeDesign.create({
      data: { categoryId: categories[2].id, name: "Ngũ Thân Truyền Thống", baseRentalPrice: 450000, lateFeePerDay: 90000, imageUrl: "/images/ngu-than-truyen-thong.jpg" },
    }),
    prisma.costumeDesign.create({
      data: { categoryId: categories[2].id, name: "Ngũ Thân Hoàng Gia", baseRentalPrice: 500000, lateFeePerDay: 100000, imageUrl: "/images/ngu-than-hoang-gia.jpg" },
    }),
    // Áo Giao Lĩnh
    prisma.costumeDesign.create({
      data: { categoryId: categories[3].id, name: "Giao Lĩnh Đơn Giản", baseRentalPrice: 200000, lateFeePerDay: 40000, imageUrl: "/images/giao-linh-don-gian.jpg" },
    }),
    prisma.costumeDesign.create({
      data: { categoryId: categories[3].id, name: "Giao Lĩnh Thêu Hoa", baseRentalPrice: 280000, lateFeePerDay: 56000, imageUrl: "/images/giao-linh-theu-hoa.jpg" },
    }),
  ]);

  // ============================================================
  // 6. ĐƠN VỊ TRANG PHỤC (Costume Units — 32 units)
  // ============================================================
  console.log("6/9 — Tạo đơn vị trang phục (Unique ID)...");
  const sizes = ["S", "M", "L", "XL"];
  const colors = ["Đỏ", "Xanh", "Vàng", "Trắng"];
  const statuses: CostumeStatus[] = [
    CostumeStatus.SAN_SANG, CostumeStatus.SAN_SANG, CostumeStatus.SAN_SANG,
    CostumeStatus.DANG_CHO_THUE,
  ];

  let unitCounter = 1;
  for (const design of designs) {
    for (let i = 0; i < 4; i++) {
      const unitId = `TP-${String(unitCounter).padStart(4, "0")}`;
      await prisma.costumeUnit.create({
        data: {
          id: unitId,
          designId: design.id,
          color: colors[i % colors.length],
          size: sizes[i % sizes.length],
          status: statuses[i % statuses.length],
          statusUpdatedByUserId: admin.id,
        },
      });
      unitCounter++;
    }
  }

  // Thêm vài unit với trạng thái khác để dashboard có dữ liệu đa dạng
  await prisma.costumeUnit.update({ where: { id: "TP-0005" }, data: { status: CostumeStatus.DANG_GIAT } });
  await prisma.costumeUnit.update({ where: { id: "TP-0009" }, data: { status: CostumeStatus.DANG_SUA } });
  await prisma.costumeUnit.update({ where: { id: "TP-0013" }, data: { status: CostumeStatus.HU_HONG } });

  // ============================================================
  // 7. PHỤ KIỆN & TỒN KHO (Accessories + Inventory)
  // ============================================================
  console.log("7/9 — Tạo phụ kiện & tồn kho...");
  const accessories = await Promise.all([
    prisma.accessory.create({ data: { name: "Mấn (Khăn vấn)", baseValue: 80000 } }),
    prisma.accessory.create({ data: { name: "Quạt giấy", baseValue: 50000 } }),
    prisma.accessory.create({ data: { name: "Kiềng cổ", baseValue: 120000 } }),
    prisma.accessory.create({ data: { name: "Trâm cài tóc", baseValue: 60000 } }),
    prisma.accessory.create({ data: { name: "Ngọc bội", baseValue: 150000 } }),
    prisma.accessory.create({ data: { name: "Guốc mộc", baseValue: 100000 } }),
  ]);

  for (const acc of accessories) {
    await prisma.accessoryInventory.create({
      data: {
        accessoryId: acc.id,
        quantityOnHand: 10 + Math.floor(Math.random() * 10),
        quantityDamaged: Math.floor(Math.random() * 3),
        quantityLost: Math.floor(Math.random() * 2),
        updatedByUserId: thukho.id,
      },
    });
  }

  // ============================================================
  // 8. KHÁCH HÀNG (Customers)
  // ============================================================
  console.log("8/9 — Tạo khách hàng mẫu...");
  const customers = await Promise.all([
    prisma.customer.create({ data: { name: "Nguyễn Thị Mai Hương", phone: "0901234567", address: "12 Trần Hưng Đạo, Huế" } }),
    prisma.customer.create({ data: { name: "Trần Văn Bảo", phone: "0912345678", address: "45 Lê Lợi, Huế" } }),
    prisma.customer.create({ data: { name: "Lê Thị Thanh Tâm", phone: "0923456789", address: "78 Nguyễn Huệ, TP.HCM" } }),
    prisma.customer.create({ data: { name: "Phạm Quốc Anh", phone: "0934567890", address: "23 Bạch Đằng, Đà Nẵng" } }),
    prisma.customer.create({ data: { name: "Võ Thị Kim Ngân", phone: "0945678901", address: "56 Phan Bội Châu, Huế" } }),
  ]);

  // ============================================================
  // 9. PHIẾU THUÊ MẪU (Rental Orders — 8 phiếu đa dạng trạng thái)
  // ============================================================
  console.log("9/9 — Tạo phiếu thuê mẫu...");
  const now = new Date();
  const daysAgo = (d: number) => new Date(now.getTime() - d * 24 * 60 * 60 * 1000);
  const hoursLater = (h: number, from: Date = now) => new Date(from.getTime() + h * 60 * 60 * 1000);

  // PT-0001: Đã trả đủ (3 ngày trước)
  const pt1 = await prisma.rentalOrder.create({
    data: {
      id: "PT-0001",
      customerId: customers[0].id,
      createdByUserId: letan1.id,
      rentalTime: daysAgo(3),
      expectedReturn: hoursLater(6, daysAgo(3)),
      actualReturn: hoursLater(5, daysAgo(3)),
      depositAmount: 105000,
      returnedByUserId: letan1.id,
      totalRentalFee: 350000,
      status: RentalStatus.DA_TRA_DU,
      costumeItems: {
        create: [
          { costumeUnitId: "TP-0001", rentalPriceSnapshot: 350000, conditionBefore: "Tốt", conditionAfter: "Tốt" },
        ],
      },
      accessoryItems: {
        create: [
          { accessoryId: accessories[0].id, quantityIssued: 1, quantityReturned: 1, unitValueSnapshot: 80000 },
          { accessoryId: accessories[1].id, quantityIssued: 1, quantityReturned: 1, unitValueSnapshot: 50000 },
        ],
      },
      deposit: {
        create: {
          depositType: DepositType.TIEN_MAT,
          cccdNumber: "079201012345",
          cccdName: "NGUYEN THI MAI HUONG",
          depositAmount: 105000,
          receivedByUserId: letan1.id,
          returnedByUserId: letan1.id,
          returnedAt: hoursLater(5, daysAgo(3)),
          status: DepositStatus.DA_HOAN_TRA,
        },
      },
    },
  });

  // PT-0002: Đã trả đủ (2 ngày trước, có phí trễ)
  await prisma.rentalOrder.create({
    data: {
      id: "PT-0002",
      customerId: customers[1].id,
      createdByUserId: letan2.id,
      rentalTime: daysAgo(4),
      expectedReturn: hoursLater(8, daysAgo(4)),
      actualReturn: daysAgo(2),
      depositAmount: 75000,
      returnedByUserId: letan1.id,
      lateFee: 50000,
      totalRentalFee: 250000,
      status: RentalStatus.DA_TRA_DU,
      costumeItems: {
        create: [
          { costumeUnitId: "TP-0003", rentalPriceSnapshot: 250000, conditionBefore: "Tốt", conditionAfter: "Tốt" },
        ],
      },
      deposit: {
        create: {
          depositType: DepositType.CHUYEN_KHOAN,
          cccdNumber: "079202023456",
          cccdName: "TRAN VAN BAO",
          depositAmount: 75000,
          receivedByUserId: letan2.id,
          returnedByUserId: letan1.id,
          returnedAt: daysAgo(2),
          status: DepositStatus.DA_HOAN_TRA,
        },
      },
    },
  });

  // PT-0003: Đang thuê (hôm nay)
  await prisma.rentalOrder.create({
    data: {
      id: "PT-0003",
      customerId: customers[2].id,
      createdByUserId: letan1.id,
      rentalTime: hoursLater(-2),
      expectedReturn: hoursLater(4),
      depositAmount: 135000,
      totalRentalFee: 450000,
      status: RentalStatus.DANG_THUE,
      costumeItems: {
        create: [
          { costumeUnitId: "TP-0004", rentalPriceSnapshot: 450000, conditionBefore: "Tốt" },
        ],
      },
      accessoryItems: {
        create: [
          { accessoryId: accessories[2].id, quantityIssued: 1, quantityReturned: 0, unitValueSnapshot: 120000 },
        ],
      },
      deposit: {
        create: {
          depositType: DepositType.TIEN_MAT,
          cccdNumber: "079203034567",
          cccdName: "LE THI THANH TAM",
          depositAmount: 135000,
          receivedByUserId: letan1.id,
        },
      },
    },
  });

  // PT-0004: Đang thuê (hôm qua — sắp đến hạn)
  await prisma.rentalOrder.create({
    data: {
      id: "PT-0004",
      customerId: customers[3].id,
      createdByUserId: letan2.id,
      rentalTime: daysAgo(1),
      expectedReturn: hoursLater(2),
      depositAmount: 120000,
      totalRentalFee: 400000,
      status: RentalStatus.DANG_THUE,
      costumeItems: {
        create: [
          { costumeUnitId: "TP-0008", rentalPriceSnapshot: 400000, conditionBefore: "Tốt" },
        ],
      },
      deposit: {
        create: {
          depositType: DepositType.CHUYEN_KHOAN,
          cccdNumber: "079204045678",
          cccdName: "PHAM QUOC ANH",
          depositAmount: 120000,
          receivedByUserId: letan2.id,
        },
      },
    },
  });

  // PT-0005: Quá hạn (2 ngày trước, chưa trả)
  await prisma.rentalOrder.create({
    data: {
      id: "PT-0005",
      customerId: customers[4].id,
      createdByUserId: letan1.id,
      rentalTime: daysAgo(3),
      expectedReturn: daysAgo(2),
      depositAmount: 90000,
      lateFee: 100000,
      totalRentalFee: 300000,
      status: RentalStatus.QUA_HAN,
      costumeItems: {
        create: [
          { costumeUnitId: "TP-0012", rentalPriceSnapshot: 300000, conditionBefore: "Tốt" },
        ],
      },
      deposit: {
        create: {
          depositType: DepositType.TIEN_MAT,
          cccdNumber: "079205056789",
          cccdName: "VO THI KIM NGAN",
          depositAmount: 90000,
          receivedByUserId: letan1.id,
        },
      },
    },
  });

  // PT-0006: Đã trả (hôm qua, có hư hỏng)
  await prisma.rentalOrder.create({
    data: {
      id: "PT-0006",
      customerId: customers[0].id,
      createdByUserId: letan2.id,
      rentalTime: daysAgo(2),
      expectedReturn: hoursLater(8, daysAgo(2)),
      actualReturn: daysAgo(1),
      depositAmount: 150000,
      returnedByUserId: letan2.id,
      damageFee: 80000,
      totalRentalFee: 500000,
      status: RentalStatus.DA_TRA_DU,
      costumeItems: {
        create: [
          { costumeUnitId: "TP-0002", rentalPriceSnapshot: 500000, conditionBefore: "Tốt", conditionAfter: "Rách nhẹ", damageFee: 80000 },
        ],
      },
      deposit: {
        create: {
          depositType: DepositType.TIEN_MAT,
          cccdNumber: "079201012345",
          cccdName: "NGUYEN THI MAI HUONG",
          depositAmount: 150000,
          receivedByUserId: letan2.id,
          returnedByUserId: letan2.id,
          returnedAt: daysAgo(1),
          status: DepositStatus.DA_HOAN_TRA,
        },
      },
    },
  });

  // PT-0007: Hủy bỏ
  await prisma.rentalOrder.create({
    data: {
      id: "PT-0007",
      customerId: customers[1].id,
      createdByUserId: letan1.id,
      rentalTime: daysAgo(5),
      expectedReturn: hoursLater(6, daysAgo(5)),
      depositAmount: 60000,
      totalRentalFee: 200000,
      status: RentalStatus.HUY_BO,
      notes: "Khách hủy do thay đổi lịch trình",
      costumeItems: {
        create: [
          { costumeUnitId: "TP-0007", rentalPriceSnapshot: 200000, conditionBefore: "Tốt" },
        ],
      },
      deposit: {
        create: {
          depositType: DepositType.TIEN_MAT,
          cccdNumber: "079202023456",
          cccdName: "TRAN VAN BAO",
          depositAmount: 60000,
          receivedByUserId: letan1.id,
          returnedByUserId: letan1.id,
          returnedAt: daysAgo(5),
          status: DepositStatus.DA_HOAN_TRA,
        },
      },
    },
  });

  // PT-0008: Đang thuê (hôm nay, nhiều trang phục)
  await prisma.rentalOrder.create({
    data: {
      id: "PT-0008",
      customerId: customers[2].id,
      createdByUserId: letan1.id,
      rentalTime: hoursLater(-1),
      expectedReturn: hoursLater(5),
      depositAmount: 195000,
      totalRentalFee: 650000,
      status: RentalStatus.DANG_THUE,
      costumeItems: {
        create: [
          { costumeUnitId: "TP-0016", rentalPriceSnapshot: 350000, conditionBefore: "Tốt" },
          { costumeUnitId: "TP-0020", rentalPriceSnapshot: 300000, conditionBefore: "Tốt" },
        ],
      },
      accessoryItems: {
        create: [
          { accessoryId: accessories[0].id, quantityIssued: 2, quantityReturned: 0, unitValueSnapshot: 80000 },
          { accessoryId: accessories[3].id, quantityIssued: 2, quantityReturned: 0, unitValueSnapshot: 60000 },
          { accessoryId: accessories[5].id, quantityIssued: 2, quantityReturned: 0, unitValueSnapshot: 100000 },
        ],
      },
      deposit: {
        create: {
          depositType: DepositType.CHUYEN_KHOAN,
          cccdNumber: "079203034567",
          cccdName: "LE THI THANH TAM",
          depositAmount: 195000,
          receivedByUserId: letan1.id,
        },
      },
    },
  });

  // Update costume unit statuses for rented ones
  await prisma.costumeUnit.updateMany({
    where: { id: { in: ["TP-0004", "TP-0008", "TP-0012", "TP-0016", "TP-0020"] } },
    data: { status: CostumeStatus.DANG_CHO_THUE },
  });

  // ============================================================
  // MAINTENANCE LOG (1 bản ghi mẫu)
  // ============================================================
  await prisma.maintenanceLog.create({
    data: {
      costumeUnitId: "TP-0009",
      issueType: "Rách",
      description: "Rách 5cm ở phần vạt áo trái, cần vá lại",
      repairCost: 150000,
      status: "DANG_SUA_CHUA",
      reportedByUserId: thukho.id,
      estimatedCompletion: hoursLater(48),
    },
  });

  await prisma.maintenanceLog.create({
    data: {
      costumeUnitId: "TP-0013",
      issueType: "Bẩn",
      description: "Vết ố lớn không thể tẩy, vải đã mục",
      status: "KHONG_THE_SUA",
      reportedByUserId: thukho.id,
      repairedByUserId: thukho.id,
      actualCompletion: daysAgo(1),
    },
  });

  console.log("\n✅ Seed hoàn tất!");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("📊 Tổng kết dữ liệu đã tạo:");
  console.log(`   • Vai trò:       3`);
  console.log(`   • Tài khoản:     4 (admin / letan01 / letan02 / thukho01)`);
  console.log(`   • Cấu hình giá:  1`);
  console.log(`   • Loại TP:       4`);
  console.log(`   • Mẫu TP:        8`);
  console.log(`   • Đơn vị TP:     32 (TP-0001 → TP-0032)`);
  console.log(`   • Phụ kiện:      6 + tồn kho`);
  console.log(`   • Khách hàng:    5`);
  console.log(`   • Phiếu thuê:    8 (đa dạng trạng thái)`);
  console.log(`   • Bảo trì:       2`);
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("\n🔑 Tất cả tài khoản đều dùng mật khẩu: password123");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error("❌ Seed thất bại:", e);
    prisma.$disconnect();
    process.exit(1);
  });
