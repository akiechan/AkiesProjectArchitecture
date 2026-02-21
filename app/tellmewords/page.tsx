import MermaidDiagram from '@/components/MermaidDiagram';
import UpdateButton from '@/components/UpdateButton';
import TodoList from '@/components/TodoList';

export const metadata = { title: 'TellMeWords - Architecture' };

export default function TellMeWordsPage() {
  return (
    <>
      <div className="detail-header">
        <h1>TellMeWords</h1>
        <p>Kids&apos; English vocabulary and Japanese translation app with two modes: SPELL (voice-to-text with dictionary definitions) and &quot;How to say in Japanese&quot; (EN→JP translation with furigana).</p>
        <a className="site-url" href="https://tellmewords.vercel.app" target="_blank" rel="noopener noreferrer">tellmewords.vercel.app</a>
        <div className="badges" style={{ marginTop: '12px' }}>
          <span className="badge badge-react">React 18</span>
          <span className="badge badge-vite">Vite 5</span>
          <span className="badge badge-express">Express</span>
          <span className="badge badge-deepl">DeepL API</span>
          <span className="badge badge-vercel">Vercel</span>
        </div>
        <div className="header-actions" style={{ justifyContent: 'flex-start' }}>
          <UpdateButton project="tellmewords" />
        </div>
      </div>

      <div className="section">
        <h2>Architecture</h2>
        <MermaidDiagram
          label="App flow + external service connections"
          chart={`graph TD
    Browser["Browser<br/>Mic + TTS"] --> React["React App<br/>Vite SPA"]
    React --> DictAPI["Dictionary API<br/>dictionaryapi.dev"]
    React --> Vercel["Vercel<br/>Hosting + Serverless"]
    Vercel --> DeepL["DeepL API<br/>EN to JA Translation"]
    Vercel --> Jisho["Jisho API<br/>Japanese Dictionary"]
    Vercel --> Kuromoji["kuromoji<br/>Furigana Tokenizer"]`}
        />
      </div>

      <div className="section">
        <h2>Features</h2>
        <div className="feature-grid">
          <div className="feature-item">
            <h4>SPELL Mode</h4>
            <p>Kids speak English words → live big-font display → dictionary lookup via dictionaryapi.dev → word cards with part of speech, definitions, phonetics, and TTS playback for each definition.</p>
          </div>
          <div className="feature-item">
            <h4>Japanese Mode</h4>
            <p>Say something in English → 1-2 words try Jisho dictionary first → longer phrases use DeepL translation → results shown with furigana (ruby tags) → Japanese TTS playback.</p>
          </div>
          <div className="feature-item">
            <h4>Furigana Display</h4>
            <p>HTML {'<'}ruby{'>'} tags show hiragana readings above each kanji, powered by kuromoji tokenizer. Same pattern as KanjiKids.</p>
          </div>
          <div className="feature-item">
            <h4>Text-to-Speech</h4>
            <p>Web Speech API reads definitions aloud (en-US) and Japanese translations (ja-JP at 0.85x speed). Speaker buttons on every definition and translation.</p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2>SPELL Mode Flow</h2>
        <MermaidDiagram
          chart={`graph LR
    A["Web Speech API<br/>SpeechRecognition"] --> B["Split Words<br/>deduplicate"]
    B --> C["Dictionary API<br/>dictionaryapi.dev"]
    C --> D["Word Cards<br/>definitions + TTS"]`}
        />
      </div>

      <div className="section">
        <h2>Japanese Mode Flow</h2>
        <MermaidDiagram
          chart={`graph LR
    A["Web Speech API<br/>en-US"] --> B{"Word count?"}
    B -->|"1-2 words"| C["/api/jisho<br/>Jisho lookup"]
    B -->|"3+ words"| D["/api/translate<br/>DeepL EN→JA"]
    C -->|"no results"| D
    C --> E["/api/tokenize<br/>kuromoji furigana"]
    D --> E
    E --> F["Display<br/>ruby tags + TTS"]`}
        />
      </div>

      <div className="section">
        <h2>API Endpoints</h2>
        <ul className="api-list">
          <li>
            <span className="api-method post">POST</span>
            <span className="api-path">/api/translate</span>
            <span className="api-desc">- DeepL proxy (EN → JA translation)</span>
          </li>
          <li>
            <span className="api-method post">POST</span>
            <span className="api-path">/api/tokenize</span>
            <span className="api-desc">- kuromoji morphological analysis, returns furigana</span>
          </li>
          <li>
            <span className="api-method get">GET</span>
            <span className="api-path">/api/jisho?keyword=</span>
            <span className="api-desc">- Jisho.org dictionary proxy (CORS bypass)</span>
          </li>
        </ul>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '8px' }}>
          <strong>Note:</strong> Dictionary API (dictionaryapi.dev) is called directly from the client — no server proxy needed.
        </p>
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
              <td><span className="env-var">DEEPL_API_KEY</span></td>
              <td>DeepL</td>
              <td><a className="url-link" href="https://www.deepl.com/account/usage" target="_blank" rel="noopener noreferrer">deepl.com/account</a></td>
            </tr>
          </tbody>
        </table>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          <strong>Note:</strong> Uses DeepL free API tier. Set in both <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>.env</code> (local) and Vercel environment variables (production).
        </p>
      </div>

      <TodoList project="tellmewords" />
    </>
  );
}
