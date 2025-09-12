import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  // This is a new webhook link specifically for the sign-up flow.
  const webhookUrl = "https://dearpan.app.n8n.cloud/webhook-test/bf1b3a32-15e7-4933-9118-f2913e6a4e3c";
  
  try {
    const body = await request.json();

    // Basic validation
    if (!body.fullName || !body.email || !body.password) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    const webhookResponse = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      // Send all signup data to the webhook
      body: JSON.stringify(body),
    });

    if (webhookResponse.ok) {
      const responseData = await webhookResponse.json();
      // Assuming the webhook returns a success message
      return NextResponse.json({ message: 'Signup successful', data: responseData }, { status: 201 });
    } else {
      const errorData = await webhookResponse.text();
      console.error(`Webhook call failed during signup with status: ${webhookResponse.status}`, errorData);
      return NextResponse.json({ message: `Webhook call failed during signup: ${errorData || webhookResponse.statusText}` }, { status: webhookResponse.status });
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("API route error (signup):", errorMessage);
    return NextResponse.json({ message: 'An internal server error occurred.' }, { status: 500 });
  }
}
