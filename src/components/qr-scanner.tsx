"use client";

import { useEffect, useRef, useState } from "react";
import { Html5QrcodeScanner, Html5QrcodeSupportedFormats } from "html5-qrcode";

interface QrScannerProps {
  onScanSuccess: (decodedText: string) => void;
  onScanFailure?: (error: any) => void;
  fps?: number;
  qrbox?: number;
  disableFlip?: boolean;
}

export function QrScanner({
  onScanSuccess,
  onScanFailure,
  fps = 10,
  qrbox = 250,
  disableFlip = false,
}: QrScannerProps) {
  const [mounted, setMounted] = useState(false);
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);
  const config = {
    fps,
    qrbox,
    disableFlip,
    formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE],
  };

  useEffect(() => {
    setMounted(true);

    // Html5QrcodeScanner is not compatible with Server Side Rendering
    const scanner = new Html5QrcodeScanner("qr-reader", config, false);
    scannerRef.current = scanner;

    scanner.render(
      (text) => {
        // Debounce or directly pass
        onScanSuccess(text);
      },
      (err) => {
        if (onScanFailure) {
          onScanFailure(err);
        }
      }
    );

    return () => {
      // Cleanup on unmount
      scanner.clear().catch((err) => {
        console.error("Failed to clear html5QrcodeScanner. ", err);
      });
      setMounted(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!mounted) return null;

  return (
    <div className="w-full relative overflow-hidden rounded-md border bg-slate-50 min-h-[300px]">
      <div id="qr-reader" className="w-full h-full" />
    </div>
  );
}
