'use client';

import { useState, useEffect, useCallback } from 'react';
import DateRangePicker from './DateRangePicker';

interface MethodBreakdown {
  method: string;
  project: string;
  requests: number;
  successRequests: number;
  errorRequests: number;
}

interface GoogleCloudService {
  label: string;
  requests: number;
  cost: number;
  freeTier: number;
  byProject: Record<string, number>;
  methods: MethodBreakdown[];
}

interface AnthropicModelUsage {
  model: string;
  inputTokens: number;
  outputTokens: number;
  requests: number;
  costUsd: number;
}

interface AnthropicProject {
  project: string;
  totalInputTokens: number;
  totalOutputTokens: number;
  totalRequests: number;
  totalCostUsd: number;
  models: AnthropicModelUsage[];
}

interface AnthropicUsage {
  projects: AnthropicProject[];
  totalCostUsd: number;
  totalRequests: number;
}

interface UsageState {
  deepl: { used: number; limit: number } | null;
  elasticEmail: { delivered: number; opened: number; clicked: number; bounced: number; complaints: number; recipients: number } | null;
  stripe: { subscriptions: number; charges: number; pendingAmount: number; mode: string } | null;
  googleCloud: { services: GoogleCloudService[]; costBeforeCredit: number; costAfterCredit: number; mapsCredit: number; creditUsedPct: number } | null;
  supabasePlanMyKids: { dbSize: string; tables: { name: string; rows: number; size: string }[]; users: number } | null;
  supabasePillio: { dbSize: string; tables: { name: string; rows: number; size: string }[]; users: number } | null;
  replicate: { total: number; succeeded: number; failed: number; model: string } | null;
  anthropic: AnthropicUsage | null;
  loading: boolean;
  lastUpdated: string | null;
}

function toDateStr(d: Date): string {
  return d.toISOString().split('T')[0];
}

function daysAgo(n: number): string {
  return toDateStr(new Date(Date.now() - n * 24 * 60 * 60 * 1000));
}

const presets = [
  { label: '7d', days: 7 },
  { label: '30d', days: 30 },
  { label: '60d', days: 60 },
  { label: '90d', days: 90 },
];

