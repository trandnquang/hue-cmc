import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { TrangThaiPhieu, TrangThaiQuy } from "@prisma/client";

export async function POST(request: Request) {
  try {
    const secureToken = request.headers.get("secure-token") || request.headers.get("x-apikey");
    
    if (process.env.WEBHOOK_SECRET && secureToken !== process.env.WEBHOOK_SECRET) {
       return NextResponse.json({ success: false, error: "SignatureMismatch" }, { status: 401 });
    }

    const payload = await request.json();
    
    if (!payload.data || !Array.isArray(payload.data)) {
        throw new Error("Invalid Webhook Payload Format");
    }

    for (const transaction of payload.data) {
        const invoiceMatch = String(transaction.description).match(/PT-\d{6}-\d{3}/i);
        if (invoiceMatch) {
            const maPhieu = invoiceMatch[0].toUpperCase();

            await prisma.$transaction(async (tx) => {
              const deposits = await tx.giaoDichCoc.updateMany({
                where: { ma_phieu: maPhieu, trang_thai_quy: TrangThaiQuy.HOLDING },
                data: { trang_thai_quy: TrangThaiQuy.CAPTURED, ma_chuan_chi: String(transaction.id || "SYS-WEBHOOK") }
              });

              if (deposits.count > 0) {
                 await tx.phieuThue.update({
                  where: { ma_phieu: maPhieu },
                  data: { trang_thai_phieu: TrangThaiPhieu.ACTIVE }
                });
              }
            });
        }
    }

    return NextResponse.json({ success: true, message: "Webhook acknowledged" });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { success: false, error: "WebhookParseFault", message }, 
      { status: 500 }
    );
  }
}
