
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScanLine } from "lucide-react";

export default function Scan() {
  return (
    <div className="flex flex-col h-full">
         <header className="p-4 border-b">
            <h1 className="text-xl font-bold">Scan QR</h1>
        </header>
        <div className="flex-grow flex items-center justify-center text-muted-foreground">
            <Card className="w-80 text-center p-8">
                <CardHeader>
                    <CardTitle className="flex flex-col items-center gap-4">
                        <ScanLine className="w-16 h-16 text-primary" />
                        <span>Coming Soon</span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p>The QR code scanning feature will be implemented here.</p>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
