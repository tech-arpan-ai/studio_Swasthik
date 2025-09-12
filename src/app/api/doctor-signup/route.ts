import { NextResponse } from 'next/server';
import { addDoctor } from '@/lib/mock-doctor-data';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, password } = body;

    // Basic validation
    if (!fullName || !email || !password) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    try {
      const newDoctor = addDoctor({ fullName, email, password });
      return NextResponse.json({ message: 'Signup successful', data: newDoctor }, { status: 201 });
    } catch (error) {
        if (error instanceof Error && error.message.includes('already exists')) {
            return NextResponse.json({ message: error.message }, { status: 409 }); // 409 Conflict
        }
        throw error; // Re-throw other errors
    }
    
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("API route error (signup):", errorMessage);
    return NextResponse.json({ message: 'An internal server error occurred.' }, { status: 500 });
  }
}
