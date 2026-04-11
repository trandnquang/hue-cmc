import { NextResponse } from "next/server";
import { checkinAndCalculateSettlement } from "@/services/rental.service";

export async function POST(
  request: Request,
  context: { params: Promise<{ ma_phieu: string }> },
) {
  try {
    const params = await context.params;
    const body = await request.json();

    // Validating basic array of costumes
    if (!body.costumes_returned || !Array.isArray(body.costumes_returned)) {
      throw new Error("Missing costumes_returned array");
    }

    const receiptData = await checkinAndCalculateSettlement({
      ma_phieu: params.ma_phieu,
      thoi_gian_tra_thuc: new Date(),
      returned_items: body.costumes_returned || [],
      missing_accessories: body.missing_accessories || []
    });

    return NextResponse.json(
      { success: true, data: receiptData },
      { status: 200 },
    );
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Validation or Database Fault";
    return NextResponse.json(
      { success: false, error: "CheckinFault", message },
      { status: 400 },
    );
  }
}
