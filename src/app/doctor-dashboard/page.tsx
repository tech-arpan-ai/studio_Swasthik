
"use client"

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BookUser, Calendar, FilePlus, Filter, Hospital, MapPin, Search, ChevronLeft, ChevronRight } from "lucide-react";
import { format, subDays } from 'date-fns';
import type { DocumentAnalyzerOutput } from '@/ai/flows/document-analyzer';

type DocumentHistoryItem = DocumentAnalyzerOutput & {
  analyzedAt: Date;
  fileName: string;
};

// Mock Patient Data
export const mockPatients: Array<{
  id: string;
  name: string;
  age: number;
  lastVisit: Date;
  location: string;
  vaccinationHistory: { name: string; date: string }[];
  allergies: string[];
  documentHistory?: DocumentHistoryItem[];
}> = Array.from({ length: 28 }, (_, i) => ({
  id: `HID-2024-10${i < 9 ? '0' : ''}${i + 1}`,
  name: `Ramesh Kumar ${i + 1}`,
  age: 25 + (i % 15),
  lastVisit: subDays(new Date(), i * 5 + 2),
  location: "Kochi, Kerala",
  vaccinationHistory: [
    { name: "COVID-19 Dose 1", date: "2023-01-15" },
    { name: "COVID-19 Dose 2", date: "2023-03-20" },
    { name: "Tetanus", date: "2022-08-10" },
  ],
  allergies: i % 4 === 0 ? ["Peanuts"] : (i % 4 === 1 ? ["Dust", "Pollen"] : []),
  documentHistory: [],
}));

// Helper function to update mock data (simulating a database write)
export function updatePatientDocumentHistory(patientId: string, historyItem: DocumentHistoryItem) {
    const patientIndex = mockPatients.findIndex(p => p.id === patientId);
    if (patientIndex > -1) {
        if (!mockPatients[patientIndex].documentHistory) {
            mockPatients[patientIndex].documentHistory = [];
        }
        // Add to the beginning of the array to show the most recent first
        mockPatients[patientIndex].documentHistory!.unshift(historyItem);
    }
}


const ITEMS_PER_PAGE = 5;

export default function DoctorDashboardPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPatients = useMemo(() => {
    return mockPatients.filter(patient =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.id.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const totalPages = Math.ceil(filteredPatients.length / ITEMS_PER_PAGE);

  const paginatedPatients = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredPatients.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredPatients, currentPage]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  };
  
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-secondary">
        <div className="container py-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src="https://picsum.photos/seed/doc1/100/100" />
                <AvatarFallback>DS</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold">Welcome back, Dr. Sharma!</h1>
                <p className="text-muted-foreground">Here's your dashboard for today.</p>
              </div>
            </div>
            <Button>
              <FilePlus className="mr-2" />
              Register New Patient
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
                <BookUser className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mockPatients.length}</div>
                <p className="text-xs text-muted-foreground">+32 from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Upcoming Appointments</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">3 scheduled for today</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">New Registrations</CardTitle>
                <FilePlus className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+54</div>
                <p className="text-xs text-muted-foreground">in the last 7 days</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Health Camps</CardTitle>
                <Hospital className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3</div>
                <p className="text-xs text-muted-foreground">this quarter</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recent Patient Records</CardTitle>
              <CardDescription>A list of patients you have recently seen.</CardDescription>
              <div className="flex items-center gap-4 pt-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search patients by name or ID..." 
                    className="pl-10" 
                    value={searchTerm}
                    onChange={handleSearchChange}
                  />
                </div>
                <Button variant="outline">
                  <Filter className="mr-2" />
                  Filters
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient</TableHead>
                    <TableHead>Age</TableHead>
                    <TableHead>Last Visit</TableHead>
                    <TableHead>Allergies</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedPatients.length > 0 ? (
                    paginatedPatients.map((patient) => (
                      <TableRow key={patient.id}>
                        <TableCell>
                          <div className="font-medium">{patient.name}</div>
                          <div className="text-sm text-muted-foreground">{patient.id}</div>
                        </TableCell>
                        <TableCell>{patient.age}</TableCell>
                        <TableCell>{format(patient.lastVisit, 'PPP')}</TableCell>
                        <TableCell>{patient.allergies.length > 0 ? patient.allergies.join(', ') : 'None'}</TableCell>
                        <TableCell className="text-right">
                           <Button asChild variant="outline" size="sm">
                              <Link href={`/patient-record/${patient.id}`}>View Records</Link>
                           </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center h-24">
                        No patients found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
              {totalPages > 1 && (
                 <div className="flex items-center justify-between pt-4">
                    <div className="text-sm text-muted-foreground">
                        Showing {paginatedPatients.length} of {filteredPatients.length} records.
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handlePageChange(currentPage - 1)}
                          disabled={currentPage === 1}
                        >
                          <ChevronLeft className="h-4 w-4" />
                          Previous
                        </Button>
                        <span className="text-sm font-medium">
                            Page {currentPage} of {totalPages}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handlePageChange(currentPage + 1)}
                          disabled={currentPage === totalPages}
                        >
                          Next
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
