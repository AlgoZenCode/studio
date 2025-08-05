
'use client';

import { useState } from 'react';
import { QrCode, FileText, ScanLine, History } from 'lucide-react';
import QrCodeGenerator from '@/components/qr-code-generator';

const AdPlaceholder = () => (
    <div className="bg-gray-200 text-gray-500 w-full h-16 flex items-center justify-center my-4 rounded-md">
      Ad Placeholder
    </div>
)

export default function Home() {
  const [activeTab, setActiveTab] = useState('generate');

  const renderContent = () => {
    switch (activeTab) {
      case 'generate':
        return <QrCodeGenerator />;
      case 'templates':
        return <div className="text-center p-8"><h1 className="text-2xl">Templates Page</h1><p className="text-muted-foreground">Coming soon!</p></div>;
      case 'scan':
        return <div className="text-center p-8"><h1 className="text-2xl">Scan QR Page</h1><p className="text-muted-foreground">Coming soon!</p></div>;
      case 'history':
        return <div className="text-center p-8"><h1 className="text-2xl">History Page</h1><p className="text-muted-foreground">Coming soon!</p></div>;
      default:
        return <QrCodeGenerator />;
    }
  };

  const NavItem = ({ id, icon: Icon, label }: { id: string; icon: React.ElementType; label: string }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${
        activeTab === id ? 'text-primary' : 'text-muted-foreground'
      }`}
    >
      <Icon className="w-6 h-6 mb-1" />
      <span className="text-xs font-medium">{label}</span>
    </button>
  );

  return (
    <div className="flex flex-col h-screen w-full">
      <header className="bg-background border-b shadow-sm p-4">
          <h1 className="text-xl font-bold text-center">QRify</h1>
      </header>
      
      <main className="flex-1 overflow-y-auto bg-slate-50">
        <div className="container mx-auto p-4">
            {activeTab === 'generate' && <AdPlaceholder />}
            {renderContent()}
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-background border-t shadow-lg">
        <nav className="flex justify-around items-center h-16">
          <NavItem id="generate" icon={QrCode} label="Generate" />
          <NavItem id="templates" icon={FileText} label="Templates" />
          <NavItem id="scan" icon={ScanLine} label="Scan" />
          <NavItem id="history" icon={History} label="History" />
        </nav>
      </footer>
    </div>
  );
}
