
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
import { mockPatientStore } from '@/lib/mock-patient-data';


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
    // For this demonstration, we'll search our in-memory store.
    for (const patient of mockPatientStore.values()) {
        // The patient object from mockPatientStore is complex. Let's create a simple object to check.
        // Assuming a `phone` property will be added to the patient object.
        const simplifiedPatient = {
          healthId: patient.id,
          fullName: patient.name,
          phone: (patient as any).phone, // Assuming phone will be available
          aadhaar: (patient as any).aadhaar, // Assuming aadhaar will be available
        };

        if (simplifiedPatient.phone === input.phone) {
            return {
                healthId: simplifiedPatient.healthId,
                fullName: simplifiedPatient.fullName,
                aadhaar: simplifiedPatient.aadhaar,
                phone: simplifiedPatient.phone,
            };
        }
    }
    return null;
  }
);
