'use server';

/**
 * @fileOverview A tool to check FHIR compliance for ABDM integration.
 *
 * - abdmComplianceChecker - A function that checks ABDM compliance.
 * - ABDMComplianceCheckerInput - The input type for the abdmComplianceChecker function.
 * - ABDMComplianceCheckerOutput - The return type for the abdmComplianceChecker function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ABDMComplianceCheckerInputSchema = z.object({
  fhirResource: z
    .string()
    .describe('The FHIR resource to check for ABDM compliance.'),
});
export type ABDMComplianceCheckerInput = z.infer<typeof ABDMComplianceCheckerInputSchema>;

const ABDMComplianceCheckerOutputSchema = z.object({
  isCompliant: z.boolean().describe('Whether the FHIR resource is ABDM compliant.'),
  details: z
    .string()
    .describe('Details about the compliance check, including any issues found.'),
});
export type ABDMComplianceCheckerOutput = z.infer<typeof ABDMComplianceCheckerOutputSchema>;

export async function abdmComplianceChecker(
  input: ABDMComplianceCheckerInput
): Promise<ABDMComplianceCheckerOutput> {
  return abdmComplianceCheckerFlow(input);
}

const abdmComplianceCheckerPrompt = ai.definePrompt({
  name: 'abdmComplianceCheckerPrompt',
  input: {schema: ABDMComplianceCheckerInputSchema},
  output: {schema: ABDMComplianceCheckerOutputSchema},
  prompt: `You are an expert in FHIR compliance for the Ayushman Bharat Digital Health Mission (ABDM).
  You will receive a FHIR resource as input and must determine whether it is compliant with ABDM guidelines.
  If there are any compliance issues, provide detailed explanations.

  FHIR Resource: {{{fhirResource}}}
  \nDetermine if the above FHIR resource is ABDM compliant, and return the result in JSON format.
  `,
});

const abdmComplianceCheckerFlow = ai.defineFlow(
  {
    name: 'abdmComplianceCheckerFlow',
    inputSchema: ABDMComplianceCheckerInputSchema,
    outputSchema: ABDMComplianceCheckerOutputSchema,
  },
  async input => {
    const {output} = await abdmComplianceCheckerPrompt(input);
    return output!;
  }
);
