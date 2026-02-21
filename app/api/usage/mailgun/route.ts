import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const MAILGUN_API_KEY = process.env.MAILGUN_API_KEY!;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const fromParam = searchParams.get('from');
    const toParam = searchParams.get('to');

    // Fetch domains
    const domainsRes = await fetch('https://api.mailgun.net/v3/domains', {
      headers: { Authorization: 'Basic ' + btoa(`api:${MAILGUN_API_KEY}`) },
    });
    const domainsData = await domainsRes.json();
    const customDomains = domainsData.items
      .filter((d: { type: string }) => d.type === 'custom')
      .map((d: { name: string }) => d.name);

    // Build date params for Mailgun stats
    let statsQuery = 'event=accepted&duration=30d';
    if (fromParam && toParam) {
      const start = new Date(fromParam + 'T00:00:00Z').toUTCString();
      const end = new Date(toParam + 'T23:59:59Z').toUTCString();
      statsQuery = `event=accepted&start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`;
    } else if (fromParam) {
      const days = Math.ceil((Date.now() - new Date(fromParam).getTime()) / (1000 * 60 * 60 * 24));
      statsQuery = `event=accepted&duration=${Math.min(days, 90)}d`;
    }

    // Fetch stats for each custom domain
    let total = 0;
    for (const domain of customDomains) {
      const statsRes = await fetch(
        `https://api.mailgun.net/v3/${domain}/stats/total?${statsQuery}`,
        { headers: { Authorization: 'Basic ' + btoa(`api:${MAILGUN_API_KEY}`) } }
      );
      const statsData = await statsRes.json();
      for (const day of statsData.stats || []) {
        total += day.accepted?.total || 0;
      }
    }

    return NextResponse.json({ total, domains: customDomains });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch Mailgun usage' }, { status: 500 });
  }
}
