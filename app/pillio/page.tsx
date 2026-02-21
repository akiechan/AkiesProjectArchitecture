import MermaidDiagram from '@/components/MermaidDiagram';
import UpdateButton from '@/components/UpdateButton';
import TodoList from '@/components/TodoList';

export const metadata = { title: 'Pillio - Architecture' };

export default function PillioPage() {
  return (
    <>
      <div className="detail-header">
        <h1>Pillio</h1>
        <p>Multi-user medication management and caregiver coordination platform. Patients track medications and dosing schedules, invite supporters (caregivers), and manage relationships with real-time notifications. Supports English, Japanese, and Chinese.</p>
        <a className="site-url" href="https://pillio.pro" target="_blank" rel="noopener noreferrer">pillio.pro</a>
        <div className="badges" style={{ marginTop: '12px' }}>
          <span className="badge badge-react">React 18</span>
          <span className="badge badge-vite">Vite 6</span>
          <span className="badge badge-supabase">Supabase</span>
          <span className="badge badge-tailwind">Tailwind CSS</span>
          <span className="badge badge-radix">Radix UI</span>
          <span className="badge badge-replicate">Replicate</span>
          <span className="badge badge-vercel">Vercel</span>
        </div>
        <div className="header-actions" style={{ justifyContent: 'flex-start' }}>
          <UpdateButton project="pillio" />
        </div>
      </div>

      <div className="section">
        <h2>Architecture</h2>
        <div className="mermaid-wrap">
          <MermaidDiagram
            label="App flow + infrastructure + external APIs"
            chart={`graph TD
    Browser["Browser<br/>React SPA"] --> React["React App<br/>Vite + Router + TanStack Query"]
    React --> Vercel["Vercel<br/>SSL + Hosting"]
    Vercel --> Supabase["Supabase<br/>Auth + PostgreSQL + Realtime"]
    Supabase -->|Edge Functions| EE["Elastic Email<br/>mail.pillio.pro"]
    Supabase -->|Edge Functions| Replicate["Replicate AI<br/>Flux Schnell Avatar Gen"]
    NC["Namecheap<br/>pillio.pro"] -->|A/CNAME| Vercel
    NC -->|MX + TXT| EE`}
          />
        </div>
      </div>

      <div className="section">
        <h2>Modules</h2>
        <div className="feature-grid">
          <div className="feature-item">
            <h4>Medications</h4>
            <p>Track medications with name, dosage, frequency. Schedule doses by day of week. View medication history and adherence.</p>
          </div>
          <div className="feature-item">
            <h4>Supporters</h4>
            <p>Invite caregivers by email. Accept/decline invitations. Supporters can view patient medications and schedules.</p>
          </div>
          <div className="feature-item">
            <h4>Supporter Dashboard</h4>
            <p>Caregivers see all their patients in one view. Monitor medication adherence and get notified of changes.</p>
          </div>
          <div className="feature-item">
            <h4>AI Companions</h4>
            <p>Personalized medication companions with kawaii-style avatars (Replicate Flux Schnell). Character types: buddy, cat, bird, fairy, superhero, heart, dragon, fox, penguin, bear, rabbit, owl.</p>
          </div>
          <div className="feature-item">
            <h4>Profile Management</h4>
            <p>User settings, profile updates, language preferences (EN/JA/ZH).</p>
          </div>
          <div className="feature-item">
            <h4>Multi-language</h4>
            <p>Full i18n support for English, Japanese, and Chinese interfaces.</p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2>Tech Stack Details</h2>
        <div className="feature-grid">
          <div className="feature-item">
            <h4>UI Components</h4>
            <p>30+ Radix UI primitives (Dialog, Dropdown, Select, Tabs, etc.) styled with Tailwind CSS and custom variants.</p>
          </div>
          <div className="feature-item">
            <h4>Forms</h4>
            <p>React Hook Form for form state with Zod schema validation for type-safe input handling.</p>
          </div>
          <div className="feature-item">
            <h4>Data Layer</h4>
            <p>Generic Supabase entity ORM in api/entities.js with filter, get, create, update, delete methods.</p>
          </div>
          <div className="feature-item">
            <h4>Auth</h4>
            <p>Supabase Auth with AuthContext provider wrapping the entire app. Protected routes via React Router.</p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2>Key Dependencies</h2>
        <div className="badges" style={{ gap: '8px' }}>
          <span className="badge badge-react">React 18.2</span>
          <span className="badge badge-vite">Vite 6.1</span>
          <span className="badge badge-supabase">Supabase</span>
          <span className="badge badge-tailwind">Tailwind 3.4</span>
          <span className="badge badge-radix">Radix UI</span>
          <span className="badge badge-typescript">React Query 5</span>
          <span className="badge badge-react">React Router 6</span>
          <span className="badge badge-react">React Hook Form</span>
          <span className="badge badge-stripe">Zod</span>
          <span className="badge badge-playwright">Playwright</span>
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
              <td><span className="env-var">VITE_SUPABASE_URL</span></td>
              <td>Supabase</td>
              <td><a className="url-link" href="https://app.supabase.com" target="_blank" rel="noopener noreferrer">app.supabase.com</a> → Project Settings → API</td>
            </tr>
            <tr>
              <td><span className="env-var">VITE_SUPABASE_ANON_KEY</span></td>
              <td>Supabase</td>
              <td><a className="url-link" href="https://app.supabase.com" target="_blank" rel="noopener noreferrer">app.supabase.com</a> → Project Settings → API</td>
            </tr>
            <tr>
              <td><span className="env-var">ELASTICEMAIL_API_KEY</span></td>
              <td>Elastic Email</td>
              <td><a className="url-link" href="https://elasticemail.com/account" target="_blank" rel="noopener noreferrer">elasticemail.com</a> → Account → API Keys</td>
            </tr>
            <tr>
              <td><span className="env-var">REPLICATE_API_TOKEN</span></td>
              <td>Replicate</td>
              <td><a className="url-link" href="https://replicate.com/account/api-tokens" target="_blank" rel="noopener noreferrer">replicate.com</a> → Account → API Tokens</td>
            </tr>
          </tbody>
        </table>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          <strong>DNS Setup:</strong> Namecheap DNS points pillio.pro to Vercel via A/CNAME records. MX and TXT records route to Elastic Email for transactional email. Supabase Edge Function secrets are set via <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>supabase secrets set</code>.
        </p>
      </div>

      <TodoList project="pillio" />
    </>
  );
}
