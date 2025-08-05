
import AppShell from '@/components/app-shell';
import QrCodeGenerator from '@/components/qr-code-generator';

export default function Home() {
  return (
    <AppShell>
      <QrCodeGenerator />
    </AppShell>
  );
}
