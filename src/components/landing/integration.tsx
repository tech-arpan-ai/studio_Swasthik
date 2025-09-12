
"use client";

import { useState } from 'react';
import QRCode from "react-qr-code";
import Link from 'next/link';
import { ArrowRight, UserPlus, QrCode, Stethoscope, FileText, Loader2, RefreshCw, Search } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslation } from '@/hooks/use-translation.tsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/logo';
import { cn } from '@/lib/utils';
import { registerWorker, type RegisterWorkerOutput } from '@/ai/flows/register-worker';
import { findWorkerByPhone, type FindWorkerByPhoneOutput } from '@/ai/flows/find-worker-by-phone';


type RegisterFormData = {
  fullName: string;
  aadhaar: string;
  phone: string;
};

type FindFormData = {
    phone: string;
}

export function Integration() {
  const { t } = useTranslation();
  const [activeForm, setActiveForm] = useState<'register' | 'find' | null>(null);
  
  const [registerFormData, setRegisterFormData] = useState<RegisterFormData>({
    fullName: '',
    aadhaar: '',
    phone: '',
  });
  const [findFormData, setFindFormData] = useState<FindFormData>({ phone: '' });

  const [healthIdData, setHealthIdData] = useState<RegisterWorkerOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegisterInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setRegisterFormData(prev => ({ ...prev, [id]: value }));
  };
  
  const handleFindInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFindFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleRegisterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await registerWorker(registerFormData);
      setHealthIdData(result);
      setActiveForm(null); // Hide form and show card
    } catch (err) {
      console.error("Registration failed:", err);
      setError("Failed to register worker. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFindSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await findWorkerByPhone(findFormData);
      if (result) {
        setHealthIdData(result);
        setActiveForm(null); // Hide form and show card
      } else {
        setError("No worker found with that phone number.");
      }
    } catch (err) {
      console.error("Find worker failed:", err);
      setError("Failed to find worker. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setHealthIdData(null);
    setActiveForm(null);
    setError(null);
    setRegisterFormData({ fullName: '', aadhaar: '', phone: '' });
    setFindFormData({ phone: '' });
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
                   <Button onClick={() => setActiveForm(activeForm === 'register' ? null : 'register')} variant="outline">
                    {activeForm === 'register' ? 'Cancel' : 'Start Registration'}
                  </Button>
                )}
              </CardContent>
            </Card>
             <ArrowRight className="absolute top-1/2 -right-6 hidden lg:block h-12 w-12 -translate-y-1/2 text-muted-foreground/50" />
          </div>

          {/* Step 2: Issue Health ID */}
           <div className="relative flex flex-col items-center">
              <Card className="w-full text-center">
                <CardContent className="flex flex-col items-center justify-center p-6 gap-4">
                  {workflowSteps[1].icon}
                  <h3 className="text-lg font-bold">{workflowSteps[1].title}</h3>
                  <p className="text-sm text-muted-foreground">{workflowSteps[1].description}</p>
                   {!healthIdData && (
                     <Button onClick={() => setActiveForm(activeForm === 'find' ? null : 'find')} variant="outline">
                        {activeForm === 'find' ? 'Cancel' : 'Find My ID'}
                      </Button>
                   )}
                </CardContent>
              </Card>
               <ArrowRight className="absolute top-1/2 -right-6 hidden lg:block h-12 w-12 -translate-y-1/2 text-muted-foreground/50" />
            </div>

          {/* Step 3: Scan at Clinic */}
          <div className="relative flex flex-col items-center">
            <Card className="w-full text-center">
              <CardContent className="flex flex-col items-center justify-center p-6 gap-4">
                {workflowSteps[2].icon}
                <h3 className="text-lg font-bold">{workflowSteps[2].title}</h3>
                <p className="text-sm text-muted-foreground">{workflowSteps[2].description}</p>
                 <Button asChild variant="outline">
                    <Link href="/scan">Scan Patient ID</Link>
                  </Button>
              </CardContent>
            </Card>
            <ArrowRight className="absolute top-1/2 -right-6 hidden lg:block h-12 w-12 -translate-y-1/2 text-muted-foreground/50" />
          </div>

          {/* Step 4: View Records */}
           <div className="relative flex flex-col items-center">
              <Card className="w-full text-center">
                <CardContent className="flex flex-col items-center justify-center p-6 gap-4">
                  {workflowSteps[3].icon}
                  <h3 className="text-lg font-bold">{workflowSteps[3].title}</h3>
                  <p className="text-sm text-muted-foreground">{workflowSteps[3].description}</p>
                </CardContent>
              </Card>
            </div>
        </div>
        
        {/* Dynamic Form & Card Area */}
        <div 
          className={cn(
            "transition-all duration-700 ease-in-out grid",
            activeForm || healthIdData ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="overflow-hidden">
            <div className="mt-8 max-w-4xl mx-auto">
              {!healthIdData ? (
                <>
                  {activeForm === 'register' && (
                    <Card className="w-full max-w-md mx-auto">
                      <CardHeader>
                        <CardTitle className="text-2xl">Start Registration</CardTitle>
                        <CardDescription>Enter personal details to generate a portable health record ID.</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <form onSubmit={handleRegisterSubmit} className="grid gap-4">
                          <div className="grid gap-2">
                            <Label htmlFor="fullName">Full Name</Label>
                            <Input id="fullName" placeholder="Enter your full name" value={registerFormData.fullName} onChange={handleRegisterInputChange} required />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="aadhaar">Aadhaar Number</Label>
                            <Input id="aadhaar" placeholder="Enter your 12-digit Aadhaar number" value={registerFormData.aadhaar} onChange={handleRegisterInputChange} required />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input id="phone" type="tel" placeholder="Enter your mobile number" value={registerFormData.phone} onChange={handleRegisterInputChange} required />
                          </div>
                          {error && <p className="text-sm text-destructive">{error}</p>}
                          <Button type="submit" className="w-full" disabled={isLoading}>
                             {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</> : 'Generate Health ID'}
                          </Button>
                        </form>
                      </CardContent>
                    </Card>
                  )}
                  {activeForm === 'find' && (
                     <Card className="w-full max-w-md mx-auto">
                      <CardHeader>
                        <CardTitle className="text-2xl">Find Your Health ID</CardTitle>
                        <CardDescription>Enter your phone number to retrieve your digital pass.</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <form onSubmit={handleFindSubmit} className="grid gap-4">
                          <div className="grid gap-2">
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input id="phone" type="tel" placeholder="Enter your registered mobile number" value={findFormData.phone} onChange={handleFindInputChange} required />
                          </div>
                          {error && <p className="text-sm text-destructive">{error}</p>}
                          <Button type="submit" className="w-full" disabled={isLoading}>
                             {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Searching...</> : 'Find Health ID'}
                          </Button>
                        </form>
                      </CardContent>
                    </Card>
                  )}
                </>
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

    