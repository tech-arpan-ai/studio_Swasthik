import { subDays } from 'date-fns';
import type { DocumentAnalyzerOutput } from '@/ai/flows/document-analyzer';


export type DocumentHistoryItem = DocumentAnalyzerOutput & {
  analyzedAt: Date | string;
  fileName: string;
};

export type Patient = {
  id: string;
  name: string;
  age: number;
  lastVisit: Date | string;
  location: string;
  vaccinationHistory: { name: string; date: string }[];
  allergies: string[];
  documentHistory?: DocumentHistoryItem[];
}

// Mock Patient Data - This would be a database in a real app.
// We are using a simple array to simulate data persistence across pages.
// A Map allows for easier lookups by ID.
export const mockPatientStore = new Map<string, Patient>();

// Function to initialize or retrieve the mock data.
// This helps in sharing the same mock data across different components.
function getInitialPatients(): Patient[] {
  return Array.from({ length: 28 }, (_, i) => {
      const id = `SWASTHIK-DEMO-10${i < 9 ? '0' : ''}${i + 1}`;
      return {
          id,
          name: `Ramesh Kumar ${i + 1}`,
          age: 25 + (i % 15),
          lastVisit: subDays(new Date(), i * 5 + 2).toISOString(),
          location: "Kochi, Kerala",
          vaccinationHistory: [
              { name: "COVID-19 Dose 1", date: "2023-01-15" },
              { name: "COVID-19 Dose 2", date: "2023-03-20" },
              { name: "Tetanus", date: "2022-08-10" },
          ],
          allergies: i % 4 === 0 ? ["Peanuts"] : (i % 4 === 1 ? ["Dust", "Pollen"] : []),
          documentHistory: [],
      }
  });
}

// Populate the store if it's empty
if (mockPatientStore.size === 0) {
    getInitialPatients().forEach(patient => {
        mockPatientStore.set(patient.id, patient);
    });
}


// Helper function to update mock data (simulating a database write)
export function updatePatientDocumentHistory(patientId: string, historyItem: DocumentHistoryItem) {
    const patient = mockPatientStore.get(patientId);
    if (patient) {
        if (!patient.documentHistory) {
            patient.documentHistory = [];
        }
        // Add to the beginning of the array to show the most recent first
        patient.documentHistory.unshift(historyItem);
        mockPatientStore.set(patientId, patient);
    }
}

    
