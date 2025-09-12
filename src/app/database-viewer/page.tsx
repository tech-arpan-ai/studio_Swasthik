"use client";

import { useState, useEffect } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Users, BriefcaseMedical } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Define the Doctor type based on the database table
export type Doctor = {
  id: number;
  full_name: string;
  email: string;
  created_at: string;
};

// Define the Worker type based on the new database table
export type Worker = {
  health_id: string;
  full_name: string;
  aadhaar: string;
  phone: string;
  language: string | null;
  typical_active_hours: string | null;
  created_at: string;
};


export default function DatabaseViewerPage() {
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [workers, setWorkers] = useState<Worker[]>([]);
    const [isClient, setIsClient] = useState(false);

    const refreshData = async () => {
        // Fetch doctors from the API endpoint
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

        // Fetch workers from the new API endpoint
        try {
            const res = await fetch('/api/workers');
            if (res.ok) {
                const data = await res.json();
                setWorkers(data);
            } else {
                console.error("Failed to fetch workers");
                setWorkers([]);
            }
        } catch (error) {
            console.error("Error fetching workers:", error);
            setWorkers([]);
        }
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
                            <p className="text-muted-foreground">A view of the app's database tables.</p>
                        </div>
                        <Button onClick={refreshData}>Refresh Data</Button>
                    </div>

                    <div className="grid gap-8">
                        {/* Doctors Table */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <BriefcaseMedical className="w-6 h-6 text-primary" />
                                    Doctors Table (Live)
                                </CardTitle>
                                <CardDescription>Contains registered healthcare providers from the live database.</CardDescription>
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

                        {/* Workers Table */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Users className="w-6 h-6 text-primary" />
                                    Workers (Patients) Table (Live)
                                </CardTitle>
                                <CardDescription>Contains registered migrant workers from the live database.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Health ID</TableHead>
                                            <TableHead>Full Name</TableHead>
                                            <TableHead>Language</TableHead>
                                            <TableHead>Active Hours</TableHead>
                                            <TableHead>Registered On</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {isClient && workers.length > 0 ? (
                                            workers.map((worker) => (
                                                <TableRow key={worker.health_id}>
                                                    <TableCell className="font-mono text-xs">{worker.health_id}</TableCell>
                                                    <TableCell>{worker.full_name}</TableCell>
                                                    <TableCell>{worker.language || 'N/A'}</TableCell>
                                                    <TableCell>{worker.typical_active_hours || 'N/A'}</TableCell>
                                                    <TableCell>{new Date(worker.created_at).toLocaleDateString()}</TableCell>
                                                </TableRow>
                                            ))
                                        ) : (
                                            <TableRow>
                                                <TableCell colSpan={5} className="text-center h-24">
                                                    {isClient ? 'No workers found.' : 'Loading...'}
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
