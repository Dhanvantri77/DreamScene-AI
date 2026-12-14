import { useMemo, useState } from 'react';

const genres = ['Romance','Comedy','Horror','Thriller','Mystery','Crime','Action','Adventure','Fantasy','Science fiction','Family drama','Emotional','Historical','Inspirational','Slice of life','Documentary','Musical','Supernatural','K-drama style','Turkish drama style','Indian drama style','Anime','Kids & family','Custom'];
const languages = ['Auto-detect','English','Hindi','Spanish','French','Arabic','Bengali','Portuguese','Chinese (Mandarin)','Japanese','Korean','German','Italian','Turkish','Urdu','Indonesian','Russian','Swahili','Tamil','Telugu','Marathi','Vietnamese','Thai','Other'];
type Notice = {kind:'success'|'error'|'info'; text:string};

export default function App() {
  const [prompt,setPrompt] = useState('');
  const [format,setFormat] = useState('Shorts & Reels');
  const [style,setStyle] = useState('Cinematic realistic');
  const [genre,setGenre] = useState('Romance');
  const [language,setLanguage] = useState('Auto-detect');
  const [duration,setDuration] = useState('30–60 seconds');
  const [series,setSeries] = useState('Single video');
  const [episodes,setEpisodes] = useState('5');
  const [notice,setNotice] = useState<Notice|null>(null);
  const [busy,setBusy] = useState(false);
  const [tab,setTab] = useState('Create');
  const [showAllGenres,setShowAllGenres] = useState(false);
  const [showAllLanguages,setShowAllLanguages] = useState(false);
  const genreOptions = showAllGenres ? genres : genres.slice(0,12);
  const languageOptions = showAllLanguages ? languages : languages.slice(0,12);
  const promptCount = useMemo(()=>prompt.trim().length,[prompt]);

  async function generate() {
    if (prompt.trim().length < 12) {
      setNotice({kind:'error',text:'Please describe your story in at least 12 characters.'});
      return;
    }
    setBusy(true); setNotice(null);
    try {
      const response = await fetch('/api/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt,format,style,genre,language,duration,series,episodes})});
      const data = await response.json();
      setNotice({kind:'info',text:data.error || 'Generation service is not ready yet.'});
    } catch {
      setNotice({kind:'error',text:'The generation service could not be reached. No video was created.'});
    } finally { setBusy(false); }
  }

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark">✦</span><span>DreamScene<span className="brand-ai"> AI</span></span></a>
      <nav className="desktop-nav"><a className="active" href="#studio">Studio</a><a href="#how">How it works</a><a href="#features">Features</a><a href="#pricing">Launch offer</a></nav>
      <div className="top-actions"><span className="free-pill"><i/> First month free</span><button className="signin-btn" onClick={()=>setNotice({kind:'info',text:'Account sign-in will be enabled in the next integration phase.'})}>Sign in <span>↗</span></button></div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="spark">✧</span> YOUR AI STORY STUDIO</div>
          <h1>Your imagination.<br/><span>On the big screen.</span></h1>
          <p className="hero-sub">Create scroll-stopping videos and cinematic mini-dramas from a simple idea. You dream up the story. DreamScene brings it to life.</p>
          <div className="hero-points"><span><b>✦</b> Animated or realistic</span><span><b>✦</b> Worldwide languages</span><span><b>✦</b> Shorts, Reels & series</span></div>
          <a className="primary-cta" href="#studio">Create your first scene <span>↘</span></a>
        </div>
        <div className="hero-art" aria-label="Abstract cinematic preview artwork">
          <div className="art-glow glow-one"/><div className="art-glow glow-two"/>
          <div className="poster poster-back"><div className="poster-sun"/><div className="poster-mountains"/></div>
          <div className="poster poster-front"><div className="poster-stars">✦　·　✧　·</div><div className="poster-moon"/><div className="poster-horizon"/><div className="poster-caption"><small>A STORY BY YOU</small><strong>Beyond<br/>the ordinary.</strong><span> DREAMSCENE ORIGINAL</span></div></div>
          <div className="floating-chip chip-top"><span className="chip-icon">◉</span><span><b>Scene crafted</b><small>Your idea, reimagined</small></span></div>
          <div className="floating-chip chip-bottom"><span className="sound-bars">▂▅▃▇▅▂</span><span><b>Sound & story</b><small>One creative flow</small></span></div>
          <div className="art-label">IMAGINE · CREATE · REPEAT</div>
        </div>
      </section>

      <section className="studio-section" id="studio">
        <div className="section-heading"><div><div className="eyebrow">THE CREATION STUDIO</div><h2>What will you make today?</h2><p>Start with a prompt. Shape the details. Let your story take form.</p></div><div className="studio-status"><span className="status-dot"/> Studio preview</div></div>
        <div className="studio-layout">
          <div className="creator-card">
            <div className="card-topline"><span className="step-number">01</span><div><b>Describe your idea</b><small>What's the story you want to see?</small></div><span className="optional">REQUIRED</span></div>
            <textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="A young musician discovers an old letter that changes everything. Set in a rainy city at night, emotional, cinematic, with a surprising ending..." maxLength={1800}/>
            <div className="prompt-footer"><span>✧ Need inspiration? Try a story starter</span><span>{promptCount}/1800</span></div>
            <div className="starter-prompts">{['A secret in the rain','A tiny hero, big adventure','The last message'].map((s,i)=><button key={s} onClick={()=>setPrompt(['A young woman finds a mysterious letter in a rain-soaked city, revealing a family secret. Emotional cinematic drama with a hopeful twist.','A tiny fluffy creature gets lost in a magical forest and makes an unexpected friend. Heartwarming animated adventure.','Two strangers receive the same mysterious voice message and race to uncover who sent it. Suspenseful short thriller.'][i])}>＋ {s}</button>)}</div>
            <div className="form-divider"/>
            <div className="field-grid">
              <div className="field"><label>VIDEO FORMAT</label><div className="segmented">{['Shorts & Reels','Story / Episode'].map(v=><button className={format===v?'selected':''} onClick={()=>setFormat(v)} key={v}>{v}</button>)}</div></div>
              <div className="field"><label>VISUAL STYLE</label><select value={style} onChange={e=>setStyle(e.target.value)}><option>Cinematic realistic</option><option>3D animation</option><option>2D animation</option><option>Anime-inspired original</option><option>Photorealistic</option><option>Illustrated storybook</option><option>Documentary style</option></select></div>
              <div className="field"><label>LANGUAGE</label><select value={language} onChange={e=>setLanguage(e.target.value)}>{languages.map(v=><option key={v}>{v}</option>)}</select></div>
              <div className="field"><label>DURATION</label><select value={duration} onChange={e=>setDuration(e.target.value)}>{['15–30 seconds','30–60 seconds','1–3 minutes','3–5 minutes','5–10 minutes','10–20 minutes','Custom duration'].map(v=><option key={v}>{v}</option>)}</select></div>
            </div>
            <div className="field genre-field"><div className="label-line"><label>CHOOSE A GENRE</label><button className="text-action" onClick={()=>setShowAllGenres(!showAllGenres)}>{showAllGenres?'Show less':'View all genres'} ↗</button></div><div className="genre-list">{genreOptions.map(v=><button key={v} className={genre===v?'genre-selected':''} onClick={()=>setGenre(v)}>{v}</button>)}</div></div>
            <div className="field genre-field"><div className="label-line"><label>LANGUAGE OPTIONS</label><button className="text-action" onClick={()=>setShowAllLanguages(!showAllLanguages)}>{showAllLanguages?'Show less':'More languages'} ↗</button></div><div className="language-note">Choose the language for narration, dialogue and captions. Availability depends on connected voice and video providers.</div></div>
            <div className="field series-field"><label>STORY TYPE</label><div className="series-options"><button className={series==='Single video'?'series-selected':''} onClick={()=>setSeries('Single video')}><span>▶</span><b>Single video</b><small>One complete story</small></button><button className={series==='Multi-episode series'?'series-selected':''} onClick={()=>setSeries('Multi-episode series')}><span>▤</span><b>Drama series</b><small>Connected episodes</small></button></div>{series==='Multi-episode series'&&<div className="episode-count"><label>NUMBER OF EPISODES</label><select value={episodes} onChange={e=>setEpisodes(e.target.value)}>{['3','5','8','10','12','20'].map(n=><option key={n}>{n}</option>)}</select></div>}</div>
            {notice&&<div className={'notice '+notice.kind}><span>{notice.kind==='error'?'!':'✧'}</span>{notice.text}</div>}
            <button className="generate-btn" onClick={generate} disabled={busy}>{busy?<><span className="spinner"/> Checking generation service…</>:<>✦ &nbsp; Generate my video <span>→</span></>}</button>
            <div className="generate-footnote"><span>✧</span> No payment required during the first 30 days after launch.</div>
          </div>
          <aside className="preview-column">
            <div className="preview-card"><div className="preview-head"><span>YOUR CANVAS</span><span className="preview-live"><i/> PREVIEW</span></div><div className="preview-screen"><div className="preview-orb"/><div className="preview-play">▶</div><div className="preview-screen-copy"><small>YOUR NEXT STORY STARTS HERE</small><b>Make something<br/>unforgettable.</b><span>YOUR PROMPT → YOUR WORLD</span></div><div className="screen-corner">DS / 01</div></div><div className="preview-meta"><div><small>OUTPUT FORMAT</small><b>9:16 Vertical</b></div><div><small>CREATIVE MODE</small><b>{style}</b></div></div></div>
            <div className="included-card"><div className="included-title">THE WHOLE CREATIVE KIT <span>✦</span></div>{[['▧','Scene visuals','A visual world for your story'],['♫','Voice & sound','Narration, dialogue and music'],['Aa','Captions','Timed subtitles and titles'],['⇩','Ready to share','Downloadable video file']].map(x=><div className="included-row" key={x[1]}><span className="included-icon">{x[0]}</span><div><b>{x[1]}</b><small>{x[2]}</small></div><span className="check">✓</span></div>)}</div>
          </aside>
        </div>
      </section>

      <section className="features-section" id="features"><div className="eyebrow">MORE THAN A VIDEO MAKER</div><h2>One idea. A whole universe.</h2><p className="features-sub">Everything you need to turn a spark of imagination into a story worth sharing.</p><div className="feature-grid">{[['✦','AI story studio','Turn a simple prompt into a structured story and scene plan.'],['◈','Character continuity','Build recurring characters and keep their look consistent across episodes.'],['♫','Global voices','Create narration and dialogue in languages supported by our providers.'],['▤','Drama series','Develop connected episodes, returning characters and story arcs.'],['✎','Optional editor','Fine-tune scenes, captions, voices and pacing when you want.'],['↗','Publish smarter','Get titles, descriptions, hashtags and upload instructions.']].map(x=><div className="feature-card" key={x[1]}><span>{x[0]}</span><b>{x[1]}</b><p>{x[2]}</p></div>)}</div></section>

      <section className="launch-section" id="pricing"><div><div className="eyebrow">A LITTLE SOMETHING TO START</div><h2>One full month to create freely.</h2><p>Explore DreamScene AI during our launch month. No subscription payment required to get started.</p></div><div className="launch-timeline"><div><b>Days 1–7</b><span>Guest access</span><small>Try without signing up</small></div><div><b>Days 8–30</b><span>Free account</span><small>Sign in to keep creating</small></div><div><b>After launch month</b><span>Plans & usage limits</span><small>Plan details announced later</small></div></div></section>

      <section className="how-section" id="how"><div className="eyebrow">FROM THOUGHT TO SCREEN</div><h2>Three steps. Your story.</h2><div className="steps"><div><span>01</span><b>Describe</b><p>Share your idea, genre, language and visual style.</p></div><div><span>02</span><b>Create</b><p>DreamScene will assemble scenes, voices, captions and sound.</p></div><div><span>03</span><b>Share</b><p>Preview, optionally edit, download and publish your video.</p></div></div></section>
    </main>
    <footer><a className="brand" href="#"><span className="brand-mark">✦</span><span>DreamScene<span className="brand-ai"> AI</span></span></a><span>Made for the stories only you can imagine.</span><span>© {new Date().getFullYear()} DreamScene AI</span></footer>
  </div>;
}
