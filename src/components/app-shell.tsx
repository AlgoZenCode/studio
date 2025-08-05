
'use client';

import { useState } from 'react';
import { QrCode, LayoutTemplate, ScanLine, History } from 'lucide-react';
import { cn } from '@/lib/utils';
import Templates from '@/components/templates';
import Scan from '@/components/scan';
import HistoryTab from '@/components/history';

type Tab = 'generate' | 'templates' | 'scan' | 'history';

const AppShell = ({ children }: { children: React.ReactNode }) => {
  const [activeTab, setActiveTab] = useState<Tab>('generate');

  const renderContent = () => {
    switch (activeTab) {
      case 'generate':
        return children;
      case 'templates':
        return <Templates />;
      case 'scan':
        return <Scan />;
      case 'history':
        return <HistoryTab />;
      default:
        return children;
    }
  };

  const NavItem = ({ tab, icon: Icon, label }: { tab: Tab; icon: React.ElementType; label: string }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={cn(
        'flex flex-col items-center justify-center gap-1 w-full pt-2 pb-1 transition-colors',
        activeTab === tab ? 'text-primary' : 'text-muted-foreground'
      )}
    >
      <Icon className="w-6 h-6" />
      <span className="text-xs font-medium">{label}</span>
    </button>
  );

  return (
    <div className="flex flex-col h-screen bg-muted/20">
      <main className="flex-grow overflow-y-auto pb-28">
          {renderContent()}
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-background border-t shadow-t-lg">
        {/* Ad Placeholder */}
        <div className="flex items-center justify-center h-12 bg-gray-200 text-sm text-gray-500">
          Ads Section
        </div>

        <nav className="flex justify-around items-center">
          <NavItem tab="generate" icon={QrCode} label="Generate" />
          <NavItem tab="templates" icon={LayoutTemplate} label="Templates" />
          <NavItem tab="scan" icon={ScanLine} label="Scan" />
          <NavItem tab="history" icon={History} label="History" />
        </nav>
      </div>
    </div>
  );
};

export default AppShell;
