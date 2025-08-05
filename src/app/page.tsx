import QrCodeGenerator from '@/components/qr-code-generator';

export default function Home() {
  return (
    <main className="container mx-auto flex min-h-screen flex-col items-center justify-center p-4 sm:p-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-headline tracking-tight text-primary-foreground">
          QRify
        </h1>
        <p className="mt-2 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
          Create and customize beautiful QR codes in seconds. Add logos, colors, gradients, and unique shapes to make your QR code stand out.
        </p>
      </div>
      <QrCodeGenerator />
    </main>
  );
}
