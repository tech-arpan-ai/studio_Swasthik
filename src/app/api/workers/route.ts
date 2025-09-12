import { NextResponse } from 'next/server';
import { mockPatientStore } from '@/lib/mock-patient-data';

export async function GET() {
  try {
    const workers = Array.from(mockPatientStore.values()).map(p => ({
        health_id: p.id,
        full_name: p.name,
        aadhaar: "XXXX-XXXX-1234", // Mock aadhaar
        phone: "9876543210", // Mock phone
        language: 'English',
        typical_active_hours: '9 AM - 5 PM',
        created_at: p.lastVisit,
    }));
    return NextResponse.json(workers, { status: 200 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("API route error (get workers):", errorMessage);
    return NextResponse.json({ message: 'An internal server error occurred.' }, { status: 500 });
  }
}
