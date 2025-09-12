'use server';

/**
 * @fileOverview An AI flow for generating smart, adaptive reminders.
 *
 * - smartReminder - Predicts the best time and language for a notification and sends it.
 * - SmartReminderInput - The input type for the smartReminder function.
 * - SmartReminderOutput - The return type for the smartReminder function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { sql } from '@/lib/db';

const SmartReminderInputSchema = z.object({
  userId: z.string().describe('The ID of the user to send the reminder to.'),
  reminderType: z.enum(['vaccination', 'follow-up']).describe('The type of reminder.'),
});
export type SmartReminderInput = z.infer<typeof SmartReminderInputSchema>;

const SmartReminderOutputSchema = z.object({
  recommendedTime: z.string().describe('The optimal time to send the notification in a human-readable format (e.g., "Tomorrow at 8:00 PM").'),
  language: z.string().describe('The recommended language for the notification (e.g., "Hindi", "English").'),
  message: z.string().describe('The generated, personalized notification message in the recommended language.'),
  sentTo: z.string().describe("The phone number the notification was sent to."),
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
  // We only need the message details from the LLM, not the phone number.
  output: { schema: z.object({
      recommendedTime: z.string(),
      language: z.string(),
      message: z.string(),
  }) },
  prompt: `You are an AI expert in user engagement for a healthcare application for migrant workers in India.
  Your task is to determine the best time and language to send a notification to a user based on their profile.
  
  User Profile:
  - Name: {{{user.full_name}}}
  - Language: {{{user.language}}}
  - Typical Active Hours: {{{user.typical_active_hours}}} (This is when they usually use the app)
  
  Reminder Type: {{{reminderType}}}
  
  Based on this information, analyze their active hours to predict a time when they are most likely to see and engage with the notification.
  The notification should be crafted in their preferred language.
  
  For example, if their active hours are "8 PM - 10 PM", a good time might be "8:30 PM". If their language is "Hindi", the message must be in Hindi.
  
  Return your response in the required JSON format, providing the recommended time, language, and the personalized message.`,
});


const smartReminderFlow = ai.defineFlow(
  {
    name: 'smartReminderFlow',
    inputSchema: SmartReminderInputSchema,
    outputSchema: SmartReminderOutputSchema,
  },
  async ({ userId, reminderType }) => {
    // Fetch user including their phone number
    const users = await sql`
        SELECT health_id, full_name, language, typical_active_hours, phone FROM workers WHERE health_id = ${userId}
    `;

    if (users.length === 0) {
      throw new Error(`User with ID ${userId} not found.`);
    }
    const user = users[0];

    // Generate the reminder content using the LLM
    const { output: reminderContent } = await smartReminderPrompt({
        user,
        reminderType
    });
    
    if (!reminderContent) {
        throw new Error("Failed to generate reminder content.");
    }
    
    // ** SIMULATE SENDING SMS **
    // In a real application, this would call an SMS gateway service like Twilio.
    console.log(`SENDING NOTIFICATION to ${user.phone}: "${reminderContent.message}"`);
    
    // Return the generated content plus the phone number it was sent to.
    return {
        ...reminderContent,
        sentTo: user.phone
    };
  }
);
