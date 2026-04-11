import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { TrangThaiTrangPhuc } from "@prisma/client";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const statusParam = searchParams.get("status") as TrangThaiTrangPhuc | null;
    
    // Validate requested enum fallback securely
    const filter = statusParam && Object.values(TrangThaiTrangPhuc).includes(statusParam) 
      ? { trang_thai_hien_tai: statusParam } 
      : {};

    const items = await prisma.trangPhuc.findMany({
      where: filter,
      include: { mau_trang_phuc: true },
      take: 100, 
    });

    return NextResponse.json({ success: true, data: items }, { status: 200 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown Error";
    return NextResponse.json(
      { success: false, error: "InventoryQueryFault", message },
      { status: 500 }
    );
  }
}
