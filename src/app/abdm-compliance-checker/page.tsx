"use client";

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';
import { abdmComplianceChecker, type ABDMComplianceCheckerOutput } from '@/ai/flows/abdm-compliance-checker';

export default function ABDMComplianceCheckerPage() {
  const [fhirResource, setFhirResource] = useState('');
  const [result, setResult] = useState<ABDMComplianceCheckerOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const output = await abdmComplianceChecker({ fhirResource });
      setResult(output);
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-12">
        <div className="container">
          <Card className="w-full max-w-3xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl">ABDM Compliance Checker</CardTitle>
              <CardDescription>
                Paste a FHIR resource (in JSON format) to check its compliance with Ayushman Bharat Digital Health Mission (ABDM) guidelines.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="grid gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="fhir-resource">FHIR Resource (JSON)</Label>
                  <Textarea
                    id="fhir-resource"
                    placeholder='{ "resourceType": "Patient", ... }'
                    className="min-h-[200px] font-code"
                    value={fhirResource}
                    onChange={(e) => setFhirResource(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Checking...
                    </>
                  ) : (
                    'Check Compliance'
                  )}
                </Button>
              </form>

              {result && (
                <div className="mt-6">
                  <h3 className="text-lg font-semibold mb-2">Compliance Result</h3>
                  <Alert variant={result.isCompliant ? "default" : "destructive"}>
                     {result.isCompliant ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                    <AlertTitle>{result.isCompliant ? "Compliant" : "Not Compliant"}</AlertTitle>
                    <AlertDescription>
                      <pre className="whitespace-pre-wrap font-sans">{result.details}</pre>
                    </AlertDescription>
                  </Alert>
                </div>
              )}

              {error && (
                <div className="mt-6">
                   <Alert variant="destructive">
                    <XCircle className="h-4 w-4" />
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
