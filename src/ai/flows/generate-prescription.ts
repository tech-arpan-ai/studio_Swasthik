'use server';

/**
 * @fileOverview An AI flow for generating a structured digital prescription.
 *
 * - generatePrescription - Creates a digital prescription record.
 * - GeneratePrescriptionInput - The input type for the function.
 * - GeneratePrescriptionOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const MedicationInputSchema = z.object({
    name: z.string().describe("The name of the medication."),
    dosage: z.string().describe("The prescribed dosage (e.g., '1 tablet', '10mg')."),
    frequency: z.string().describe("How often the medication should be taken (e.g., 'Twice a day', 'Before sleep').")
});
export type MedicationInput = z.infer<typeof MedicationInputSchema>;


export const GeneratePrescriptionInputSchema = z.object({
  patientName: z.string(),
  patientAge: z.number(),
  doctorName: z.string(),
  clinicName: z.string(),
  medications: z.array(MedicationInputSchema),
  notes: z.string().optional(),
});
export type GeneratePrescriptionInput = z.infer<typeof GeneratePrescriptionInputSchema>;

export const GeneratePrescriptionOutputSchema = z.object({
  prescriptionId: z.string().describe("A unique ID for the generated prescription."),
  patientName: z.string(),
  patientAge: z.number(),
  doctorName: z.string(),
  clinicName: z.string(),
  prescriptionDate: z.string().describe("The date the prescription was generated, in ISO format."),
  medications: z.array(MedicationInputSchema),
  notes: z.string().optional().describe("Additional notes from the doctor."),
});
export type GeneratePrescriptionOutput = z.infer<typeof GeneratePrescriptionOutputSchema>;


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
