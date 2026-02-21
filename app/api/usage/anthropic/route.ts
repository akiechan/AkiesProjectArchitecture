import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

const projects: Record<string, { url: string; serviceKey: string; label: string }> = {
  pillio: {
    url: process.env.PILLIO_SUPABASE_URL!,
    serviceKey: process.env.PILLIO_SUPABASE_SERVICE_KEY!,
    label: 'Pillio',
  },
  planmykids: {
    url: process.env.PLANMYKIDS_SUPABASE_URL!,
    serviceKey: process.env.PLANMYKIDS_SUPABASE_SERVICE_KEY!,
    label: 'PlanMyKids',
  },
};

// Anthropic pricing per million tokens
const pricing: Record<string, { input: number; output: number }> = {
  'claude-haiku-4-5-20251001': { input: 1.0, output: 5.0 },
  'claude-sonnet-4-5-20250929': { input: 3.0, output: 15.0 },
};
const defaultPricing = { input: 3.0, output: 15.0 };

function calcCost(model: string, inputTokens: number, outputTokens: number): number {
  const p = pricing[model] || defaultPricing;
  return (inputTokens / 1_000_000) * p.input + (outputTokens / 1_000_000) * p.output;
}

interface ModelRow {
  model: string;
  input_tokens: number;
  output_tokens: number;
  count: number;
}

export async function GET(request: NextRequest) {
  try {
    const fromParam = request.nextUrl.searchParams.get('from');
    const toParam = request.nextUrl.searchParams.get('to');

    const fromDate = fromParam
      ? new Date(fromParam + 'T00:00:00Z').toISOString()
      : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
    // Use next day at midnight with lt() instead of same day 23:59:59 with lte()
    // to avoid Supabase/PostgREST timestamp comparison edge cases
    const toDate = toParam
      ? new Date(new Date(toParam + 'T00:00:00Z').getTime() + 86400000).toISOString()
      : new Date(Date.now() + 86400000).toISOString();

    const projectResults = await Promise.all(
      Object.entries(projects).map(async ([key, cfg]) => {
        const supabase = createClient(cfg.url, cfg.serviceKey);

        const { data, error } = await supabase
          .from('api_logs')
          .select('*')
          .gte('created_at', fromDate)
          .lt('created_at', toDate)
          .eq('status', 'success');

        if (error) {
          console.warn(`Failed to query ${key} api_logs:`, error.message);
          return null;
        }

        // Aggregate by model in JS
        const byModel = new Map<string, ModelRow>();
        for (const row of data || []) {
          const m = row.model || 'unknown';
          const existing = byModel.get(m) || { model: m, input_tokens: 0, output_tokens: 0, count: 0 };
          existing.input_tokens += row.input_tokens || 0;
          existing.output_tokens += row.output_tokens || 0;
          existing.count += 1;
          byModel.set(m, existing);
        }

        const models = Array.from(byModel.values()).map((m) => ({
          model: m.model,
          inputTokens: m.input_tokens,
          outputTokens: m.output_tokens,
          requests: m.count,
          costUsd: parseFloat(calcCost(m.model, m.input_tokens, m.output_tokens).toFixed(4)),
        })).sort((a, b) => b.requests - a.requests);

        const totalInputTokens = models.reduce((s, m) => s + m.inputTokens, 0);
        const totalOutputTokens = models.reduce((s, m) => s + m.outputTokens, 0);
        const totalRequests = models.reduce((s, m) => s + m.requests, 0);
        const totalCostUsd = parseFloat(models.reduce((s, m) => s + m.costUsd, 0).toFixed(4));

        return {
          project: cfg.label,
          totalInputTokens,
          totalOutputTokens,
          totalRequests,
          totalCostUsd,
          models,
        };
      }),
    );

    const validProjects = projectResults.filter(Boolean);
    const totalCostUsd = parseFloat(validProjects.reduce((s, p) => s + p!.totalCostUsd, 0).toFixed(4));
    const totalRequests = validProjects.reduce((s, p) => s + p!.totalRequests, 0);

    return NextResponse.json({
      projects: validProjects,
      totalCostUsd,
      totalRequests,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch Anthropic usage' }, { status: 500 });
  }
}
