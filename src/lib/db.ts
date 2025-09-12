import postgres from 'postgres';
import 'dotenv/config'

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is not set');
}

// Disable prefetching so we can use the same connection for session and transactions
// prepare: false is important for Supabase connection pooling
// Adding connect_timeout to handle potential cold starts or network latency
export const sql = postgres(process.env.DATABASE_URL, { 
  prepare: false,
  connect_timeout: 60 // Increase timeout to 60 seconds
});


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
        
        await sql`
            CREATE TABLE IF NOT EXISTS workers (
                health_id VARCHAR(255) PRIMARY KEY,
                full_name VARCHAR(255) NOT NULL,
                aadhaar VARCHAR(255) NOT NULL,
                phone VARCHAR(255) UNIQUE NOT NULL,
                created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
            );
        `;

        // Use ALTER TABLE to add columns if they don't exist, to avoid errors on subsequent runs.
        await sql`
            ALTER TABLE workers
            ADD COLUMN IF NOT EXISTS language VARCHAR(50),
            ADD COLUMN IF NOT EXISTS typical_active_hours VARCHAR(255);
        `;
        
        console.log("Database tables checked/created/updated successfully.");

    } catch (error) {
        console.error("Error with database table setup:", error);
    }
}

// Run the setup function
createTables();
