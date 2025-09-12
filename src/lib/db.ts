import postgres from 'postgres';
import 'dotenv/config'

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is not set');
}

// Disable prefetching so we can use the same connection for session and transactions
// prepare: false is important for Supabase connection pooling
export const sql = postgres(process.env.DATABASE_URL, { prepare: false });


async function createTables() {
    try {
        await sql`
            CREATE TABLE IF NOT EXISTS doctors (
                id SERIAL PRIMARY KEY,
                full_name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password_hash VARCHAR(255) NOT NULL,
                created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
            );
        `;
        console.log("Table 'doctors' created or already exists.");
    } catch (error) {
        console.error("Error creating tables:", error);
    }
}

// Run the setup function
createTables();

// In a real app, you might also want to set up tables for patients, etc.
// For now, we are only creating the doctors table for authentication.
