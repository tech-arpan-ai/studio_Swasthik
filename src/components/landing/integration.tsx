
"use client";

import { useState } from 'react';
import QRCode from "react-qr-code";
import { ArrowRight, UserPlus, QrCode, Stethoscope, FileText, Loader2, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslation } from '@/hooks/use-translation.tsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/logo';
import { cn } from '@/lib/utils';
import { registerWorker, type RegisterWorkerOutput } from '@/ai/flows/register-worker';

type FormData = {
  fullName: string;
  aadhaar: string;
  phone: string;
};

export function Integration() {
  const { t } = useTranslation();
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    aadhaar: '',
    phone: '',
  });
  const [healthIdData, setHealthIdData] = useState<RegisterWorkerOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await registerWorker(formData);
      setHealthIdData(result);
    } catch (err) {
      console.error("Registration failed:", err);
      setError("Failed to register worker. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setHealthIdData(null);
    setIsFormVisible(false);
    setError(null);
    setFormData({ fullName: '', aadhaar: '', phone: '' });
  };
  
  const workflowSteps = [
    {
      icon: <UserPlus className="w-8 h-8 text-primary" />,
      title: t('integration_step_1_title'),
      description: t('integration_step_1_description'),
    },
    {
      icon: <QrCode className="w-8 h-8 text-primary" />,
      title: t('integration_step_2_title'),
      description: t('integration_step_2_description'),
    },
    {
      icon: <Stethoscope className="w-8 h-8 text-primary" />,
      title: t('integration_step_3_title'),
      description: t('integration_step_3_description'),
    },
    {
      icon: <FileText className="w-8 h-8 text-primary" />,
      title: t('integration_step_4_title'),
      description: t('integration_step_4_description'),
    },
  ];

  return (
    <section id="integration" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">{t('integration_title')}</h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {t('integration_subtitle')}
            </p>
          </div>
        </div>
        <div className="mx-auto grid gap-8 py-12 lg:grid-cols-4 lg:gap-4 items-start">
          {/* Step 1: Register Worker */}
          <div className="relative flex flex-col items-center">
            <Card className="w-full text-center">
              <CardContent className="flex flex-col items-center justify-center p-6 gap-4">
                {workflowSteps[0].icon}
                <h3 className="text-lg font-bold">{workflowSteps[0].title}</h3>
                <p className="text-sm text-muted-foreground">{workflowSteps[0].description}</p>
                {!healthIdData && (
                  <Button onClick={() => setIsFormVisible(!isFormVisible)} variant="outline">
                    {isFormVisible ? 'Cancel' : 'Start Registration'}
                  </Button>
                )}
              </CardContent>
            </Card>
             <ArrowRight className="absolute top-1/2 -right-6 hidden lg:block h-12 w-12 -translate-y-1/2 text-muted-foreground/50" />
          </div>

          {/* Steps 2, 3, 4 */}
          {workflowSteps.slice(1).map((step, index) => (
            <div key={index + 1} className="relative flex flex-col items-center">
              <Card className="w-full text-center">
                <CardContent className="flex flex-col items-center justify-center p-6 gap-4">
                  {step.icon}
                  <h3 className="text-lg font-bold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
              {index < workflowSteps.length - 2 && (
                <ArrowRight className="absolute top-1/2 -right-6 hidden lg:block h-12 w-12 -translate-y-1/2 text-muted-foreground/50" />
              )}
            </div>
          ))}
        </div>
        
        {/* Dynamic Form & Card Area */}
        <div 
          className={cn(
            "transition-all duration-700 ease-in-out grid",
            isFormVisible || healthIdData ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="overflow-hidden">
            <div className="mt-8 max-w-4xl mx-auto">
              {!healthIdData ? (
                 <Card className="w-full max-w-md mx-auto">
                  <CardHeader>
                    <CardTitle className="text-2xl">Start Registration</CardTitle>
                    <CardDescription>Enter personal details to generate a portable health record ID.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="grid gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input id="fullName" placeholder="Enter your full name" value={formData.fullName} onChange={handleInputChange} required />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="aadhaar">Aadhaar Number</Label>
                        <Input id="aadhaar" placeholder="Enter your 12-digit Aadhaar number" value={formData.aadhaar} onChange={handleInputChange} required />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" type="tel" placeholder="Enter your mobile number" value={formData.phone} onChange={handleInputChange} required />
                      </div>
                      {error && <p className="text-sm text-destructive">{error}</p>}
                      <Button type="submit" className="w-full" disabled={isLoading}>
                         {isLoading ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Generating...
                            </>
                          ) : (
                            'Generate Health ID'
                          )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              ) : (
                <div className="w-full max-w-md mx-auto">
                  <Card id="health-id-card" className="bg-gradient-to-br from-primary/10 to-secondary/10 p-6">
                    <CardHeader className="flex flex-row items-start justify-between pb-4">
                      <div className="flex items-center space-x-3">
                        <Logo className="h-10 w-10 text-primary" />
                        <div>
                          <CardTitle className="text-2xl text-primary">Swasthik</CardTitle>
                          <CardDescription className="text-sm">Your Portable Health Record</CardDescription>
                        </div>
                      </div>
                       <Button onClick={handleReset} variant="ghost" size="icon">
                        <RefreshCw className="h-4 w-4" />
                        <span className="sr-only">Start Over</span>
                      </Button>
                    </CardHeader>
                    <CardContent className="flex flex-col md:flex-row items-center gap-6">
                       <div className="bg-white p-4 rounded-lg shadow-md">
                         <QRCode
                            value={JSON.stringify(healthIdData)}
                            size={128}
                            fgColor="#0A7E82"
                          />
                      </div>
                      <div className="space-y-3 text-sm">
                         <div className="font-semibold">
                          <p className="text-muted-foreground text-xs">Name</p>
                          <p>{healthIdData.fullName}</p>
                        </div>
                         <div className="font-semibold">
                          <p className="text-muted-foreground text-xs">Health ID</p>
                          <p className="font-mono text-xs">{healthIdData.healthId}</p>
                        </div>
                         <div className="font-semibold">
                          <p className="text-muted-foreground text-xs">Aadhaar</p>
                          <p>XXXX-XXXX-{healthIdData.aadhaar.slice(-4)}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                   <div className="mt-6 text-center">
                    <p className="text-sm text-muted-foreground">
                      Your Health ID is ready! Show this QR code at any partner clinic.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
