'use client';

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import { useParams, notFound } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader2, Upload, FileScan, Pill, TestTube, StickyNote, AlertTriangle, User, Calendar, Droplets, History } from 'lucide-react';
import { documentAnalyzer, type DocumentAnalyzerOutput } from '@/ai/flows/document-analyzer';
import { mockPatientStore, updatePatientDocumentHistory, type Patient, type DocumentHistoryItem } from '@/lib/mock-patient-data';
import { format } from 'date-fns';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';


export default function PatientRecordPage() {
  const params = useParams();
  const id = params.id as string;
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [currentResult, setCurrentResult] = useState<DocumentAnalyzerOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [patient, setPatient] = useState<Patient | undefined>(undefined);
  
  // We use a state to force re-render when the mock data is updated.
  const [patientDataVersion, setPatientDataVersion] = useState(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (id) {
      // Fetch patient from our mock store
      const foundPatient = mockPatientStore.get(id);
      setPatient(foundPatient);
    }
  }, [id, patientDataVersion]);


  if (!isClient && patient === undefined) {
    // Still loading on the server, or initial client render
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </main>
            <Footer />
        </div>
    );
  }

  if (isClient && !patient) {
    notFound();
  }
  
  if (!patient) {
     return null; // Should be caught by the above checks
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);
    setCurrentResult(null);
    setError(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    if (selectedFile) {
      setPreviewUrl(URL.createObjectURL(selectedFile));
    } else {
      setPreviewUrl(null);
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError('Please select a file to analyze.');
      return;
    }

    setIsLoading(true);
    setCurrentResult(null);
    setError(null);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const dataUri = reader.result as string;
        const output = await documentAnalyzer({ documentImage: dataUri });
        
        // Create a history item and add it to our mock data
        const historyItem: DocumentHistoryItem = {
            ...output,
            analyzedAt: new Date(),
            fileName: file.name
        };
        updatePatientDocumentHistory(id, historyItem);

        // We can show the current result in the UI as well
        setCurrentResult(output);
        setFile(null);
        setPreviewUrl(null);
        
        // Force a re-render to update the history list
        setPatientDataVersion(v => v + 1);

        setIsLoading(false);
      };
      reader.onerror = () => {
        setError('Failed to read the file.');
        setIsLoading(false);
      };
    } catch (err) {
      setError('An unexpected error occurred during analysis. Please try again.');
      console.error(err);
      setIsLoading(false);
    }
  };

  const getDocumentTypeIcon = (type: DocumentAnalyzerOutput['documentType']) => {
    switch (type) {
      case 'prescription':
        return <Pill className="h-4 w-4" />;
      case 'lab_report':
        return <TestTube className="h-4 w-4" />;
      default:
        return <StickyNote className="h-4 w-4" />;
    }
  }
  
  const formatHistoryDate = (date: Date | string) => {
    return format(new Date(date), 'PPP p');
  }

  const renderAnalysisResult = (result: DocumentAnalyzerOutput | null) => {
    if (!result) return null;
    return (
        <div>
            <Alert>
                {getDocumentTypeIcon(result.documentType)}
                <AlertTitle>
                Document Type: <span className="capitalize font-normal">{result.documentType.replace('_', ' ')}</span>
                </AlertTitle>
                <AlertDescription>{result.summary}</AlertDescription>
            </Alert>

            {result.medications && result.medications.length > 0 && (
                <div className="mt-4">
                <h4 className="font-semibold flex items-center gap-2 mb-2"><Pill className="h-4 w-4" />Prescription</h4>
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Medication</TableHead>
                        <TableHead>Dosage</TableHead>
                        <TableHead>Frequency</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {result.medications.map((med, i) => (
                        <TableRow key={i}>
                        <TableCell>{med.name}</TableCell>
                        <TableCell>{med.dosage}</TableCell>
                        <TableCell>{med.frequency}</TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
                </div>
            )}
            
            {result.labResults && result.labResults.length > 0 && (
                <div className="mt-4">
                <h4 className="font-semibold flex items-center gap-2 mb-2"><TestTube className="h-4 w-4" />Lab Results</h4>
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Test Name</TableHead>
                        <TableHead>Value</TableHead>
                        <TableHead>Reference Range</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {result.labResults.map((lab, i) => (
                        <TableRow key={i}>
                        <TableCell>{lab.testName}</TableCell>
                        <TableCell>{lab.value} {lab.unit}</TableCell>
                        <TableCell>{lab.referenceRange || 'N/A'}</TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
                </div>
            )}
        </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-12">
        <div className="container grid md:grid-cols-3 gap-8">
          {/* Patient Details Column */}
          <div className="md:col-span-1">
             <Card>
                <CardHeader>
                    <CardTitle>Patient Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="flex items-center gap-3">
                        <User className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <p className="font-semibold">Name</p>
                          <p className="text-sm">{patient.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <p className="font-semibold">Age</p>
                          <p className="text-sm">{patient.age}</p>
                        </div>
                      </div>
                       <div className="flex items-center gap-3">
                        <Droplets className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <p className="font-semibold">Allergies</p>
                          <p className="text-sm">{patient.allergies.length > 0 ? patient.allergies.join(', ') : 'None reported'}</p>
                        </div>
                      </div>
                       <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <p className="font-semibold">Last Visit</p>
                          <p className="text-sm">{format(new Date(patient.lastVisit), 'PPP')}</p>
                        </div>
                      </div>
                </CardContent>
            </Card>
          </div>
          
          {/* Document Analysis & History Column */}
          <div className="md:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <FileScan className="w-6 h-6 text-primary" />
                  Medical Document Analyzer (OCR)
                </CardTitle>
                <CardDescription>
                  Upload a new prescription or lab report to automatically extract key information and add it to the patient's history.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="document-upload">Upload New Document</Label>
                  <div className="flex items-center gap-2">
                    <Input id="document-upload" type="file" accept="image/*" onChange={handleFileChange} />
                    <Button onClick={handleAnalyze} disabled={isLoading || !file}>
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Upload className="mr-2 h-4 w-4" />
                          Analyze & Save
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                {previewUrl && (
                  <div className="relative aspect-video w-full max-w-md mx-auto rounded-md overflow-hidden border">
                    <Image src={previewUrl} alt="Document preview" fill objectFit="contain" />
                  </div>
                )}

                {error && (
                  <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                {renderAnalysisResult(currentResult)}
              </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl flex items-center gap-2">
                        <History className="w-6 h-6 text-primary" />
                        Document History
                    </CardTitle>
                    <CardDescription>Review previously analyzed documents for this patient.</CardDescription>
                </CardHeader>
                <CardContent>
                    {patient.documentHistory && patient.documentHistory.length > 0 ? (
                        <Accordion type="single" collapsible className="w-full">
                            {patient.documentHistory.map((historyItem, index) => (
                                <AccordionItem key={index} value={`item-${index}`}>
                                    <AccordionTrigger>
                                        <div className="flex justify-between w-full pr-4">
                                            <span className="font-semibold">{historyItem.fileName}</span>
                                            <span className="text-sm text-muted-foreground">{formatHistoryDate(historyItem.analyzedAt)}</span>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="p-4 bg-muted/50 rounded-md">
                                        {renderAnalysisResult(historyItem)}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    ) : (
                        <p className="text-sm text-muted-foreground">No documents have been analyzed for this patient yet.</p>
                    )}
                </CardContent>
            </Card>

          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
    

    
