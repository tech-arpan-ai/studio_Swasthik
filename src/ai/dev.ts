
import { config } from 'dotenv';
config();

import '@/ai/flows/abdm-compliance-checker.ts';
import '@/ai/flows/chat.ts';
import '@/ai/flows/smart-reminder.ts';
import '@/ai/flows/document-analyzer.ts';
import '@/ai/flows/symptom-checker.ts';
import '@/ai/flows/register-worker.ts';
import '@/ai/flows/find-worker-by-phone.ts';
import '@/ai/flows/find-care.ts';
import '@/ai/flows/generate-prescription.ts';
import '@/ai/flows/process-reminders.ts';
    