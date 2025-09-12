
"use client";

import { useState, useEffect } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mockPatientStore, type Patient } from '@/lib/mock-patient-data';
import { Users, BriefcaseMedical } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Define the Doctor type locally as the mock file is gone
export type Doctor = {
  id: number;
  full_name: string;
  email: string;
  created_at: string;
};


export default function DatabaseViewerPage() {
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [patients, setPatients] = useState<Patient[]>([]);
    const [isClient, setIsClient] = useState(false);

    const refreshData = async () => {
        // Fetch doctors from the new API endpoint
        try {
            const res = await fetch('/api/doctors');
            if (res.ok) {
                const data = await res.json();
                setDoctors(data);
            } else {
                console.error("Failed to fetch doctors");
                setDoctors([]);
            }
        } catch (error) {
            console.error("Error fetching doctors:", error);
            setDoctors([]);
        }

        // Load patients from mock store
        setPatients(Array.from(mockPatientStore.values()));
    }

    useEffect(() => {
        setIsClient(true);
        refreshData();
    }, []);

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 py-12">
                <div className="container">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h1 className="text-3xl font-bold">Database Viewer</h1>
                            <p className="text-muted-foreground">A live view of the app's databases.</p>
                        </div>
                        <Button onClick={refreshData}>Refresh Data</Button>
                    </div>

                    <div className="grid gap-8">
                        {/* Doctors Table */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <BriefcaseMedical className="w-6 h-6 text-primary" />
                                    Doctors Database (PostgreSQL)
                                </CardTitle>
                                <CardDescription>Contains registered healthcare providers.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>ID</TableHead>
                                            <TableHead>Full Name</TableHead>
                                            <TableHead>Email</TableHead>
                                            <TableHead>Registered On</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {isClient && doctors.length > 0 ? (
                                            doctors.map((doctor) => (
                                                <TableRow key={doctor.id}>
                                                    <TableCell className="font-mono text-xs">{doctor.id}</TableCell>
                                                    <TableCell>{doctor.full_name}</TableCell>
                                                    <TableCell>{doctor.email}</TableCell>
                                                    <TableCell>{new Date(doctor.created_at).toLocaleDateString()}</TableCell>
                                                </TableRow>
                                            ))
                                        ) : (
                                            <TableRow>
                                                <TableCell colSpan={4} className="text-center h-24">
                                                    {isClient ? 'No doctors found or failed to load.' : 'Loading...'}
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>

                        {/* Patients/Workers Table */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Users className="w-6 h-6 text-primary" />
                                    Migrant Workers (Patients) Database (In-Memory)
                                </CardTitle>
                                <CardDescription>Contains registered migrant workers and their basic information.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Health ID</TableHead>
                                            <TableHead>Full Name</TableHead>
                                            <TableHead>Aadhaar (Last 4)</TableHead>
                                            <TableHead>Phone</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {isClient && patients.length > 0 ? (
                                            patients.map((patient) => (
                                                <TableRow key={patient.id}>
                                                    <TableCell className="font-mono text-xs">{patient.id}</TableCell>
                                                    <TableCell>{patient.name}</TableCell>
                                                    <TableCell className="font-mono text-xs">{(patient as any).aadhaar ? `****-****-${(patient as any).aadhaar.slice(-4)}` : 'N/A'}</TableCell>
                                                    <TableCell>{(patient as any).phone || 'N/A'}</TableCell>
                                                </TableRow>
                                            ))
                                        ) : (
                                            <TableRow>
                                                <TableCell colSpan={4} className="text-center h-24">
                                                    {isClient ? 'No patients found.' : 'Loading...'}
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
