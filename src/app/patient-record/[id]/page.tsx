'use client';

import { useState, useMemo, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader2, FileScan, Pill, History, Plus, Trash2, Download, AlertTriangle, User, Calendar, Droplets } from 'lucide-react';
import { generatePrescription } from '@/ai/flows/generate-prescription';
import { type GeneratePrescriptionInput, type GeneratePrescriptionOutput, type MedicationInput } from '@/lib/schemas/prescription';
import { mockPatientStore, type Patient, type DocumentHistoryItem, updatePatientDocumentHistory } from '@/lib/mock-patient-data';
import { format } from 'date-fns';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Textarea } from '@/components/ui/textarea';
import { Logo } from '@/components/logo';


export default function PatientRecordPage() {
  const params = useParams();
  const id = params.id as string;
  
  const [patient, setPatient] = useState<Patient | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [patientDataVersion, setPatientDataVersion] = useState(0);

  // State for new prescription
  const [medications, setMedications] = useState<MedicationInput[]>([{ name: '', dosage: '', frequency: '' }]);
  const [notes, setNotes] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPrescription, setGeneratedPrescription] = useState<GeneratePrescriptionOutput | null>(null);

  useEffect(() => {
    if (!id) return;
    
    const fetchPatientData = async () => {
        setIsLoading(true);
        setError(null);
        try {
            // NOTE: We're using mock data for patient history, but in a real app,
            // the primary patient data might come from a DB lookup.
            const patientData = mockPatientStore.get(id);
            if (patientData) {
                setPatient(patientData);
            } else {
                 // Fallback or error if not in mock store either (e.g., a newly created DB user)
                 // In a full DB app, we'd fetch from /api/workers/[id] here.
                 setError(`The patient record with ID "${id}" could not be found.`);
            }
        } catch (err) {
             setError('An error occurred while fetching patient data.');
             console.error(err);
        } finally {
            setIsLoading(false);
        }
    };
    
    fetchPatientData();
  }, [id, patientDataVersion]);
  

  if (isLoading) {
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

  if (error || !patient) {
     return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 flex items-center justify-center text-center">
               <div>
                  <h1 className="text-2xl font-bold">Patient Not Found</h1>
                  <p className="text-muted-foreground">{error || `The patient record with ID "${id}" could not be found.`}</p>
               </div>
            </main>
            <Footer />
        </div>
    );
  }
  
  const handleMedicationChange = (index: number, field: keyof MedicationInput, value: string) => {
    const newMedications = [...medications];
    newMedications[index][field] = value;
    setMedications(newMedications);
  };

  const addMedicationRow = () => {
    setMedications([...medications, { name: '', dosage: '', frequency: '' }]);
  };

  const removeMedicationRow = (index: number) => {
    const newMedications = medications.filter((_, i) => i !== index);
    setMedications(newMedications);
  };

  const handleGeneratePrescription = async () => {
    if (!patient) return;
    setIsGenerating(true);
    setError(null);
    setGeneratedPrescription(null);

    const prescriptionInput: GeneratePrescriptionInput = {
      patientName: patient.name,
      patientAge: patient.age,
      doctorName: "Dr. Sharma",
      clinicName: "Swasthik Digital Clinic",
      medications: medications.filter(m => m.name.trim() !== ''),
      notes: notes,
    };

    try {
      const result = await generatePrescription(prescriptionInput);
      setGeneratedPrescription(result);
      
      // Also add it to patient history
      const historyItem: DocumentHistoryItem = {
          analyzedAt: new Date(),
          fileName: `Prescription - ${format(new Date(), 'PPP')}`,
          documentType: 'prescription',
          medications: result.medications,
          labResults: [],
          summary: result.notes,
      };
      updatePatientDocumentHistory(id, historyItem);
      setPatientDataVersion(v => v + 1);
      
      // Reset form
      setMedications([{ name: '', dosage: '', frequency: '' }]);
      setNotes('');

    } catch (err) {
      setError("Failed to generate prescription. Please try again.");
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    window.print();
  }

  const formatHistoryDate = (date: Date | string) => {
    return format(new Date(date), 'PPP p');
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
                          <p className="text-sm">{patient.age || 'N/A'}</p>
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
          
          {/* Prescription & History Column */}
          <div className="md:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <FileScan className="w-6 h-6 text-primary" />
                  Create Digital Prescription
                </CardTitle>
                <CardDescription>
                  Fill out the form below to generate a new digital prescription for the patient.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                 {/* Prescription Form */}
                <div className="space-y-4">
                    <Label className="font-semibold">Medications</Label>
                    {medications.map((med, index) => (
                        <div key={index} className="flex items-center gap-2">
                            <Input placeholder="Medication Name" value={med.name} onChange={e => handleMedicationChange(index, 'name', e.target.value)} />
                            <Input placeholder="Dosage (e.g., 500mg)" value={med.dosage} onChange={e => handleMedicationChange(index, 'dosage', e.target.value)} />
                            <Input placeholder="Frequency (e.g., 1-0-1)" value={med.frequency} onChange={e => handleMedicationChange(index, 'frequency', e.target.value)} />
                            <Button variant="ghost" size="icon" onClick={() => removeMedicationRow(index)} disabled={medications.length === 1}>
                                <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                        </div>
                    ))}
                    <Button variant="outline" size="sm" onClick={addMedicationRow}>
                        <Plus className="w-4 h-4 mr-2" /> Add Medication
                    </Button>
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="notes">Additional Notes</Label>
                    <Textarea id="notes" placeholder="e.g., Follow up in 2 weeks, drink plenty of water..." value={notes} onChange={e => setNotes(e.target.value)} />
                </div>
                
                <Button onClick={handleGeneratePrescription} disabled={isGenerating}>
                    {isGenerating ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
                    ) : (
                        "Generate & Save Prescription"
                    )}
                </Button>
                
                {error && (
                  <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {generatedPrescription && (
                <Card>
                    <CardHeader>
                        <CardTitle>New Prescription Ready</CardTitle>
                        <CardDescription>The digital prescription has been generated and saved to the patient's record.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <div id="prescription-to-print" className="p-4 border rounded-lg bg-background">
                            <header className="flex items-center justify-between pb-4 border-b">
                                <div>
                                    <h2 className="font-bold text-lg">{generatedPrescription.clinicName}</h2>
                                    <p className="text-sm">{generatedPrescription.doctorName}</p>
                                </div>
                                <Logo className="h-10 w-10 text-primary" />
                            </header>
                            <div className="flex justify-between py-4 text-sm">
                                <div>
                                    <p className="font-bold">{generatedPrescription.patientName}</p>
                                    <p>Age: {generatedPrescription.patientAge}</p>
                                </div>
                                <p>Date: {format(new Date(), 'PPP')}</p>
                            </div>
                            <main>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Medication</TableHead>
                                            <TableHead>Dosage</TableHead>
                                            <TableHead>Frequency</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {generatedPrescription.medications.map((med, i) => (
                                            <TableRow key={i}>
                                                <TableCell>{med.name}</TableCell>
                                                <TableCell>{med.dosage}</TableCell>
                                                <TableCell>{med.frequency}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                {generatedPrescription.notes && (
                                    <div className="mt-4">
                                        <h4 className="font-bold">Notes:</h4>
                                        <p className="text-sm text-muted-foreground">{generatedPrescription.notes}</p>
                                    </div>
                                )}
                            </main>
                            <footer className="mt-6 pt-4 border-t text-center text-xs text-muted-foreground">
                                <p>This is a digitally generated prescription.</p>
                            </footer>
                        </div>
                        <div className="mt-4 flex justify-end">
                            <Button onClick={handlePrint}>
                                <Download className="w-4 h-4 mr-2" />
                                Download / Print
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}

            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl flex items-center gap-2">
                        <History className="w-6 h-6 text-primary" />
                        Patient Medical History
                    </CardTitle>
                    <CardDescription>Review previously generated prescriptions for this patient.</CardDescription>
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
                                        <div>
                                            <Alert>
                                                <Pill className="h-4 w-4" />
                                                <AlertTitle>
                                                Document Type: <span className="capitalize font-normal">{historyItem.documentType.replace('_', ' ')}</span>
                                                </AlertTitle>
                                                <AlertDescription>{historyItem.summary}</AlertDescription>
                                            </Alert>
                                            {historyItem.medications && historyItem.medications.length > 0 && (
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
                                                        {historyItem.medications.map((med, i) => (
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
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    ) : (
                        <p className="text-sm text-muted-foreground">No medical history has been recorded for this patient yet.</p>
                    )}
                </CardContent>
            </Card>

          </div>
        </div>
      </main>
      <Footer />
       <style jsx global>{`
          @media print {
            body {
              background-color: #fff;
            }
            main {
              padding: 0;
            }
            .container {
                display: block;
                width: 100%;
                max-width: 100%;
                padding: 0;
            }
            #prescription-to-print {
              box-shadow: none;
              border: none;
              margin: 0;
              width: 100%;
              height: 100%;
            }
            .flex.flex-col.min-h-screen > *:not(main),
            .md\\:col-span-1,
            .md\\:col-span-2.space-y-8 > .card:not(:has(#prescription-to-print)),
            .mt-4.flex.justify-end {
              display: none;
            }
          }
      `}</style>
    </div>
  );
}
