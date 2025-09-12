import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';
import { mockPatientStore } from '@/lib/mock-patient-data';

export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
  const id = params.id;
  try {
    // First, try to get the base worker data from the database.
    const workers = await sql`
      SELECT health_id, full_name, aadhaar, phone FROM workers WHERE health_id = ${id}
    `;

    if (workers.length === 0) {
      return NextResponse.json({ message: 'Worker not found' }, { status: 404 });
    }
    const workerFromDb = workers[0];
    
    // Then, get the additional mock data (like allergies, history) from the in-memory store.
    // In a full app, this would also come from related database tables.
    const workerFromMock = mockPatientStore.get(id);

    // Combine the data. DB is the source of truth for core details.
    const combinedWorkerData = {
        id: workerFromDb.health_id,
        name: workerFromDb.full_name,
        aadhaar: workerFromDb.aadhaar,
        phone: workerFromDb.phone,
        // Properties from mock store
        age: workerFromMock?.age || 0,
        lastVisit: workerFromMock?.lastVisit || new Date().toISOString(),
        location: workerFromMock?.location || "Unknown",
        vaccinationHistory: workerFromMock?.vaccinationHistory || [],
        allergies: workerFromMock?.allergies || [],
        documentHistory: workerFromMock?.documentHistory || [],
    };

    return NextResponse.json(combinedWorkerData, { status: 200 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`API route error (get worker ${id}):`, errorMessage);
    return NextResponse.json({ message: 'An internal server error occurred.' }, { status: 500 });
  }
}
