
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
import { addRegisteredWorker } from './find-worker-by-phone';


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
    // In a real application, you would save the worker's details to a database here.
    // For this demonstration, we'll generate a unique ID and store it in memory.
    const healthId = `SWASTHIK-${input.aadhaar.slice(-4)}-${Date.now()}`;
    
    const newWorker = {
      healthId,
      ...input,
    };

    // Add the newly registered worker to our mock in-memory store.
    addRegisteredWorker(newWorker);
    
    return newWorker;
  }
);

    