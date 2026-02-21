import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const DEEPL_API_KEY = process.env.DEEPL_API_KEY!;

export async function GET() {
  try {
    const res = await fetch('https://api-free.deepl.com/v2/usage', {
      headers: { Authorization: `DeepL-Auth-Key ${DEEPL_API_KEY}` },
      cache: 'no-store',
    });
    const data = await res.json();
    return NextResponse.json({
      used: data.character_count,
      limit: data.character_limit,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch DeepL usage' }, { status: 500 });
  }
}
