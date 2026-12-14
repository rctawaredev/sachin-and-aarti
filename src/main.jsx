import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowLeft, ArrowRight, CalendarDays, Check, Flower2, MapPin, Music2, Pause, Play, Sparkles, Volume2, VolumeX } from 'lucide-react';
import './styles.css';

const A = `${import.meta.env.BASE_URL}assets/`;
const photos = [
  { src: `${A}couple-wedding.png`, alt: 'सचिन आणि आरती यांचा लग्नवेषातील फोटो', position: 'center 38%' },
  { src: `${A}couple-portrait.png`, alt: 'सचिन आणि आरती एकत्र', position: 'center 42%' },
  { src: `${A}bride-portrait.png`, alt: 'वधू आरतीचा पोर्ट्रेट', position: 'center 30%' },
  { src: `${A}groom-portrait.png`, alt: 'वर सचिनचा पोर्ट्रेट', position: 'center 28%' },
];
const words = {
  mr: { open: 'आमंत्रण उघडा', blessing: 'श्री गजानन प्रसन्न', invite: 'सस्नेह निमंत्रण', intro: 'आमच्या दोन्ही परिवारांच्या आनंदाचा हा मंगल क्षण\nआपल्या शुभाशीर्वादांनी अधिक सुंदर व्हावा.\nआपण सहकुटुंब उपस्थित राहून वधू-वरांना आशीर्वाद द्यावेत,\nही आग्रहाची विनंती.', groom: 'वर • चि. सचिन', bride: 'वधू • चि. सौ. कां. आरती', groomFamily: 'सोळुंके परिवार', brideFamily: 'झिरपे परिवार', wedding: 'शुभमंगल', memories: 'आमच्या आठवणी', memoriesSub: 'एका सुंदर नव्या प्रवासाची सुरुवात…', film: 'आमचा खास क्षण', filmSub: 'या आनंदसोहळ्याची सुंदर झलक पाहा', venue: 'पद्मिनी मंगल कार्यालय', location: 'सोनपेठ, जि. परभणी', map: 'स्थळाचा नकाशा पहा', date: 'मंगळवार, २२ डिसेंबर २०२६', time: 'दुपारी १२:३२ वाजता', tithi: 'मिती मार्गशीर्ष शुद्ध १३, शके १९४८', haldi: 'हळदी शुभारंभ', haldiDate: 'सोमवार, २१ डिसेंबर २०२६ • सायंकाळी ७ वाजता', days: 'दिवस', hours: 'तास', minutes: 'मिनिटे', seconds: 'सेकंद', together: 'आपल्या प्रेमळ उपस्थितीची वाट पाहत आहोत', family: 'सचिन & आरती परिवार', navDate: 'मुहूर्त', navPhotos: 'आठवणी', navVideo: 'व्हिडिओ', toggle: 'English', hint: 'लग्नसोहळ्यापर्यंत', music: 'लग्नगीत', soundOn: 'आवाज सुरू करा', soundOff: 'आवाज बंद करा' },
  en: { open: 'Open the invitation', blessing: 'With the blessings of Lord Ganesha', invite: 'A heartfelt invitation', intro: 'With the blessings of our elders,\nour families invite you to celebrate with us.\nPlease join us and bless the couple\nas they begin their beautiful new journey.', groom: 'The Groom • Sachin', bride: 'The Bride • Aarti', groomFamily: 'The Solunke Family', brideFamily: 'The Jhirpe Family', wedding: 'Wedding Ceremony', memories: 'Our Memories', memoriesSub: 'The beginning of a beautiful new journey…', film: 'A Special Moment', filmSub: 'A little glimpse of our celebration', venue: 'Padmini Mangal Karyalaya', location: 'Sonpeth, District Parbhani', map: 'View venue map', date: 'Tuesday, 22 December 2026', time: '12:32 in the afternoon', tithi: 'Margashirsha Shukla Trayodashi, Shaka 1948', haldi: 'Haldi Ceremony', haldiDate: 'Monday, 21 December 2026 • 7:00 PM', days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds', together: 'We look forward to celebrating with you', family: 'Sachin & Aarti’s families', navDate: 'The Day', navPhotos: 'Memories', navVideo: 'Video', toggle: 'मराठी', hint: 'Until we celebrate', music: 'Wedding song', soundOn: 'Turn sound on', soundOff: 'Mute sound' }
};

function Petals({ burst }) {
  const reduce = useReducedMotion();
  const petals = useMemo(() => Array.from({ length: 20 }, (_, i) => ({ id: `${burst}-${i}`, left: `${(i * 37 + 8) % 100}%`, delay: (i % 9) * .12, duration: 5.2 + (i % 6) * .55, char: ['✿', '❀', '✧', '❋'][i % 4], drift: `${(i % 2 ? 1 : -1) * (18 + i % 5 * 13)}px` })), [burst]);
  if (reduce || burst === 0) return null;
  return <div className="petal-layer" aria-hidden="true"><AnimatePresence>{petals.map(p => <motion.i key={p.id} className="petal" style={{ left: p.left, '--drift': p.drift }} initial={{ y: -40, opacity: 0, rotate: 0 }} animate={{ y: '110vh', opacity: [0, .9, .8, 0], rotate: 480 }} transition={{ duration: p.duration, delay: p.delay, ease: 'linear' }}>{p.char}</motion.i>)}</AnimatePresence></div>;
}

function Countdown({ t }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  const left = Math.max(0, new Date('2026-12-22T12:32:00+05:30').getTime() - now);
  const values = [Math.floor(left / 86400000), Math.floor(left / 3600000) % 24, Math.floor(left / 60000) % 60, Math.floor(left / 1000) % 60];
  return <div className="countdown">{[t.days, t.hours, t.minutes, t.seconds].map((label, i) => <div className="count-unit" key={label}><b>{String(values[i]).padStart(2, '0')}</b><span>{label}</span></div>)}</div>;
}

function MemoriesSlideshow({ photos, slide, setSlide, move, lang, t }) {
  const touchStart = useRef(0);
  return <section className="memories-section" id="memories">
    <div className="memories-photo-stage" onTouchStart={e => { touchStart.current = e.changedTouches[0].screenX; }} onTouchEnd={e => { const dx = e.changedTouches[0].screenX - touchStart.current; if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1); }}>
      <AnimatePresence mode="sync"><motion.img key={photos[slide].src} className="memory-backdrop" src={photos[slide].src} alt={photos[slide].alt} style={{ objectPosition: photos[slide].position }} initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.1 }} /></AnimatePresence>
      <div className="memories-overlay" /><div className="memories-border" aria-hidden="true"><span>✦</span><span>✦</span><span>✦</span><span>✦</span></div>
      <div className="memory-sparkle" aria-hidden="true">✧　　　✦　　　✧</div>
    </div>
    <motion.div className="memories-card" key={lang + '-memories'} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <p className="memory-kicker">{lang === 'mr' ? 'आमच्या प्रेमकहाणीची झलक' : 'A little film of us'}</p><h2>{t.memories}</h2><p>{t.memoriesSub}</p>
      <div className="memory-controls"><button aria-label="Previous photo" onClick={() => move(-1)}><ArrowLeft size={18} /></button><div className="memory-dots">{photos.map((p, i) => <button key={p.src} className={i === slide ? 'active' : ''} aria-label={`Photo ${i + 1}`} aria-pressed={i === slide} onClick={() => setSlide(i)} />)}</div><button aria-label="Next photo" onClick={() => move(1)}><ArrowRight size={18} /></button></div>
      <small>{String(slide + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</small>
    </motion.div>
  </section>;
}

function App() {
  const [lang, setLang] = useState('mr');
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [slide, setSlide] = useState(0);
  const [burst, setBurst] = useState(0);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef(null);
  const t = words[lang];
  const reduce = useReducedMotion();

  useEffect(() => { document.documentElement.lang = lang; document.title = lang === 'mr' ? 'चि. सचिन & चि. सौ. का. आरती | शुभविवाह' : 'Sachin & Aarti | Wedding'; }, [lang]);
  useEffect(() => { if (reduce) return; const id = setInterval(() => setSlide(s => (s + 1) % photos.length), 6800); return () => clearInterval(id); }, [reduce]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) { audio.pause(); setPlaying(false); return; }
    try { await audio.play(); setPlaying(true); setAudioError(false); } catch { setAudioError(true); }
  };
  const open = async () => {
    setOpened(true); setBurst(n => n + 1);
    try { await audioRef.current?.play(); setPlaying(true); } catch { setAudioError(true); }
  };
  const move = (by) => setSlide(s => (s + by + photos.length) % photos.length);
  let touchStart = 0;

  return <div className="app-shell">
    <audio ref={audioRef} src={`${A}wedding-song.mp3`} preload="metadata" loop onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    <Petals burst={burst} />
    <AnimatePresence>
      {!opened && <motion.div className="opening-screen" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.035 }} transition={{ duration: .9 }}>
        <motion.div className="opening-mandala" animate={reduce ? {} : { rotate: 360 }} transition={{ duration: 100, repeat: Infinity, ease: 'linear' }} />
        <motion.div className="opening-content" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .15 }}>
          <span className="ganesha-mark">ॐ</span><p className="opening-blessing">{t.blessing}</p>
          <div className="opening-rule"><i /><Flower2 size={17} /><i /></div>
          <h1>सचिन <span>आणि</span> आरती</h1>
          <p className="opening-copy">{lang === 'mr' ? 'आमच्या शुभविवाहाचे मंगल निमंत्रण' : 'Warmly invite you to celebrate our wedding'}</p>
          <button className="gold-button" onClick={open}><Sparkles size={17} />{t.open}<ArrowRight size={17} /></button>
          <div className="open-date"><CalendarDays size={15} />{t.date}</div>
        </motion.div>
        <div className="edge-ornament edge-left">✧　✿　✧</div><div className="edge-ornament edge-right">✧　✿　✧</div>
      </motion.div>}
    </AnimatePresence>

    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <div className="top-controls">
      <button className="glass-button lang-button" onClick={() => setLang(lang === 'mr' ? 'en' : 'mr')}>🌐 {t.toggle}</button>
      <div className="music-control"><button className={`glass-button music-button ${playing ? 'is-playing' : ''}`} onClick={toggleMusic} aria-label={playing ? 'Pause wedding music' : 'Play wedding music'}>{playing ? <Pause size={17} /> : <Music2 size={18} />}</button><span>{audioError ? 'Tap to enable music' : playing ? t.music : ''}</span></div>
    </div>

    <main className="invitation">
      <div className="top-garland" aria-hidden="true"><span>✺</span><span>✺</span><span>✺</span><span>✺</span><span>✺</span></div>
      <section id="home" className="hero-section">
        <div className="hero-photo" style={{ backgroundImage: `url(${photos[0].src})` }} />
        <div className="hero-vignette" />
        <motion.div className="hero-message" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: opened ? .45 : .1 }}>
          <p className="eyebrow"><Sparkles size={14} />{t.blessing}<Sparkles size={14} /></p>
          <h2>चि. सचिन <span>आणि</span> चि. सौ. का. आरती</h2>
          <p className="hero-date">{t.date}</p>
          <a className="scroll-link" href="#invitation"><span>{lang === 'mr' ? 'आमंत्रण वाचा' : 'Read invitation'}</span><ArrowDown size={16} /></a>
        </motion.div>
        <div className="scroll-flower" aria-hidden="true">❋</div>
      </section>

      <section className="invite-section" id="invitation">
        <div className="section-heading"><span className="heading-ornament">❧</span><p>{t.blessing}</p><h2>{t.invite}</h2><div className="heading-rule"><i /><Flower2 size={19} /><i /></div></div>
        <p className="invite-poem">{t.intro.split('\n').map((line, i) => <React.Fragment key={i}>{line}<br /></React.Fragment>)}</p>
        <div className="families-grid">
          <motion.article className="family-card" whileHover={reduce ? {} : { y: -5 }} transition={{ duration: .25 }}>
            <span className="family-label">{t.groom}</span><div className="family-icon">वर</div><h3>{t.groomFamily}</h3><p>श्री नारायण महादेवराव सोळुंके<br />रा. धर्माळा, ता. केज, जि. बीड<br />यांचे कनिष्ठ चिरंजीव</p><p className="english-family">Shri Narayan Mahadeorao Solunke<br />Dharmala, Tal. Kaij, Dist. Beed<br />Youngest son</p>
          </motion.article>
          <div className="couple-seal"><span>❋</span><small>शुभ</small></div>
          <motion.article className="family-card bride-card" whileHover={reduce ? {} : { y: -5 }} transition={{ duration: .25 }}>
            <span className="family-label">{t.bride}</span><div className="family-icon">वधू</div><h3>{t.brideFamily}</h3><p>कै. उद्धव भागवतराव झिरपे<br />रा. वाणी संगम, ता. सोनपेठ, जि. परभणी<br />यांची कनिष्ठ कन्या</p><p className="english-family">Late Uddhav Bhagvatarav Jhirpe<br />Vani Sangam, Tal. Sonpeth, Dist. Parbhani<br />Youngest daughter</p>
          </motion.article>
        </div>
      </section>

      <section className="event-section" id="details">
        <div className="event-card">
          <div className="event-halo" />
          <div className="event-heading"><span>॥ {t.blessing} ॥</span><h2>{t.wedding}</h2><div className="heading-rule"><i /><Flower2 size={18} /><i /></div></div>
          <div className="date-emblem"><CalendarDays size={27} /><span>शुभविवाह</span></div>
          <p className="event-date">{t.date}</p><p className="event-tithi">{t.tithi}</p><p className="event-time">{t.time}</p>
          <div className="event-divider"><i /><span>✿</span><i /></div>
          <p className="venue-name">{t.venue}</p><p className="venue-place"><MapPin size={16} />{t.location}</p>
          <a className="map-button" href="https://maps.google.com/?q=Padmini+Mangal+Karyalaya+Sonpeth" target="_blank" rel="noreferrer"><MapPin size={16} />{t.map}<ArrowRight size={15} /></a>
          <div className="haldi-block"><p className="haldi-kicker"><Flower2 size={16} />{t.haldi}<Flower2 size={16} /></p><p>{t.haldiDate}</p><span>{t.venue} · {t.location}</span></div>
          <div className="countdown-title"><span>{t.hint}</span></div><Countdown t={t} />
        </div>
      </section>

      <MemoriesSlideshow photos={photos} slide={slide} setSlide={setSlide} move={move} lang={lang} t={t} />

      <section className="film-section" id="film">
        <div className="section-heading"><span className="heading-ornament">❧</span><p>{t.filmSub}</p><h2>{t.film}</h2><div className="heading-rule"><i /><Flower2 size={19} /><i /></div></div>
        <div className="film-stage"><div className="film-photo" style={{ backgroundImage: `url(${photos[0].src})` }} /><video controls playsInline preload="metadata" poster={photos[0].src} onPlay={() => { if (audioRef.current) { audioRef.current.pause(); setPlaying(false); } }}><source src={`${A}wedding-film.mp4`} type="video/mp4" />Your browser does not support the video element.</video><span className="film-corner corner-one">✧</span><span className="film-corner corner-two">✧</span></div>
        <p className="film-caption">{lang === 'mr' ? 'व्हिडिओ पाहताना संगीत सुरू असल्यास ते थांबवू शकता.' : 'The wedding song pauses automatically while your film plays.'}</p>
      </section>

      <footer className="footer-section"><span className="footer-flower">❋</span><p>{t.together}</p><strong>{t.family}</strong><div className="footer-rule"><i /><Flower2 size={17} /><i /></div><small>॥ मंगल परिणय ॥</small></footer>
    </main>

    <nav className="bottom-nav"><a href="#details"><CalendarDays size={16} /><span>{t.navDate}</span></a><a href="#memories"><Sparkles size={16} /><span>{t.navPhotos}</span></a><a href="#film"><Play size={16} /><span>{t.navVideo}</span></a></nav>
  </div>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
