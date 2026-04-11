import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request, context: { params: Promise<{ ma_phieu: string }> }) {
  try {
    const params = await context.params;

    const invoice = await prisma.phieuThue.findUnique({
      where: { ma_phieu: params.ma_phieu },
      select: { trang_thai_phieu: true }
    });

    if (!invoice) {
        return NextResponse.json(
            { success: false, error: "RecordNotFound", message: "Không tìm thấy hóa đơn cần polling" },
            { status: 404 }
        );
    }

    return NextResponse.json({ success: true, data: { status: invoice.trang_thai_phieu } }, { status: 200 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { success: false, error: "PollingFault", message },
      { status: 500 }
    );
  }
}
