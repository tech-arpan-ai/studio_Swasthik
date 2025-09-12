import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const webhookUrl = "https://dearpan.app.n8n.cloud/webhook-test/21beeab2-a7fc-4b45-9264-f49db0140fe5";
  
  try {
    const body = await request.json();

    const webhookResponse = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (webhookResponse.ok) {
      const responseData = await webhookResponse.json();
      return NextResponse.json(responseData, { status: 200 });
    } else {
      const errorData = await webhookResponse.text();
      return NextResponse.json({ message: 'Webhook call failed', error: errorData }, { status: webhookResponse.status });
    }
  } catch (error) {
    console.error("API route error:", error);
    return NextResponse.json({ message: 'An internal server error occurred.' }, { status: 500 });
  }
}
