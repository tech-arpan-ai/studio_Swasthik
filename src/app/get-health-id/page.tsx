
"use client";

import { useState, useEffect } from 'react';
import QRCode from "react-qr-code";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Logo } from '@/components/logo';
import { registerWorker, type RegisterWorkerOutput } from '@/ai/flows/register-worker';
import { Loader2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';


type FormData = {
  fullName: string;
  aadhaar: string;
  phone: string;
  age: string; // Use string for form input
  allergies: string;
};


export default function GetHealthIdPage() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    aadhaar: '',
    phone: '',
    age: '',
    allergies: '',
  });
  const [healthIdData, setHealthIdData] = useState<RegisterWorkerOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await registerWorker({
          ...formData,
          age: parseInt(formData.age, 10), // Convert age to number
          allergies: formData.allergies,
      });
      setHealthIdData(result);
    } catch (err) {
      console.error("Registration failed:", err);
      setError("Failed to register worker. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center py-12">
        <div className="container">
          {!healthIdData ? (
            <Card className="w-full max-w-md mx-auto">
              <CardHeader>
                <CardTitle className="text-2xl">Create Your Health ID</CardTitle>
                <CardDescription>Enter your information to generate a portable health record ID.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" placeholder="Enter your full name" value={formData.fullName} onChange={handleInputChange} required />
                  </div>
                   <div className="grid gap-2">
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" type="number" placeholder="Enter your age" value={formData.age} onChange={handleInputChange} required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="aadhaar">Aadhaar Number</Label>
                    <Input id="aadhaar" placeholder="Enter your 12-digit Aadhaar number" value={formData.aadhaar} onChange={handleInputChange} required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="Enter your mobile number" value={formData.phone} onChange={handleInputChange} required />
                  </div>
                   <div className="grid gap-2">
                    <Label htmlFor="allergies">Allergies</Label>
                    <Textarea id="allergies" placeholder="e.g., Peanuts, Dust, Pollen (comma-separated)" value={formData.allergies} onChange={handleInputChange} />
                    <p className="text-xs text-muted-foreground">Separate multiple allergies with a comma. Leave blank if none.</p>
                  </div>
                   {error && <p className="text-sm text-destructive">{error}</p>}
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</> : 'Generate Health ID'}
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
                </CardHeader>
                <CardContent className="flex flex-col md:flex-row items-center gap-6">
                  <div className="bg-white p-4 rounded-lg shadow-md">
                     {isClient && (
                        <QRCode
                          value={JSON.stringify(healthIdData)}
                          size={128}
                          fgColor="#0A7E82"
                        />
                     )}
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
              <div className="mt-6 flex justify-center gap-4">
                <Button onClick={handlePrint}>Print / Save as PDF</Button>
                <Button variant="outline" onClick={() => setHealthIdData(null)}>Create New ID</Button>              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
       <style jsx global>{\`
          @media print {
            body {
              background-color: #fff;
            }
            #health-id-card {
              box-shadow: none;
              border: 1px solid #ccc;
              margin: 0;
              width: 100%;
              height: 100%;
            }
            .flex.flex-col.min-h-screen > *:not(main),
            .mt-6.flex.justify-center.gap-4 {
              display: none;
            }
            main {
              padding: 0;
            }
          }
      \`}</style>
    </div>
  );
}
