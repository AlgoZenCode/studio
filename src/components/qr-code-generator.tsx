"use client";

import { useState, useEffect, useRef, type ChangeEvent } from 'react';
import QRCodeStyling, { type Options as QRCodeStylingOptions, type FileExtension } from 'qr-code-styling';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Download, Upload, QrCode } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const QrCodeGenerator = () => {
  const { toast } = useToast();
  const [text, setText] = useState('https://firebasestudio.com');
  const [options, setOptions] = useState<QRCodeStylingOptions>({
    width: 300,
    height: 300,
    data: 'https://firebasestudio.com',
    image: '',
    dotsOptions: {
      gradient: {
        type: 'linear',
        colorStops: [
          { offset: 0, color: '#89f7fe' },
          { offset: 1, color: '#66a6ff' }
        ]
      },
      type: 'rounded'
    },
    backgroundOptions: {
      color: '#ffffff',
    },
    imageOptions: {
      crossOrigin: 'anonymous',
      margin: 10
    },
    cornersSquareOptions: {
      type: 'extra-rounded',
      gradient: {
        type: 'linear',
        colorStops: [
          { offset: 0, color: '#f789f2' },
          { offset: 1, color: '#ff559e' }
        ]
      },
    },
    cornersDotOptions: {
      type: 'dot'
    }
  });

  const [isGradient, setIsGradient] = useState(false);
  const [gradientStartColor, setGradientStartColor] = useState('#ff0000');
  const [gradientEndColor, setGradientEndColor] = useState('#0000ff');

  const qrRef = useRef<HTMLDivElement>(null);
  const qrCodeInstance = useRef<QRCodeStyling | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (qrRef.current) {
      qrCodeInstance.current = new QRCodeStyling(options);
      qrCodeInstance.current.append(qrRef.current);
    }
  }, []);

  useEffect(() => {
    const newOptions = { ...options, data: text };
    if (isGradient) {
      newOptions.backgroundOptions = {
        gradient: {
          type: 'linear',
          colorStops: [
            { offset: 0, color: gradientStartColor },
            { offset: 1, color: gradientEndColor }
          ]
        }
      };
    } else {
        const { gradient, ...backgroundOptions } = options.backgroundOptions || {color: '#ffffff'};
        newOptions.backgroundOptions = backgroundOptions;
    }
    
    if (qrCodeInstance.current) {
      qrCodeInstance.current.update(newOptions);
    }
  }, [text, options, isGradient, gradientStartColor, gradientEndColor]);

  const handleTextChange = (e: ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  const handleColorChange = (key: 'dots' | 'background', color: string) => {
    if (key === 'dots') {
      setOptions(prev => ({ ...prev, dotsOptions: { ...prev.dotsOptions, color } }));
    } else if (key === 'background') {
      setOptions(prev => ({ ...prev, backgroundOptions: { ...prev.backgroundOptions, color } }));
    }
  };

  const handleShapeChange = (key: 'dots' | 'cornersSquare' | 'cornersDot', type: string) => {
    if (key === 'dots') {
      setOptions(prev => ({ ...prev, dotsOptions: { ...prev.dotsOptions, type: type as any } }));
    } else if (key === 'cornersSquare') {
      setOptions(prev => ({ ...prev, cornersSquareOptions: { ...prev.cornersSquareOptions, type: type as any } }));
    } else if (key === 'cornersDot') {
      setOptions(prev => ({ ...prev, cornersDotOptions: { ...prev.cornersDotOptions, type: type as any } }));
    }
  };
  
  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if(file.size > 1024 * 1024) {
        toast({
          title: "Logo Too Large",
          description: "Please upload a logo smaller than 1MB.",
          variant: "destructive",
        })
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        setOptions(prev => ({ ...prev, image: event.target?.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = (extension: FileExtension) => {
    if (qrCodeInstance.current) {
      qrCodeInstance.current.download({ name: 'qrify-code', extension });
    }
  };

  return (
    <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-8">
      <Card className="lg:col-span-2 bg-card/80 backdrop-blur-sm shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Customize Your QR Code</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="text-input" className="font-semibold">Enter URL or Text</Label>
            <Input id="text-input" value={text} onChange={handleTextChange} placeholder="e.g., https://example.com" />
          </div>

          <Separator />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Colors</h3>
              <div className="flex items-center justify-between">
                <Label htmlFor="dots-color">Dots Color</Label>
                <Input id="dots-color" type="color" value={options.dotsOptions?.color} onChange={(e) => handleColorChange('dots', e.target.value)} className="w-16 p-1" />
              </div>

              <div className="flex items-center space-x-2">
                <Switch id="gradient-switch" checked={isGradient} onCheckedChange={setIsGradient} />
                <Label htmlFor="gradient-switch">Use Gradient Background</Label>
              </div>

              {isGradient ? (
                <div className="space-y-2 p-3 border rounded-md bg-muted/50 transition-all duration-300">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="gradient-start">Start Color</Label>
                        <Input id="gradient-start" type="color" value={gradientStartColor} onChange={(e) => setGradientStartColor(e.target.value)} className="w-16 p-1" />
                    </div>
                    <div className="flex items-center justify-between">
                        <Label htmlFor="gradient-end">End Color</Label>
                        <Input id="gradient-end" type="color" value={gradientEndColor} onChange={(e) => setGradientEndColor(e.target.value)} className="w-16 p-1" />
                    </div>
                </div>
              ) : (
                <div className="flex items-center justify-between transition-all duration-300">
                    <Label htmlFor="bg-color">Background Color</Label>
                    <Input id="bg-color" type="color" value={options.backgroundOptions?.color} onChange={(e) => handleColorChange('background', e.target.value)} className="w-16 p-1" />
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Shapes & Logo</h3>
              <div className="space-y-2">
                <Label>Dots Style</Label>
                <Select value={options.dotsOptions?.type} onValueChange={(val) => handleShapeChange('dots', val)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="square">Square</SelectItem>
                    <SelectItem value="dots">Dots</SelectItem>
                    <SelectItem value="rounded">Rounded</SelectItem>
                    <SelectItem value="extra-rounded">Extra Rounded</SelectItem>
                    <SelectItem value="classy">Classy</SelectItem>
                    <SelectItem value="classy-rounded">Classy Rounded</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Corner Eye Shape</Label>
                 <Select value={options.cornersSquareOptions?.type} onValueChange={(val) => handleShapeChange('cornersSquare', val)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="square">Square</SelectItem>
                    <SelectItem value="dot">Dot</SelectItem>
                    <SelectItem value="extra-rounded">Extra Rounded</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          
          <Separator />

          <div className="flex flex-col sm:flex-row gap-4">
            <input type="file" ref={fileInputRef} onChange={handleLogoUpload} accept="image/png, image/jpeg, image/svg+xml" className="hidden" />
            <Button variant="outline" onClick={() => fileInputRef.current?.click()} className="flex-1">
              <Upload className="mr-2 h-4 w-4" />
              {options.image ? 'Change Logo' : 'Upload Logo'}
            </Button>
            <Button onClick={() => handleDownload('png')} className="flex-1 bg-primary hover:bg-primary/90">
              <Download className="mr-2 h-4 w-4" />
              Download PNG
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col items-center justify-center bg-card/50 backdrop-blur-sm rounded-lg shadow-xl p-4">
        <div className="bg-primary-foreground rounded-lg p-4">
          <div ref={qrRef} className="transition-all duration-300 ease-in-out transform hover:scale-105" />
        </div>
        <div className="w-full bg-primary-foreground text-center p-4 rounded-b-lg -mt-2">
          <span className="text-xl font-bold tracking-widest text-primary-foreground" style={{color: 'white'}}>SCAN ME</span>
        </div>
        {!text && (
            <div className="absolute flex flex-col items-center justify-center text-center text-muted-foreground">
                <QrCode className="w-16 h-16 mb-4" />
                <p>Your QR code will appear here</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default QrCodeGenerator;
