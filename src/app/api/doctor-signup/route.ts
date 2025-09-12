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
      // IMPORTANT: Do not send the password hash back to the client.
      const { passwordHash, ...doctorData } = newDoctor;
      return NextResponse.json({ message: 'Signup successful', data: doctorData }, { status: 201 });
    } catch (error) {
        if (error instanceof Error && error.message.includes('already exists')) {
            return NextResponse.json({ message: error.message }, { status: 409 }); // 409 Conflict
        }
        // For other unexpected errors during doctor creation
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred during signup.";
        console.error("API route error (signup - addDoctor):", errorMessage);
        return NextResponse.json({ message: 'An internal server error occurred.' }, { status: 500 });
    }
    
  } catch (error) {
    // For errors parsing the request body or other top-level issues
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("API route error (signup):", errorMessage);
    return NextResponse.json({ message: 'An internal server error occurred.' }, { status: 500 });
  }
}
