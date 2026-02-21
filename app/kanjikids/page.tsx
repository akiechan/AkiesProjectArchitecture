import MermaidDiagram from '@/components/MermaidDiagram';
import UpdateButton from '@/components/UpdateButton';
import TodoList from '@/components/TodoList';

export const metadata = { title: 'KanjiKids - Architecture' };

export default function KanjiKidsPage() {
  return (
    <>
      <div className="detail-header">
        <h1>KanjiKids</h1>
        <p>Japanese kanji learning app for kids with two modes: speech recognition and camera OCR. All UI is written in hiragana so young learners can navigate independently.</p>
        <a className="site-url" href="https://kanjikids.vercel.app" target="_blank" rel="noopener noreferrer">kanjikids.vercel.app</a>
        <div className="badges" style={{ marginTop: '12px' }}>
          <span className="badge badge-react">React 18</span>
          <span className="badge badge-vite">Vite 5</span>
          <span className="badge badge-express">Express</span>
          <span className="badge badge-deepl">DeepL API</span>
          <span className="badge badge-vision">Google Vision</span>
          <span className="badge badge-vercel">Vercel</span>
        </div>
        <div className="header-actions" style={{ justifyContent: 'flex-start' }}>
          <UpdateButton project="kanjikids" />
        </div>
      </div>

      <div className="section">
        <h2>Architecture</h2>
        <MermaidDiagram
          label="App flow + external service connections"
          chart={`graph TD
    Browser["Browser<br/>Camera + Mic + TTS"] --> React["React App<br/>Vite SPA"]
    React --> Vercel["Vercel<br/>Hosting + Serverless"]
    Vercel --> DeepL["DeepL API<br/>JA to EN Translation"]
    Vercel --> Vision["Google Vision<br/>OCR TEXT_DETECTION"]
    Vercel --> Kuromoji["Express / kuromoji<br/>Morphological Analysis + Furigana"]`}
        />
      </div>

      <div className="section">
        <h2>Features</h2>
        <div className="feature-grid">
          <div className="feature-item">
            <h4>Speech Mode</h4>
            <p>Kids speak Japanese → speech-to-text → kanji with furigana readings → per-word English translations → full sentence translation → text-to-speech playback.</p>
          </div>
          <div className="feature-item">
            <h4>Camera Mode</h4>
            <p>Take photo of Japanese text → Google Vision OCR → kanji with furigana → per-word English → sentence translation → TTS. Tall/wide scan box toggle.</p>
          </div>
          <div className="feature-item">
            <h4>Furigana Display</h4>
            <p>HTML {'<'}ruby{'>'} tags show hiragana readings above each kanji. Kanji words are highlighted with English translations below.</p>
          </div>
          <div className="feature-item">
            <h4>Browser Navigation</h4>
            <p>History API (pushState/popstate) enables browser back button to return to home screen from any mode.</p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2>Speech Mode Flow</h2>
        <MermaidDiagram
          chart={`graph LR
    A["Web Speech API<br/>SpeechRecognition"] --> B["/api/tokenize<br/>kuromoji"]
    B --> C["Furigana<br/>ruby tags"]
    C --> D["/api/translate<br/>DeepL"]
    D --> E["English<br/>word + sentence"]`}
        />
      </div>

      <div className="section">
        <h2>Camera Mode Flow</h2>
        <MermaidDiagram
          chart={`graph LR
    A["Camera<br/>getUserMedia"] --> B["Canvas<br/>crop + downscale"]
    B --> C["/api/ocr<br/>Google Vision"]
    C --> D["/api/tokenize<br/>kuromoji"]
    D --> E["/api/translate<br/>DeepL"]`}
        />
      </div>

      <div className="section">
        <h2>API Endpoints</h2>
        <ul className="api-list">
          <li>
            <span className="api-method post">POST</span>
            <span className="api-path">/api/tokenize</span>
            <span className="api-desc">- kuromoji morphological analysis, returns furigana</span>
          </li>
          <li>
            <span className="api-method post">POST</span>
            <span className="api-path">/api/ocr</span>
            <span className="api-desc">- Google Cloud Vision TEXT_DETECTION for Japanese</span>
          </li>
          <li>
            <span className="api-method post">POST</span>
            <span className="api-path">/api/translate</span>
            <span className="api-desc">- DeepL proxy (JA → EN translation)</span>
          </li>
        </ul>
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
              <td><span className="env-var">VITE_DEEPL_API_KEY</span></td>
              <td>DeepL</td>
              <td><a className="url-link" href="https://www.deepl.com/account/usage" target="_blank" rel="noopener noreferrer">deepl.com/account</a></td>
            </tr>
            <tr>
              <td><span className="env-var">GOOGLE_VISION_KEY</span></td>
              <td>Google Cloud</td>
              <td><a className="url-link" href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener noreferrer">console.cloud.google.com</a></td>
            </tr>
          </tbody>
        </table>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          <strong>Note:</strong> Google Cloud Vision API must be enabled in the Cloud Console. DeepL uses the free API tier (append <code style={{ display: 'inline', padding: '2px 6px', background: 'var(--bg-code)', borderRadius: '4px', fontSize: '12px' }}>:fx</code> to free keys).
        </p>
      </div>

      <TodoList project="kanjikids" />
    </>
  );
}
