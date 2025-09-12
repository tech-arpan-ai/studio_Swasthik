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
            ADD COLUMN IF NOT EXISTS typical_active_hours VARCHAR(255),
            ADD COLUMN IF NOT EXISTS age INTEGER,
            ADD COLUMN IF NOT EXISTS allergies TEXT;
        `;
        
        // Create a table to store scheduled reminders
        await sql`
            CREATE TABLE IF NOT EXISTS reminders (
                id SERIAL PRIMARY KEY,
                worker_health_id VARCHAR(255) REFERENCES workers(health_id) ON DELETE CASCADE,
                message TEXT NOT NULL,
                send_at TIMESTAMP WITH TIME ZONE NOT NULL,
                status VARCHAR(50) DEFAULT 'pending', -- e.g., pending, sent, failed
                created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
            );
        `

        console.log("Database tables checked/created/updated successfully.");

    } catch (error) {
        console.error("Error with database table setup:", error);
    }
}

// Run the setup function
createTables();
