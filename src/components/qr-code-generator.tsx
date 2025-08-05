
"use client";

import { useState, useEffect, useRef, type ChangeEvent } from 'react';
import QRCodeStyling, { type Options as QRCodeStylingOptions, type FileExtension, type Gradient } from 'qr-code-styling';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Download, Upload, QrCode, Plus, Trash2, Palette, BoxSelect, Droplets, Image as ImageIcon } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type ColorStop = { offset: number; color: string };

const QrCodeGenerator = () => {
  const { toast } = useToast();
  const [text, setText] = useState('https://firebasestudio.com');
  const [logoSize, setLogoSize] = useState(0.5);
  const [hideBackgroundDots, setHideBackgroundDots] = useState(true);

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
      margin: 10,
      imageSize: 0.5,
      hideBackgroundDots: true,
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
    const imageOptions = {
        ...options.imageOptions,
        imageSize: logoSize,
        hideBackgroundDots: hideBackgroundDots,
    };
    const initialOptions: QRCodeStylingOptions = { ...options, data: text, imageOptions };
    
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

    if (qrRef.current) {
        if (!qrCodeInstance.current) {
            qrCodeInstance.current = new QRCodeStyling(initialOptions);
            qrCodeInstance.current.append(qrRef.current);
        } else {
            qrCodeInstance.current.update(initialOptions);
        }
    }
  }, [text, options, isDotsGradient, dotsGradientType, dotsColorStops, dotsGradientRotation, isBgGradient, bgGradientType, bgColorStops, bgGradientRotation, logoSize, hideBackgroundDots]);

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
    newStops.sort((a, b) => a.offset - b.offset);
    setStops(newStops);
  };
  
  const addColorStop = (stops: ColorStop[], setStops: (stops: ColorStop[]) => void) => {
    if (stops.length >= 5) {
        toast({ title: "Gradient Limit", description: "You can add a maximum of 5 color stops.", variant: "destructive" });
        return;
    }
    const newStops = [...stops, { offset: 1, color: '#ffffff' }];
    newStops.forEach((stop, i) => {
      stop.offset = i / (newStops.length - 1);
    });
    setStops(newStops.sort((a, b) => a.offset - b.offset));
  };
  
  const removeColorStop = (stops: ColorStop[], setStops: (stops: ColorStop[]) => void, index: number) => {
    const newStops = stops.filter((_, i) => i !== index);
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
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Switch id={`${title}-gradient-switch`} checked={isEnabled} onCheckedChange={setIsEnabled} />
        <Label htmlFor={`${title}-gradient-switch`}>Use Gradient</Label>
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
            <Label htmlFor={`${title}-color`}>Solid Color</Label>
            <Input id={`${title}-color`} type="color" value={title === 'Dots' ? options.dotsOptions?.color : options.backgroundOptions?.color} onChange={(e) => handleColorChange(title.toLowerCase() as any, e.target.value)} className="w-16 p-1" />
        </div>
      )}
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mx-auto">
      <div className="md:col-span-2 space-y-6">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center text-lg"><QrCode className="mr-2 h-5 w-5 text-primary"/> Customize Your QR Code</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-2 mb-6">
                    <Label htmlFor="text-input" className="font-semibold">Enter URL or Text</Label>
                    <Input id="text-input" value={text} onChange={handleTextChange} placeholder="e.g., https://example.com" />
                </div>
                <Tabs defaultValue="color" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="color"><Palette className="mr-2" />Colors</TabsTrigger>
                        <TabsTrigger value="shape"><BoxSelect className="mr-2"/>Shapes & Logo</TabsTrigger>
                        <TabsTrigger value="download"><Download className="mr-2"/>Download</TabsTrigger>
                    </TabsList>

                    <TabsContent value="color" className="mt-6 space-y-6">
                       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <Card className="p-4">
                                <CardHeader className="p-2"><CardTitle className="text-base flex items-center"><Droplets className="mr-2 h-4 w-4 text-primary"/>Dots</CardTitle></CardHeader>
                                <CardContent className="p-2">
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
                                </CardContent>
                            </Card>
                            <Card className="p-4">
                                <CardHeader className="p-2"><CardTitle className="text-base flex items-center"><Palette className="mr-2 h-4 w-4 text-primary"/>Background</CardTitle></CardHeader>
                                <CardContent className="p-2">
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
                                </CardContent>
                            </Card>
                       </div>
                    </TabsContent>

                    <TabsContent value="shape" className="mt-6 space-y-6">
                         <Card className="p-4">
                            <CardHeader className="p-2"><CardTitle className="text-base flex items-center"><BoxSelect className="mr-2 h-4 w-4 text-primary"/>Shapes</CardTitle></CardHeader>
                            <CardContent className="p-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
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
                            </CardContent>
                        </Card>
                        <Card className="p-4">
                            <CardHeader className="p-2"><CardTitle className="text-base flex items-center"><ImageIcon className="mr-2 h-4 w-4 text-primary"/>Logo</CardTitle></CardHeader>
                            <CardContent className="p-2 space-y-4">
                                <input type="file" ref={fileInputRef} onChange={handleLogoUpload} accept="image/png, image/jpeg, image/svg+xml" className="hidden" />
                                <Button variant="outline" onClick={() => fileInputRef.current?.click()} className="w-full">
                                    <Upload className="mr-2 h-4 w-4" />
                                    {options.image ? 'Change Logo' : 'Upload Logo'}
                                </Button>
                                {options.image && (
                                    <>
                                        <div className="space-y-2">
                                            <Label>Logo Size</Label>
                                            <div className="flex items-center gap-2">
                                                <Slider min={0.1} max={0.9} step={0.05} value={[logoSize]} onValueChange={(val) => setLogoSize(val[0])} className="w-full" />
                                                <span className="text-sm text-muted-foreground w-12 text-right">{Math.round(logoSize * 100)}%</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Switch id="hide-dots-switch" checked={hideBackgroundDots} onCheckedChange={setHideBackgroundDots} />
                                            <Label htmlFor="hide-dots-switch">Hide dots behind logo</Label>
                                        </div>
                                    </>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>
                    
                    <TabsContent value="download" className="mt-6">
                        <Card className="p-4">
                             <CardHeader className="p-2"><CardTitle className="text-base">Download</CardTitle></CardHeader>
                             <CardContent className="p-2">
                                <Button onClick={() => handleDownload('png')} className="w-full">
                                    <Download className="mr-2 h-4 w-4" />
                                    Download PNG
                                </Button>
                             </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
      </div>

      <div className="md:col-span-1">
        <Card className="flex flex-col items-center justify-center p-8 sticky top-4 h-fit">
            <CardHeader>
                <CardTitle>QR Code Preview</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center gap-4 p-0">
                <div className="bg-white rounded-lg p-4 shadow-md">
                    <div ref={qrRef} />
                </div>
                <span className="font-semibold tracking-widest text-lg">SCAN ME</span>
            </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default QrCodeGenerator;
