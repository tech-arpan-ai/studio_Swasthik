"use client";

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Loader2, Stethoscope, AlertTriangle, Activity, Brain, UserMd } from 'lucide-react';
import { symptomChecker, type SymptomCheckerOutput } from '@/ai/flows/symptom-checker';

export default function SymptomCheckerPage() {
  const [symptoms, setSymptoms] = useState('');
  const [result, setResult] = useState<SymptomCheckerOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const output = await symptomChecker({ symptoms });
      setResult(output);
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const getUrgencyInfo = (level: SymptomCheckerOutput['urgencyLevel']) => {
    switch (level) {
        case 'low':
            return {
                title: "Low Urgency",
                description: "Symptoms may not require immediate medical attention. Monitor your condition.",
                variant: "default",
                icon: <Activity className="h-4 w-4" />
            }
        case 'medium':
            return {
                title: "Medium Urgency",
                description: "It is recommended to consult a doctor soon.",
                variant: "default",
                 icon: <Activity className="h-4 w-4" />
            }
        case 'high':
            return {
                title: "High Urgency",
                description: "Please seek medical attention promptly.",
                variant: "destructive",
                icon: <AlertTriangle className="h-4 w-4" />
            }
        case 'emergency':
             return {
                title: "Emergency",
                description: "This may be a medical emergency. Please seek immediate medical attention.",
                variant: "destructive",
                 icon: <AlertTriangle className="h-4 w-4" />
            }
        default:
             return {
                title: "Analysis",
                description: "",
                variant: "default",
                 icon: <Activity className="h-4 w-4" />
            }
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-12">
        <div className="container">
          <Card className="w-full max-w-3xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Stethoscope className="w-6 h-6 text-primary" />
                AI Symptom Checker Assistant
              </CardTitle>
              <CardDescription>
                Describe your symptoms to get a preliminary analysis and guidance.
              </CardDescription>
            </CardHeader>
            <CardContent>
               <Alert variant="destructive" className="mb-6">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Disclaimer</AlertTitle>
                <AlertDescription>
                  This tool is powered by AI and does not provide medical advice. It is for informational purposes only. Consult a qualified healthcare professional for any medical concerns.
                </AlertDescription>
              </Alert>

              <form onSubmit={handleSubmit} className="grid gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="symptoms">Describe your symptoms</Label>
                  <Textarea
                    id="symptoms"
                    placeholder="e.g., 'I have a high fever, a sore throat, and a headache...'"
                    className="min-h-[150px]"
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    'Analyze Symptoms'
                  )}
                </Button>
              </form>

              {result && (
                <div className="mt-8 space-y-6">
                  <h3 className="text-xl font-semibold">Analysis Result</h3>
                  
                  <Alert variant={getUrgencyInfo(result.urgencyLevel).variant}>
                    {getUrgencyInfo(result.urgencyLevel).icon}
                    <AlertTitle>{getUrgencyInfo(result.urgencyLevel).title}</AlertTitle>
                    <AlertDescription>{getUrgencyInfo(result.urgencyLevel).description}</AlertDescription>
                  </Alert>

                  <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Preliminary Analysis</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{result.preliminaryAnalysis}</p>
                    </CardContent>
                  </Card>

                   <Card>
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2"><UserMd className="w-5 h-5 text-primary" /> Suggested Specialist</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="font-semibold text-lg">{result.suggestedSpecialist}</p>
                        <p className="text-sm text-muted-foreground">Based on the symptoms provided, you might consider consulting this type of doctor.</p>
                    </CardContent>
                  </Card>

                </div>
              )}

              {error && (
                <div className="mt-6">
                   <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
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
