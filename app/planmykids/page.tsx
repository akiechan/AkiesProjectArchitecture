import MermaidDiagram from '@/components/MermaidDiagram';
import UpdateButton from '@/components/UpdateButton';
import TodoList from '@/components/TodoList';

export const metadata = { title: 'PlanMyKids - Architecture' };

export default function PlanMyKidsPage() {
  return (
    <>
      <div className="detail-header">
        <h1>PlanMyKids</h1>
        <p>A comprehensive platform for parents to discover, search, compare, and manage extracurricular enrichment programs across San Francisco. Features community contributions, admin tools, and family planning.</p>
        <a className="site-url" href="https://planmykids.org" target="_blank" rel="noopener noreferrer">planmykids.org</a>
        <div className="badges" style={{ marginTop: '12px' }}>
          <span className="badge badge-next">Next.js 14</span>
          <span className="badge badge-typescript">TypeScript</span>
          <span className="badge badge-supabase">Supabase</span>
          <span className="badge badge-tailwind">Tailwind CSS</span>
          <span className="badge badge-stripe">Stripe</span>
          <span className="badge badge-vercel">Vercel</span>
        </div>
        <div className="header-actions" style={{ justifyContent: 'flex-start' }}>
          <UpdateButton project="planmykids" />
        </div>
      </div>

      <div className="section">
        <h2>Architecture</h2>
        <MermaidDiagram
          label="App flow + infrastructure + external APIs"
          chart={`graph TD
    Browser["Browser<br/>React + Server Components"] --> Next["Next.js App Router<br/>Pages + API Routes"]
    Next --> Vercel["Vercel<br/>SSL + Hosting + Serverless"]
    Vercel --> Supabase["Supabase<br/>Auth + PostgreSQL + Edge Fn"]
    Vercel --> Google["Google APIs<br/>Places + Maps"]
    Vercel --> Stripe["Stripe<br/>Subscriptions + Webhooks"]
    Supabase -->|Edge Functions| EE["Elastic Email<br/>mg.planmykids.org"]
    NC["Namecheap<br/>planmykids.org"] -->|A/CNAME| Vercel
    NC -->|MX + TXT| EE`}
        />
      </div>

      <div className="section">
        <h2>Features</h2>
        <div className="feature-grid">
          <div className="feature-item">
            <h4>Program Discovery</h4>
            <p>Search and filter programs by category (swimming, art, chess, music, etc.), neighborhood, price range, age group, and distance.</p>
          </div>
          <div className="feature-item">
            <h4>Web Scraping</h4>
            <p>Automatically extract program info from provider websites. Playwright for browser-based scraping.</p>
          </div>
          <div className="feature-item">
            <h4>Community Contributions</h4>
            <p>Parents can submit new programs. Submissions require admin approval before going live.</p>
          </div>
          <div className="feature-item">
            <h4>Admin Dashboard</h4>
            <p>15+ admin pages for program management, deduplication, merging, enrichment, scraping controls, and activity logging.</p>
          </div>
          <div className="feature-item">
            <h4>Program Comparison</h4>
            <p>Compare multiple programs side-by-side on pricing, schedule, age range, and reviews.</p>
          </div>
          <div className="feature-item">
            <h4>Reviews & Ratings</h4>
            <p>Community reviews with admin moderation. Star ratings and written feedback.</p>
          </div>
          <div className="feature-item">
            <h4>Summer Camps</h4>
            <p>Dedicated section for summer camp programs with specialized filters and camp-specific cards.</p>
          </div>
          <div className="feature-item">
            <h4>Family Planning</h4>
            <p>Dashboard to schedule and manage family{"'"}s enrichment activities across programs.</p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2>Data Flow: Program Scraping</h2>
        <MermaidDiagram
          chart={`graph LR
    A["Admin submits URL<br/>/add-provider"] --> B["Playwright<br/>fetches HTML"]
    B --> C["Google Places<br/>enriches data"]
    C --> D["Supabase<br/>stores program"]`}
        />
      </div>

      <div className="section">
        <h2>API Routes</h2>
        <ul className="api-list">
          <li>
            <span className="api-method post">POST</span>
            <span className="api-path">/api/scrape-playwright</span>
            <span className="api-desc">- Playwright browser-based scraping</span>
          </li>
          <li>
            <span className="api-method get">GET</span>
            <span className="api-path">/api/programs</span>
            <span className="api-desc">- List/search programs with filters</span>
          </li>
          <li>
            <span className="api-method post">POST</span>
            <span className="api-path">/api/programs</span>
            <span className="api-desc">- Create new program</span>
          </li>
          <li>
            <span className="api-method get">GET</span>
            <span className="api-path">/api/camps</span>
            <span className="api-desc">- List summer camps</span>
          </li>
          <li>
            <span className="api-method post">POST</span>
            <span className="api-path">/api/auth/magic-link</span>
            <span className="api-desc">- Passwordless login</span>
          </li>
          <li>
            <span className="api-method get">GET</span>
            <span className="api-path">/api/google-places</span>
            <span className="api-desc">- Google Places enrichment</span>
          </li>
          <li>
            <span className="api-method post">POST</span>
            <span className="api-path">/api/stripe/checkout</span>
            <span className="api-desc">- Stripe payment sessions</span>
          </li>
          <li>
            <span className="api-method post">POST</span>
            <span className="api-path">/api/admin/dedupe</span>
            <span className="api-desc">- Deduplication tools</span>
          </li>
        </ul>
      </div>

      <div className="section">
        <h2>External Integrations</h2>
        <div className="feature-grid">
          <div className="feature-item">
            <h4>Google Places API</h4>
            <p>Enriches program data with location info, ratings, photos, and business details.</p>
          </div>
          <div className="feature-item">
            <h4>Stripe</h4>
            <p>Payment processing for premium subscriptions and provider listings.</p>
          </div>
          <div className="feature-item">
            <h4>Elastic Email</h4>
            <p>Transactional emails for authentication, notifications, and provider communications.</p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2>Environment Variables</h2>
        <table className="env-table">
          <thead>
            <tr>
              <th>Variable</th>
              <th>Service</th>
              <th>Where to get it</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span className="env-var">NEXT_PUBLIC_SUPABASE_URL</span></td>
              <td>Supabase</td>
              <td><a className="url-link" href="https://app.supabase.com" target="_blank" rel="noopener noreferrer">app.supabase.com</a> → Project Settings → API</td>
            </tr>
            <tr>
              <td><span className="env-var">NEXT_PUBLIC_SUPABASE_ANON_KEY</span></td>
              <td>Supabase</td>
              <td><a className="url-link" href="https://app.supabase.com" target="_blank" rel="noopener noreferrer">app.supabase.com</a> → Project Settings → API</td>
            </tr>
            <tr>
              <td><span className="env-var">SUPABASE_SERVICE_ROLE_KEY</span></td>
              <td>Supabase</td>
              <td><a className="url-link" href="https://app.supabase.com" target="_blank" rel="noopener noreferrer">app.supabase.com</a> → Project Settings → API</td>
            </tr>
            <tr>
              <td><span className="env-var">GOOGLE_PLACES_API_KEY</span></td>
              <td>Google Cloud</td>
              <td><a className="url-link" href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener noreferrer">console.cloud.google.com</a></td>
            </tr>
            <tr>
              <td><span className="env-var">NEXT_PUBLIC_GOOGLE_MAPS_KEY</span></td>
              <td>Google Cloud</td>
              <td><a className="url-link" href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener noreferrer">console.cloud.google.com</a></td>
            </tr>
            <tr>
              <td><span className="env-var">STRIPE_SECRET_KEY</span></td>
              <td>Stripe</td>
              <td><a className="url-link" href="https://dashboard.stripe.com/apikeys" target="_blank" rel="noopener noreferrer">dashboard.stripe.com</a></td>
            </tr>
            <tr>
              <td><span className="env-var">STRIPE_WEBHOOK_SECRET</span></td>
              <td>Stripe</td>
              <td><a className="url-link" href="https://dashboard.stripe.com/webhooks" target="_blank" rel="noopener noreferrer">dashboard.stripe.com</a> → Webhooks</td>
            </tr>
            <tr>
              <td><span className="env-var">NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</span></td>
              <td>Stripe</td>
              <td><a className="url-link" href="https://dashboard.stripe.com/apikeys" target="_blank" rel="noopener noreferrer">dashboard.stripe.com</a></td>
            </tr>
            <tr>
              <td><span className="env-var">ELASTICEMAIL_API_KEY</span></td>
              <td>Elastic Email</td>
              <td><a className="url-link" href="https://elasticemail.com/account" target="_blank" rel="noopener noreferrer">elasticemail.com</a> → Account → API Keys</td>
            </tr>
          </tbody>
        </table>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          <strong>DNS Setup:</strong> Namecheap DNS points planmykids.org to Vercel via A/CNAME records. Elastic Email subdomain (mg.planmykids.org) configured with MX, TXT, and DKIM records. Google Cloud requires Places API and Maps JavaScript API enabled. Stripe webhooks point to the Vercel deployment URL.
        </p>
      </div>

      <TodoList project="planmykids" />
    </>
  );
}
