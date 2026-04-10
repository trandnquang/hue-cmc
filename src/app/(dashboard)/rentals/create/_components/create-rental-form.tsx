"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { QrCode, X, Search } from "lucide-react";
import { QrScanner } from "@/components/qr-scanner";
import { createRentalOrder, CreateRentalPayload } from "@/app/actions/rental.actions";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DepositType } from "@prisma/client";

export function CreateRentalForm({ customers, accessories }: { customers: any[], accessories: any[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // State
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [scannedUnits, setScannedUnits] = useState<string[]>([]);
  
  // Form State
  const [customerId, setCustomerId] = useState<string>("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  
  const [cccdNumber, setCccdNumber] = useState("");
  const [cccdName, setCccdName] = useState("");
  const [depositAmount, setDepositAmount] = useState(500000);
  const [depositType, setDepositType] = useState<DepositType>("TIEN_MAT");
  
  const [expectedReturnDays, setExpectedReturnDays] = useState(1);

  // Thêm phụ kiện tĩnh để demo
  const [selectedAccessories, setSelectedAccessories] = useState<{ id: string, name: string, qty: number }[]>([]);

  const handleScanSuccess = (decodedText: string) => {
    setIsScannerOpen(false);
    if (!scannedUnits.includes(decodedText)) {
      setScannedUnits([...scannedUnits, decodedText]);
      toast.success(`Đã thêm: ${decodedText}`);
    } else {
      toast.warning("Mã này đã được quét");
    }
  };

  const removeUnit = (id: string) => {
    setScannedUnits(scannedUnits.filter((u) => u !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (scannedUnits.length === 0) {
      toast.error("Phải quét ít nhất 1 mã phần mềm (TP-xxxx) để cho thuê!");
      return;
    }
    if (cccdNumber.length < 9) {
      toast.error("CCCD không hợp lệ!");
      return;
    }

    const payload: CreateRentalPayload = {
      customerId,
      newCustomer: customerId ? undefined : { name: customerName, phone: customerPhone },
      costumeUnitIds: scannedUnits,
      accessoryItems: selectedAccessories.map(a => ({ accessoryId: a.id, quantityToRent: a.qty })),
      expectedReturnDays,
      depositAmount,
      depositType,
      cccdNumber,
      cccdName,
    };

    startTransition(async () => {
      try {
        const order = await createRentalOrder(payload);
        toast.success(`Tạo phiếu thành công! Mã: ${order.id}`);
        router.push("/rentals");
        router.refresh();
      } catch (error: any) {
        toast.error(error.message || "Đã xảy ra lỗi");
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6 pb-20">
      <div className="space-y-6">
        {/* 1. Khách hàng */}
        <Card>
          <CardHeader>
            <CardTitle>Khách hàng</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Khách hàng cũ</Label>
              <Select value={customerId} onValueChange={(val) => setCustomerId(val || "")}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn khách từ cơ sở dữ liệu" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">--- Không chọn ---</SelectItem>
                  {customers.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name} - {c.phone}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            {customerId === "" || customerId === "none" ? (
              <div className="space-y-4 border-t pt-4">
                <p className="text-sm font-semibold">Hoặc tạo khách hàng mới:</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Họ tên</Label>
                    <Input value={customerName} onChange={e => setCustomerName(e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label>SĐT</Label>
                    <Input value={customerPhone} onChange={e => setCustomerPhone(e.target.value)} required />
                  </div>
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>

        {/* 2. Cọc điện tử - Tính Tuân Thủ */}
        <Card className="border-primary/50 shadow-md">
          <CardHeader className="bg-primary/5 pb-4">
            <CardTitle className="flex items-center text-primary">
              Cọc Định Danh (Digital Deposit)
            </CardTitle>
            <CardDescription>
              Theo quy định, không giữ thẻ Căn cước vật lý của khách hàng. Chỉ nhập số và tên để đối soát.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Số CCCD (12 số)</Label>
                <Input 
                  placeholder="07920101XXXX" 
                  value={cccdNumber} 
                  onChange={e => setCccdNumber(e.target.value)} 
                  required 
                  minLength={9}
                  maxLength={12}
                />
              </div>
              <div className="space-y-2">
                <Label>Tên trên thẻ In Hoa</Label>
                <Input 
                  placeholder="NGUYEN VAN A" 
                  value={cccdName} 
                  onChange={e => setCccdName(e.target.value.toUpperCase())} 
                  required 
                />
              </div>
            </div>
            <Separator />
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Hình thức cọc tiền</Label>
                <Select value={depositType} onValueChange={(val) => setDepositType((val as DepositType) || "TIEN_MAT")}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="TIEN_MAT">Tiền mặt</SelectItem>
                    <SelectItem value="CHUYEN_KHOAN">Chuyển khoản</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Tiền cọc (VNĐ)</Label>
                <Input type="number" value={depositAmount} onChange={e => setDepositAmount(Number(e.target.value))} required />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        {/* 3. Trang phục (Quét QR) */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle>Trang phục (Check-out)</CardTitle>
            <Button type="button" variant="outline" size="sm" onClick={() => setIsScannerOpen(true)}>
              <QrCode className="mr-2 h-4 w-4" /> Quét QR mã SP
            </Button>
          </CardHeader>
          <CardContent>
            {scannedUnits.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-8 text-center border-2 border-dashed rounded-lg bg-muted/50">
                <QrCode className="h-8 w-8 text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">Chưa có trang phục nào. Nhấn "Quét QR".</p>
              </div>
            ) : (
              <ul className="space-y-3">
                {scannedUnits.map(id => (
                  <li key={id} className="flex items-center justify-between p-3 border rounded-md">
                    <span className="font-semibold text-primary">{id}</span>
                    <Button type="button" variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => removeUnit(id)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </li>
                ))}
              </ul>
            )}
            
            <div className="mt-6 flex items-center justify-between">
               <Label>Thời gian thuê dự kiến (Ngày)</Label>
               <Input type="number" min={1} max={30} value={expectedReturnDays} onChange={e => setExpectedReturnDays(Number(e.target.value))} className="w-24 text-right" />
            </div>
          </CardContent>
        </Card>

        <Button type="submit" className="w-full h-12 text-lg" disabled={isPending}>
          {isPending ? "Đang xử lý..." : "Xác nhận Tạo Phiếu Thuê"}
        </Button>
      </div>

      <Dialog open={isScannerOpen} onOpenChange={setIsScannerOpen}>
         <DialogContent className="sm:max-w-md">
            <DialogHeader>
                <DialogTitle>Quét mã SP thêm vào Đơn (Check-out)</DialogTitle>
            </DialogHeader>
            <div className="flex justify-center p-2">
                {isScannerOpen && (
                   <QrScanner onScanSuccess={handleScanSuccess} />
                )}
            </div>
         </DialogContent>
      </Dialog>
    </form>
  );
}
