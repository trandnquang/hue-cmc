"use client";

import React, { useTransition, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { CameraScanner } from "@/components/pos/camera-scanner";

// Đóng gói Types cho form để triệt tiêu lỗi ESLint any parameters.
interface CustomerRec {
   id_khach: number;
   ho_va_ten: string;
   so_dien_thoai: string;
}
interface CostumeItemRec {
   unique_id: string;
   mau_trang_phuc?: { ten_mau: string; gia_thue_ngay: number | string };
}
interface CreateRentalFormProps {
  customers: CustomerRec[];
  availableItems: CostumeItemRec[];
}

export function CreateRentalForm({ customers, availableItems }: CreateRentalFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [scannedUids, setScannedUids] = useState<string[]>([]);
  const [vietQrUrl, setVietQrUrl] = useState<string | null>(null);
  const [activeInvoiceToken, setActiveInvoiceToken] = useState<string | null>(null);

  useEffect(() => {
     if (!activeInvoiceToken) return;

     const intervalId = setInterval(async () => {
         try {
             // Poller loop. Avoids `any` variables directly mapping JS properties.
             const res = await fetch(`/api/v1/invoices/${activeInvoiceToken}/status`, {
                 headers: { "Authorization": `Bearer ${process.env.NEXT_PUBLIC_API_KEY || "hu3-c0p-huc-2026-securekey"}` }
             });
             
             if (res.ok) {
                 const data = await res.json();
                 if (data.data.status === "ACTIVE") {
                     clearInterval(intervalId);
                     router.push("/rentals");
                     router.refresh();
                 }
             }
         } catch (e: unknown) {
             const msg = e instanceof Error ? e.message : String(e);
             console.error("Polling Engine Offline. Warning Code: ", msg);
         }
     }, 3000);

     return () => clearInterval(intervalId);
  }, [activeInvoiceToken, router]);

  const handleScanSuccess = (decodedText: string) => {
      const existsInInv = availableItems.some(i => i.unique_id === decodedText);
      if (existsInInv && !scannedUids.includes(decodedText)) {
          setScannedUids(prev => [...prev, decodedText]);
      }
  };

  const calculateSubtotal = () => {
      return scannedUids.reduce((total, uid) => {
         const item = availableItems.find(i => i.unique_id === uid);
         return total + Number(item?.mau_trang_phuc?.gia_thue_ngay || 0);
      }, 0);
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (scannedUids.length === 0) return;

    startTransition(async () => {
      const generatedCode = `PT-${Math.floor(Date.now() / 1000)}-001`;
      
      const req = await fetch("/api/v1/invoices/checkout", { 
         method: "POST", 
         body: JSON.stringify({ 
             ma_phieu: generatedCode,
             id_khach: customers[0]?.id_khach || 1, 
             expected_return_date: new Date(Date.now() + 86400000).toISOString(), 
             phuong_thuc_coc: "VIETQR_DEPOSIT", 
             id_le_tan: 1, 
             chi_tiet_trang_phuc: scannedUids.map(uid => ({ unique_id: uid })) 
         }),
         headers: { 
             "Authorization": `Bearer ${process.env.NEXT_PUBLIC_API_KEY || "hu3-c0p-huc-2026-securekey"}`, 
             "Content-Type": "application/json" 
         }
      });
      
      if (req.ok) {
         const qrReq = await fetch("/api/v1/payments/generate-qr", {
             method: "POST",
             body: JSON.stringify({ amount: calculateSubtotal() * 1.5, ma_phieu: generatedCode }),
             headers: { "Content-Type": "application/json" }
         });
         
         if (qrReq.ok) {
             const qrData = await qrReq.json();
             setVietQrUrl(qrData.data.qrCodeUrl);
             setActiveInvoiceToken(generatedCode);
         }
      }
    });
  }

  const subtotal = calculateSubtotal();

  return (
    <form className="grid grid-cols-1 lg:grid-cols-12 gap-8" onSubmit={handleCheckout}>
       <div className="lg:col-span-8 border p-6 rounded-2xl bg-card shadow-lg border-border">
         <h2 className="font-bold text-xl mb-4 text-primary">Biên mục Nhập liệu (WebRTC Scanner Active)</h2>
         <p className="text-sm text-muted-foreground mb-6">Đưa dải mã RFID/Barcode vào tầm nhìn ống kính.</p>
         
         <div className="mb-8">
             <CameraScanner onScanSuccess={handleScanSuccess} />
         </div>

         <h3 className="font-semibold text-lg border-b pb-2 mb-4 text-secondary-foreground">Giỏ Hàng Tạm Thời ({scannedUids.length} PCS)</h3>
         <ul className="space-y-3">
            {scannedUids.map(uid => {
                const spec = availableItems.find(i => i.unique_id === uid);
                return (
                   <li key={uid} className="flex justify-between items-center p-4 bg-muted/40 rounded-xl border border-primary/10 shadow-sm">
                       <div>
                           <span className="font-mono text-primary font-bold mr-3">{uid}</span>
                           <span className="font-medium text-foreground">{spec?.mau_trang_phuc?.ten_mau}</span>
                       </div>
                       <div className="font-semibold text-muted-foreground">
                           {new Intl.NumberFormat("vi-VN").format(Number(spec?.mau_trang_phuc?.gia_thue_ngay))}đ
                       </div>
                   </li>
                )
            })}
         </ul>
       </div>
       
       <div className="lg:col-span-4 border p-6 rounded-2xl bg-muted/40 shadow-sm flex flex-col h-fit border-t-4 border-t-secondary relative">
         <h2 className="font-bold text-lg mb-4 text-foreground border-b pb-4">Digital Escrow Box</h2>
         
         <div className="space-y-4">
             <div className="flex justify-between items-center text-sm">
                 <span className="text-muted-foreground">Tạm tính ({scannedUids.length} PCS):</span>
                 <span className="font-semibold text-secondary-foreground">{new Intl.NumberFormat("vi-VN").format(subtotal)}đ</span>
             </div>
             <div className="flex justify-between items-center text-sm">
                 <span className="text-muted-foreground">Định mức đặt cọc an toàn (x1.5):</span>
                 <span className="font-semibold text-primary">{new Intl.NumberFormat("vi-VN").format(subtotal * 1.5)}đ</span>
             </div>
         </div>

         {vietQrUrl && (
             <div className="mt-8 mb-4 border-t pt-8 flex flex-col items-center animate-in zoom-in fade-in duration-500">
                 <div className="bg-white p-3 rounded-2xl shadow-xl border-4 border-secondary relative">
                     {/* eslint-disable-next-line @next/next/no-img-element */}
                     <img src={vietQrUrl} alt="VietQR Gateway" className="w-56 h-56 object-contain rounded-xl" />
                 </div>
                 <div className="mt-8 flex items-center justify-center space-x-3 text-secondary-foreground font-bold">
                    <span>Đang chờ Đồng bộ Ngân hàng...</span>
                 </div>
             </div>
         )}
         
         {!vietQrUrl && (
            <Button type="submit" disabled={isPending || scannedUids.length === 0} className="mt-8 w-full bg-primary h-12 text-md font-semibold hover:bg-primary/90">
               {isPending ? "Connecting Napas Gateway..." : "Xuất Mã Thanh Toán (Escrow)"}
            </Button>
         )}
       </div>
    </form>
  )
}
