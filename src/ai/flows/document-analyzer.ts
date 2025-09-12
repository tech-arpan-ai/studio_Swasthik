
'use server';

/**
 * @fileOverview An AI flow for extracting structured information from medical documents.
 *
 * - documentAnalyzer - Analyzes an image of a medical document to extract structured data.
 * - DocumentAnalyzerInput - The input type for the documentAnalyzer function.
 * - DocumentAnalyzerOutput - The return type for the documentAnalyzer function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DocumentAnalyzerInputSchema = z.object({
  documentImage: z
    .string()
    .describe(
      "A photo of a medical document (prescription or lab report), as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DocumentAnalyzerInput = z.infer<typeof DocumentAnalyzerInputSchema>;

const MedicationSchema = z.object({
    name: z.string().describe("The name of the medication."),
    dosage: z.string().describe("The prescribed dosage (e.g., '1 tablet', '10mg')."),
    frequency: z.string().describe("How often the medication should be taken (e.g., 'Twice a day', 'Before sleep').")
});

const LabResultSchema = z.object({
    testName: z.string().describe("The name of the lab test."),
    value: z.string().describe("The result value of the test."),
    unit: z.string().optional().describe("The unit of measurement for the test result (e.g., 'mg/dL', '%')."),
    referenceRange: z.string().optional().describe("The normal reference range for the test.")
});

const DocumentAnalyzerOutputSchema = z.object({
  documentType: z.enum(['prescription', 'lab_report', 'other']).describe("The type of medical document identified."),
  medications: z.array(MedicationSchema).optional().describe("A list of medications extracted from a prescription."),
  labResults: z.array(LabResultSchema).optional().describe("A list of lab results extracted from a report."),
  summary: z.string().describe("A brief summary of the document's contents."),
});
export type DocumentAnalyzerOutput = z.infer<typeof DocumentAnalyzerOutputSchema>;

export async function documentAnalyzer(
  input: DocumentAnalyzerInput
): Promise<DocumentAnalyzerOutput> {
  return documentAnalyzerFlow(input);
}

const documentAnalyzerPrompt = ai.definePrompt({
  name: 'documentAnalyzerPrompt',
  input: { schema: DocumentAnalyzerInputSchema },
  output: { schema: DocumentAnalyzerOutputSchema },
  prompt: `You are an expert AI assistant specializing in medical document analysis.
  Your task is to analyze the provided image of a medical document and extract structured information.

  First, identify the type of document. Is it a prescription, a lab report, or something else?

  If it's a **prescription**, extract the following for each medication:
  - Medication Name
  - Dosage (e.g., "500mg", "1 tablet")
  - Frequency (e.g., "Twice a day", "1-0-1 After Food")

  If it's a **lab report**, extract the following for each test:
  - Test Name
  - Value
  - Unit (if available)
  - Reference Range (if available)
  
  Provide a concise summary of the document's contents.
  
  Return the result in the specified JSON format. If no specific data can be extracted (e.g., the image is unclear or not a medical document), return an appropriate summary and empty arrays for medications/lab results.

  Document Image:
  {{media url=documentImage}}
  `,
});

const documentAnalyzerFlow = ai.defineFlow(
  {
    name: 'documentAnalyzerFlow',
    inputSchema: DocumentAnalyzerInputSchema,
    outputSchema: DocumentAnalyzerOutputSchema,
  },
  async input => {
    const { output } = await documentAnalyzerPrompt(input);
    return output!;
  }
);
