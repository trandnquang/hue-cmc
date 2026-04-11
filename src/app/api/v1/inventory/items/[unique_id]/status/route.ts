import { NextResponse } from "next/server";
import { updateCostumeState } from "@/services/inventory.service";
import { inventoryStateSchema } from "@/lib/validations/inventory.schema";

export async function PATCH(request: Request, context: { params: Promise<{ unique_id: string }> }) {
  try {
    const params = await context.params;
    const body = await request.json();
    
    const validatedData = inventoryStateSchema.parse(body);
    
    const updatedCostume = await updateCostumeState(
       params.unique_id, 
       validatedData.new_state
    );

    return NextResponse.json({ success: true, data: updatedCostume }, { status: 200 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Bad Request";
    return NextResponse.json(
      { success: false, error: "InventoryUpdateFault", message },
      { status: 400 }
    );
  }
}
