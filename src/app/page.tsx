
import QrCodeGenerator from '@/components/qr-code-generator';

export default function Home() {
  return (
    <main className="container mx-auto p-4 flex justify-center items-start min-h-screen">
      <QrCodeGenerator />
    </main>
  );
}
