
"use client";

import { useState, useEffect, useRef, type ChangeEvent } from 'react';
import QRCodeStyling, { type Options as QRCodeStylingOptions, type FileExtension, type Gradient } from 'qr-code-styling';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Download, Upload, QrCode, Plus, Trash2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { Slider } from '@/components/ui/slider';

type ColorStop = { offset: number; color: string };

const QrCodeGenerator = () => {
  const { toast } = useToast();
  const [text, setText] = useState('https://firebasestudio.com');
  const [options, setOptions] = useState<QRCodeStylingOptions>({
    width: 300,
    height: 300,
    data: 'https://firebasestudio.com',
    image: '',
    dotsOptions: {
      color: '#000000',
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
    },
    cornersDotOptions: {
      type: 'dot'
    }
  });

  const [isDotsGradient, setIsDotsGradient] = useState(true);
  const [dotsGradientType, setDotsGradientType] = useState<Gradient['type']>('linear');
  const [dotsColorStops, setDotsColorStops] = useState<ColorStop[]>([
    { offset: 0, color: '#89f7fe' },
    { offset: 1, color: '#66a6ff' }
  ]);
  const [dotsGradientRotation, setDotsGradientRotation] = useState(0);

  const [isBgGradient, setIsBgGradient] = useState(false);
  const [bgGradientType, setBgGradientType] = useState<Gradient['type']>('linear');
  const [bgColorStops, setBgColorStops] = useState<ColorStop[]>([
    { offset: 0, color: '#ffffff' },
    { offset: 1, color: '#ffffff' }
  ]);
  const [bgGradientRotation, setBgGradientRotation] = useState(0);


  const qrRef = useRef<HTMLDivElement>(null);
  const qrCodeInstance = useRef<QRCodeStyling | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const initialOptions: QRCodeStylingOptions = { ...options, data: text };
    
    if (isDotsGradient) {
      const gradient: Gradient = {
        type: dotsGradientType,
        colorStops: dotsColorStops
      };
      if (dotsGradientType === 'linear') {
        gradient.rotation = dotsGradientRotation;
      }
      initialOptions.dotsOptions.gradient = gradient;
      delete initialOptions.dotsOptions.color;
    } else {
      delete initialOptions.dotsOptions.gradient;
      initialOptions.dotsOptions.color = options.dotsOptions?.color || '#000000';
    }

    if (isBgGradient) {
        const gradient: Gradient = {
          type: bgGradientType,
          colorStops: bgColorStops
        };
        if (bgGradientType === 'linear') {
          gradient.rotation = bgGradientRotation;
        }
        initialOptions.backgroundOptions.gradient = gradient;
        delete initialOptions.backgroundOptions.color;
    } else {
        delete initialOptions.backgroundOptions.gradient;
        initialOptions.backgroundOptions.color = options.backgroundOptions?.color || '#ffffff';
    }

    if (qrRef.current && !qrCodeInstance.current) {
      qrCodeInstance.current = new QRCodeStyling(initialOptions);
      qrCodeInstance.current.append(qrRef.current);
    }
    
    if (qrCodeInstance.current) {
      qrCodeInstance.current.update(initialOptions);
    }
  }, [text, options, isDotsGradient, dotsGradientType, dotsColorStops, dotsGradientRotation, isBgGradient, bgGradientType, bgColorStops, bgGradientRotation]);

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
  
  const handleColorStopChange = (stops: ColorStop[], setStops: (stops: ColorStop[]) => void, index: number, value: string) => {
    const newStops = [...stops];
    newStops[index].color = value;
    setStops(newStops);
  };

  const handleColorStopOffsetChange = (stops: ColorStop[], setStops: (stops: ColorStop[]) => void, index: number, offset: number) => {
    const newStops = [...stops];
    newStops[index].offset = offset;
    // Sort stops by offset to maintain correct gradient order
    newStops.sort((a, b) => a.offset - b.offset);
    setStops(newStops);
  };
  
  const addColorStop = (stops: ColorStop[], setStops: (stops: ColorStop[]) => void) => {
    const newStops = [...stops, { offset: 1, color: '#ffffff' }];
    // Recalculate offsets to distribute evenly
    newStops.forEach((stop, i) => {
      stop.offset = i / (newStops.length - 1);
    });
    setStops(newStops.sort((a, b) => a.offset - b.offset));
  };
  
  const removeColorStop = (stops: ColorStop[], setStops: (stops: ColorStop[]) => void, index: number) => {
    const newStops = stops.filter((_, i) => i !== index);
     // Recalculate offsets
     newStops.forEach((stop, i) => {
        stop.offset = newStops.length > 1 ? i / (newStops.length - 1) : 0;
    });
    setStops(newStops);
  };

  const GradientEditor = ({ title, isEnabled, setIsEnabled, gradientType, setGradientType, colorStops, setColorStops, rotation, setRotation }: {
    title: string,
    isEnabled: boolean,
    setIsEnabled: (val: boolean) => void,
    gradientType: Gradient['type'],
    setGradientType: (val: Gradient['type']) => void,
    colorStops: ColorStop[],
    setColorStops: (val: ColorStop[]) => void,
    rotation: number,
    setRotation: (val: number) => void,
  }) => (
    <>
      <div className="flex items-center space-x-2">
        <Switch id={`${title}-gradient-switch`} checked={isEnabled} onCheckedChange={setIsEnabled} />
        <Label htmlFor={`${title}-gradient-switch`}>Use Gradient for {title}</Label>
      </div>

      {isEnabled ? (
        <div className="space-y-4 p-3 border rounded-md bg-muted/50 transition-all duration-300">
          <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                  <Label>Type</Label>
                  <Select value={gradientType} onValueChange={(val: Gradient['type']) => setGradientType(val)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                          <SelectItem value="linear">Linear</SelectItem>
                          <SelectItem value="radial">Radial</SelectItem>
                      </SelectContent>
                  </Select>
              </div>
              {gradientType === 'linear' && (
                  <div className="space-y-2">
                      <Label>Angle</Label>
                      <div className="flex items-center gap-2">
                          <Slider min={0} max={360} step={1} value={[rotation]} onValueChange={(val) => setRotation(val[0])} className="w-full" />
                          <span className="text-sm text-muted-foreground w-12 text-right">{Math.round(rotation)}°</span>
                      </div>
                  </div>
              )}
          </div>
          
          <div className="space-y-2">
            <Label>Colors</Label>
            <div className="space-y-3">
                {colorStops.map((stop, index) => (
                    <div key={index} className="space-y-2 p-2 border rounded-md">
                        <div className="flex items-center gap-2">
                            <Input type="color" value={stop.color} onChange={(e) => handleColorStopChange(colorStops, setColorStops, index, e.target.value)} className="w-12 h-10 p-1" />
                            <span className="text-sm text-muted-foreground flex-1">Stop {index + 1}</span>
                            {colorStops.length > 2 && (
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => removeColorStop(colorStops, setColorStops, index)}>
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            )}
                        </div>
                        <div className="flex items-center gap-2">
                           <Slider
                                min={0} max={1} step={0.01}
                                value={[stop.offset]}
                                onValueChange={(val) => handleColorStopOffsetChange(colorStops, setColorStops, index, val[0])}
                                className="w-full"
                            />
                            <span className="text-sm text-muted-foreground w-12 text-right">{Math.round(stop.offset * 100)}%</span>
                        </div>
                    </div>
                ))}
            </div>
            <Button variant="outline" size="sm" onClick={() => addColorStop(colorStops, setColorStops)} className="mt-2">
              <Plus className="mr-2 h-4 w-4" /> Add Color
            </Button>
          </div>
        </div>
      ) : (
         <div className="flex items-center justify-between transition-all duration-300">
            <Label htmlFor={`${title}-color`}>{title} Color</Label>
            <Input id={`${title}-color`} type="color" value={title === 'Dots' ? options.dotsOptions?.color : options.backgroundOptions?.color} onChange={(e) => handleColorChange(title.toLowerCase() as any, e.target.value)} className="w-16 p-1" />
        </div>
      )}
    </>
  );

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
              <GradientEditor
                title="Dots"
                isEnabled={isDotsGradient}
                setIsEnabled={setIsDotsGradient}
                gradientType={dotsGradientType}
                setGradientType={setDotsGradientType}
                colorStops={dotsColorStops}
                setColorStops={setDotsColorStops}
                rotation={dotsGradientRotation}
                setRotation={setDotsGradientRotation}
              />
               <GradientEditor
                title="Background"
                isEnabled={isBgGradient}
                setIsEnabled={setIsBgGradient}
                gradientType={bgGradientType}
                setGradientType={setBgGradientType}
                colorStops={bgColorStops}
                setColorStops={setBgColorStops}
                rotation={bgGradientRotation}
                setRotation={setBgGradientRotation}
              />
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
               <div className="space-y-2">
                <Label>Corner Dot Shape</Label>
                 <Select value={options.cornersDotOptions?.type} onValueChange={(val) => handleShapeChange('cornersDot', val)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="square">Square</SelectItem>
                    <SelectItem value="dot">Dot</SelectItem>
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
        <div className="bg-white rounded-lg p-4">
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
