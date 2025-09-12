'use server';

/**
 * @fileOverview A flow to process and send scheduled reminders.
 *
 * - processReminders - Fetches and sends due reminders from the database.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { sql } from '@/lib/db';

export async function processReminders(): Promise<{processedCount: number}> {
  return processRemindersFlow();
}

const processRemindersFlow = ai.defineFlow(
  {
    name: 'processRemindersFlow',
    inputSchema: z.void(),
    outputSchema: z.object({ processedCount: z.number() }),
  },
  async () => {
    // Find reminders that are due and still pending
    const remindersToSend = await sql`
        SELECT 
            r.id, 
            r.message, 
            w.phone 
        FROM reminders r
        JOIN workers w ON r.worker_health_id = w.health_id
        WHERE 
            r.send_at <= NOW() 
            AND r.status = 'pending'
    `;

    if (remindersToSend.length === 0) {
        console.log("No pending reminders to process.");
        return { processedCount: 0 };
    }
    
    console.log(`Found ${remindersToSend.length} reminders to send.`);

    const reminderIdsToUpdate: number[] = [];

    for (const reminder of remindersToSend) {
        try {
            // ** SIMULATE SENDING SMS **
            // In a real application, this would call an SMS gateway service (e.g., Twilio).
            console.log(`SENDING NOTIFICATION to ${reminder.phone}: "${reminder.message}"`);
            
            // If sending is successful, add its ID to the list to be updated.
            reminderIdsToUpdate.push(reminder.id);

        } catch (error) {
            console.error(`Failed to send reminder ${reminder.id} to ${reminder.phone}`, error);
            // Optionally, update the status to 'failed' in the database
            await sql`
                UPDATE reminders SET status = 'failed' WHERE id = ${reminder.id}
            `;
        }
    }

    // Bulk update the status of all successfully sent reminders
    if (reminderIdsToUpdate.length > 0) {
        await sql`
            UPDATE reminders SET status = 'sent' WHERE id IN ${sql(reminderIdsToUpdate)}
        `;
        console.log(`Successfully processed and sent ${reminderIdsToUpdate.length} reminders.`);
    }

    return { processedCount: reminderIdsToUpdate.length };
  }
);
