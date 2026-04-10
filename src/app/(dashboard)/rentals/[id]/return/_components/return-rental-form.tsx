"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { format, differenceInDays } from "date-fns";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { returnRentalOrder, ReturnRentalPayload } from "@/app/actions/rental.actions";

export function ReturnRentalForm({ order, systemAccessories }: { order: any, systemAccessories: any[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // Initialize condition states
  const [itemsStatus, setItemsStatus] = useState<Record<string, { condition: string; fee: number }>>(
    order.costumeItems.reduce((acc: any, item: any) => {
      acc[item.costumeUnitId] = { condition: "Tốt", fee: 0 };
      return acc;
    }, {})
  );

  const expectedReturnDate = new Date(order.expectedReturn);
  const today = new Date();
  
  // Custom Late Fee tracking
  const sysDaysLate = Math.max(0, differenceInDays(today, expectedReturnDate));
  const defaultLateFee = sysDaysLate * 50000; // Hardcoded default based on pricing config if we fetched it, but 50K is fine for demo
  const [extraLateFee, setExtraLateFee] = useState<number>(defaultLateFee);

  const calculateTotalDamage = () => {
    return Object.values(itemsStatus).reduce((sum, current) => sum + (current.fee || 0), 0);
  };

  const handleConditionChange = (id: string, field: "condition" | "fee", value: string | number) => {
    setItemsStatus(prev => ({
      ...prev,
      [id]: { ...prev[id], [field]: value }
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const returnedItems = order.costumeItems.map((item: any) => ({
      costumeUnitId: item.costumeUnitId,
      conditionAfter: itemsStatus[item.costumeUnitId].condition,
      damageFee: itemsStatus[item.costumeUnitId].fee,
    }));

    const payload: ReturnRentalPayload = {
      rentalOrderId: order.id,
      returnedItems,
      extraLateFee,
    };

    startTransition(async () => {
      try {
        await returnRentalOrder(payload);
        toast.success(`Đã xử lý trả đồ thành công cho phiếu ${order.id}`);
        router.push("/rentals");
        router.refresh();
      } catch (error: any) {
        toast.error(error.message || "Đã xảy ra lỗi");
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-6 pb-20">
      <div className="md:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Kiểm tra tình trạng Trang phục</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {order.costumeItems.map((item: any) => (
              <div key={item.costumeUnitId} className="flex flex-col sm:flex-row gap-4 p-4 border rounded-md bg-muted/20">
                <div className="flex-1 space-y-1">
                  <div className="font-semibold text-primary">{item.costumeUnitId}</div>
                  <div className="text-sm">{item.costumeUnit.design.name}</div>
                  <div className="text-xs text-muted-foreground">Tình trạng lúc giao: {item.conditionBefore}</div>
                </div>
                <div className="flex items-center gap-4">
                   <div className="w-32">
                     <Select 
                      value={itemsStatus[item.costumeUnitId].condition} 
                      onValueChange={(val) => handleConditionChange(item.costumeUnitId, "condition", val || "Tốt")}
                     >
                       <SelectTrigger><SelectValue /></SelectTrigger>
                       <SelectContent>
                         <SelectItem value="Tốt">Tốt</SelectItem>
                         <SelectItem value="Bẩn nhẹ">Bẩn nhẹ</SelectItem>
                         <SelectItem value="Rách tà">Rách tà</SelectItem>
                         <SelectItem value="Hư hỏng nặng">Hư hỏng nặng</SelectItem>
                       </SelectContent>
                     </Select>
                   </div>
                   <div className="w-32">
                     <div className="relative">
                       <Input 
                         type="number" 
                         value={itemsStatus[item.costumeUnitId].fee}
                         onChange={(e) => handleConditionChange(item.costumeUnitId, "fee", Number(e.target.value))}
                         className="pr-6"
                       />
                       <span className="absolute right-2 top-2 text-sm text-muted-foreground">đ</span>
                     </div>
                   </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card className="border-primary/50 shadow-md">
          <CardHeader className="bg-primary/5 pb-4">
            <CardTitle>Quyết toán Phiếu</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Hạn trả (dự kiến):</span>
              <span className="font-medium font-mono">{format(expectedReturnDate, "dd/MM/yyyy")}</span>
            </div>
            
            <Separator />
            
            <div className="space-y-2">
              <Label>Phí phạt quá hạn (Trễ {sysDaysLate} ngày) VNĐ</Label>
              <Input 
                type="number" 
                value={extraLateFee}
                onChange={e => setExtraLateFee(Number(e.target.value))}
                className={extraLateFee > 0 ? "text-destructive font-bold" : ""}
              />
            </div>

            <div className="flex justify-between text-sm items-center">
              <span className="text-muted-foreground">Tổng phạt hư hỏng:</span>
              <span className="font-medium text-destructive">
                {new Intl.NumberFormat("vi-VN").format(calculateTotalDamage())}đ
              </span>
            </div>

            <Separator />

            <div className="space-y-2">
              <span className="block text-sm text-muted-foreground mb-1">Cọc ban đầu cần hoàn trả:</span>
              {order.deposit ? (
                <div className="bg-muted p-3 rounded-md text-sm border-l-4 border-primary">
                  SỐ CCCD: <b>{order.deposit.cccdNumber}</b><br/>
                  TÊN: <b>{order.deposit.cccdName}</b><br/>
                  Số tiền cọc: <b>{new Intl.NumberFormat("vi-VN").format(Number(order.deposit.depositAmount))}đ</b>
                </div>
              ) : (
                <div className="text-sm text-muted-foreground">Không có thông tin cọc.</div>
              )}
            </div>
            
            <div className="bg-orange-50 text-orange-800 p-3 rounded-md text-sm">
              Khách hàng cần thanh toán thêm: <br/>
              <span className="text-lg font-bold">
                {new Intl.NumberFormat("vi-VN").format(extraLateFee + calculateTotalDamage())}đ
              </span>
            </div>

          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full text-lg h-12" disabled={isPending}>
              {isPending ? "Đang xử lý..." : "Xác nhận Thu và Trả cọc"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </form>
  );
}
