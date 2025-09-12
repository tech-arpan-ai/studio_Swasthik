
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
import { sql } from '@/lib/db';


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
    const workers = await sql`
        SELECT health_id, full_name, aadhaar, phone FROM workers WHERE phone = ${input.phone}
    `;
    
    if (workers.length > 0) {
      const worker = workers[0];
      return {
          healthId: worker.health_id,
          fullName: worker.full_name,
          aadhaar: worker.aadhaar,
          phone: worker.phone,
      };
    }
    return null;
  }
);
