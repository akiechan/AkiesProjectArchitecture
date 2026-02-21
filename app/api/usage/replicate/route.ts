import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const REPLICATE_API_TOKEN = process.env.REPLICATE_API_TOKEN!;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const fromParam = searchParams.get('from');
    const toParam = searchParams.get('to');

    // Fetch all predictions (paginated)
    let allPredictions: Array<{ status: string; created_at: string; model: string }> = [];
    let url: string | null = 'https://api.replicate.com/v1/predictions';

    while (url) {
      const currentUrl: string = url;
      const res = await fetch(currentUrl, {
        headers: { Authorization: `Bearer ${REPLICATE_API_TOKEN}` },
        cache: 'no-store',
      });
      const data = await res.json();
      allPredictions = allPredictions.concat(data.results || []);
      url = data.next || null;
    }

    // Filter by date range
    let filtered = allPredictions;
    if (fromParam) {
      const fromDate = new Date(fromParam + 'T00:00:00Z');
      filtered = filtered.filter(p => new Date(p.created_at) >= fromDate);
    }
    if (toParam) {
      const toDate = new Date(toParam + 'T23:59:59Z');
      filtered = filtered.filter(p => new Date(p.created_at) <= toDate);
    }

    const succeeded = filtered.filter(p => p.status === 'succeeded').length;
    const failed = filtered.filter(p => p.status === 'failed').length;

    return NextResponse.json({
      total: filtered.length,
      succeeded,
      failed,
      model: 'black-forest-labs/flux-schnell',
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch Replicate usage' }, { status: 500 });
  }
}
