import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY!;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const fromParam = searchParams.get('from');
    const toParam = searchParams.get('to');

    let chargesUrl = 'https://api.stripe.com/v1/charges?limit=100';
    if (fromParam) {
      chargesUrl += `&created[gte]=${Math.floor(new Date(fromParam).getTime() / 1000)}`;
    }
    if (toParam) {
      chargesUrl += `&created[lte]=${Math.floor(new Date(toParam + 'T23:59:59Z').getTime() / 1000)}`;
    }

    const [balRes, chargesRes] = await Promise.all([
      fetch('https://api.stripe.com/v1/balance', {
        headers: { Authorization: `Bearer ${STRIPE_SECRET_KEY}` },
      }),
      fetch(chargesUrl, {
        headers: { Authorization: `Bearer ${STRIPE_SECRET_KEY}` },
      }),
    ]);

    const balance = await balRes.json();
    const charges = await chargesRes.json();

    const pendingAmount = balance.pending?.[0]?.amount || 0;
    const mode = STRIPE_SECRET_KEY.startsWith('sk_live') ? 'live' : 'test';

    return NextResponse.json({
      pendingAmount,
      charges: charges.data?.length || 0,
      mode,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch Stripe balance' }, { status: 500 });
  }
}
