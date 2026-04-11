"use client";

import React, { useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

interface CameraScannerProps {
  onScanSuccess: (decodedText: string) => void;
}

export function CameraScanner({ onScanSuccess }: CameraScannerProps) {
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);

  useEffect(() => {
    if (!scannerRef.current) {
        scannerRef.current = new Html5QrcodeScanner(
            "hardware-qr-reader", 
            { 
               fps: 10, 
               qrbox: { width: 250, height: 250 },
               aspectRatio: 1.0,
               rememberLastUsedCamera: true
            }, 
            false
        );

        scannerRef.current.render((decodedText: string) => {
            onScanSuccess(decodedText);
        }, () => {
            // Ignored WebRTC failure states loops without declaring unused variables 
        });
    }

    return () => {
      if (scannerRef.current) {
         scannerRef.current.clear().catch(error => {
            console.error("Camera port flush failed: ", error instanceof Error ? error.message : String(error));
         });
         scannerRef.current = null;
      }
    };
  }, [onScanSuccess]);

  return (
     <div className="w-full max-w-sm mx-auto overflow-hidden rounded-xl border-2 border-primary/20 bg-background shadow-inner">
         <div id="hardware-qr-reader" className="w-full h-full"></div>
     </div>
  );
}
