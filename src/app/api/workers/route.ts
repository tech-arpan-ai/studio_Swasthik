import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function GET() {
  try {
    const workers = await sql`
        SELECT health_id, full_name, aadhaar, phone, language, typical_active_hours, created_at, age, allergies FROM workers ORDER BY created_at DESC
    `;
    return NextResponse.json(workers, { status: 200 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("API route error (get workers):", errorMessage);
    return NextResponse.json({ message: 'An internal server error occurred.' }, { status: 500 });
  }
}
