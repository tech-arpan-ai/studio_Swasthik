"use client";

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Loader2, CheckCircle, XCircle, Upload, FileCheck } from 'lucide-react';
import { abdmComplianceChecker, type ABDMComplianceCheckerOutput } from '@/ai/flows/abdm-compliance-checker';

export default function ABDMComplianceCheckerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<ABDMComplianceCheckerOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);
    setResult(null);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a PDF file to check.');
      return;
    }

    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const dataUri = reader.result as string;
        const output = await abdmComplianceChecker({ pdfDocument: dataUri });
        setResult(output);
        setIsLoading(false);
      };
      reader.onerror = () => {
        setError('Failed to read the file.');
        setIsLoading(false);
      };
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error(err);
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
              <CardTitle className="text-2xl flex items-center gap-2">
                <FileCheck className="w-6 h-6 text-primary" />
                ABDM Compliance & Authenticity Checker
              </CardTitle>
              <CardDescription>
                Upload a health record in PDF format to check its authenticity and compliance with Ayushman Bharat Digital Health Mission (ABDM) guidelines.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="grid gap-6">
                <div className="grid gap-4">
                  <Label htmlFor="pdf-upload">Health Record (PDF)</Label>
                  <div className="flex items-center gap-2">
                    <Input 
                      id="pdf-upload"
                      type="file"
                      accept="application/pdf"
                      onChange={handleFileChange}
                      className="flex-1"
                    />
                     <Button type="submit" disabled={isLoading || !file} className="w-auto">
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Checking...
                        </>
                      ) : (
                         <>
                          <Upload className="mr-2 h-4 w-4" />
                          Check Compliance
                        </>
                      )}
                    </Button>
                  </div>
                   {file && <p className="text-sm text-muted-foreground">Selected: {file.name}</p>}
                </div>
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
