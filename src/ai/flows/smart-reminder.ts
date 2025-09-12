'use server';

/**
 * @fileOverview An AI flow for generating and scheduling smart, adaptive reminders.
 *
 * - smartReminder - Creates a personalized message and schedules it for a specific time.
 * - SmartReminderInput - The input type for the smartReminder function.
 * - SmartReminderOutput - The return type for the smartReminder function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { sql } from '@/lib/db';

const SmartReminderInputSchema = z.object({
  userId: z.string().describe('The ID of the user to send the reminder to.'),
  reminderType: z.enum(['vaccination', 'follow-up']).describe('The type of reminder.'),
  sendAt: z.string().describe("The specific ISO 8601 timestamp to send the notification at."),
});
export type SmartReminderInput = z.infer<typeof SmartReminderInputSchema>;

const SmartReminderOutputSchema = z.object({
  scheduledAt: z.string().describe('The ISO 8601 timestamp for when the notification is scheduled to be sent.'),
  language: z.string().describe('The recommended language for the notification (e.g., "Hindi", "English").'),
  message: z.string().describe('The generated, personalized notification message in the recommended language.'),
  sentTo: z.string().describe("The phone number the notification will be sent to."),
});
export type SmartReminderOutput = z.infer<typeof SmartReminderOutputSchema>;

export async function smartReminder(
  input: SmartReminderInput
): Promise<SmartReminderOutput> {
  return smartReminderFlow(input);
}


const smartReminderPrompt = ai.definePrompt({
  name: 'smartReminderPrompt',
  input: {
      schema: z.object({
        user: z.any(),
        reminderType: z.string()
      })
  },
  output: { schema: z.object({
      language: z.string(),
      message: z.string(),
  }) },
  prompt: `You are an AI expert in user engagement for a healthcare application for migrant workers in India.
  Your task is to craft a personalized notification for a user based on their profile.
  
  User Profile:
  - Name: {{{user.full_name}}}
  - Language: {{{user.language}}}
  
  Reminder Type: {{{reminderType}}}
  
  The notification must be crafted in their preferred language.
  
  Return your response in the required JSON format, providing the language and the personalized message.`,
});


const smartReminderFlow = ai.defineFlow(
  {
    name: 'smartReminderFlow',
    inputSchema: SmartReminderInputSchema,
    outputSchema: SmartReminderOutputSchema,
  },
  async ({ userId, reminderType, sendAt }) => {
    // Fetch user including their phone number
    const users = await sql`
        SELECT health_id, full_name, language, phone FROM workers WHERE health_id = ${userId}
    `;

    if (users.length === 0) {
      throw new Error(`User with ID ${userId} not found.`);
    }
    const user = users[0];

    // 1. Generate the reminder content using the LLM
    const { output: reminderContent } = await smartReminderPrompt({
        user,
        reminderType
    });
    
    if (!reminderContent) {
        throw new Error("Failed to generate reminder content.");
    }

    // 2. Use the exact send time provided by the admin.
    const scheduledAtDate = new Date(sendAt);

    // 3. Store the reminder in the database to be sent later by a cron job
    await sql`
        INSERT INTO reminders (worker_health_id, message, send_at, status)
        VALUES (${user.health_id}, ${reminderContent.message}, ${scheduledAtDate}, 'pending')
    `;

    console.log(`SCHEDULED NOTIFICATION for ${user.phone} at ${scheduledAtDate.toISOString()}: "${reminderContent.message}"`);
    
    // Return the scheduled details
    return {
        scheduledAt: scheduledAtDate.toISOString(),
        language: reminderContent.language,
        message: reminderContent.message,
        sentTo: user.phone
    };
  }
);
