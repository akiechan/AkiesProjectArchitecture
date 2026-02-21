export const metadata = { title: 'Setup Guide - My Project Architecture' };

export default function SetupPage() {
  return (
    <>
      <div className="detail-header">
        <h1>Setup Guide</h1>
        <p>Environment variables, dashboard URLs, and CLI setup for all projects.</p>
      </div>

      {/* ===== Environment Variables ===== */}
      <div className="section">
        <h2>Environment Variables</h2>

        <h3>KanjiKids <small style={{ color: 'var(--text-muted)', fontWeight: 400 }}> — .env</small></h3>
        <div className="table-wrap">
          <table className="env-table">
            <thead>
              <tr><th>Variable</th><th>Service</th><th>Where to get it</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><span className="env-var">VITE_DEEPL_API_KEY</span></td>
                <td>DeepL</td>
                <td><a className="url-link" href="https://www.deepl.com/account/summary" target="_blank" rel="noopener noreferrer">deepl.com/account → API Keys</a></td>
              </tr>
              <tr>
                <td><span className="env-var">GOOGLE_VISION_KEY</span></td>
                <td>Google Cloud</td>
                <td><a className="url-link" href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener noreferrer">Google Cloud Console → Credentials</a></td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>Pillio <small style={{ color: 'var(--text-muted)', fontWeight: 400 }}> — .env.local</small></h3>
        <div className="table-wrap">
          <table className="env-table">
            <thead>
              <tr><th>Variable</th><th>Service</th><th>Where to get it</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><span className="env-var">VITE_SUPABASE_URL</span></td>
                <td>Supabase</td>
                <td><a className="url-link" href="https://app.supabase.com" target="_blank" rel="noopener noreferrer">Supabase → Project Settings → API</a></td>
              </tr>
              <tr>
                <td><span className="env-var">VITE_SUPABASE_ANON_KEY</span></td>
                <td>Supabase</td>
                <td>Same as above (anon/public key)</td>
              </tr>
              <tr>
                <td><span className="env-var">SUPABASE_SERVICE_ROLE_KEY</span></td>
                <td>Supabase</td>
                <td>Same as above (service_role key, keep secret)</td>
              </tr>
              <tr>
                <td><span className="env-var">MAILGUN_API_KEY</span></td>
                <td>Mailgun</td>
                <td><a className="url-link" href="https://app.mailgun.com/settings/api_security" target="_blank" rel="noopener noreferrer">Mailgun → API Security</a></td>
              </tr>
              <tr>
                <td><span className="env-var">maigun_domain</span></td>
                <td>Mailgun</td>
                <td>Your verified sending domain (e.g. pillio.pro)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>PlanMyKids <small style={{ color: 'var(--text-muted)', fontWeight: 400 }}> — .env.local</small></h3>
        <div className="table-wrap">
          <table className="env-table">
            <thead>
              <tr><th>Variable</th><th>Service</th><th>Where to get it</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><span className="env-var">NEXT_PUBLIC_SUPABASE_URL</span></td>
                <td>Supabase</td>
                <td><a className="url-link" href="https://app.supabase.com" target="_blank" rel="noopener noreferrer">Supabase → Project Settings → API</a></td>
              </tr>
              <tr>
                <td><span className="env-var">NEXT_PUBLIC_SUPABASE_ANON_KEY</span></td>
                <td>Supabase</td>
                <td>Same as above</td>
              </tr>
              <tr>
                <td><span className="env-var">SUPABASE_SERVICE_ROLE_KEY</span></td>
                <td>Supabase</td>
                <td>Same as above (keep secret)</td>
              </tr>
              <tr>
                <td><span className="env-var">GOOGLE_PLACES_API_KEY</span></td>
                <td>Google Cloud</td>
                <td><a className="url-link" href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener noreferrer">Google Cloud Console → Credentials</a></td>
              </tr>
              <tr>
                <td><span className="env-var">NEXT_PUBLIC_GOOGLE_PLACES_API_KEY</span></td>
                <td>Google Cloud</td>
                <td>Same key as above (client-side geocoding)</td>
              </tr>
              <tr>
                <td><span className="env-var">NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</span></td>
                <td>Stripe</td>
                <td><a className="url-link" href="https://dashboard.stripe.com/apikeys" target="_blank" rel="noopener noreferrer">Stripe Dashboard → API Keys</a></td>
              </tr>
              <tr>
                <td><span className="env-var">STRIPE_SECRET_KEY</span></td>
                <td>Stripe</td>
                <td>Same page (Secret key, keep secret)</td>
              </tr>
              <tr>
                <td><span className="env-var">STRIPE_WEBHOOK_SECRET</span></td>
                <td>Stripe</td>
                <td><a className="url-link" href="https://dashboard.stripe.com/webhooks" target="_blank" rel="noopener noreferrer">Stripe → Webhooks → Signing secret</a></td>
              </tr>
              <tr>
                <td><span className="env-var">STRIPE_PRICE_WEEKLY</span></td>
                <td>Stripe</td>
                <td><a className="url-link" href="https://dashboard.stripe.com/products" target="_blank" rel="noopener noreferrer">Stripe → Products → Price ID</a></td>
              </tr>
              <tr>
                <td><span className="env-var">STRIPE_PRICE_MONTHLY</span></td>
                <td>Stripe</td>
                <td>Same page</td>
              </tr>
              <tr>
                <td><span className="env-var">MAILGUN_API_KEY</span></td>
                <td>Mailgun</td>
                <td><a className="url-link" href="https://app.mailgun.com/settings/api_security" target="_blank" rel="noopener noreferrer">Mailgun → API Security</a></td>
              </tr>
              <tr>
                <td><span className="env-var">maigun_domain</span></td>
                <td>Mailgun</td>
                <td>Your verified sending domain</td>
              </tr>
              <tr>
                <td><span className="env-var">ADMIN_EMAILS</span></td>
                <td>App config</td>
                <td>Comma-separated admin email addresses</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ===== Dashboard URLs ===== */}
      <div className="section">
        <h2>Dashboard URLs</h2>
        <div className="feature-grid">
          <div className="config-step">
            <h4>Vercel</h4>
            <p>Hosting, deployments, environment variables, domains</p>
            <a href="https://vercel.com/dashboard" target="_blank" rel="noopener noreferrer">https://vercel.com/dashboard</a>
          </div>
          <div className="config-step">
            <h4>Supabase</h4>
            <p>Database, auth, edge functions, API keys</p>
            <a href="https://app.supabase.com" target="_blank" rel="noopener noreferrer">https://app.supabase.com</a>
          </div>
          <div className="config-step">
            <h4>Namecheap</h4>
            <p>Domain registration, DNS records, renewals</p>
            <a href="https://www.namecheap.com/myaccount/" target="_blank" rel="noopener noreferrer">https://namecheap.com/myaccount</a>
          </div>
          <div className="config-step">
            <h4>Mailgun</h4>
            <p>Email sending, domain verification, logs</p>
            <a href="https://app.mailgun.com" target="_blank" rel="noopener noreferrer">https://app.mailgun.com</a>
          </div>
          <div className="config-step">
            <h4>Google Cloud Console</h4>
            <p>Vision API, Places API, Maps API, API keys</p>
            <a href="https://console.cloud.google.com" target="_blank" rel="noopener noreferrer">https://console.cloud.google.com</a>
          </div>
          <div className="config-step">
            <h4>DeepL</h4>
            <p>Translation API keys, usage stats</p>
            <a href="https://www.deepl.com/account/usage" target="_blank" rel="noopener noreferrer">https://deepl.com/account/usage</a>
          </div>
          <div className="config-step">
            <h4>Stripe</h4>
            <p>Payments, products, webhooks, API keys</p>
            <a href="https://dashboard.stripe.com" target="_blank" rel="noopener noreferrer">https://dashboard.stripe.com</a>
          </div>
        </div>
      </div>

      {/* ===== Vercel CLI Setup ===== */}
      <div className="section">
        <h2>Vercel CLI: Link & Deploy</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '16px' }}>Steps to connect a local project to Vercel and deploy.</p>

        <div className="config-step">
          <h4><span className="step-num">1</span> Install Vercel CLI</h4>
          <code>npm i -g vercel</code>
        </div>
        <div className="config-step">
          <h4><span className="step-num">2</span> Login</h4>
          <code>vercel login</code>
          <p>Authenticates with your Vercel account via browser.</p>
        </div>
        <div className="config-step">
          <h4><span className="step-num">3</span> Link project</h4>
          <code>cd ~/claude-playground/your-project<br />vercel link</code>
          <p>Connects local directory to an existing Vercel project (or creates one). Creates <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>.vercel/</code> folder with project config.</p>
        </div>
        <div className="config-step">
          <h4><span className="step-num">4</span> Pull environment variables</h4>
          <code>vercel env pull .env.local</code>
          <p>Syncs production env vars from Vercel dashboard to a local file.</p>
        </div>
        <div className="config-step">
          <h4><span className="step-num">5</span> Deploy to production</h4>
          <code>vercel --prod</code>
          <p>Deploys the current directory to production. Use <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>vercel</code> (without --prod) for preview deployments.</p>
        </div>
        <div className="config-step">
          <h4><span className="step-num">6</span> Add custom domain</h4>
          <p>In Vercel Dashboard → Project → Settings → Domains, add your custom domain. Then add the required DNS records in Namecheap.</p>
        </div>
      </div>

      {/* ===== CLIs for Vibe Coding ===== */}
      <div className="section">
        <h2>CLIs That Made Vibe Coding Smoother</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '16px' }}>These CLIs were essential for developing in VSCode with Claude Code.</p>

        <div className="feature-grid">
          <div className="feature-item">
            <h4>Vercel CLI</h4>
            <p>Deploy directly from terminal, manage env vars, link projects. Used across all three projects for deployment.</p>
          </div>
          <div className="feature-item">
            <h4>Supabase CLI</h4>
            <p>Deploy edge functions, set secrets (Mailgun keys), manage migrations. Essential for Pillio and PlanMyKids.</p>
          </div>
          <div className="feature-item">
            <h4>Stripe CLI</h4>
            <p>Forward webhooks to localhost during dev. Outputs a signing secret for local testing. Used for PlanMyKids payments.</p>
          </div>
          <div className="feature-item">
            <h4>Node.js + npm</h4>
            <p>All projects use npm for dependencies. Run <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>npm run dev</code> to start each project locally.</p>
          </div>
        </div>
      </div>

      {/* ===== Domain & DNS Setup ===== */}
      <div className="section">
        <h2>Domain & DNS Configuration</h2>

        <div className="feature-grid">
          <div className="feature-item">
            <h4>Namecheap → Vercel</h4>
            <p>A record + CNAME pointing to Vercel. Add domain in Vercel Dashboard → Project → Settings → Domains.</p>
          </div>
          <div className="feature-item">
            <h4>Namecheap → Mailgun</h4>
            <p>Mailgun auto-configures DNS from the domain name. Add MX, TXT (SPF), DKIM, and CNAME tracking records. Verify in Mailgun → Sending Domains.</p>
          </div>
          <div className="feature-item">
            <h4>Google Cloud APIs</h4>
            <p>Enable Cloud Vision API (KanjiKids), Places API, Maps JavaScript API, and Geocoding API (PlanMyKids). Restrict keys by HTTP referrer.</p>
          </div>
          <div className="feature-item">
            <h4>DMARC</h4>
            <p>Add TXT record on <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>_dmarc</code> subdomain in Namecheap for email authentication.</p>
          </div>
        </div>
      </div>

      {/* ===== Vercel Env Vars ===== */}
      <div className="section">
        <h2>Vercel Environment Variables</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '16px' }}>These must be set in each Vercel project{"'"}s settings for production deployments.</p>

        <h3>KanjiKids (Vercel)</h3>
        <div className="table-wrap">
          <table className="env-table">
            <thead><tr><th>Variable</th><th>Notes</th></tr></thead>
            <tbody>
              <tr><td><span className="env-var">VITE_DEEPL_API_KEY</span></td><td>DeepL API key (free tier: :fx suffix)</td></tr>
              <tr><td><span className="env-var">GOOGLE_VISION_KEY</span></td><td>Google Cloud Vision API key</td></tr>
            </tbody>
          </table>
        </div>

        <h3>Pillio (Vercel)</h3>
        <div className="table-wrap">
          <table className="env-table">
            <thead><tr><th>Variable</th><th>Notes</th></tr></thead>
            <tbody>
              <tr><td><span className="env-var">VITE_SUPABASE_URL</span></td><td>Supabase project URL</td></tr>
              <tr><td><span className="env-var">VITE_SUPABASE_ANON_KEY</span></td><td>Supabase anon key (safe for frontend)</td></tr>
            </tbody>
          </table>
        </div>

        <h3>PlanMyKids (Vercel)</h3>
        <div className="table-wrap">
          <table className="env-table">
            <thead><tr><th>Variable</th><th>Notes</th></tr></thead>
            <tbody>
              <tr><td><span className="env-var">NEXT_PUBLIC_SUPABASE_URL</span></td><td>Supabase project URL</td></tr>
              <tr><td><span className="env-var">NEXT_PUBLIC_SUPABASE_ANON_KEY</span></td><td>Supabase anon key</td></tr>
              <tr><td><span className="env-var">SUPABASE_SERVICE_ROLE_KEY</span></td><td>Server-side only</td></tr>
              <tr><td><span className="env-var">GOOGLE_PLACES_API_KEY</span></td><td>Server-side Places API</td></tr>
              <tr><td><span className="env-var">NEXT_PUBLIC_GOOGLE_PLACES_API_KEY</span></td><td>Client-side geocoding</td></tr>
              <tr><td><span className="env-var">NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</span></td><td>Stripe publishable key</td></tr>
              <tr><td><span className="env-var">STRIPE_SECRET_KEY</span></td><td>Stripe secret key</td></tr>
              <tr><td><span className="env-var">STRIPE_WEBHOOK_SECRET</span></td><td>Stripe webhook signing secret</td></tr>
              <tr><td><span className="env-var">STRIPE_PRICE_WEEKLY</span></td><td>Stripe price ID for weekly plan</td></tr>
              <tr><td><span className="env-var">STRIPE_PRICE_MONTHLY</span></td><td>Stripe price ID for monthly plan</td></tr>
              <tr><td><span className="env-var">MAILGUN_API_KEY</span></td><td>Mailgun API key</td></tr>
              <tr><td><span className="env-var">maigun_domain</span></td><td>Mailgun sending domain</td></tr>
              <tr><td><span className="env-var">ADMIN_EMAILS</span></td><td>Comma-separated admin emails</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
