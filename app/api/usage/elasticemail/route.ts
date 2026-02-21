import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const ELASTICEMAIL_API_KEY = process.env.ELASTICEMAIL_API_KEY!;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const fromParam = searchParams.get('from');
    const toParam = searchParams.get('to');

    // Default to last 30 days
    const now = new Date();
    const from = fromParam
      ? `${fromParam}T00:00:00`
      : new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString().split('.')[0];
    const to = toParam
      ? `${toParam}T23:59:59`
      : now.toISOString().split('.')[0];

    const url = `https://api.elasticemail.com/v4/statistics?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`;

    const res = await fetch(url, {
      headers: { 'X-ElasticEmail-ApiKey': ELASTICEMAIL_API_KEY },
      cache: 'no-store',
    });

    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json({ error: `Elastic Email API error: ${res.status}`, detail: text }, { status: res.status });
    }

    const data = await res.json();

    return NextResponse.json({
      delivered: data.Delivered ?? data.delivered ?? 0,
      opened: data.Opened ?? data.opened ?? 0,
      clicked: data.Clicked ?? data.clicked ?? 0,
      bounced: data.Bounced ?? data.bounced ?? 0,
      complaints: data.Complaints ?? data.complaints ?? 0,
      recipients: data.Recipients ?? data.recipients ?? 0,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch Elastic Email usage' }, { status: 500 });
  }
}
