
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
});
export type RegisterWorkerInput = z.infer<typeof RegisterWorkerInputSchema>;

const RegisterWorkerOutputSchema = z.object({
  healthId: z.string().describe('The generated unique health ID for the worker.'),
  fullName: z.string(),
  aadhaar: z.string(),
  phone: z.string(),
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
    // Generate a unique ID for the new worker.
    const healthId = `SWASTHIK-${input.aadhaar.slice(-4)}-${Date.now()}`;
    
    // Set default values for new columns
    const defaultLanguage = 'English';
    const defaultActiveHours = '8 PM - 10 PM';

    const newWorker = {
      healthId,
      fullName: input.fullName,
      phone: input.phone,
      aadhaar: input.aadhaar,
    };

    // Insert the new worker into the database
    await sql`
      INSERT INTO workers (health_id, full_name, aadhaar, phone, language, typical_active_hours)
      VALUES (${newWorker.healthId}, ${newWorker.fullName}, ${newWorker.aadhaar}, ${newWorker.phone}, ${defaultLanguage}, ${defaultActiveHours})
    `;
    
    // Also add to the mockPatientStore for other features that still rely on it
    // In a full DB migration, this would be removed.
    const { mockPatientStore } = await import('@/lib/mock-patient-data');
    type Patient = import('@/lib/mock-patient-data').Patient;

    const newPatient: Patient & { phone: string, aadhaar: string } = {
      id: healthId,
      name: input.fullName,
      phone: input.phone,
      aadhaar: input.aadhaar,
      age: 0, 
      lastVisit: new Date().toISOString(),
      location: "Unknown",
      vaccinationHistory: [],
      allergies: [],
      documentHistory: [],
    };
    mockPatientStore.set(healthId, newPatient);

    return newWorker;
  }
);
