'use server';

/**
 * @fileOverview An AI flow for detecting fraudulent or duplicate health records.
 *
 * - fraudDetector - Analyzes health record data to identify potential fraud.
 * - FraudDetectorInput - The input type for the fraudDetector function.
 * - FraudDetectorOutput - The return type for the fraudDetector function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FraudDetectorInputSchema = z.object({
  name: z.string().describe('The full name of the patient.'),
  dateOfBirth: z.string().describe('The patient\'s date of birth (e.g., "YYYY-MM-DD").'),
  aadhaarNumber: z.string().describe('The patient\'s 12-digit Aadhaar number.'),
  symptoms: z.string().describe('A brief description of the patient\'s symptoms or condition.'),
});
export type FraudDetectorInput = z.infer<typeof FraudDetectorInputSchema>;

const FraudDetectorOutputSchema = z.object({
  riskScore: z.number().min(0).max(100).describe('A risk score from 0 (low risk) to 100 (high risk) indicating the likelihood of fraud or duplication.'),
  isDuplicate: z.boolean().describe('Whether the record is suspected to be a duplicate entry.'),
  isSuspicious: z.boolean().describe('Whether the record is otherwise suspicious (e.g., inconsistent data).'),
  explanation: z.string().describe('A detailed explanation of why the record is or is not considered suspicious.'),
});
export type FraudDetectorOutput = z.infer<typeof FraudDetectorOutputSchema>;

export async function fraudDetector(
  input: FraudDetectorInput
): Promise<FraudDetectorOutput> {
  return fraudDetectorFlow(input);
}

const fraudDetectorPrompt = ai.definePrompt({
  name: 'fraudDetectorPrompt',
  input: { schema: FraudDetectorInputSchema },
  output: { schema: FraudDetectorOutputSchema },
  prompt: `You are a data integrity expert for a national health records system in India. 
  Your task is to detect duplicate or fraudulent patient entries based on the data provided.
  
  Analyze the following patient data:
  - Name: {{{name}}}
  - Date of Birth: {{{dateOfBirth}}}
  - Aadhaar Number: {{{aadhaarNumber}}}
  - Symptoms: {{{symptoms}}}

  Consider these factors:
  1.  **Duplication**: Does this record seem like a slightly altered version of a common name or a previously entered record? (For this simulation, you can imagine a database of existing records). For example, if you see "Suresh Kumar" and then "Suresh K.", treat it as a potential duplicate. Use the Aadhaar number as a strong indicator for duplication.
  2.  **Data Inconsistency**: Are there any red flags? For instance, a very old date of birth with minor symptoms, or an Aadhaar number that looks fake (e.g., not 12 digits, repetitive numbers like "111111111111").
  3.  **Symptom Vagueness**: Are the symptoms overly generic or nonsensical?

  Based on your analysis, provide a risk score, identify if it's a suspected duplicate or otherwise suspicious, and provide a clear explanation for your reasoning. Return the result in JSON format.
  `,
});

const fraudDetectorFlow = ai.defineFlow(
  {
    name: 'fraudDetectorFlow',
    inputSchema: FraudDetectorInputSchema,
    outputSchema: FraudDetectorOutputSchema,
  },
  async input => {
    const { output } = await fraudDetectorPrompt(input);
    return output!;
  }
);
