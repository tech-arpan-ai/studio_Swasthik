"use client";

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Loader2, ShieldAlert, ShieldCheck, Siren } from 'lucide-react';
import { fraudDetector, type FraudDetectorInput, type FraudDetectorOutput } from '@/ai/flows/fraud-detector';
import { Progress } from '@/components/ui/progress';

export default function FraudDetectionPage() {
  const [formData, setFormData] = useState<FraudDetectorInput>({
    name: '',
    dateOfBirth: '',
    aadhaarNumber: '',
    symptoms: '',
  });
  const [result, setResult] = useState<FraudDetectorOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const output = await fraudDetector(formData);
      setResult(output);
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const getRiskColor = (score: number) => {
    if (score > 75) return 'bg-red-500';
    if (score > 40) return 'bg-yellow-500';
    return 'bg-green-500';
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-12">
        <div className="container">
          <Card className="w-full max-w-3xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Siren className="w-6 h-6 text-destructive" />
                Fraud & Data Integrity Detection
              </CardTitle>
              <CardDescription>
                Use AI to analyze patient entries for potential duplicates or fraudulent data to maintain data integrity.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="grid gap-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="e.g., Ramesh Kumar" value={formData.name} onChange={handleInputChange} required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                    <Input id="dateOfBirth" type="date" value={formData.dateOfBirth} onChange={handleInputChange} required />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="aadhaarNumber">Aadhaar Number</Label>
                  <Input id="aadhaarNumber" placeholder="Enter 12-digit Aadhaar number" value={formData.aadhaarNumber} onChange={handleInputChange} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="symptoms">Symptoms / Condition</Label>
                  <Textarea id="symptoms" placeholder="Describe patient's symptoms..." value={formData.symptoms} onChange={handleInputChange} required />
                </div>
                <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing Entry...
                    </>
                  ) : (
                    'Check for Fraud'
                  )}
                </Button>
              </form>

              {result && (
                <div className="mt-6">
                  <h3 className="text-lg font-semibold mb-4">Analysis Result</h3>
                   <Alert variant={result.riskScore > 75 ? "destructive" : "default"}>
                     {result.riskScore > 40 ? <ShieldAlert className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
                    <AlertTitle>
                        {result.isDuplicate && "Suspected Duplicate."}
                        {result.isSuspicious && !result.isDuplicate && "Suspicious Entry."}
                        {!result.isDuplicate && !result.isSuspicious && "Looks Good."}
                    </AlertTitle>
                    <AlertDescription>
                        {result.explanation}
                    </AlertDescription>
                  </Alert>
                  <div className="mt-4 space-y-2">
                    <Label>Risk Score: {result.riskScore}/100</Label>
                    <Progress value={result.riskScore} className="h-2 [&>div]:bg-red-500" />
                  </div>
                </div>
              )}

              {error && (
                <div className="mt-6">
                   <Alert variant="destructive">
                    <ShieldAlert className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
