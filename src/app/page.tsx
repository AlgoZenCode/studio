
'use client';

import { useState } from 'react';
import { QrCode, FileText, ScanLine, History } from 'lucide-react';
import QrCodeGenerator from '@/components/qr-code-generator';

export default function Home() {

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <header className="bg-background border-b shadow-sm p-4 sticky top-0 z-10">
        <h1 className="text-xl font-bold text-center">QRify</h1>
      </header>
      
      <main className="flex-1">
        <div className="container mx-auto p-4">
            <QrCodeGenerator />
        </div>
      </main>
    </div>
  );
}
