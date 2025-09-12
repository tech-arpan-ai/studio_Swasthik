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
