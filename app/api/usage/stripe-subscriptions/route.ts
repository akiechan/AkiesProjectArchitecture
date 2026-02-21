import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY!;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const fromParam = searchParams.get('from');
    const toParam = searchParams.get('to');

    let subsUrl = 'https://api.stripe.com/v1/subscriptions?limit=100&status=active';
    if (fromParam) {
      subsUrl += `&created[gte]=${Math.floor(new Date(fromParam).getTime() / 1000)}`;
    }
    if (toParam) {
      subsUrl += `&created[lte]=${Math.floor(new Date(toParam + 'T23:59:59Z').getTime() / 1000)}`;
    }

    const res = await fetch(subsUrl, {
      headers: { Authorization: `Bearer ${STRIPE_SECRET_KEY}` },
    });
    const data = await res.json();

    return NextResponse.json({
      subscriptions: data.data?.length || 0,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch Stripe subscriptions' }, { status: 500 });
  }
}
