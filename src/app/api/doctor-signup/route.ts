import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';
import bcrypt from 'bcrypt';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, password } = body;

    // Basic validation
    if (!fullName || !email || !password) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }
    
    // Check if user already exists
    const existingUsers = await sql`
        SELECT id FROM doctors WHERE email = ${email}
    `;

    if (existingUsers.length > 0) {
        return NextResponse.json({ message: 'A doctor with this email already exists.' }, { status: 409 }); // 409 Conflict
    }

    // Hash the password
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);
    
    // Insert new user
    const newUser = await sql`
      INSERT INTO doctors (full_name, email, password_hash)
      VALUES (${fullName}, ${email}, ${passwordHash})
      RETURNING id, full_name, email;
    `;

    return NextResponse.json({ message: 'Signup successful', data: newUser[0] }, { status: 201 });
    
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("API route error (signup):", errorMessage);
    // Check for specific database errors if needed
    if (errorMessage.includes('unique constraint')) {
       return NextResponse.json({ message: 'A doctor with this email already exists.' }, { status: 409 });
    }
    return NextResponse.json({ message: 'An internal server error occurred.' }, { status: 500 });
  }
}
