
'use server';

/**
 * @fileOverview An AI flow for registering a new worker and generating a Health ID.
 *
 * - registerWorker - Registers a new worker.
 * - RegisterWorkerInput - The input type for the registerWorker function.
 * - RegisterWorkerOutput - The return type for the registerWorker function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { sql } from '@/lib/db';

const RegisterWorkerInputSchema = z.object({
  fullName: z.string().describe('The full name of the worker.'),
  aadhaar: z.string().describe('The Aadhaar number of the worker.'),
  phone: z.string().describe('The phone number of the worker.'),
  age: z.number().optional().describe('The age of the worker.'),
  allergies: z.string().optional().describe('Any allergies the worker has, as a comma-separated string.'),
});
export type RegisterWorkerInput = z.infer<typeof RegisterWorkerInputSchema>;

const RegisterWorkerOutputSchema = z.object({
  healthId: z.string().describe('The generated unique health ID for the worker.'),
  fullName: z.string(),
  aadhaar: z.string(),
  phone: z.string(),
  age: z.number().optional(),
  allergies: z.string().optional(),
});
export type RegisterWorkerOutput = z.infer<typeof RegisterWorkerOutputSchema>;

export async function registerWorker(input: RegisterWorkerInput): Promise<RegisterWorkerOutput> {
  return registerWorkerFlow(input);
}

const registerWorkerFlow = ai.defineFlow(
  {
    name: 'registerWorkerFlow',
    inputSchema: RegisterWorkerInputSchema,
    outputSchema: RegisterWorkerOutputSchema,
  },
  async (input) => {

    // First, check if a worker with this phone number already exists.
    const existingWorkers = await sql`
        SELECT health_id, full_name, aadhaar, phone, age, allergies FROM workers WHERE phone = ${input.phone}
    `;

    // If a worker exists, return their data instead of creating a new one.
    if (existingWorkers.length > 0) {
        const existingWorker = existingWorkers[0];
        return {
            healthId: existingWorker.health_id,
            fullName: existingWorker.full_name,
            aadhaar: existingWorker.aadhaar,
            phone: existingWorker.phone,
            age: existingWorker.age ?? undefined,
            allergies: existingWorker.allergies ?? undefined,
        };
    }


    // If no worker exists, proceed to create a new one.
    const healthId = `SWASTHIK-${input.aadhaar.slice(-4)}-${Date.now()}`;
    
    // Set default values for new columns
    const defaultLanguage = 'English';
    const defaultActiveHours = '8 PM - 10 PM';

    const newWorker = {
      healthId,
      fullName: input.fullName,
      phone: input.phone,
      aadhaar: input.aadhaar,
      age: input.age,
      allergies: input.allergies,
    };

    // Insert the new worker into the database
    await sql`
      INSERT INTO workers (health_id, full_name, aadhaar, phone, language, typical_active_hours, age, allergies)
      VALUES (${newWorker.healthId}, ${newWorker.fullName}, ${newWorker.aadhaar}, ${newWorker.phone}, ${defaultLanguage}, ${defaultActiveHours}, ${newWorker.age}, ${newWorker.allergies})
    `;
    
    return newWorker;
  }
);
