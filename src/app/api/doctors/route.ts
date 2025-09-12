import { NextResponse } from 'next/server';
import { mockDoctorStore } from '@/lib/mock-doctor-data';

export async function GET() {
  try {
    const doctors = Array.from(mockDoctorStore.values());
    return NextResponse.json(doctors, { status: 200 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("API route error (get doctors):", errorMessage);
    return NextResponse.json({ message: 'An internal server error occurred.' }, { status: 500 });
  }
}
