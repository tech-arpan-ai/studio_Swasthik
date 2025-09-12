import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function GET() {
  try {
    // Select all doctors but exclude the password_hash for security
    const doctors = await sql`
        SELECT id, full_name, email, created_at FROM doctors
    `;
    return NextResponse.json(doctors, { status: 200 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("API route error (get doctors):", errorMessage);
    return NextResponse.json({ message: 'An internal server error occurred.' }, { status: 500 });
  }
}
