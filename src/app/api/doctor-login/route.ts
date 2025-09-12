import { NextResponse } from 'next/server';
import { findDoctorByEmail } from '@/lib/mock-doctor-data';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ message: 'Missing email or password' }, { status: 400 });
    }

    const doctor = findDoctorByEmail(email);

    // In a real app, you would compare a hashed password.
    // Here we do a simple string comparison for demonstration.
    if (doctor && doctor.passwordHash === password) {
      // Authentication successful
      // IMPORTANT: Do not send the password hash back to the client.
      const { passwordHash, ...doctorData } = doctor;
      return NextResponse.json({ message: 'Login successful', doctor: doctorData }, { status: 200 });
    } else {
      // Authentication failed
      return NextResponse.json({ message: 'Invalid email or password' }, { status: 401 });
    }

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("API route error (login):", errorMessage);
    return NextResponse.json({ message: 'An internal server error occurred.' }, { status: 500 });
  }
}
