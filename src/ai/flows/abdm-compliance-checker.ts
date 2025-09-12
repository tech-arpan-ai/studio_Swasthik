'use server';

/**
 * @fileOverview A tool to check FHIR compliance for ABDM integration from a PDF document.
 *
 * - abdmComplianceChecker - A function that checks ABDM compliance.
 * - ABDMComplianceCheckerInput - The input type for the abdmComplianceChecker function.
 * - ABDMComplianceCheckerOutput - The return type for the abdmComplianceChecker function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ABDMComplianceCheckerInputSchema = z.object({
  pdfDocument: z
    .string()
    .describe(
      "A health record as a PDF document, provided as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:application/pdf;base64,<encoded_data>'."
    ),
});
export type ABDMComplianceCheckerInput = z.infer<typeof ABDMComplianceCheckerInputSchema>;

const ABDMComplianceCheckerOutputSchema = z.object({
  isCompliant: z.boolean().describe('Whether the FHIR resource is ABDM compliant.'),
  details: z
    .string()
    .describe('Details about the compliance check, including any issues found and a summary of the extracted data.'),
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
  You will receive a PDF document as input. Your first task is to extract the FHIR resource (in JSON format) from this PDF.
  Once you have extracted the FHIR resource, you must determine whether it is compliant with ABDM guidelines.
  If there are any compliance issues, provide detailed explanations. Summarize what you found and then provide the compliance details.

  PDF Document:
  {{media url=pdfDocument}}
  
  \nFirst, extract the FHIR resource from the document. Then, determine if the extracted FHIR resource is ABDM compliant, and return the result in JSON format.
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
