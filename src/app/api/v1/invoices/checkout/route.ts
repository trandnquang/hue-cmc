import { NextResponse } from "next/server";
import { checkoutRental } from "@/services/rental.service";
import { checkoutSchema } from "@/lib/validations/rental.schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedData = checkoutSchema.parse(body);
    
    const orderData = await checkoutRental({
      ma_phieu: validatedData.ma_phieu,
      id_khach: validatedData.id_khach,
      id_le_tan: validatedData.id_le_tan,
      expected_return_date: new Date(validatedData.expected_return_date),
      phuong_thuc_coc: validatedData.phuong_thuc_coc,
      chi_tiet_trang_phuc: validatedData.chi_tiet_trang_phuc
    });

    return NextResponse.json({ success: true, data: orderData }, { status: 201 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Bad Request";
    return NextResponse.json(
      { success: false, error: "CheckoutFault", message }, 
      { status: 400 }
    );
  }
}
