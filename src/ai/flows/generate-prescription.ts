
'use server';

/**
 * @fileOverview An AI flow for generating a structured digital prescription.
 *
 * - generatePrescription - Creates a digital prescription record.
 */

import { ai } from '@/ai/genkit';
import { GeneratePrescriptionInputSchema, GeneratePrescriptionOutputSchema, type GeneratePrescriptionInput, type GeneratePrescriptionOutput } from '@/lib/schemas/prescription';


export async function generatePrescription(
  input: GeneratePrescriptionInput
): Promise<GeneratePrescriptionOutput> {
  return generatePrescriptionFlow(input);
}


const generatePrescriptionFlow = ai.defineFlow(
  {
    name: 'generatePrescriptionFlow',
    inputSchema: GeneratePrescriptionInputSchema,
    outputSchema: GeneratePrescriptionOutputSchema,
  },
  async (input) => {
    // This flow is more deterministic. It structures the input into a formal output.
    // An AI model isn't strictly necessary here, but could be used for validation or summarization in a more complex scenario.
    
    const prescriptionId = `PRES-${Date.now()}-${input.patientName.slice(0,3).toUpperCase()}`;
    const prescriptionDate = new Date().toISOString();

    const result: GeneratePrescriptionOutput = {
      ...input,
      prescriptionId,
      prescriptionDate,
    };

    return result;
  }
);
