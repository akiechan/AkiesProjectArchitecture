import Link from 'next/link';
import MermaidDiagram from '@/components/MermaidDiagram';
import UpdateButton from '@/components/UpdateButton';
import SiteUrl from '@/components/SiteUrl';

export const metadata = { title: 'My Project Architecture' };

export default function OverviewPage() {
  return (
    <>
      <header className="site-header">
        <h1>My Project Architecture</h1>
        <p>Overview of all projects in claude-playground</p>
        <div className="header-actions">
          <UpdateButton project="all" label="Update All Architecture" />
        </div>
      </header>

      {/* Project Cards */}
      <div className="project-grid">
        <Link href="/hobby" className="project-card">
          <h3>Hobby</h3>
          <p>Fun learning apps for kids — Japanese reading, English vocabulary, and translation tools.</p>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px' }}>
            KanjiKids &middot; TellMeWords
          </div>
          <div className="badges">
            <span className="badge badge-react">React</span>
            <span className="badge badge-vite">Vite</span>
            <span className="badge badge-deepl">DeepL</span>
            <span className="badge badge-vision">Vision AI</span>
          </div>
        </Link>

        <Link href="/pillio" className="project-card">
          <h3>Pillio</h3>
          <p>Medication management and caregiver coordination platform with multi-language support.</p>
          <SiteUrl href="https://pillio.pro" label="pillio.pro" />
          <div className="badges">
            <span className="badge badge-react">React</span>
            <span className="badge badge-vite">Vite</span>
            <span className="badge badge-supabase">Supabase</span>
            <span className="badge badge-replicate">Replicate</span>
            <span className="badge badge-radix">Radix UI</span>
          </div>
        </Link>

        <Link href="/planmykids" className="project-card">
          <h3>PlanMyKids</h3>
          <p>Discovery platform for extracurricular programs in San Francisco with web scraping and family planning.</p>
          <SiteUrl href="https://planmykids.org" label="planmykids.org" />
          <div className="badges">
            <span className="badge badge-next">Next.js</span>
            <span className="badge badge-typescript">TypeScript</span>
            <span className="badge badge-supabase">Supabase</span>
            <span className="badge badge-stripe">Stripe</span>
          </div>
        </Link>
      </div>

      {/* Infrastructure & Services Map (table) */}
      <h2 className="section-title">Infrastructure &amp; Services</h2>
      <div className="service-map">
        <div className="service-map-title">How services connect across projects</div>
        <div style={{ overflowX: 'auto' }}>
          <table className="env-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>KanjiKids</th>
                <th>TellMeWords</th>
                <th>Pillio</th>
                <th>PlanMyKids</th>
                <th>Dashboard</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Vercel</strong><br /><small>Hosting &amp; deployment</small></td>
                <td>✓</td>
                <td>✓</td>
                <td>✓</td>
                <td>✓</td>
                <td><a className="url-link" href="https://vercel.com/dashboard" target="_blank">vercel.com/dashboard</a></td>
              </tr>
              <tr>
                <td><strong>Supabase</strong><br /><small>Auth + PostgreSQL + Edge Functions</small></td>
                <td>—</td>
                <td>—</td>
                <td>✓ <small>bidhrqlmndaanflkxxqg</small></td>
                <td>✓ <small>mzebxekwcjtuucvfaibd</small></td>
                <td><a className="url-link" href="https://app.supabase.com" target="_blank">app.supabase.com</a></td>
              </tr>
              <tr>
                <td><strong>Namecheap</strong><br /><small>Domain registration &amp; DNS</small></td>
                <td>—</td>
                <td>—</td>
                <td>✓ <small>pillio.pro</small></td>
                <td>✓ <small>planmykids.org</small></td>
                <td><a className="url-link" href="https://www.namecheap.com/myaccount/" target="_blank">namecheap.com/myaccount</a></td>
              </tr>
              <tr>
                <td><strong>Elastic Email</strong><br /><small>Transactional email</small></td>
                <td>—</td>
                <td>—</td>
                <td>✓ <small>mail.pillio.pro</small></td>
                <td>✓ <small>mg.planmykids.org</small></td>
                <td><a className="url-link" href="https://elasticemail.com/account" target="_blank">elasticemail.com</a></td>
              </tr>
              <tr>
                <td><strong>Google Cloud</strong><br /><small>Vision AI, Places, Maps</small></td>
                <td>✓ <small>Vision API</small></td>
                <td>—</td>
                <td>—</td>
                <td>✓ <small>Places, Maps</small></td>
                <td><a className="url-link" href="https://console.cloud.google.com" target="_blank">console.cloud.google.com</a></td>
              </tr>
              <tr>
                <td><strong>Replicate</strong><br /><small>AI Image Generation</small></td>
                <td>—</td>
                <td>—</td>
                <td>✓ <small>Companion avatars</small></td>
                <td>—</td>
                <td><a className="url-link" href="https://replicate.com/account" target="_blank">replicate.com</a></td>
              </tr>
              <tr>
                <td><strong>DeepL</strong><br /><small>Translation API</small></td>
                <td>✓ <small>JA → EN</small></td>
                <td>✓ <small>EN → JA</small></td>
                <td>—</td>
                <td>—</td>
                <td><a className="url-link" href="https://www.deepl.com/account/usage" target="_blank">deepl.com/account</a></td>
              </tr>
              <tr>
                <td><strong>Stripe</strong><br /><small>Payments</small></td>
                <td>—</td>
                <td>—</td>
                <td>—</td>
                <td>✓ <small>Subscriptions</small></td>
                <td><a className="url-link" href="https://dashboard.stripe.com" target="_blank">dashboard.stripe.com</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Service Connection Diagram (Mermaid) */}
      <div className="section">
        <h2>Service Connections</h2>
        <MermaidDiagram
          label="How services connect to each other"
          chart={`graph TD
    GH["GitHub<br/>Source Code"] -->|push| V["Vercel<br/>Hosting + SSL + Env Vars"]
    NC["Namecheap<br/>Domain & DNS"] -->|A/CNAME| V
    NC -->|MX + TXT| EE["Elastic Email<br/>Transactional Email"]
    V -->|env: API keys| SB["Supabase<br/>Auth + PostgreSQL"]
    V -->|env: API keys| GC["Google APIs<br/>Vision + Places + Maps"]
    V -->|env: API keys| DL["DeepL<br/>Translation"]
    V -->|env: API keys| ST["Stripe<br/>Payments + Webhooks"]
    ST -->|Webhooks| V
    SB -.->|Edge Fn| EE
    SB -.->|Edge Fn| GC
    SB -.->|Edge Fn| RP["Replicate<br/>Image Generation"]`}
        />
      </div>

      {/* DNS & Infrastructure Diagram (Mermaid) */}
      <div className="section">
        <h2>DNS &amp; Infrastructure Flow</h2>
        <MermaidDiagram
          label="How domains route to services"
          chart={`graph TD
    NC["Namecheap DNS<br/>pillio.pro + planmykids.org"] -->|A/CNAME| V["Vercel<br/>SSL + Hosting"]
    NC -->|MX + TXT| EE["Elastic Email<br/>mail.pillio.pro<br/>mg.planmykids.org"]
    V -->|API calls| SB["Supabase<br/>Auth + DB + Realtime"]
    SB -->|Edge Functions| EE
    SB -->|Edge Functions| RP["Replicate AI<br/>Flux Schnell"]
    V -->|API routes| GC["Google Cloud APIs<br/>Vision + Places + Maps"]
    V -->|Webhooks| ST["Stripe<br/>Checkout + Subscriptions"]`}
        />
      </div>

      {/* Comparison Table */}
      <h2 className="section-title">Project Comparison</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Aspect</th>
              <th>KanjiKids</th>
              <th>TellMeWords</th>
              <th>Pillio</th>
              <th>PlanMyKids</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Framework</td>
              <td>React + Vite</td>
              <td>React + Vite</td>
              <td>React + Vite</td>
              <td>Next.js 14</td>
            </tr>
            <tr>
              <td>Language</td>
              <td>JavaScript (JSX)</td>
              <td>JavaScript (JSX)</td>
              <td>JavaScript (JSX)</td>
              <td>TypeScript</td>
            </tr>
            <tr>
              <td>Styling</td>
              <td>Custom CSS</td>
              <td>Custom CSS</td>
              <td>Tailwind CSS</td>
              <td>Tailwind CSS</td>
            </tr>
            <tr>
              <td>Backend</td>
              <td>Express server</td>
              <td>Express server</td>
              <td>Supabase + Edge Functions</td>
              <td>Next.js API Routes</td>
            </tr>
            <tr>
              <td>Database</td>
              <td>None</td>
              <td>None</td>
              <td>Supabase PostgreSQL</td>
              <td>Supabase PostgreSQL</td>
            </tr>
            <tr>
              <td>Auth</td>
              <td>None</td>
              <td>None</td>
              <td>Supabase Auth</td>
              <td>Supabase Auth</td>
            </tr>
            <tr>
              <td>AI</td>
              <td>—</td>
              <td>—</td>
              <td>Replicate (companion avatars)</td>
              <td>—</td>
            </tr>
            <tr>
              <td>Email</td>
              <td>—</td>
              <td>—</td>
              <td>Elastic Email</td>
              <td>Elastic Email</td>
            </tr>
            <tr>
              <td>Payments</td>
              <td>—</td>
              <td>—</td>
              <td>—</td>
              <td>Stripe</td>
            </tr>
            <tr>
              <td>Domain</td>
              <td><a className="url-link" href="https://kanjikids.vercel.app" target="_blank">kanjikids.vercel.app</a></td>
              <td><a className="url-link" href="https://tellmewords.vercel.app" target="_blank">tellmewords.vercel.app</a></td>
              <td><a className="url-link" href="https://pillio.pro" target="_blank">pillio.pro</a></td>
              <td><a className="url-link" href="https://planmykids.org" target="_blank">planmykids.org</a></td>
            </tr>
            <tr>
              <td>Testing</td>
              <td>None</td>
              <td>None</td>
              <td>Playwright</td>
              <td>Playwright</td>
            </tr>
            <tr>
              <td>Deployment</td>
              <td>Vercel</td>
              <td>Vercel</td>
              <td>Vercel</td>
              <td>Vercel</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Lessons Learned */}
      <h2 className="section-title">Lessons Learned</h2>
      <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>Free-tier limitations and configuration issues discovered while building across paid services.</p>

      {/* 1. Email */}
      <div className="lesson" style={{ borderLeftColor: '#f06b59' }}>
        <div className="lesson-label" style={{ background: '#f06b59' }}>Email</div>
        <h3>Resend → Mailgun → Elastic Email</h3>
        <p className="lesson-summary">Started with Resend, switched to Mailgun after DNS issues, then migrated both projects to Elastic Email for competitive pricing + support function.</p>

        <div className="lesson-columns">
          <div className="lesson-col">
            <h4 className="lesson-subtitle lesson-problem">Resend Issues</h4>
            <ul>
              <li><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>onboarding@resend.dev</code> only delivers to the account owner{"'"}s email</li>
              <li>Adding a custom domain allows sending to anyone (100/day), but requires manual DNS records</li>
              <li>TXT records (DKIM) weren{"'"}t propagating on Namecheap — support said it was working, but it wasn{"'"}t</li>
            </ul>
          </div>
          <div className="lesson-col">
            <h4 className="lesson-subtitle lesson-solution">Mailgun → Elastic Email</h4>
            <ul>
              <li>Mailgun: auto-connected DNS, but free tier limited to 1 domain</li>
              <li>Mailgun rebranded with higher paid plans — no longer competitive</li>
              <li>Both projects migrated to Elastic Email for competitive pricing + support function</li>
              <li>Elastic Email: mail.pillio.pro + mg.planmykids.org</li>
            </ul>
          </div>
        </div>

        <div className="lesson-dns-box">
          <h4 className="lesson-subtitle">DNS Records (Namecheap)</h4>
          <div className="lesson-dns-grid">
            <div><strong>Elastic Email</strong><br /><small>MX + TXT (SPF) + DKIM + CNAME tracking</small></div>
            <div><strong>DMARC</strong><br /><small>TXT on <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>_dmarc</code> subdomain</small></div>
            <div><strong>Resend (if used)</strong><br /><small>TXT <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>resend_domain</code> (DKIM) + <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>@</code> SPF</small></div>
          </div>
        </div>
      </div>

      {/* 2. Supabase */}
      <div className="lesson" style={{ borderLeftColor: '#059669' }}>
        <div className="lesson-label" style={{ background: '#059669' }}>Supabase</div>
        <h3>Free Tier Limitations</h3>
        <p className="lesson-summary">Several features hit free-tier walls during development.</p>

        <div className="lesson-limit-grid">
          <div className="lesson-limit">
            <div className="lesson-limit-name">Magic Link</div>
            <div className="lesson-limit-value">2–4 emails / hour</div>
          </div>
          <div className="lesson-limit">
            <div className="lesson-limit-name">Edge Functions</div>
            <div className="lesson-limit-value">100 emails / day</div>
          </div>
          <div className="lesson-limit">
            <div className="lesson-limit-name">SMTP + DMARC</div>
            <div className="lesson-limit-value">Works for Auth emails, not Edge Functions</div>
          </div>
          <div className="lesson-limit">
            <div className="lesson-limit-name">Custom Auth Domain</div>
            <div className="lesson-limit-value">Requires Pro — otherwise shows Supabase URL in Google OAuth</div>
          </div>
          <div className="lesson-limit">
            <div className="lesson-limit-name">Test Account</div>
            <div className="lesson-limit-value"><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>piraky3@gmail.com</code></div>
          </div>
        </div>

        <div className="lesson-takeaway">
          Free tier works for development. Production with custom auth domain + volume needs <strong>Supabase Pro</strong>.
        </div>
      </div>

      {/* 3. Stripe */}
      <div className="lesson" style={{ borderLeftColor: '#635bff' }}>
        <div className="lesson-label" style={{ background: '#635bff' }}>Stripe</div>
        <h3>Sandbox → Production</h3>
        <p className="lesson-summary">Webhook secrets and URLs change between environments.</p>

        <ul>
          <li>Develop with <strong>sandbox</strong> — use Stripe CLI for local webhooks:<br />
            <code className="lesson-code">stripe listen --forward-to localhost:3000/api/stripe/webhook</code>
          </li>
          <li><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>STRIPE_WEBHOOK_SECRET</code> is different in sandbox vs production — update in Vercel env vars</li>
          <li>After deploying: update webhook endpoint URL from <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>localhost</code> to production domain</li>
        </ul>
      </div>

      {/* 4. Stripe + Next.js Caching */}
      <div className="lesson" style={{ borderLeftColor: '#e11d48' }}>
        <div className="lesson-label" style={{ background: '#e11d48' }}>Caching</div>
        <h3>Stripe + Supabase + Next.js Fetch Caching</h3>
        <p className="lesson-summary">Next.js aggressively caches <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>fetch()</code> responses by default. This causes stale subscription data when checking Stripe status server-side — users upgrade/cancel but the app still shows the old plan.</p>

        <div className="lesson-columns">
          <div className="lesson-col">
            <h4 className="lesson-subtitle lesson-problem">The Problem</h4>
            <ul>
              <li>Next.js caches all <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>fetch()</code> calls in Server Components and Route Handlers by default</li>
              <li>Stripe API calls (e.g. <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>stripe.subscriptions.retrieve()</code>) return cached/stale data</li>
              <li>User upgrades via Stripe Checkout → webhook fires → DB updates → but the page still shows the old subscription because the Stripe API response was cached</li>
              <li>Race condition: webhook may not have processed by the time the user returns to the app</li>
            </ul>
          </div>
          <div className="lesson-col">
            <h4 className="lesson-subtitle lesson-solution">The Fix</h4>
            <ul>
              <li>Bypass Next.js fetch cache for Stripe calls:<br />
                <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>fetch(url, {'{'} cache: {'"'}no-store{'"'} {'}'})</code><br />
                or in Route Handlers:<br />
                <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>export const dynamic = {'"'}force-dynamic{'"'}</code>
              </li>
              <li>Use Stripe webhooks to sync subscription status to your own Supabase table — read from DB instead of calling Stripe API on every page load</li>
              <li>Optionally add a short-lived internal cache (e.g. 30-60s TTL) to reduce Stripe API calls while still staying fresh enough</li>
            </ul>
          </div>
        </div>

        <div className="lesson-takeaway">
          <strong>Best practice:</strong> Never rely on Next.js default caching for payment/subscription data. Use webhooks to keep a local copy in Supabase, bypass cache for any direct Stripe API calls, and watch for race conditions between webhook processing and user redirects.
        </div>
      </div>

      {/* 5. Email Scaling Path */}
      <div className="lesson" style={{ borderLeftColor: 'var(--accent)' }}>
        <div className="lesson-label" style={{ background: 'var(--accent)' }}>Roadmap</div>
        <h3>Email Scaling Path</h3>

        <div className="lesson-timeline">
          <div className="timeline-item">
            <div className="timeline-marker">1</div>
            <div className="timeline-content">
              <strong>Dev / Test</strong>
              <p>Edge Function + Resend free<br /><small>Single test email: piraky3@gmail.com</small></p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker">2</div>
            <div className="timeline-content">
              <strong>Soft Launch</strong>
              <p>Configure pillio.pro with Mailgun<br /><small>Send to real users, 100 emails/day</small></p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker">3</div>
            <div className="timeline-content">
              <strong>Elastic Email Migration</strong>
              <p>Both projects → Elastic Email<br /><small>Competitive pricing + support function for future use</small></p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker">4</div>
            <div className="timeline-content">
              <strong>Scale</strong>
              <p>Supabase Pro<br /><small>Higher volume + custom auth domain</small></p>
            </div>
          </div>
        </div>
      </div>

      {/* 6. Common Gotchas */}
      <div className="lesson" style={{ borderLeftColor: '#f59e0b' }}>
        <div className="lesson-label" style={{ background: '#f59e0b', color: '#18181b' }}>Gotchas</div>
        <h3>Common Issues &amp; Fixes</h3>

        <div className="gotcha-grid">
          <div className="gotcha">
            <div className="gotcha-problem">Invite flow loses state after redirect</div>
            <div className="gotcha-fix">Use <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>localStorage</code> instead of <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>sessionStorage</code></div>
          </div>
          <div className="gotcha">
            <div className="gotcha-problem">Next.js showing stale pages after changes</div>
            <div className="gotcha-fix"><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>rm -rf .next &amp;&amp; npm run dev</code></div>
          </div>
          <div className="gotcha">
            <div className="gotcha-problem">Next.js 404s that {'"'}fix{'"'} after clearing cache but come back</div>
            <div className="gotcha-fix">Not a cache issue — check for: importing <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>/script.js</code> or <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>/style.css</code> that don{"'"}t exist, <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>{'<'}img src{'"'}/...{'"'}{'>'}</code> not in <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>/public</code>, API routes with wrong file location vs App Router rules. The real fix is in the code, not the cache.</div>
          </div>
          <div className="gotcha">
            <div className="gotcha-problem">Edge Function env vars not loading</div>
            <div className="gotcha-fix">Use <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>supabase secrets set</code> CLI, not dashboard</div>
          </div>
          <div className="gotcha">
            <div className="gotcha-problem">Desktop layout breaks on mobile</div>
            <div className="gotcha-fix">Design mobile-first from the start</div>
          </div>
          <div className="gotcha">
            <div className="gotcha-problem">Moving/renaming routes while <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>next dev</code> is running breaks everything</div>
            <div className="gotcha-fix">Never rename folders under <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>/app</code>, move files, delete routes, or create new top-level route segments while dev server is running. Only edit contents of existing files or add files inside existing folders. If a change requires moving or renaming a route, stop the server first.</div>
          </div>
          <div className="gotcha">
            <div className="gotcha-problem">Git/Vercel auto deployment fails or uses wrong identity</div>
            <div className="gotcha-fix">Set git user before committing: <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>git config user.email {'"'}piraky3@gmail.com{'"'}</code> — Vercel deploys on push, so commits with the wrong or missing email can cause issues.</div>
          </div>
          <div className="gotcha">
            <div className="gotcha-problem">Vercel auto-deploy from Git sometimes fails silently, even manual dashboard deploy</div>
            <div className="gotcha-fix">Use CLI instead: <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>vercel --prod</code> — this always works when Git-triggered and dashboard deploys don{"'"}t.</div>
          </div>
          <div className="gotcha">
            <div className="gotcha-problem">Supabase Auth emails show database name as sender</div>
            <div className="gotcha-fix">On the free plan, auth emails (magic links, confirmations) display the Supabase database name instead of your app name. Requires Pro plan ($25/mo) to customize the sender.</div>
          </div>
        </div>
      </div>

      {/* 7. Post-Deployment Checklist */}
      <div className="lesson" style={{ borderLeftColor: '#18181b' }}>
        <div className="lesson-label" style={{ background: '#18181b', color: '#fafafa' }}>Deploy</div>
        <h3>Post-Deployment Checklist</h3>
        <p className="lesson-summary">After <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>project.vercel.app</code> is set up, configure these services for your custom domain:</p>

        {/* Step 1: Namecheap DNS Records */}
        <details className="deploy-step">
        <summary>1. Namecheap — DNS Records</summary>
        <p style={{ fontSize: '13px', marginBottom: '8px' }}>Go to: <strong>Namecheap</strong> → Domain List → Manage → Advanced DNS. Remove any conflicting A/CNAME records for <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>@</code> or <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>www</code>, then add:</p>
        <div style={{ overflowX: 'auto' }}>
          <table className="env-table" style={{ marginTop: '8px' }}>
            <thead>
              <tr>
                <th>Type</th>
                <th>Host</th>
                <th>Value</th>
                <th>TTL</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>A</strong></td>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>@</code></td>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>76.76.21.21</code></td>
                <td>Automatic</td>
              </tr>
              <tr>
                <td><strong>CNAME</strong></td>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>www</code></td>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>cname.vercel-dns.com</code></td>
                <td>Automatic</td>
              </tr>
            </tbody>
          </table>
        </div>

        </details>

        {/* Step 2: Supabase Auth & URL Configuration */}
        <details className="deploy-step">
        <summary>2. Supabase — Auth & URL Configuration</summary>
        <div style={{ overflowX: 'auto' }}>
          <table className="env-table" style={{ marginTop: '8px' }}>
            <thead>
              <tr>
                <th>Where</th>
                <th>Field</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Supabase Dashboard</strong> → Authentication → URL Configuration</td>
                <td>Site URL</td>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>https://www.yourdomain.com</code></td>
              </tr>
              <tr>
                <td><strong>Supabase Dashboard</strong> → Authentication → URL Configuration</td>
                <td>Redirect URLs</td>
                <td>
                  <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>https://www.yourdomain.com/**</code><br />
                  <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>https://yourdomain.com/**</code><br />
                  <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>http://localhost:5173/**</code> (for local dev)
                </td>
              </tr>
              <tr>
                <td><strong>Supabase Dashboard</strong> → Authentication → Providers → Google</td>
                <td>Authorized redirect URI</td>
                <td>
                  Verify it is: <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>{'https://<ref>.supabase.co/auth/v1/callback'}</code><br />
                  <small style={{ color: '#666' }}>Copy this URI → paste into Google Cloud Console (see step 5)</small>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        </details>

        {/* Step 3: Supabase Edge Function Secrets */}
        <details className="deploy-step">
        <summary>3. Supabase — Edge Function Secrets</summary>
        <p style={{ fontSize: '13px', marginBottom: '8px' }}>Set via CLI: <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>npx supabase secrets set SECRET_NAME=value</code></p>
        <div style={{ overflowX: 'auto' }}>
          <table className="env-table" style={{ marginTop: '8px' }}>
            <thead>
              <tr>
                <th>Secret Name</th>
                <th>Where to Get It</th>
                <th>Used By</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>STRIPE_SECRET_KEY</code></td>
                <td><strong>Stripe Dashboard</strong> → Developers → API Keys → Secret key</td>
                <td>create-checkout-session, manage-subscription, stripe-webhook</td>
              </tr>
              <tr>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>STRIPE_PRICE_ID</code></td>
                <td><strong>Stripe Dashboard</strong> → Products → select product → Price ID (starts with <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>price_</code>)</td>
                <td>create-checkout-session</td>
              </tr>
              <tr>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>STRIPE_WEBHOOK_SECRET</code></td>
                <td><strong>Stripe Dashboard</strong> → Developers → Webhooks → select endpoint → Signing secret (starts with <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>whsec_</code>)</td>
                <td>stripe-webhook</td>
              </tr>
              <tr>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>ELASTICEMAIL_API_KEY</code></td>
                <td><strong>ElasticEmail</strong> → Settings → Manage API Keys → Create</td>
                <td>send-email, send-subscription-email</td>
              </tr>
              <tr>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>ANTHROPIC_API_KEY</code></td>
                <td><strong>Anthropic Console</strong> → API Keys</td>
                <td>generate-companion-message(s)</td>
              </tr>
              <tr>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>REPLICATE_API_TOKEN</code></td>
                <td><strong>Replicate</strong> → Account Settings → API Tokens</td>
                <td>create-companion</td>
              </tr>
            </tbody>
          </table>
        </div>

        </details>

        {/* Step 4: Stripe Webhook Endpoint */}
        <details className="deploy-step">
        <summary>4. Stripe — Webhook Endpoint</summary>
        <div style={{ overflowX: 'auto' }}>
          <table className="env-table" style={{ marginTop: '8px' }}>
            <thead>
              <tr>
                <th>Where</th>
                <th>Field</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Stripe Dashboard</strong> → Developers → Webhooks → Add endpoint</td>
                <td>Endpoint URL</td>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>{'https://<ref>.supabase.co/functions/v1/stripe-webhook'}</code></td>
              </tr>
              <tr>
                <td><strong>Stripe Dashboard</strong> → Developers → Webhooks → Add endpoint</td>
                <td>Events to listen for</td>
                <td>
                  <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>checkout.session.completed</code><br />
                  <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>customer.subscription.updated</code><br />
                  <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>customer.subscription.deleted</code>
                </td>
              </tr>
              <tr>
                <td><strong>Stripe Dashboard</strong> → after creating endpoint</td>
                <td>Signing secret</td>
                <td>Copy value (starts with <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>whsec_</code>) → set as <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>STRIPE_WEBHOOK_SECRET</code> in Supabase secrets (step 3)</td>
              </tr>
            </tbody>
          </table>
        </div>

        </details>

        {/* Step 5: ElasticEmail — Sending Domain & DNS */}
        <details className="deploy-step">
        <summary>5. ElasticEmail — Sending Domain & DNS</summary>
        <p style={{ fontSize: '13px', marginBottom: '8px' }}>Go to: <strong>ElasticEmail</strong> → Settings → Domains → Add Domain → enter your domain (e.g. <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>yourdomain.com</code>). Then add these DNS records in <strong>Namecheap</strong> → Advanced DNS:</p>
        <div style={{ overflowX: 'auto' }}>
          <table className="env-table" style={{ marginTop: '8px' }}>
            <thead>
              <tr>
                <th>Type</th>
                <th>Host</th>
                <th>Value (from ElasticEmail)</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>TXT</strong></td>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>@</code></td>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>v=spf1 include:_spf.elasticemail.com ~all</code></td>
                <td>SPF — authorizes ElasticEmail to send from your domain</td>
              </tr>
              <tr>
                <td><strong>TXT</strong></td>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>api._domainkey</code></td>
                <td>ElasticEmail → Domains → DKIM section → copy TXT value</td>
                <td>DKIM — email signature verification</td>
              </tr>
              <tr>
                <td><strong>CNAME</strong></td>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>tracking</code></td>
                <td>ElasticEmail → Domains → Tracking section → copy CNAME value</td>
                <td>Click/open tracking</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: '13px', marginTop: '8px' }}>Back in ElasticEmail: click <strong>Verify</strong> for each record. Confirm <strong>From address</strong> (e.g. <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>noreply@yourdomain.com</code>) matches the verified domain.</p>

        </details>

        {/* Step 6: ElasticEmail + Supabase SMTP Setup */}
        <details className="deploy-step">
        <summary>6. ElasticEmail + Supabase — SMTP Setup</summary>
        <p style={{ fontSize: '13px', marginBottom: '8px' }}>To use ElasticEmail as Supabase{"'"}s SMTP provider (for auth emails like password reset, magic link, email confirmation):</p>
        <div style={{ overflowX: 'auto' }}>
          <table className="env-table" style={{ marginTop: '8px' }}>
            <thead>
              <tr>
                <th>Where</th>
                <th>Field</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td rowSpan={2}><strong>ElasticEmail</strong> → Settings → SMTP</td>
                <td>SMTP Host</td>
                <td>Note: <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>smtp.elasticemail.com</code></td>
              </tr>
              <tr>
                <td>SMTP Port</td>
                <td>Note: <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>2525</code></td>
              </tr>
              <tr>
                <td rowSpan={2}><strong>ElasticEmail</strong> → Settings → Manage API Keys</td>
                <td>Create SMTP credential</td>
                <td>Username = your ElasticEmail login email</td>
              </tr>
              <tr>
                <td>SMTP Password</td>
                <td>Copy the generated API key (this is the SMTP password)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: '13px', margin: '12px 0 8px' }}>Then configure Supabase to use ElasticEmail SMTP:</p>
        <div style={{ overflowX: 'auto' }}>
          <table className="env-table" style={{ marginTop: '8px' }}>
            <thead>
              <tr>
                <th>Where</th>
                <th>Field</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Supabase Dashboard</strong> → Project Settings → Authentication → SMTP Settings → Enable Custom SMTP</td>
                <td>Sender email</td>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>noreply@yourdomain.com</code></td>
              </tr>
              <tr>
                <td>(same)</td>
                <td>Sender name</td>
                <td>Your app name (e.g. <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>Pillio</code>)</td>
              </tr>
              <tr>
                <td>(same)</td>
                <td>Host</td>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>smtp.elasticemail.com</code> (from ElasticEmail SMTP page)</td>
              </tr>
              <tr>
                <td>(same)</td>
                <td>Port number</td>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>2525</code> (from ElasticEmail SMTP page)</td>
              </tr>
              <tr>
                <td>(same)</td>
                <td>Username</td>
                <td>Your ElasticEmail login email (from ElasticEmail API Keys)</td>
              </tr>
              <tr>
                <td>(same)</td>
                <td>Password</td>
                <td>The API key generated in ElasticEmail (SMTP password from above)</td>
              </tr>
            </tbody>
          </table>
        </div>

        </details>

        {/* Step 7: Google OAuth + Supabase Login Setup */}
        <details className="deploy-step">
        <summary>7. Google OAuth + Supabase — Gmail Login Setup</summary>
        <p style={{ fontSize: '13px', marginBottom: '8px' }}>Full setup flow — do these in order. The Client Secret is only shown once when created, so copy it immediately or you{"'"}ll have to recreate the credential.</p>

        <p style={{ fontSize: '13px', fontWeight: 600, marginBottom: '6px', marginTop: '16px' }}>Step A: Google Cloud — Create OAuth Client</p>
        <div style={{ overflowX: 'auto' }}>
          <table className="env-table" style={{ marginTop: '8px' }}>
            <thead>
              <tr>
                <th>Where</th>
                <th>Field</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Google Cloud Console</strong> → select your project (or create one)</td>
                <td>—</td>
                <td>Make sure you{"'"}re in the correct GCP project</td>
              </tr>
              <tr>
                <td><strong>APIs & Services</strong> → OAuth consent screen</td>
                <td>User type</td>
                <td><strong>External</strong> (allows any Google account to sign in)</td>
              </tr>
              <tr>
                <td>(same page)</td>
                <td>App name</td>
                <td>Your app name (e.g. <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>Pillio</code>)</td>
              </tr>
              <tr>
                <td>(same page)</td>
                <td>User support email</td>
                <td>Your email</td>
              </tr>
              <tr>
                <td>(same page)</td>
                <td>Authorized domains</td>
                <td>
                  <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>yourdomain.com</code><br />
                  <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>supabase.co</code>
                </td>
              </tr>
              <tr>
                <td>(Scopes step)</td>
                <td>Scopes</td>
                <td>Add: <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>email</code>, <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>profile</code>, <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>openid</code></td>
              </tr>
              <tr>
                <td>(Publishing status)</td>
                <td>Status</td>
                <td>Set to <strong>Production</strong> (Testing mode limits to 100 test users)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p style={{ fontSize: '13px', fontWeight: 600, marginBottom: '6px', marginTop: '16px' }}>Step B: Google Cloud — Create Credentials</p>
        <div style={{ overflowX: 'auto' }}>
          <table className="env-table" style={{ marginTop: '8px' }}>
            <thead>
              <tr>
                <th>Where</th>
                <th>Field</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>APIs & Services</strong> → Credentials → + Create Credentials → OAuth client ID</td>
                <td>Application type</td>
                <td><strong>Web application</strong></td>
              </tr>
              <tr>
                <td>(same page)</td>
                <td>Name</td>
                <td>Any name (e.g. <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>Pillio Web Client</code>)</td>
              </tr>
              <tr>
                <td>(same page)</td>
                <td>Authorized JavaScript origins</td>
                <td>
                  <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>https://www.yourdomain.com</code><br />
                  <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>https://yourdomain.com</code><br />
                  <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>http://localhost:5173</code>
                </td>
              </tr>
              <tr>
                <td>(same page)</td>
                <td>Authorized redirect URIs</td>
                <td>
                  <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>{'https://<ref>.supabase.co/auth/v1/callback'}</code><br />
                  <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>https://yourdomain.com/auth/callback</code><br />
                  <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>https://www.yourdomain.com/callback</code><br />
                  <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>https://project.vercel.app/callback</code>
                </td>
              </tr>
              <tr>
                <td style={{ background: '#fef3c7' }}><strong>After clicking Create</strong> — a dialog appears</td>
                <td style={{ background: '#fef3c7' }}>Client ID</td>
                <td style={{ background: '#fef3c7' }}>Copy immediately (ends in <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>.apps.googleusercontent.com</code>)</td>
              </tr>
              <tr>
                <td style={{ background: '#fef3c7' }}><strong>(same dialog)</strong></td>
                <td style={{ background: '#fef3c7' }}>Client Secret</td>
                <td style={{ background: '#fef3c7' }}>Copy immediately — <strong>only shown once!</strong> If lost, click the client → Client secrets → Add Client Secret (creates a new one)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p style={{ fontSize: '13px', fontWeight: 600, marginBottom: '6px', marginTop: '16px' }}>Step C: Supabase — Enable Google Provider</p>
        <div style={{ overflowX: 'auto' }}>
          <table className="env-table" style={{ marginTop: '8px' }}>
            <thead>
              <tr>
                <th>Where</th>
                <th>Field</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Supabase Dashboard</strong> → Authentication → Providers → Google → Enable</td>
                <td>Client ID</td>
                <td>Paste the Client ID from Step B (ends in <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>.apps.googleusercontent.com</code>)</td>
              </tr>
              <tr>
                <td>(same)</td>
                <td>Client Secret</td>
                <td>Paste the Client Secret from Step B</td>
              </tr>
              <tr>
                <td>(same page, read-only)</td>
                <td>Callback URL (for OAuth)</td>
                <td>
                  Shows: <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>{'https://<ref>.supabase.co/auth/v1/callback'}</code><br />
                  <small style={{ color: '#666' }}>Verify this matches the redirect URI you added in Google (Step B). If not, go back and add it.</small>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="gotcha" style={{ marginTop: '12px' }}>
          <div className="gotcha-problem">Lost your Client Secret?</div>
          <div className="gotcha-fix">Go to <strong>Google Cloud Console</strong> → APIs & Services → Credentials → click your OAuth client → under <strong>Client secrets</strong> section → click <strong>Add Client Secret</strong>. This generates a new secret without changing the Client ID. Copy the new secret → update it in <strong>Supabase</strong> → Auth → Providers → Google → Client Secret field. You don{"'"}t need to delete the old credential or change anything else.</div>
        </div>

        </details>

        {/* Step 8: Google APIs */}
        <details className="deploy-step">
        <summary>8. Google APIs — HTTP Referrer Restrictions</summary>
        <div style={{ overflowX: 'auto' }}>
          <table className="env-table" style={{ marginTop: '8px' }}>
            <thead>
              <tr>
                <th>Where</th>
                <th>Field</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Google Cloud Console</strong> → APIs & Services → Credentials → API Keys → select your key</td>
                <td>Application restrictions → HTTP referrers</td>
                <td>
                  Add: <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>https://www.yourdomain.com/*</code><br />
                  Add: <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>https://yourdomain.com/*</code><br />
                  Keep: <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>http://localhost:*/*</code> (for local dev)
                </td>
              </tr>
              <tr>
                <td>(same page)</td>
                <td>API restrictions</td>
                <td>Restrict to only the APIs you use (e.g. Places API, Maps JavaScript API)</td>
              </tr>
            </tbody>
          </table>
        </div>

        </details>

        {/* Step 9: Vercel CLI Setup */}
        <details className="deploy-step">
        <summary>9. Vercel CLI Setup</summary>
        <p style={{ fontSize: '13px', marginBottom: '8px' }}>Install and link your local project to Vercel:</p>
        <div style={{ background: 'var(--bg-code)', padding: '12px', borderRadius: '6px', fontSize: '12px', marginBottom: '12px' }}>
          <code>npm i -g vercel</code> → <code>vercel login</code> → <code>vercel link</code> (in project root) → <code>vercel --prod</code><br />
          <small style={{ color: '#666' }}>Use <code>vercel env pull</code> to sync env vars locally after linking.</small>
        </div>

        </details>

        {/* Step 10: Vercel Domain Routing */}
        <details className="deploy-step">
        <summary>10. Vercel — Domain Routing & Environment Variables</summary>
        <div style={{ overflowX: 'auto' }}>
          <table className="env-table" style={{ marginTop: '8px' }}>
            <thead>
              <tr>
                <th>Where</th>
                <th>Field</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Vercel Dashboard</strong> → Project → Settings → Domains</td>
                <td>Add Domain</td>
                <td>Your custom domain (e.g. <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>yourdomain.com</code>)</td>
              </tr>
              <tr>
                <td><strong>Vercel Dashboard</strong> → Project → Settings → Domains</td>
                <td>Add Domain</td>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>www.yourdomain.com</code> (Vercel shows required DNS records)</td>
              </tr>
              <tr>
                <td><strong>Vercel Dashboard</strong> → Project → Settings → Environment Variables</td>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>VITE_SUPABASE_URL</code></td>
                <td>Copy from <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>.env.local</code> (e.g. <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>https://xxxx.supabase.co</code>)</td>
              </tr>
              <tr>
                <td><strong>Vercel Dashboard</strong> → Project → Settings → Environment Variables</td>
                <td><code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>VITE_SUPABASE_ANON_KEY</code></td>
                <td>Copy from <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>.env.local</code></td>
              </tr>
            </tbody>
          </table>
        </div>
        </details>

        {/* Step 11: Stripe Sandbox → Production */}
        <details className="deploy-step">
        <summary>11. Stripe — Sandbox to Production</summary>
        <p style={{ fontSize: '13px', marginBottom: '8px' }}>Switch from Stripe test mode to live mode before launch:</p>
        <div style={{ overflowX: 'auto' }}>
          <table className="env-table" style={{ marginTop: '8px' }}>
            <thead>
              <tr>
                <th>Where</th>
                <th>Action</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Stripe Dashboard</strong> → Settings → Account</td>
                <td>Activate Account</td>
                <td>Complete business details, bank account, and identity verification to enable live payments</td>
              </tr>
              <tr>
                <td><strong>Stripe Dashboard</strong> → Developers → API Keys (toggle off "Test mode")</td>
                <td>Copy Live Keys</td>
                <td>Copy the <strong>live</strong> <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>sk_live_...</code> (Secret) and <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>pk_live_...</code> (Publishable) keys</td>
              </tr>
              <tr>
                <td><strong>Stripe Dashboard</strong> → Developers → Webhooks (toggle off "Test mode")</td>
                <td>Create Live Webhook</td>
                <td>Endpoint: <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>https://yourdomain.supabase.co/functions/v1/stripe-webhook</code> — select same events as test webhook</td>
              </tr>
              <tr>
                <td><strong>Stripe Dashboard</strong> → Webhook → Signing Secret</td>
                <td>Copy Live Webhook Secret</td>
                <td>Copy the new <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>whsec_...</code> for the live endpoint</td>
              </tr>
              <tr>
                <td><strong>Supabase Dashboard</strong> → Edge Functions → Secrets</td>
                <td>Update Secrets</td>
                <td>Replace <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>STRIPE_SECRET_KEY</code> with <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>sk_live_...</code> and <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>STRIPE_WEBHOOK_SECRET</code> with new <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>whsec_...</code></td>
              </tr>
              <tr>
                <td><strong>Vercel Dashboard</strong> → Project → Settings → Environment Variables</td>
                <td>Update Env Vars</td>
                <td>Replace <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>VITE_STRIPE_PUBLISHABLE_KEY</code> with <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>pk_live_...</code> and redeploy</td>
              </tr>
              <tr>
                <td><strong>Stripe Dashboard</strong> → Products (live mode)</td>
                <td>Recreate Products & Prices</td>
                <td>Test-mode products do NOT carry over — recreate all products/prices in live mode and update any hardcoded price IDs in your code</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: '10px', padding: '10px 14px', background: '#fff8e1', borderRadius: '8px', fontSize: '12px', border: '1px solid #ffe082' }}>
          <strong>Tip:</strong> Do a test purchase with a real card in live mode after switching. Stripe allows small charges ($0.50) that you can immediately refund to verify the full flow works end-to-end.
        </div>
        </details>
      </div>
    </>
  );
}
