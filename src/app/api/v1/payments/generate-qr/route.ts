import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    if (!body.amount || !body.ma_phieu) {
        throw new Error("Missing amount or ma_phieu payload");
    }

    const { amount, ma_phieu } = body;
    const cleanAmount = Number(amount).toFixed(0);
    const bankAccountInfo = "vietqr:970422:123456789"; // Ngân hàng Quân Đội (Mock ID) 
    
    const qrDataGen = `${bankAccountInfo}?amount=${cleanAmount}&description=${ma_phieu}`;
    const qrCodeUrl = `https://img.vietqr.io/image/970422-123456789-vT5CgH9.jpg?amount=${cleanAmount}&addInfo=${encodeURIComponent(ma_phieu)}`;

    return NextResponse.json({ 
        success: true, 
        data: { qrCodeUrl, textPayload: qrDataGen, ma_phieu } 
    }, { status: 200 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { success: false, error: "VietQR_GenerationFault", message }, 
      { status: 400 }
    );
  }
}
