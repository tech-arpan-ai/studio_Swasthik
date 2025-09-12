import { NextResponse } from 'next/server';
import { processReminders } from '@/ai/flows/process-reminders';

// It is recommended to secure this endpoint with a secret token
// passed in the Authorization header.
// e.g., curl -X POST https://yourapp.com/api/cron -H "Authorization: Bearer YOUR_SECRET_TOKEN"

export async function POST(request: Request) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const result = await processReminders();
    return NextResponse.json({ success: true, ...result });
  } catch (error) {
    console.error('Cron job failed:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}
