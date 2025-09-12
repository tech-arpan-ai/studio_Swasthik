
import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
  const id = params.id;
  try {
    const workers = await sql`
        SELECT health_id, full_name, aadhaar, phone, language, typical_active_hours, created_at, age, allergies FROM workers WHERE health_id = ${id}
    `;

    if (workers.length === 0) {
      return NextResponse.json({ message: 'Worker not found' }, { status: 404 });
    }

    // Convert to a plain object compatible with the frontend
    const worker = workers[0];
    const patientData = {
        id: worker.health_id,
        name: worker.full_name,
        age: worker.age, 
        lastVisit: worker.created_at, // Use created_at as last visit for now
        allergies: worker.allergies ? worker.allergies.split(',').map((s: string) => s.trim()) : [],
        documentHistory: [],
    };

    return NextResponse.json(patientData, { status: 200 });
    
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`API route error (get worker ${id}):`, errorMessage);
    return NextResponse.json({ message: 'An internal server error occurred.' }, { status: 500 });
  }
}
