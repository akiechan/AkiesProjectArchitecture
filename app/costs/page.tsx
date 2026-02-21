import UsageData from '@/components/UsageData';

export const metadata = { title: 'Usage & Costs - My Project Architecture' };

export default function CostsPage() {
  return (
    <>
      <div className="detail-header">
        <h1>Usage & Costs</h1>
        <p>Service plans, pricing models, and estimated costs across all projects.</p>
      </div>

      {/* Live Usage Data */}
      <UsageData />

      {/* Summary Table */}
      <div className="section">
        <h2>Plan Overview</h2>
        <div style={{ overflowX: 'auto' }}>
          <table className="env-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Plan Type</th>
                <th>Projects</th>
                <th>Monthly Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Vercel</strong></td>
                <td><span className="cost-plan plan-free">Free</span></td>
                <td>All 3</td>
                <td>$0</td>
              </tr>
              <tr>
                <td><strong>Supabase</strong></td>
                <td><span className="cost-plan plan-free">Free</span></td>
                <td>Pillio, PlanMyKids</td>
                <td>$0</td>
              </tr>
              <tr>
                <td><strong>Namecheap</strong></td>
                <td><span className="cost-plan plan-subscription">Subscription</span></td>
                <td>Pillio, PlanMyKids</td>
                <td>~$2/mo (annual)</td>
              </tr>
              <tr>
                <td><strong>Claude AI</strong></td>
                <td><span className="cost-plan plan-subscription">Subscription</span></td>
                <td>All (dev tool)</td>
                <td>$200</td>
              </tr>
              <tr>
                <td><strong>Elastic Email</strong></td>
                <td><span className="cost-plan plan-subscription">Pro</span></td>
                <td>Pillio, PlanMyKids</td>
                <td>$19</td>
              </tr>
              <tr>
                <td><strong>Google Cloud</strong></td>
                <td><span className="cost-plan plan-usage">Pay per use</span></td>
                <td>KanjiKids, PlanMyKids</td>
                <td>Variable</td>
              </tr>
              <tr>
                <td><strong>DeepL</strong></td>
                <td><span className="cost-plan plan-free">Free</span></td>
                <td>KanjiKids</td>
                <td>$0</td>
              </tr>
              <tr>
                <td><strong>Stripe</strong></td>
                <td><span className="cost-plan plan-usage">Pay per use</span></td>
                <td>PlanMyKids</td>
                <td>Variable</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Shared Key Warnings */}
      <div className="section">
        <h2>Shared API Keys</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '16px' }}>Some API keys are shared across projects, meaning usage cannot be separated per-project in the provider{"'"}s dashboard.</p>

        <div className="shared-key-warning">
          <strong>ELASTICEMAIL_API_KEY</strong> — Same Elastic Email account key used by both <strong>Pillio</strong> and <strong>PlanMyKids</strong>. Usage is separated by sending domain (mail.pillio.pro vs mg.planmykids.org) in Elastic Email{"'"}s dashboard.
        </div>
      </div>

      {/* Detailed Breakdown */}
      <h2 className="section-title">Detailed Breakdown</h2>

      {/* 1. Vercel */}
      <div className="cost-card">
        <h3>Vercel</h3>
        <span className="cost-plan plan-free">Hobby (Free)</span>
        <div className="cost-projects">
          <span className="cost-project-tag">KanjiKids</span>
          <span className="cost-project-tag">Pillio</span>
          <span className="cost-project-tag">PlanMyKids</span>
        </div>
        <div className="cost-detail" style={{ marginTop: '12px' }}>
          <strong>Includes:</strong> Unlimited deployments, 100 GB bandwidth/month, serverless functions (10s timeout), edge functions, automatic SSL, preview deployments.<br />
          <strong>Limits:</strong> 1 team member, 6,000 build minutes/month, 100 GB bandwidth.<br />
          <strong>Upgrade trigger:</strong> Team collaboration, more bandwidth, or longer serverless timeouts (Pro: $20/mo).
        </div>
      </div>

      {/* 2. Supabase */}
      <div className="cost-card">
        <h3>Supabase</h3>
        <span className="cost-plan plan-free">Free Tier</span>
        <div className="cost-projects">
          <span className="cost-project-tag">Pillio (bidhrqlmndaanflkxxqg)</span>
          <span className="cost-project-tag">PlanMyKids (mzebxekwcjtuucvfaibd)</span>
        </div>
        <div className="cost-detail" style={{ marginTop: '12px' }}>
          <strong>Includes:</strong> 2 free projects, 500 MB database, 5 GB bandwidth, 1 GB file storage, 50,000 monthly active users, 500,000 Edge Function invocations.<br />
          <strong>Separate instances:</strong> Each project has its own Supabase instance (different project IDs), so usage is tracked independently.<br />
          <strong>Limits:</strong> 2 projects max, magic link emails 2-4/hr, no custom auth domain, pauses after 1 week of inactivity.<br />
          <strong>Auth gotcha:</strong> On the free plan, auth emails (magic links, confirmations) show the Supabase database name as the sender. A paid plan (Pro) is required to customize the sender name.<br />
          <strong>Upgrade trigger:</strong> Custom auth domain, more than 2 projects, or production volume (Pro: $25/mo per project).
        </div>
      </div>

      {/* 3. Namecheap */}
      <div className="cost-card">
        <h3>Namecheap</h3>
        <span className="cost-plan plan-subscription">Annual Subscription</span>
        <div className="cost-projects">
          <span className="cost-project-tag">Pillio (pillio.pro)</span>
          <span className="cost-project-tag">PlanMyKids (planmykids.org)</span>
        </div>
        <div className="cost-detail" style={{ marginTop: '12px' }}>
          <strong>Cost:</strong> ~$10-15/year per domain (~$1-2/mo equivalent).<br />
          <strong>pillio.pro:</strong> .pro domain renewal ~$12/year.<br />
          <strong>planmykids.org:</strong> .com domain renewal ~$10/year.<br />
          <strong>Includes:</strong> DNS management, WhoisGuard privacy, email forwarding.
        </div>
        <div className="cost-estimate">
          <div className="cost-estimate-row">
            <span>pillio.pro (annual)</span>
            <span>~$12/year</span>
          </div>
          <div className="cost-estimate-row">
            <span>planmykids.org (annual)</span>
            <span>~$10/year</span>
          </div>
          <div className="cost-estimate-row cost-total">
            <span>Total domains</span>
            <span>~$22/year (~$1.80/mo)</span>
          </div>
        </div>
      </div>

      {/* 4. Claude AI */}
      <div className="cost-card">
        <h3>Claude AI</h3>
        <span className="cost-plan plan-subscription">Max Plan ($200/mo)</span>
        <div className="cost-projects">
          <span className="cost-project-tag">All projects (development tool)</span>
        </div>
        <div className="cost-detail" style={{ marginTop: '12px' }}>
          <strong>Plan:</strong> Max — $200/month.<br />
          <strong>Usage:</strong> VS Code (Claude Code) for development across all projects.<br />
          <strong>Includes:</strong> Unlimited messages, extended context, priority access, Claude Code IDE integration.
        </div>
      </div>

      {/* 5. Elastic Email */}
      <div className="cost-card">
        <h3>Elastic Email</h3>
        <span className="cost-plan plan-subscription">Pro ($19/mo)</span>
        <div className="cost-projects">
          <span className="cost-project-tag">Pillio (mail.pillio.pro)</span>
          <span className="cost-project-tag">PlanMyKids (mg.planmykids.org)</span>
        </div>
        <div className="cost-detail" style={{ marginTop: '12px' }}>
          <strong>Plan:</strong> Pro — $19/month.<br />
          <strong>Includes:</strong> Higher sending limits, advanced analytics, multiple domains, dedicated support.<br />
          <strong>Multiple domains:</strong> mail.pillio.pro and mg.planmykids.org configured.<br />
          <strong>Usage tracking:</strong> Separated by sending domain in Elastic Email dashboard.
        </div>
      </div>

      {/* 5. Google Cloud */}
      <div className="cost-card">
        <h3>Google Cloud (Vision, Places, Maps)</h3>
        <span className="cost-plan plan-usage">Pay Per Use</span>
        <div className="cost-projects">
          <span className="cost-project-tag">KanjiKids (Vision API)</span>
          <span className="cost-project-tag">PlanMyKids (Places + Maps)</span>
        </div>
        <div className="cost-detail" style={{ marginTop: '12px' }}>
          <strong>Free tier credit:</strong> $300 for 90 days (new accounts), then $200/month Maps Platform credit (covers basic usage).<br />
          <strong>Key separation:</strong> Check if both projects use the same Google Cloud project or different ones. If same project, usage is combined.
        </div>
        <div className="cost-estimate">
          <div className="cost-estimate-row">
            <span><strong>Vision API</strong> (KanjiKids OCR)</span>
            <span>$1.50 / 1,000 requests</span>
          </div>
          <div className="cost-estimate-row">
            <span>First 1,000 units/month</span>
            <span>Free</span>
          </div>
          <div className="cost-estimate-row">
            <span><strong>Places API</strong> (PlanMyKids)</span>
            <span>$17.00 / 1,000 requests (Place Details)</span>
          </div>
          <div className="cost-estimate-row">
            <span><strong>Geocoding API</strong> (PlanMyKids)</span>
            <span>$5.00 / 1,000 requests</span>
          </div>
          <div className="cost-estimate-row">
            <span><strong>Maps JavaScript API</strong> (PlanMyKids)</span>
            <span>$7.00 / 1,000 loads</span>
          </div>
          <div className="cost-estimate-row">
            <span>Monthly $200 credit covers</span>
            <span>~28,500 map loads or ~11,700 Place Details</span>
          </div>
        </div>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px' }}>
          Set up billing alerts in Google Cloud Console to monitor spending. The $200/mo Maps credit likely covers development-level usage.
        </p>
      </div>

      {/* 6. DeepL */}
      <div className="cost-card">
        <h3>DeepL</h3>
        <span className="cost-plan plan-free">Free API Tier</span>
        <div className="cost-projects">
          <span className="cost-project-tag">KanjiKids</span>
        </div>
        <div className="cost-detail" style={{ marginTop: '12px' }}>
          <strong>Free tier:</strong> 500,000 characters/month.<br />
          <strong>API key:</strong> Free keys end with <code style={{ display: 'inline' }}>:fx</code>. Only used by KanjiKids for JA {'\u2192'} EN translation.<br />
          <strong>Upgrade trigger:</strong> More than 500K chars/month (Pro: $5.49/mo + $25/million chars).
        </div>
        <div className="cost-estimate">
          <div className="cost-estimate-row">
            <span>Average sentence (30 chars)</span>
            <span>~16,600 translations/month free</span>
          </div>
        </div>
      </div>

      {/* 8. Stripe */}
      <div className="cost-card">
        <h3>Stripe</h3>
        <span className="cost-plan plan-usage">Pay Per Transaction</span>
        <div className="cost-projects">
          <span className="cost-project-tag">PlanMyKids</span>
        </div>
        <div className="cost-detail" style={{ marginTop: '12px' }}>
          <strong>Pricing:</strong> 2.9% + $0.30 per successful card charge. No monthly fees.<br />
          <strong>Subscriptions:</strong> Additional +0.5% for recurring billing (Billing module).<br />
          <strong>Current status:</strong> Sandbox/test mode — no real charges yet.
        </div>
        <div className="cost-estimate">
          <div className="cost-estimate-row">
            <span>Example: $10 subscription</span>
            <span>$0.64 fee (6.4%)</span>
          </div>
          <div className="cost-estimate-row">
            <span>Example: $25 subscription</span>
            <span>$1.03 fee (4.1%)</span>
          </div>
          <div className="cost-estimate-row">
            <span>Example: $50 subscription</span>
            <span>$1.75 fee (3.5%)</span>
          </div>
        </div>
      </div>

      {/* Monthly Summary */}
      <div className="section" style={{ marginTop: '48px' }}>
        <h2>Estimated Monthly Cost Summary</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '16px' }}>Based on development/early-stage usage. Production costs will vary with traffic.</p>
        <div className="cost-estimate" style={{ fontSize: '14px' }}>
          <div className="cost-estimate-row">
            <span>Claude AI (Max Plan)</span>
            <span>$200.00</span>
          </div>
          <div className="cost-estimate-row">
            <span>Elastic Email (Pro)</span>
            <span>$19.00</span>
          </div>
          <div className="cost-estimate-row">
            <span>Namecheap (2 domains)</span>
            <span>~$1.80</span>
          </div>
          <div className="cost-estimate-row">
            <span>Vercel (Hobby)</span>
            <span>$0</span>
          </div>
          <div className="cost-estimate-row">
            <span>Supabase (Free x2)</span>
            <span>$0</span>
          </div>
          <div className="cost-estimate-row">
            <span>Google Cloud APIs (within credit)</span>
            <span>$0</span>
          </div>
          <div className="cost-estimate-row">
            <span>DeepL / Stripe</span>
            <span>$0</span>
          </div>
          <div className="cost-estimate-row cost-total">
            <span>Total</span>
            <span>~$220.80/mo</span>
          </div>
        </div>
      </div>

      {/* Cost by Project */}
      <div className="section">
        <h2>Cost by Project</h2>
        <div style={{ overflowX: 'auto' }}>
          <table className="env-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>KanjiKids</th>
                <th>Pillio</th>
                <th>PlanMyKids</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Claude AI (Max)</td>
                <td colSpan={3} style={{ textAlign: 'center' }}>$200/mo (shared dev tool)</td>
              </tr>
              <tr>
                <td>Elastic Email (Pro)</td>
                <td>—</td>
                <td colSpan={2} style={{ textAlign: 'center' }}>$19/mo (shared key, separate domains)</td>
              </tr>
              <tr>
                <td>Vercel</td>
                <td>$0 (shared free)</td>
                <td>$0 (shared free)</td>
                <td>$0 (shared free)</td>
              </tr>
              <tr>
                <td>Supabase</td>
                <td>—</td>
                <td>$0 (own instance)</td>
                <td>$0 (own instance)</td>
              </tr>
              <tr>
                <td>Namecheap</td>
                <td>—</td>
                <td>~$1/mo</td>
                <td>~$0.80/mo</td>
              </tr>
              <tr>
                <td>Google Cloud</td>
                <td>$0 (Vision, within free tier)</td>
                <td>—</td>
                <td>$0 (Places/Maps, within $200 credit)</td>
              </tr>
              <tr>
                <td>DeepL</td>
                <td>$0 (free tier)</td>
                <td>—</td>
                <td>—</td>
              </tr>
              <tr>
                <td>Stripe</td>
                <td>—</td>
                <td>—</td>
                <td>Per transaction (sandbox)</td>
              </tr>
              <tr style={{ fontWeight: 700 }}>
                <td>Total</td>
                <td colSpan={3} style={{ textAlign: 'center' }}>~$220.80/mo</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px' }}>
          * Google Cloud APIs (Vision, Places, Maps) are used by KanjiKids and PlanMyKids respectively.
        </p>
      </div>

      {/* Upgrade Path */}
      <div className="section">
        <h2>When to Upgrade</h2>
        <div className="feature-grid">
          <div className="feature-item">
            <h4>Supabase Pro ($25/mo/project)</h4>
            <p>When you need: custom auth domain (shows your domain in Google OAuth), higher email limits, no auto-pause, more storage.</p>
          </div>
          <div className="feature-item">
            <h4>Vercel Pro ($20/mo)</h4>
            <p>When you need: team members, more bandwidth, longer serverless timeouts, advanced analytics.</p>
          </div>
          <div className="feature-item">
            <h4>Elastic Email (current: Pro $19/mo)</h4>
            <p>Already on Pro plan. Next tier if needed: higher volume plans for bulk sending or dedicated IP.</p>
          </div>
          <div className="feature-item">
            <h4>Google Cloud (beyond $200 credit)</h4>
            <p>When Places/Maps API usage exceeds the monthly $200 free credit. Set billing alerts to monitor.</p>
          </div>
        </div>
      </div>
    </>
  );
}