export default function UsageData() {
  const [data, setData] = useState<UsageState>({
    deepl: null,
    elasticEmail: null,
    stripe: null,
    googleCloud: null,
    supabasePlanMyKids: null,
    supabasePillio: null,
    replicate: null,
    anthropic: null,
    loading: true,
    lastUpdated: null,
  });

  const [gcExpanded, setGcExpanded] = useState<string | null>(null);
  const [claudeExpanded, setClaudeExpanded] = useState<string | false>(false);
  const [dateFrom, setDateFrom] = useState(daysAgo(30));
  const [dateTo, setDateTo] = useState(toDateStr(new Date()));
  const [activePreset, setActivePreset] = useState<number | null>(30);

  const fetchAll = useCallback(async (from?: string, to?: string) => {
    const f = from ?? dateFrom;
    const t = to ?? dateTo;
    setData(prev => ({ ...prev, loading: true }));
    const results: Partial<UsageState> = {};
    const dateQuery = `from=${f}&to=${t}`;

    const [deeplRes, elasticEmailRes, stripeBalRes, stripeSubsRes, googleCloudRes, pmkUsersRes, pillioUsersRes, pmkTablesRes, pillioTablesRes, replicateRes, anthropicRes] = await Promise.allSettled([
      fetch('/api/usage/deepl'),
      fetch(`/api/usage/elasticemail?${dateQuery}`),
      fetch(`/api/usage/stripe-balance?${dateQuery}`),
      fetch(`/api/usage/stripe-subscriptions?${dateQuery}`),
      fetch(`/api/usage/google-cloud?${dateQuery}`),
      fetch('/api/usage/supabase-users?project=planmykids'),
      fetch('/api/usage/supabase-users?project=pillio'),
      fetch('/api/usage/supabase-tables?project=planmykids'),
      fetch('/api/usage/supabase-tables?project=pillio'),
      fetch(`/api/usage/replicate?${dateQuery}`),
      fetch(`/api/usage/anthropic?${dateQuery}`),
    ]);

    if (deeplRes.status === 'fulfilled' && deeplRes.value.ok) {
      results.deepl = await deeplRes.value.json();
    }
    if (elasticEmailRes.status === 'fulfilled' && elasticEmailRes.value.ok) {
      results.elasticEmail = await elasticEmailRes.value.json();
    }
    if (googleCloudRes.status === 'fulfilled' && googleCloudRes.value.ok) {
      results.googleCloud = await googleCloudRes.value.json();
    }

    let stripeData: Partial<UsageState['stripe']> & Record<string, unknown> = { mode: 'test' };
    if (stripeBalRes.status === 'fulfilled' && stripeBalRes.value.ok) {
      const bal = await stripeBalRes.value.json();
      stripeData = { ...stripeData, ...bal };
    }
    if (stripeSubsRes.status === 'fulfilled' && stripeSubsRes.value.ok) {
      const subs = await stripeSubsRes.value.json();
      stripeData = { ...stripeData, ...subs };
    }
    if (stripeData.subscriptions !== undefined || stripeData.pendingAmount !== undefined) {
      results.stripe = stripeData as UsageState['stripe'];
    }

    if (pmkUsersRes.status === 'fulfilled' && pmkUsersRes.value.ok) {
      const users = await pmkUsersRes.value.json();
      results.supabasePlanMyKids = { ...results.supabasePlanMyKids, users: users.total } as UsageState['supabasePlanMyKids'];
    }
    if (pillioUsersRes.status === 'fulfilled' && pillioUsersRes.value.ok) {
      const users = await pillioUsersRes.value.json();
      results.supabasePillio = { ...results.supabasePillio, users: users.total } as UsageState['supabasePillio'];
    }
    if (pmkTablesRes.status === 'fulfilled' && pmkTablesRes.value.ok) {
      const tables = await pmkTablesRes.value.json();
      results.supabasePlanMyKids = { ...results.supabasePlanMyKids, ...tables } as UsageState['supabasePlanMyKids'];
    }
    if (pillioTablesRes.status === 'fulfilled' && pillioTablesRes.value.ok) {
      const tables = await pillioTablesRes.value.json();
      results.supabasePillio = { ...results.supabasePillio, ...tables } as UsageState['supabasePillio'];
    }
    if (replicateRes.status === 'fulfilled' && replicateRes.value.ok) {
      results.replicate = await replicateRes.value.json();
    }
    if (anthropicRes.status === 'fulfilled' && anthropicRes.value.ok) {
      results.anthropic = await anthropicRes.value.json();
    }

    setData(prev => ({
      ...prev,
      ...results,
      loading: false,
      lastUpdated: new Date().toLocaleString(),
    }));
  }, [dateFrom, dateTo]);

  useEffect(() => {
    fetchAll();
  }, []);

  const applyPreset = (days: number) => {
    const f = daysAgo(days);
    const t = toDateStr(new Date());
    setDateFrom(f);
    setDateTo(t);
    setActivePreset(days);
    fetchAll(f, t);
  };

  const handleRangeApply = useCallback(() => {
    setActivePreset(null);
    fetchAll();
  }, [fetchAll]);

  const pct = (used: number, limit: number) => ((used / limit) * 100).toFixed(2);

  const periodLabel = `${new Date(dateFrom).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} — ${new Date(dateTo).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;

  const projectColors: Record<string, string> = {
    PlanMyKids: '#3b82f6',
    KanjiKids: '#f59e0b',
    Pillio: '#059669',
    Unknown: '#6b7280',
  };

  // Cost calculations
  const subscriptions = [
    { label: 'Claude Max Plan', cost: 200 },
    { label: 'Elastic Email Pro', cost: 19 },
    { label: 'Namecheap (2 domains)', cost: 1.83 },
  ];
  const fixedTotal = subscriptions.reduce((sum, s) => sum + s.cost, 0);
  const googleCloudCost = data.googleCloud?.costAfterCredit ?? 0;
  const anthropicCost = data.anthropic?.totalCostUsd ?? 0;
  const totalAccrued = fixedTotal + googleCloudCost + anthropicCost;

  const periodDays = Math.max(1, Math.ceil((new Date(dateTo).getTime() - new Date(dateFrom).getTime()) / (1000 * 60 * 60 * 24)) + 1);
  const projectedGoogle = (googleCloudCost / periodDays) * 30;
  const projectedAnthropic = (anthropicCost / periodDays) * 30;
  const projectedTotal = fixedTotal + projectedGoogle + projectedAnthropic;

  return (
    <div className="section">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h2 style={{ margin: 0 }}>Live Usage</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {data.lastUpdated && (
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Updated: {data.lastUpdated}</span>
          )}
          <button
            onClick={() => fetchAll()}
            disabled={data.loading}
            style={{
              padding: '6px 14px',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              background: 'var(--bg-card)',
              color: 'var(--text)',
              fontSize: '13px',
              cursor: data.loading ? 'not-allowed' : 'pointer',
              opacity: data.loading ? 0.6 : 1,
            }}
          >
            {data.loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>
      </div>

      {/* Date Range Picker */}
      <div className="date-range-bar">
        <div className="date-presets">
          {presets.map(p => (
            <button
              key={p.days}
              className={`date-preset-btn${activePreset === p.days ? ' active' : ''}`}
              onClick={() => applyPreset(p.days)}
              disabled={data.loading}
            >
              {p.label}
            </button>
          ))}
        </div>
        <DateRangePicker
          startValue={dateFrom}
          endValue={dateTo}
          onStartChange={(v) => { setDateFrom(v); setActivePreset(null); }}
          onEndChange={(v) => { setDateTo(v); setActivePreset(null); }}
          onApply={handleRangeApply}
        />
        <div className="date-period-label">{periodLabel}</div>
      </div>

      <div className="usage-grid">
        {/* Accrued Cost Summary */}
        <div className="usage-card" style={{ gridColumn: '1 / -1' }}>
          <div className="usage-card-header">
            <h4>Monthly Cost</h4>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{periodLabel}</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            {/* Accrued */}
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '8px', color: 'var(--text-muted)' }}>Accrued This Period</div>
              <div className="usage-stats-column">
                {subscriptions.map(s => (
                  <div className="usage-stat-row" key={s.label} style={{ fontSize: '12px' }}>
                    <span>{s.label}</span>
                    <span>${s.cost.toFixed(2)}</span>
                  </div>
                ))}
                <div className="usage-stat-row" style={{ fontSize: '12px' }}>
                  <span>Google Cloud APIs</span>
                  <span>{data.googleCloud ? `$${googleCloudCost.toFixed(2)}` : '—'}</span>
                </div>
                <div className="usage-stat-row" style={{ fontSize: '12px' }}>
                  <span>Anthropic API</span>
                  <span>{data.anthropic ? `$${anthropicCost.toFixed(2)}` : '—'}</span>
                </div>
                <div className="usage-stat-row" style={{ fontSize: '12px' }}>
                  <span>Vercel / Supabase / DeepL</span>
                  <span>$0</span>
                </div>
                <div className="usage-stat-row" style={{ borderTop: '1px solid var(--border)', paddingTop: '6px', marginTop: '4px' }}>
                  <strong>Total</strong>
                  <strong style={{ fontSize: '18px', color: 'var(--accent)' }}>${totalAccrued.toFixed(2)}</strong>
                </div>
              </div>
            </div>
            {/* Projection */}
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '8px', color: 'var(--text-muted)' }}>Next Month Projection</div>
              <div className="usage-stats-column">
                <div className="usage-stat-row" style={{ fontSize: '12px' }}>
                  <span>Fixed subscriptions</span>
                  <span>${fixedTotal.toFixed(2)}</span>
                </div>
                <div className="usage-stat-row" style={{ fontSize: '12px' }}>
                  <span>Google Cloud (est.)</span>
                  <span>{data.googleCloud ? `$${projectedGoogle.toFixed(2)}` : '—'}</span>
                </div>
                <div className="usage-stat-row" style={{ fontSize: '12px' }}>
                  <span>Anthropic API (est.)</span>
                  <span>{data.anthropic ? `$${projectedAnthropic.toFixed(2)}` : '—'}</span>
                </div>
                <div className="usage-stat-row" style={{ fontSize: '12px' }}>
                  <span>Vercel / Supabase / DeepL</span>
                  <span>$0</span>
                </div>
                <div className="usage-stat-row" style={{ borderTop: '1px solid var(--border)', paddingTop: '6px', marginTop: '4px' }}>
                  <strong>Projected Total</strong>
                  <strong style={{ fontSize: '18px', color: 'var(--accent)' }}>${projectedTotal.toFixed(2)}</strong>
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
                  Based on {periodDays}-day average from selected period
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* DeepL */}
        <div className="usage-card">
          <div className="usage-card-header">
            <h4>DeepL API</h4>
            <span className="cost-plan plan-free">Free</span>
          </div>
          {data.deepl ? (
            <>
              <div className="usage-bar-container">
                <div className="usage-bar" style={{ width: `${Math.max(parseFloat(pct(data.deepl.used, data.deepl.limit)), 0.5)}%` }} />
              </div>
              <div className="usage-stats">
                <span>{data.deepl.used.toLocaleString()} / {data.deepl.limit.toLocaleString()} chars</span>
                <span>{pct(data.deepl.used, data.deepl.limit)}%</span>
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>Lifetime usage (not filtered by date)</div>
              <a className="usage-link" href="https://www.deepl.com/en/your-account/usage" target="_blank" rel="noopener noreferrer">View on DeepL ↗</a>
            </>
          ) : (
            <div className="usage-placeholder">—</div>
          )}
        </div>

        {/* Elastic Email */}
        <div className="usage-card">
          <div className="usage-card-header">
            <h4>Elastic Email</h4>
            <span className="cost-plan plan-subscription">Pro ($19/mo)</span>
          </div>
          {data.elasticEmail ? (
            <div className="usage-stats-column">
              <div className="usage-stat-row">
                <span>Delivered</span>
                <strong>{data.elasticEmail.delivered.toLocaleString()}</strong>
              </div>
              <div className="usage-stat-row">
                <span>Opened</span>
                <strong>{data.elasticEmail.opened.toLocaleString()}</strong>
              </div>
              <div className="usage-stat-row">
                <span>Clicked</span>
                <strong>{data.elasticEmail.clicked.toLocaleString()}</strong>
              </div>
              {data.elasticEmail.bounced > 0 && (
                <div className="usage-stat-row">
                  <span>Bounced</span>
                  <strong style={{ color: '#ef4444' }}>{data.elasticEmail.bounced.toLocaleString()}</strong>
                </div>
              )}
              {data.elasticEmail.complaints > 0 && (
                <div className="usage-stat-row">
                  <span>Complaints</span>
                  <strong style={{ color: '#ef4444' }}>{data.elasticEmail.complaints.toLocaleString()}</strong>
                </div>
              )}
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>mail.pillio.pro + mg.planmykids.org</div>
              <a className="usage-link" href="https://elasticemail.com/account" target="_blank" rel="noopener noreferrer">View on Elastic Email ↗</a>
            </div>
          ) : (
            <div className="usage-placeholder">—</div>
          )}
        </div>

        {/* Stripe */}
        <div className="usage-card">
          <div className="usage-card-header">
            <h4>Stripe</h4>
            <span className="cost-plan plan-usage">{data.stripe?.mode === 'live' ? 'Live' : 'Test Mode'}</span>
          </div>
          {data.stripe ? (
            <div className="usage-stats-column">
              <div className="usage-stat-row">
                <span>Active subscriptions</span>
                <strong>{data.stripe.subscriptions}</strong>
              </div>
              <div className="usage-stat-row">
                <span>Charges</span>
                <strong>{data.stripe.charges}</strong>
              </div>
              <div className="usage-stat-row">
                <span>Pending balance</span>
                <strong>${(data.stripe.pendingAmount / 100).toFixed(2)}</strong>
              </div>
              <a className="usage-link" href="https://dashboard.stripe.com" target="_blank" rel="noopener noreferrer">View on Stripe ↗</a>
            </div>
          ) : (
            <div className="usage-placeholder">—</div>
          )}
        </div>

        {/* Claude AI (Anthropic API) */}
        <div className="usage-card">
          <div className="usage-card-header">
            <h4>Claude AI</h4>
            <span className="cost-plan plan-usage">Pay Per Use</span>
          </div>
          {data.anthropic && data.anthropic.totalRequests > 0 ? (
            <div className="usage-stats-column">
              <div className="usage-stat-row">
                <span>API Requests</span>
                <strong>{data.anthropic.totalRequests.toLocaleString()}</strong>
              </div>
              <div className="usage-stat-row">
                <span>API Cost</span>
                <strong>${data.anthropic.totalCostUsd.toFixed(2)}</strong>
              </div>
              {data.anthropic.projects.map((p) => {
                const totalTokens = p.totalInputTokens + p.totalOutputTokens;
                return (
                  <div key={p.project} style={{ marginTop: '6px' }}>
                    <div
                      style={{ cursor: 'pointer', fontSize: '12px', color: 'var(--accent)' }}
                      onClick={() => setClaudeExpanded(claudeExpanded === p.project ? false : p.project)}
                    >
                      {claudeExpanded === p.project ? '▼' : '▶'} {p.project} — {p.totalRequests} req, {totalTokens.toLocaleString()} tokens {p.totalCostUsd > 0 ? `($${p.totalCostUsd.toFixed(2)})` : ''}
                    </div>
                    {claudeExpanded === p.project && p.models.map((m, i) => (
                      <div key={i} className="usage-stat-row" style={{ fontSize: '11px', paddingLeft: '16px' }}>
                        <span>{m.model}</span>
                        <span>{m.requests} req · {(m.inputTokens + m.outputTokens).toLocaleString()} tok{m.costUsd > 0 ? ` · $${m.costUsd.toFixed(4)}` : ''}</span>
                      </div>
                    ))}
                  </div>
                );
              })}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '8px' }}>
                <a className="usage-link" href="https://console.anthropic.com/settings/usage" target="_blank" rel="noopener noreferrer">Console ↗</a>
              </div>
            </div>
          ) : (
            <div className="usage-stats-column">
              <div className="usage-stat-row">
                <span>Plan</span>
                <strong>Max ($200/mo)</strong>
              </div>
              <div className="usage-stat-row">
                <span>Usage</span>
                <strong>VS Code (Claude Code)</strong>
              </div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                <a className="usage-link" href="https://claude.ai/settings/usage" target="_blank" rel="noopener noreferrer">claude.ai ↗</a>
                <a className="usage-link" href="https://console.anthropic.com/settings/usage" target="_blank" rel="noopener noreferrer">Console ↗</a>
              </div>
            </div>
          )}
        </div>

        {/* Vercel */}
        <div className="usage-card">
          <div className="usage-card-header">
            <h4>Vercel</h4>
            <span className="cost-plan plan-free">Hobby (Free)</span>
          </div>
          <div className="usage-stats-column">
            <div className="usage-stat-row">
              <span>Plan</span>
              <strong>Hobby</strong>
            </div>
            <div className="usage-stat-row">
              <span>Projects</span>
              <strong>3</strong>
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>KanjiKids, Pillio, PlanMyKids</div>
            <div className="usage-stat-row" style={{ fontSize: '12px' }}>
              <span>Bandwidth</span>
              <span>100 GB/mo</span>
            </div>
            <div className="usage-stat-row" style={{ fontSize: '12px' }}>
              <span>Build minutes</span>
              <span>6,000/mo</span>
            </div>
            <div className="usage-stat-row" style={{ fontSize: '12px' }}>
              <span>Cost</span>
              <strong>$0/mo</strong>
            </div>
            <a className="usage-link" href="https://vercel.com/dashboard" target="_blank" rel="noopener noreferrer">View on Vercel ↗</a>
          </div>
        </div>

        {/* Namecheap */}
        <div className="usage-card">
          <div className="usage-card-header">
            <h4>Namecheap</h4>
            <span className="cost-plan plan-subscription">Annual</span>
          </div>
          <div className="usage-stats-column">
            <div className="usage-stat-row">
              <span>pillio.pro</span>
              <strong>~$12/yr</strong>
            </div>
            <div className="usage-stat-row">
              <span>planmykids.org</span>
              <strong>~$10/yr</strong>
            </div>
            <div className="usage-stat-row cost-total" style={{ borderTop: '1px solid var(--border)', paddingTop: '6px', marginTop: '4px' }}>
              <span>Total</span>
              <strong>~$22/yr (~$1.80/mo)</strong>
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>DNS + WhoisGuard + email forwarding</div>
            <a className="usage-link" href="https://www.namecheap.com/myaccount/" target="_blank" rel="noopener noreferrer">View on Namecheap ↗</a>
          </div>
        </div>

        {/* Replicate */}
        <div className="usage-card">
          <div className="usage-card-header">
            <h4>Replicate AI</h4>
            <span className="cost-plan plan-usage">Pay Per Use</span>
          </div>
          {data.replicate ? (
            <div className="usage-stats-column">
              <div className="usage-stat-row">
                <span>Predictions</span>
                <strong>{data.replicate.total}</strong>
              </div>
              <div className="usage-stat-row">
                <span>Succeeded</span>
                <strong>{data.replicate.succeeded}</strong>
              </div>
              {data.replicate.failed > 0 && (
                <div className="usage-stat-row">
                  <span>Failed</span>
                  <strong style={{ color: '#ef4444' }}>{data.replicate.failed}</strong>
                </div>
              )}
              <div className="usage-stat-row" style={{ fontSize: '12px' }}>
                <span>Model</span>
                <span>Flux Schnell</span>
              </div>
              <a className="usage-link" href="https://replicate.com/account" target="_blank" rel="noopener noreferrer">View on Replicate ↗</a>
            </div>
          ) : (
            <div className="usage-placeholder">—</div>
          )}
        </div>

        {/* Supabase PlanMyKids */}
        <div className="usage-card">
          <div className="usage-card-header">
            <h4>Supabase — PlanMyKids</h4>
            <span className="cost-plan plan-free">Free</span>
          </div>
          {data.supabasePlanMyKids ? (
            <div className="usage-stats-column">
              <div className="usage-stat-row">
                <span>Database size</span>
                <strong>{data.supabasePlanMyKids.dbSize} / 500 MB</strong>
              </div>
              <div className="usage-stat-row">
                <span>Auth users</span>
                <strong>{data.supabasePlanMyKids.users}</strong>
              </div>
              {data.supabasePlanMyKids.tables.slice(0, 3).map(t => (
                <div className="usage-stat-row" key={t.name} style={{ fontSize: '12px' }}>
                  <span>{t.name}</span>
                  <span>{t.rows} rows ({t.size})</span>
                </div>
              ))}
              <a className="usage-link" href="https://supabase.com/dashboard" target="_blank" rel="noopener noreferrer">View on Supabase ↗</a>
            </div>
          ) : (
            <div className="usage-placeholder">—</div>
          )}
        </div>

        {/* Supabase Pillio */}
        <div className="usage-card">
          <div className="usage-card-header">
            <h4>Supabase — Pillio</h4>
            <span className="cost-plan plan-free">Free</span>
          </div>
          {data.supabasePillio ? (
            <div className="usage-stats-column">
              <div className="usage-stat-row">
                <span>Database size</span>
                <strong>{data.supabasePillio.dbSize} / 500 MB</strong>
              </div>
              <div className="usage-stat-row">
                <span>Auth users</span>
                <strong>{data.supabasePillio.users}</strong>
              </div>
              {data.supabasePillio.tables.slice(0, 3).map(t => (
                <div className="usage-stat-row" key={t.name} style={{ fontSize: '12px' }}>
                  <span>{t.name}</span>
                  <span>{t.rows} rows ({t.size})</span>
                </div>
              ))}
              <a className="usage-link" href="https://supabase.com/dashboard" target="_blank" rel="noopener noreferrer">View on Supabase ↗</a>
            </div>
          ) : (
            <div className="usage-placeholder">—</div>
          )}
        </div>

        {/* Google Cloud - spans full width */}
        <div className="usage-card" style={{ gridColumn: '1 / -1' }}>
          <div className="usage-card-header">
            <h4>Google Cloud APIs</h4>
            <span className="cost-plan plan-usage">Pay Per Use</span>
          </div>
          {data.googleCloud ? (
            <>
              <div className="gc-services-grid">
                {data.googleCloud.services.map(svc => {
                  const isExpanded = gcExpanded === svc.label;
                  const projects = Object.entries(svc.byProject).sort((a, b) => b[1] - a[1]);
                  return (
                    <div key={svc.label} className={`gc-service-item${isExpanded ? ' expanded' : ''}`}>
                      <div
                        className="gc-service-summary"
                        onClick={() => setGcExpanded(isExpanded ? null : svc.label)}
                        style={{ cursor: 'pointer' }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span className="gc-expand-icon">{isExpanded ? '\u25BC' : '\u25B6'}</span>
                          <span style={{ fontWeight: 600, fontSize: '13px' }}>{svc.label}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <strong>{svc.requests.toLocaleString()}</strong>
                          <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
                            {svc.cost > 0 ? `$${svc.cost.toFixed(2)}` : 'free'}
                          </span>
                        </div>
                      </div>

                      {/* Project tags */}
                      {!isExpanded && projects.length > 0 && (
                        <div style={{ display: 'flex', gap: '4px', marginTop: '4px', paddingLeft: '20px' }}>
                          {projects.map(([proj, count]) => (
                            <span
                              key={proj}
                              style={{
                                fontSize: '10px',
                                padding: '1px 6px',
                                borderRadius: '3px',
                                background: `${projectColors[proj] || '#6b7280'}18`,
                                color: projectColors[proj] || '#6b7280',
                                fontWeight: 600,
                              }}
                            >
                              {proj} ({count})
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Expanded detail */}
                      {isExpanded && (
                        <div className="gc-detail">
                          {/* Per-project breakdown */}
                          <div className="gc-detail-section">
                            <div className="gc-detail-label">By Project</div>
                            {projects.map(([proj, count]) => (
                              <div key={proj} className="gc-detail-row">
                                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                  <span style={{
                                    width: '8px', height: '8px', borderRadius: '50%',
                                    background: projectColors[proj] || '#6b7280', display: 'inline-block',
                                  }} />
                                  {proj}
                                </span>
                                <span>
                                  <strong>{count.toLocaleString()}</strong>
                                  <span style={{ color: 'var(--text-muted)', fontSize: '11px', marginLeft: '4px' }}>
                                    ({((count / svc.requests) * 100).toFixed(0)}%)
                                  </span>
                                </span>
                              </div>
                            ))}
                          </div>

                          {/* Per-method breakdown */}
                          <div className="gc-detail-section">
                            <div className="gc-detail-label">By Method</div>
                            {svc.methods.map((m, i) => (
                              <div key={i} className="gc-detail-row">
                                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                  <span style={{
                                    fontSize: '10px', padding: '1px 5px', borderRadius: '3px',
                                    background: `${projectColors[m.project] || '#6b7280'}18`,
                                    color: projectColors[m.project] || '#6b7280',
                                    fontWeight: 600,
                                  }}>
                                    {m.project}
                                  </span>
                                  <span style={{ fontSize: '12px' }}>{m.method}</span>
                                </span>
                                <span style={{ fontSize: '12px' }}>
                                  <strong>{m.successRequests.toLocaleString()}</strong>
                                  {m.errorRequests > 0 && (
                                    <span style={{ color: '#ef4444', fontSize: '11px', marginLeft: '4px' }}>
                                      +{m.errorRequests} err
                                    </span>
                                  )}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Credit bar */}
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '10px', marginTop: '8px' }}>
                <div className="usage-bar-container">
                  <div className="usage-bar" style={{ width: `${Math.max(data.googleCloud.creditUsedPct, 0.5)}%` }} />
                </div>
                <div className="usage-stats">
                  <span>${data.googleCloud.costBeforeCredit.toFixed(2)} / ${data.googleCloud.mapsCredit} credit</span>
                  <span>{data.googleCloud.creditUsedPct}% used</span>
                </div>
                <a className="usage-link" href="https://console.cloud.google.com" target="_blank" rel="noopener noreferrer" style={{ marginTop: '8px' }}>View on Google Cloud ↗</a>
              </div>
            </>
          ) : (
            <div className="usage-placeholder">—</div>
          )}
        </div>
      </div>
    </div>
  );
}
