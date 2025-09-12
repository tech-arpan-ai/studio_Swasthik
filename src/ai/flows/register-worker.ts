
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
import { mockPatientStore, type Patient } from '@/lib/mock-patient-data';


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
    
    const newWorker: Patient & { phone: string, aadhaar: string } = {
      id: healthId,
      name: input.fullName,
      phone: input.phone,
      aadhaar: input.aadhaar,
      age: 0, // Default age, can be updated later
      lastVisit: new Date().toISOString(),
      location: "Unknown",
      vaccinationHistory: [],
      allergies: [],
      documentHistory: [],
    };

    // Add the newly registered worker to our mock patient database.
    mockPatientStore.set(healthId, newWorker);
    
    return {
        healthId: newWorker.id,
        fullName: newWorker.name,
        aadhaar: newWorker.aadhaar,
        phone: newWorker.phone,
    };
  }
);
