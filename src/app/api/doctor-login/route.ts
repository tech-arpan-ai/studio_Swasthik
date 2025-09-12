import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';
import bcrypt from 'bcrypt';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ message: 'Missing email or password' }, { status: 400 });
    }

    // Find the user by email
    const users = await sql`
        SELECT id, full_name, email, password_hash FROM doctors WHERE email = ${email}
    `;

    if (users.length === 0) {
      return NextResponse.json({ message: 'Invalid email or password' }, { status: 401 });
    }

    const user = users[0];
    const passwordMatch = await bcrypt.compare(password, user.password_hash);

    if (passwordMatch) {
      // Authentication successful
      // IMPORTANT: Do not send the password hash back to the client.
      const { password_hash, ...doctorData } = user;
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
