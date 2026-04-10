"use client";

import { useState } from "react";
import { QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { QrScanner } from "@/components/qr-scanner";
import { useRouter } from "next/navigation";
import { toast } from "sonner"; // Sonner for Toast Notification

export function QrActionModal() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleScanSuccess = (decodedText: string) => {
    // Expected format: "TP-0001"
    setOpen(false);
    toast.success(`Đã quét mã: ${decodedText}`);
    
    // Redirect to unit tracking page or search query
    // Example: router.push(`/inventory?unitId=${decodedText}`)
    // Or open a quick action modal
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">
        <QrCode className="mr-2 h-4 w-4" />
        Quét QR Thao tác
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Quét mã vạch trang phục</DialogTitle>
          <DialogDescription>
            Đưa mã QR trên cổ phục (ví dụ: TP-0001) vào giữa khung hình để thực hiện thao tác nhanh (Cho thuê, Trả, Sửa chữa).
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-center p-2">
          {open && (
            <QrScanner
              onScanSuccess={handleScanSuccess}
              onScanFailure={() => {}}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
