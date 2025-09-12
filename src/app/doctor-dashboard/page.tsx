
"use client"

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BookUser, Calendar, FilePlus, Filter, Hospital, Search, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { format } from 'date-fns';
import { type Worker, type Doctor } from '@/lib/schemas/database';


const ITEMS_PER_PAGE = 5;

// Remap worker to patient for the dashboard
type Patient = {
  id: string;
  name: string;
  age: number;
  lastVisit: string;
  allergies: string[];
}

const commonAllergies = ['Peanuts', 'Dust Mites', 'Pollen', 'Amoxicillin', 'Shellfish', 'Latex', 'None'];


export default function DoctorDashboardPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [allPatients, setAllPatients] = useState<Patient[]>([]);
  const [doctor, setDoctor] = useState<Doctor | null>(null);

  useEffect(() => {
    // Fetch logged-in doctor from localStorage
    const storedDoctor = localStorage.getItem('doctor');
    if (storedDoctor) {
      try {
        setDoctor(JSON.parse(storedDoctor));
      } catch (e) {
        console.error("Failed to parse doctor from localStorage", e);
        // Clear invalid data from localStorage
        localStorage.removeItem('doctor');
      }
    }

    async function fetchWorkers() {
        setIsLoading(true);
        try {
            const res = await fetch('/api/workers');
            if (res.ok) {
                const workers: Worker[] = await res.json();
                const patients: Patient[] = workers.map(w => {
                    // Generate random data for age and allergies
                    const age = Math.floor(Math.random() * (65 - 18 + 1)) + 18; // Age between 18 and 65
                    
                    const hasAllergies = Math.random() > 0.3; // 70% chance of having allergies
                    let allergies: string[] = [];
                    if (hasAllergies) {
                        const allergyCount = Math.floor(Math.random() * 2) + 1; // 1 or 2 allergies
                        const availableAllergies = commonAllergies.filter(a => a !== 'None');
                        for (let i = 0; i < allergyCount; i++) {
                            const randomIndex = Math.floor(Math.random() * availableAllergies.length);
                            const selectedAllergy = availableAllergies.splice(randomIndex, 1)[0];
                            if (selectedAllergy) {
                                allergies.push(selectedAllergy);
                            }
                        }
                    }

                    return {
                        id: w.health_id,
                        name: w.full_name,
                        age: age,
                        lastVisit: new Date().toISOString(), // Default date
                        allergies: allergies.length > 0 ? allergies : [],
                    };
                });
                setAllPatients(patients);
            } else {
                 console.error("Failed to fetch workers for dashboard");
                 setAllPatients([]);
            }
        } catch (error) {
            console.error("Error fetching workers for dashboard:", error);
            setAllPatients([]);
        } finally {
            setIsLoading(false);
        }
    }
    fetchWorkers();
  }, []);
  
  const filteredPatients = useMemo(() => {
    return allPatients.filter(patient =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.id.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, allPatients]);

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

  const formatLastVisit = (date: Date | string) => {
    return format(new Date(date), 'PPP');
  }

  const getInitials = (name: string) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-secondary">
        <div className="container py-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={`https://picsum.photos/seed/${doctor?.id || 'doc1'}/100/100`} />
                <AvatarFallback>{getInitials(doctor?.full_name || 'Dr')}</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold">Welcome, {doctor?.full_name || 'Doctor'}!</h1>
                <p className="text-muted-foreground">Doctor's Portal</p>
              </div>
            </div>
             <Button asChild>
              <Link href="/get-health-id">
                <FilePlus className="mr-2" />
                Register New Patient
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
                <BookUser className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{allPatients.length}</div>
                <p className="text-xs text-muted-foreground">+{allPatients.length} since launch</p>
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
                <div className="text-2xl font-bold">+{allPatients.length}</div>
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
              <CardTitle>Patient Records</CardTitle>
              <CardDescription>Select a patient to view their records or create a new prescription.</CardDescription>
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
                  {isLoading ? (
                     <TableRow>
                      <TableCell colSpan={5} className="text-center h-24">
                        <Loader2 className="h-6 w-6 animate-spin mx-auto" />
                      </TableCell>
                    </TableRow>
                  ) : paginatedPatients.length > 0 ? (
                    paginatedPatients.map((patient) => (
                      <TableRow key={patient.id}>
                        <TableCell>
                          <div className="font-medium">{patient.name}</div>
                          <div className="text-sm text-muted-foreground">{patient.id}</div>
                        </TableCell>
                        <TableCell>{patient.age}</TableCell>
                        <TableCell>{formatLastVisit(new Date(patient.lastVisit))}</TableCell>
                        <TableCell>{patient.allergies.length > 0 ? patient.allergies.join(', ') : 'None'}</TableCell>
                        <TableCell className="text-right">
                           <Button asChild variant="outline" size="sm">
                              <Link href={`/patient-record/${patient.id}`}>View & Prescribe</Link>
                           </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center h-24">
                       'No patients found.'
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
