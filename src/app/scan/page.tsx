
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { QrCode, Search } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function ScanPage() {
  const [healthId, setHealthId] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (healthId.trim()) {
      // In a real app, you might want to verify the ID format or existence here
      // before redirecting. For now, we'll just redirect.
      router.push(`/patient-record/${healthId}`);
    } else {
        setError('Please enter a valid Health ID.');
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center py-12">
        <div className="container">
          <Card className="w-full max-w-md mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <QrCode className="w-6 h-6 text-primary" />
                Find Patient Record
              </CardTitle>
              <CardDescription>
                Enter the patient's Health ID to access their records. This ID is found on their digital or physical health card.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="healthId">Patient Health ID</Label>
                  <Input
                    id="healthId"
                    placeholder="Enter Health ID (e.g., SWASTHIK-...)"
                    value={healthId}
                    onChange={(e) => {
                        setHealthId(e.target.value);
                        setError('');
                    }}
                    required
                  />
                </div>
                 {error && (
                    <Alert variant="destructive">
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}
                <Button type="submit" className="w-full">
                    <Search className="mr-2 h-4 w-4" />
                    Find Record
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}

    