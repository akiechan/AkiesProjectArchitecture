import { NextRequest, NextResponse } from 'next/server';

const projects: Record<string, { url: string; serviceKey: string }> = {
  planmykids: {
    url: process.env.PLANMYKIDS_SUPABASE_URL!,
    serviceKey: process.env.PLANMYKIDS_SUPABASE_SERVICE_KEY!,
  },
  pillio: {
    url: process.env.PILLIO_SUPABASE_URL!,
    serviceKey: process.env.PILLIO_SUPABASE_SERVICE_KEY!,
  },
};

export async function GET(request: NextRequest) {
  const project = request.nextUrl.searchParams.get('project');
  if (!project || !projects[project]) {
    return NextResponse.json({ error: 'Invalid project' }, { status: 400 });
  }

  const { url, serviceKey } = projects[project];

  try {
    const res = await fetch(`${url}/auth/v1/admin/users?per_page=1000`, {
      headers: {
        Authorization: `Bearer ${serviceKey}`,
        apikey: serviceKey,
      },
    });
    const data = await res.json();
    return NextResponse.json({ total: data.users?.length || 0 });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
  }
}
