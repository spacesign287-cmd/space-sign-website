import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, botField } = body;

    // Spam honeypot protection check
    if (botField) {
      // Neutralize bot submissions silently by returning a fake success
      return NextResponse.json({ success: true });
    }

    // Server-side validation
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== 'string' || !emailRegex.test(email)) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
    }

    // TODO(Engineering):
    // Connect Mailchimp, HubSpot, Resend,
    // ConvertKit or approved provider here.
    // Frontend should not require any changes.

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request data' }, { status: 400 });
  }
}
