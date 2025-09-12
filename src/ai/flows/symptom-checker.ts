'use server';

/**
 * @fileOverview An AI flow for checking symptoms and providing preliminary guidance.
 *
 * - symptomChecker - Analyzes user-described symptoms.
 * - SymptomCheckerInput - The input type for the symptomChecker function.
 * - SymptomCheckerOutput - The return type for the symptomChecker function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SymptomCheckerInputSchema = z.object({
  symptoms: z.string().describe('A description of the user\'s symptoms.'),
});
export type SymptomCheckerInput = z.infer<typeof SymptomCheckerInputSchema>;

const SymptomCheckerOutputSchema = z.object({
  urgencyLevel: z.enum(['low', 'medium', 'high', 'emergency']).describe('The estimated urgency level of the symptoms.'),
  suggestedSpecialist: z.string().describe('The type of medical specialist suggested (e.g., "General Physician", "Cardiologist", "Dermatologist").'),
  preliminaryAnalysis: z.string().describe('A brief, non-diagnostic analysis of the symptoms provided.'),
});
export type SymptomCheckerOutput = z.infer<typeof SymptomCheckerOutputSchema>;

export async function symptomChecker(
  input: SymptomCheckerInput
): Promise<SymptomCheckerOutput> {
  return symptomCheckerFlow(input);
}

const symptomCheckerPrompt = ai.definePrompt({
  name: 'symptomCheckerPrompt',
  input: { schema: SymptomCheckerInputSchema },
  output: { schema: SymptomCheckerOutputSchema },
  prompt: `You are a helpful AI medical assistant. A user is providing their symptoms. 
  Your task is to provide a preliminary analysis. **You must not provide a diagnosis.**
  
  Based on the symptoms, determine an urgency level, suggest a type of specialist to consult, and give a brief, high-level analysis.
  Your response should be cautious and always recommend consulting a real doctor.

  Symptoms: {{{symptoms}}}

  Return the result in the specified JSON format.
  - urgencyLevel: "low", "medium", "high", or "emergency".
  - suggestedSpecialist: e.g., "General Physician", "Cardiologist".
  - preliminaryAnalysis: A short, non-diagnostic summary.
  `,
});

const symptomCheckerFlow = ai.defineFlow(
  {
    name: 'symptomCheckerFlow',
    inputSchema: SymptomCheckerInputSchema,
    outputSchema: SymptomCheckerOutputSchema,
  },
  async input => {
    const { output } = await symptomCheckerPrompt(input);
    return output!;
  }
);
