
'use server';

/**
 * @fileOverview An AI flow for finding a worker's Health ID by their phone number.
 *
 * - findWorkerByPhone - Finds a worker by phone number.
 * - FindWorkerByPhoneInput - The input type for the findWorkerByPhone function.
 * - FindWorkerByPhoneOutput - The return type for the findWorkerByPhone function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { type RegisterWorkerOutput } from './register-worker';

// This is a mock in-memory store. In a real application, use a database.
const registeredWorkers: RegisterWorkerOutput[] = [];

// Helper to add workers to our mock store when they register
function addRegisteredWorker(worker: RegisterWorkerOutput) {
    const existingIndex = registeredWorkers.findIndex(w => w.phone === worker.phone);
    if (existingIndex > -1) {
        registeredWorkers[existingIndex] = worker;
    } else {
        registeredWorkers.push(worker);
    }
}

// We need to export this for the other flow to use it.
export { addRegisteredWorker };


const FindWorkerByPhoneInputSchema = z.object({
  phone: z.string().describe('The phone number of the worker to find.'),
});
export type FindWorkerByPhoneInput = z.infer<typeof FindWorkerByPhoneInputSchema>;

// The output can be a worker or null if not found
export type FindWorkerByPhoneOutput = RegisterWorkerOutput | null;
const FindWorkerByPhoneOutputSchema = z.union([
    z.object({
        healthId: z.string(),
        fullName: z.string(),
        aadhaar: z.string(),
        phone: z.string(),
    }),
    z.null()
]);


export async function findWorkerByPhone(input: FindWorkerByPhoneInput): Promise<FindWorkerByPhoneOutput> {
  return findWorkerByPhoneFlow(input);
}

const findWorkerByPhoneFlow = ai.defineFlow(
  {
    name: 'findWorkerByPhoneFlow',
    inputSchema: FindWorkerByPhoneInputSchema,
    outputSchema: FindWorkerByPhoneOutputSchema,
  },
  async (input) => {
    // In a real application, you would query your database here.
    // For this demonstration, we'll search our in-memory array.
    const worker = registeredWorkers.find(w => w.phone === input.phone) || null;
    return worker;
  }
);

    