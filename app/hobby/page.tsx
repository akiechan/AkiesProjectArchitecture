import Link from 'next/link';
import SiteUrl from '@/components/SiteUrl';

export const metadata = { title: 'Hobby Projects - Architecture' };

export default function HobbyPage() {
  return (
    <>
      <div className="detail-header">
        <h1>Hobby Projects</h1>
        <p>Fun learning apps for kids — Japanese reading, English vocabulary, and translation tools.</p>
      </div>

      <div className="project-grid">
        <Link href="/kanjikids" className="project-card">
          <h3>KanjiKids</h3>
          <p>Japanese kanji learning app for kids with speech recognition and camera OCR modes.</p>
          <SiteUrl href="https://kanjikids.vercel.app" label="kanjikids.vercel.app" />
          <div className="badges">
            <span className="badge badge-react">React</span>
            <span className="badge badge-vite">Vite</span>
            <span className="badge badge-express">Express</span>
            <span className="badge badge-deepl">DeepL</span>
            <span className="badge badge-vision">Vision AI</span>
          </div>
        </Link>

        <Link href="/tellmewords" className="project-card">
          <h3>TellMeWords</h3>
          <p>English vocabulary and Japanese translation app with voice input, dictionary definitions, and furigana.</p>
          <SiteUrl href="https://tellmewords.vercel.app" label="tellmewords.vercel.app" />
          <div className="badges">
            <span className="badge badge-react">React</span>
            <span className="badge badge-vite">Vite</span>
            <span className="badge badge-express">Express</span>
            <span className="badge badge-deepl">DeepL</span>
          </div>
        </Link>
      </div>

      <div className="section">
        <h2>Shared Patterns</h2>
        <div className="feature-grid">
          <div className="feature-item">
            <h4>Same Stack</h4>
            <p>Both use React + Vite + Express dev server + Vercel serverless functions. Same project structure and deployment flow.</p>
          </div>
          <div className="feature-item">
            <h4>Web Speech API</h4>
            <p>Both use browser SpeechRecognition for voice input and SpeechSynthesis for text-to-speech playback.</p>
          </div>
          <div className="feature-item">
            <h4>DeepL + kuromoji</h4>
            <p>Both proxy DeepL translation through serverless functions and use kuromoji for furigana tokenization.</p>
          </div>
          <div className="feature-item">
            <h4>Furigana Rendering</h4>
            <p>Both render Japanese text with {'<'}ruby{'>'}/{'<'}rt{'>'} HTML tags for hiragana readings above kanji.</p>
          </div>
        </div>
      </div>
    </>
  );
}
