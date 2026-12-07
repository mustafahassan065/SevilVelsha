import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  CONFIG: yahan sirf paths / links change karne hain                 */
/* ------------------------------------------------------------------ */
const BUNDLE_URL = "https://buy.stripe.com/REPLACE_WITH_49_BUNDLE_LINK"; // dono gold buttons isi par jayenge
const PREVIEW_URL = "https://www.sevilvelsha.com/voice-control-pdf"; // existing free preview
const CURRENCY = "USD"; // checkout ki currency se match karo (USD ya CAD)

const AUTHOR_IMG = "/images/herogirl.png"; // author photo
const AUDIO_SRC = "/audio/rina-before-after.mp3"; // finished 15-second clip

/*
  Hero ki bundle image (laptop + phone + book).
  Abhi neeche <BundleVisual /> SVG se bana hua hai.
  Agar aap apni cropped PNG use karna chahein to path yahan daal dein,
  e.g. "/images/pages/bundle.png". Khali ("") rakhenge to SVG dikhega.
*/
const BUNDLE_IMG = "";

// Offer 31 Dec 2026, 11:59 PM Pacific tak. Midnight PT = 1 Jan 2027, 08:00 UTC (PST)
const OFFER_END_UTC = Date.parse("2027-01-01T08:00:00Z");

// Transcript ko apni final audio ke mutabiq update karna
const TRANSCRIPT = [
  { who: "Before", text: "“Here’s what I recommend.”" },
  { who: "Rina feedback", text: "Short excerpt of Rina’s actual feedback goes here." },
  { who: "After", text: "“Here’s what I recommend.”" },
];

/* ------------------------------------------------------------------ */
/*  Shared design tokens (sample image se)                             */
/* ------------------------------------------------------------------ */
const serif = "font-['Georgia','Times_New_Roman',serif]";

// Gold gradient text (headings, price)
const goldText =
  "bg-gradient-to-b from-[#fbe9ae] via-[#e9bd55] to-[#b98a2e] bg-clip-text text-transparent [text-shadow:none]";

const goldBtn =
  "inline-flex items-center justify-center whitespace-nowrap rounded-md bg-gradient-to-b from-[#ecc566] to-[#c08f31] px-9 py-[16px] text-center text-[18px] font-bold text-[#1a1306] shadow-[0_8px_26px_rgba(214,163,56,0.28)] ring-1 ring-[#f3d98b]/40 transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#f3d98b]";

const outlineBtn =
  "inline-flex items-center justify-center whitespace-nowrap rounded-md border border-[#c9972f] bg-transparent px-9 py-[15px] text-center text-[18px] font-semibold text-[#f0d284] transition hover:bg-[#c9972f]/15 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#f3d98b]";

const bodyText = "text-[#cfc6b0]";

function Divider() {
  return <div className="mx-auto h-px w-full max-w-6xl bg-gradient-to-r from-transparent via-[#a67c2a] to-transparent" />;
}

function useOfferActive() {
  const [active, setActive] = useState(() => Date.now() < OFFER_END_UTC);
  useEffect(() => {
    const t = setInterval(() => setActive(Date.now() < OFFER_END_UTC), 30000);
    return () => clearInterval(t);
  }, []);
  return active;
}

function Deadline({ className = "" }) {
  return (
    <p className={`${serif} text-[15px] italic leading-relaxed text-[#bdb299] ${className}`}>
      Offer ends December 31, 2026, at 11:59 p.m. Pacific Time.
    </p>
  );
}

function Price({ center = false, large = false }) {
  return (
    <div className={`flex flex-wrap items-baseline gap-x-5 gap-y-2 ${center ? "justify-center" : ""}`}>
      <span className={`${serif} text-[17px] italic ${bodyText}`}>
        <span className="line-through decoration-[#c9972f] decoration-2">$98</span> purchased separately
      </span>
      <span className={`${serif} font-bold leading-none ${goldText} ${large ? "text-7xl sm:text-8xl" : "text-6xl sm:text-7xl"}`}>
        $49
        <span className="ml-2 align-baseline font-serif text-lg font-semibold tracking-wide text-[#d9a93f] [-webkit-text-fill-color:#d9a93f]">
          {CURRENCY}
        </span>
      </span>
      <span className="text-[17px] font-semibold text-[#f0d284]">year-end price</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Bundle visual: laptop + phone + gold book (pure SVG, responsive)   */
/* ------------------------------------------------------------------ */
function bars(count, x0, x1, cy, maxH, seed = 1) {
  const step = (x1 - x0) / (count - 1);
  return Array.from({ length: count }, (_, i) => {
    const env = Math.sin((Math.PI * i) / (count - 1));
    const wob = 0.35 + 0.65 * Math.abs(Math.sin(i * 1.7 * seed) * Math.cos(i * 0.55 + seed));
    const h = Math.max(2, maxH * env * wob);
    return { x: x0 + i * step, y1: cy - h / 2, y2: cy + h / 2 };
  });
}

function BundleVisual() {
  if (BUNDLE_IMG) {
    return (
      <img
        src={BUNDLE_IMG}
        alt="Voice Control book, video course and Rina Pro AI Voice Coach"
        className="mx-auto h-auto w-full max-w-[720px]"
        loading="eager"
        draggable="false"
      />
    );
  }

  const bookWave = bars(46, 506, 648, 190, 56, 1.3);
  const phoneWave = bars(22, 362, 442, 268, 40, 0.9);

  return (
    <svg
      viewBox="0 0 760 500"
      className="mx-auto h-auto w-full max-w-[720px]"
      role="img"
      aria-label="Voice Control book, video course on a laptop, and Rina Pro AI Voice Coach on a phone"
    >
      <defs>
        <linearGradient id="bvGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4d676" />
          <stop offset="0.5" stopColor="#dcae46" />
          <stop offset="1" stopColor="#a8761f" />
        </linearGradient>
        <linearGradient id="bvSpine" x1="0" x2="1">
          <stop offset="0" stopColor="#7d5513" />
          <stop offset="1" stopColor="#cf9d33" />
        </linearGradient>
        <linearGradient id="bvPages" x1="0" x2="1">
          <stop offset="0" stopColor="#efe4c8" />
          <stop offset="1" stopColor="#b3a280" />
        </linearGradient>
        <linearGradient id="bvScreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#21180a" />
          <stop offset="1" stopColor="#070605" />
        </linearGradient>
        <linearGradient id="bvMetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9c4ba" />
          <stop offset="1" stopColor="#6d695f" />
        </linearGradient>
        <radialGradient id="bvGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#d9a93f" stopOpacity="0.38" />
          <stop offset="1" stopColor="#d9a93f" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* floor glow */}
      <ellipse cx="380" cy="448" rx="370" ry="34" fill="url(#bvGlow)" />

      {/* ---------- Laptop ---------- */}
      <g>
        <rect x="30" y="170" width="330" height="215" rx="12" fill="#151310" stroke="#4a4234" strokeWidth="2" />
        <rect x="44" y="184" width="302" height="187" rx="3" fill="url(#bvScreen)" />
        <text x="195" y="248" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="27" fill="#e9bd55">
          Voice Control
        </text>
        <text x="195" y="274" textAnchor="middle" fontFamily="Georgia, serif" fontSize="11" letterSpacing="3.5" fill="#d9c48a">
          VIDEO COURSE
        </text>
        <circle cx="195" cy="312" r="19" fill="none" stroke="#e9bd55" strokeWidth="2" />
        <path d="M189 303 L205 312 L189 321 Z" fill="#e9bd55" />
        <path
          d="M52 345 C100 318 140 360 195 338 C250 316 290 352 340 326"
          fill="none"
          stroke="#d9a93f"
          strokeWidth="2"
          opacity="0.75"
        />
        <path d="M10 385 L380 385 L364 410 Q190 420 26 410 Z" fill="url(#bvMetal)" />
        <rect x="165" y="385" width="60" height="5" rx="2.5" fill="#55514a" />
      </g>

      {/* ---------- Phone ---------- */}
      <g>
        <rect x="338" y="118" width="128" height="316" rx="24" fill="#0c0b09" stroke="#c9972f" strokeWidth="2.5" />
        <rect x="381" y="130" width="42" height="9" rx="4.5" fill="#000" />
        <text x="402" y="192" textAnchor="middle" fontFamily="Georgia, serif" fontSize="17" fill="#e9bd55">
          Rina Pro
        </text>
        <text x="402" y="208" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="9.5" fill="#cdbb85">
          AI Voice Coach
        </text>
        {phoneWave.map((b, i) => (
          <line key={i} x1={b.x} x2={b.x} y1={b.y1} y2={b.y2} stroke="#e0b24a" strokeWidth="2" strokeLinecap="round" />
        ))}
        <circle cx="402" cy="348" r="21" fill="none" stroke="#e9bd55" strokeWidth="2" />
        <rect x="397" y="336" width="10" height="17" rx="5" fill="none" stroke="#e9bd55" strokeWidth="2" />
        <path d="M392 347 Q392 360 402 360 Q412 360 412 347 M402 360 V365" fill="none" stroke="#e9bd55" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* ---------- Book ---------- */}
      <g>
        {/* page edge */}
        <path d="M668 60 L694 52 L694 436 L668 444 Z" fill="url(#bvPages)" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
          <line key={n} x1="672" x2="693" y1={70 + n * 29} y2={64 + n * 29} stroke="#8d7f5f" strokeWidth="0.6" opacity="0.6" />
        ))}
        {/* spine */}
        <rect x="474" y="54" width="14" height="392" rx="2" fill="url(#bvSpine)" />
        {/* cover */}
        <rect x="488" y="48" width="180" height="396" rx="3" fill="url(#bvGold)" />
        <rect x="488" y="48" width="180" height="396" rx="3" fill="none" stroke="#f7e3a0" strokeWidth="1" opacity="0.5" />
        <text x="578" y="104" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="bold" fontSize="21" fill="#2a1c06">
          Sevil Velsha
        </text>
        <text x="578" y="124" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="9.5" fill="#3b2a0b">
          Voice Researcher &amp; Coach
        </text>
        {bookWave.map((b, i) => (
          <line key={i} x1={b.x} x2={b.x} y1={b.y1} y2={b.y2} stroke="#fbe9ae" strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
        ))}
        <text x="578" y="268" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="bold" fontSize="42" fill="#24180a">
          VOICE
        </text>
        <text x="578" y="310" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="bold" fontSize="31" fill="#24180a">
          CONTROL
        </text>
        <line x1="528" x2="628" y1="330" y2="330" stroke="#3b2a0b" strokeWidth="1.4" />
        <text x="578" y="378" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="13" fill="#2f2108">
          Speak with Confidence,
        </text>
        <text x="578" y="397" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="13" fill="#2f2108">
          Influence, and Authority
        </text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Audio demo: Before ▸ Play ◂ After (sample jaisa)                   */
/* ------------------------------------------------------------------ */
function fmt(s) {
  if (!isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

const BEFORE_BARS = Array.from({ length: 56 }, (_, i) => {
  const env = 0.35 + 0.65 * Math.sin((Math.PI * i) / 55);
  return Math.max(8, 100 * env * (0.2 + 0.8 * Math.abs(Math.sin(i * 2.3) * Math.cos(i * 0.8))));
});
const AFTER_BARS = Array.from({ length: 56 }, (_, i) => {
  const env = 0.3 + 0.7 * Math.sin((Math.PI * i) / 55);
  return Math.max(10, 100 * env * (0.45 + 0.55 * Math.abs(Math.sin(i * 1.35 + 0.6))));
});

function Wave({ data, progress, tone }) {
  const n = data.length;
  return (
    <div className="flex h-16 w-full items-center justify-between sm:h-20" aria-hidden="true">
      {data.map((h, i) => {
        const played = progress > i / n;
        const color =
          tone === "gold"
            ? played
              ? "bg-[#f3cd6a] shadow-[0_0_8px_rgba(243,205,106,0.7)]"
              : "bg-[#b98a2e]/70"
            : played
            ? "bg-[#d8d2c2]"
            : "bg-[#7d7869]";
        return <span key={i} className={`w-[2px] rounded-full transition-colors duration-150 sm:w-[3px] ${color}`} style={{ height: `${h}%` }} />;
      })}
    </div>
  );
}

function AudioDemo() {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const toggle = () => {
    const a = ref.current;
    if (!a) return;
    if (a.paused) a.play();
    else a.pause();
  };

  const p = duration ? time / duration : 0;
  const beforeP = Math.min(1, p * 2);
  const afterP = Math.max(0, p * 2 - 1);

  return (
    <div className="mx-auto max-w-6xl text-center">
      <h2 className={`${serif} pb-1 text-3xl font-bold leading-snug sm:text-5xl ${goldText}`}>
        Hear the difference in 15 seconds.
      </h2>
      <p className={`mx-auto mt-6 max-w-2xl text-[17px] leading-[1.85] sm:text-[18px] ${bodyText}`}>
        Hear the same sentence before and after feedback from Rina. Listen to how a change in pitch gives the
        recommendation a clearer finish.
      </p>

      <audio
        ref={ref}
        src={AUDIO_SRC}
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />

      {/* Before ▸ Play ◂ After */}
      <div className="mt-14 flex flex-col items-center gap-8 md:flex-row md:gap-6">
        <div className="order-2 flex w-full items-center gap-4 md:order-1 md:flex-1">
          <span className={`${serif} text-xl italic text-[#d8d2c2]`}>Before</span>
          <Wave data={BEFORE_BARS} progress={beforeP} tone="gray" />
        </div>

        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause audio demo" : "Play audio demo"}
          className="order-1 flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-[#d9a93f] bg-[#0a0807] text-[#f3cd6a] shadow-[0_0_28px_rgba(217,169,63,0.35)] transition hover:bg-[#d9a93f]/15 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#f3d98b] md:order-2"
        >
          {playing ? (
            <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        <div className="order-3 flex w-full items-center gap-4 md:flex-1">
          <Wave data={AFTER_BARS} progress={afterP} tone="gold" />
          <span className={`${serif} text-xl italic text-[#f0d284]`}>After</span>
        </div>
      </div>

      {/* Progress */}
      <div className="mx-auto mt-10 max-w-xl">
        <input
          type="range"
          min={0}
          max={duration || 0}
          step="0.01"
          value={time}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (ref.current) ref.current.currentTime = v;
            setTime(v);
          }}
          aria-label="Audio progress"
          className="h-2 w-full cursor-pointer accent-[#d9a93f]"
        />
        <div className="mt-3 flex justify-between text-sm tabular-nums text-[#bdb299]">
          <span>{fmt(time)}</span>
          <span>{fmt(duration)}</span>
        </div>
      </div>

      <p className={`${serif} mt-6 text-[15px] italic text-[#bdb299]`}>Just press play. No microphone needed.</p>

      <details className="mx-auto mt-8 max-w-2xl border-t border-[#a67c2a]/40 pt-6 text-left">
        <summary className="cursor-pointer text-center text-[15px] font-semibold text-[#f0d284]">Read the transcript</summary>
        <ul className="mt-6 space-y-4">
          {TRANSCRIPT.map((l) => (
            <li key={l.who} className={`text-[16px] leading-[1.8] ${bodyText}`}>
              <span className="mr-3 text-xs font-bold uppercase tracking-wider text-[#d9a93f]">{l.who}</span>
              {l.text}
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Sections                                                           */
/* ------------------------------------------------------------------ */
function Hero({ active }) {
  return (
    <section className="bg-[radial-gradient(ellipse_at_72%_40%,rgba(140,100,24,0.28),transparent_62%)] px-5 pb-20 pt-32 sm:px-8 sm:pb-24 lg:pb-28 lg:pt-44">
      <div className="mx-auto grid max-w-7xl items-center gap-x-12 gap-y-14 lg:grid-cols-[1fr_1.15fr]">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <p className="inline-block rounded-full border border-[#a67c2a]/60 bg-[#d9a93f]/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#e9bd55]">
            Year-End Offer · 50% Off
          </p>

          <h1 className={`${serif} mt-8 pb-1 text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-[60px] ${goldText}`}>
            Make your point with a voice people can follow.
          </h1>

          <p className={`${serif} mx-auto mt-8 max-w-xl text-[18px] italic leading-[1.85] lg:mx-0 ${bodyText}`}>
            Speak more clearly and confidently in meetings, interviews, and presentations. Learn how pitch, pacing,
            and pauses shape what people hear, then get feedback on your own delivery.
          </p>

          <p className={`mx-auto mt-6 max-w-xl text-[17px] leading-[1.85] lg:mx-0 ${bodyText}`}>
            <span className="font-bold text-[#f0d284]">What’s included: </span>
            The Voice Control book, the complete nine-lesson video course, and one month of Rina Pro AI Voice Coach.
          </p>

          <div className="mt-10">
            <Price />
          </div>

          {active ? (
            <div className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
              <a href={BUNDLE_URL} className={goldBtn}>
                Get the Year-End Bundle — $49
              </a>
              <a href={PREVIEW_URL} target="_blank" rel="noopener noreferrer" className={outlineBtn}>
                Free Book Preview
              </a>
            </div>
          ) : (
            <div className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
              <p className={`${serif} rounded-md border border-[#a67c2a]/60 bg-[#d9a93f]/10 px-8 py-4 text-center text-lg font-bold text-[#f0d284]`}>
                The year-end offer has ended.
              </p>
              <a href={PREVIEW_URL} target="_blank" rel="noopener noreferrer" className={outlineBtn}>
                Free Book Preview
              </a>
            </div>
          )}

          {active && <Deadline className="mt-5" />}
        </div>

        {/* Bundle visual */}
        <div className="flex items-center justify-center">
          <BundleVisual />
        </div>
      </div>
    </section>
  );
}

function AudioSection() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
      <AudioDemo />
    </section>
  );
}

const rows = [
  {
    item: "Voice Control book",
    desc: "70+ playable audio demonstrations and pitch diagrams. Hear how pitch, emphasis, and pauses change a line, and see where those changes happen.",
    price: "$29",
  },
  {
    item: "Complete nine-lesson video course",
    desc: "Watch all nine lessons at your own pace. Use what you learn in your next meeting, interview, or presentation.",
    price: "$50",
  },
  {
    item: "One month of Rina Pro AI Voice Coach",
    desc: "Record a short sample, get feedback on your pitch, pace, and pauses, then try the same line again.",
    price: "$19",
  },
];

function WhatYouGet() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className={`${serif} pb-1 text-center text-4xl font-bold sm:text-5xl ${goldText}`}>What you get</h2>

        <div className="mt-14 overflow-hidden rounded-xl border border-[#a67c2a]/50 bg-[#100d09] shadow-[0_18px_50px_rgba(0,0,0,0.6)]">
          <div className="hidden grid-cols-[1.1fr_2fr_auto] gap-10 border-b border-[#a67c2a]/40 bg-[#d9a93f]/10 px-10 py-5 text-xs font-bold uppercase tracking-[0.15em] text-[#e9bd55] md:grid">
            <span>Included</span>
            <span>What it gives the buyer</span>
            <span className="text-right">Separate price</span>
          </div>

          {rows.map((r) => (
            <div
              key={r.item}
              className="grid gap-4 border-b border-[#a67c2a]/30 px-7 py-10 sm:px-10 md:grid-cols-[1.1fr_2fr_auto] md:items-start md:gap-10"
            >
              <h3 className={`${serif} text-2xl font-bold leading-snug text-[#f0d284]`}>{r.item}</h3>
              <p className={`text-[17px] leading-[1.85] ${bodyText}`}>{r.desc}</p>
              <p className={`${serif} text-3xl font-bold text-[#f0d284] md:text-right`}>{r.price}</p>
            </div>
          ))}

          <div className="flex items-center justify-between gap-4 border-b border-[#a67c2a]/30 px-7 py-7 sm:px-10">
            <span className={`text-lg ${bodyText}`}>Purchased separately</span>
            <span className="text-2xl font-semibold text-[#bdb299] line-through decoration-[#c9972f] decoration-2">$98</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 bg-[#d9a93f]/10 px-7 py-9 sm:px-10">
            <div>
              <p className={`${serif} text-2xl font-bold text-[#f0d284]`}>Year-end bundle</p>
              <p className="mt-2 text-sm font-bold uppercase tracking-wider text-[#e9bd55]">Save $49</p>
            </div>
            <p className={`${serif} text-6xl font-bold leading-none ${goldText}`}>$49</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const useCases = [
  { icon: "M3 5h18v11H8l-5 4z", where: "In a meeting", text: "give your recommendation a clear finish and pause before you move on." },
  { icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5v5l3 2", where: "In an interview", text: "slow down on the detail you want the listener to remember." },
  { icon: "M4 4h16v11H4zM8 20h8M12 15v5", where: "In a presentation", text: "pause before the point you want people to take away." },
];

function UseIt() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className={`${serif} pb-1 text-center text-4xl font-bold sm:text-5xl ${goldText}`}>
          Use it the next time you speak
        </h2>

        <div className="mt-16 grid gap-14 md:grid-cols-3 md:gap-12">
          {useCases.map((u) => (
            <div key={u.where} className="flex flex-col items-center text-center">
              <span className="flex h-24 w-24 items-center justify-center rounded-full border border-[#a67c2a]/60 bg-[#d9a93f]/10 text-[#e9bd55] shadow-[0_0_30px_rgba(217,169,63,0.15)]">
                <svg viewBox="0 0 24 24" className="h-11 w-11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={u.icon} />
                </svg>
              </span>
              <p className={`mt-8 max-w-[320px] text-[18px] leading-[1.85] ${bodyText}`}>
                <span className={`${serif} font-bold text-[#f0d284]`}>{u.where}, </span>
                {u.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Author photo: bottom fade */
const fadeMask =
  "[mask-image:linear-gradient(to_bottom,#000_0%,#000_55%,rgba(0,0,0,0.7)_72%,rgba(0,0,0,0.3)_84%,rgba(0,0,0,0)_97%)] [-webkit-mask-image:linear-gradient(to_bottom,#000_0%,#000_55%,rgba(0,0,0,0.7)_72%,rgba(0,0,0,0.3)_84%,rgba(0,0,0,0)_97%)]";

function About() {
  return (
    <section className="overflow-hidden px-5 pt-20 sm:px-8 sm:pt-24 lg:pt-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1fr_1.1fr] md:gap-24">
        <img
          src={AUTHOR_IMG}
          alt="Sevil Velsha, English intonation researcher and author"
          className={`mx-auto block h-auto w-full max-w-md md:max-w-none ${fadeMask}`}
          loading="lazy"
          draggable="false"
        />
        <div className="pb-20 text-center md:pb-0 md:text-left">
          <h2 className={`${serif} pb-1 text-4xl font-bold sm:text-5xl ${goldText}`}>About Sevil Velsha</h2>
          <p className={`${serif} mt-8 text-[18px] italic leading-[1.95] sm:text-[19px] ${bodyText}`}>
            Sevil Velsha is an English intonation researcher and the author of{" "}
            <em className="text-[#f0d284]">Voice Control: Speak with Confidence, Influence, and Authority</em>. Her work
            examines how pitch, emphasis, and pauses shape what listeners hear. In Voice Control, she brings that
            research to life with pitch diagrams and playable audio demonstrations.
          </p>
        </div>
      </div>
    </section>
  );
}

function FinalCTA({ active }) {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className={`${serif} pb-1 text-4xl font-bold leading-[1.2] sm:text-5xl ${goldText}`}>
          Start with one sentence you want to deliver better.
        </h2>
        <p className={`mx-auto mt-8 max-w-lg text-[18px] leading-[1.85] ${bodyText}`}>
          Get the Voice Control book, all nine video lessons, and one month of Rina Pro.
        </p>

        <div className="mt-12">
          <Price center large />
        </div>

        {active ? (
          <>
            <div className="mt-12">
              <a href={BUNDLE_URL} className={`${goldBtn} w-full sm:w-auto sm:px-14 sm:text-xl`}>
                Get the Year-End Bundle — $49
              </a>
            </div>
            <Deadline className="mt-6" />
          </>
        ) : (
          <p className={`${serif} mt-12 text-2xl font-bold text-[#f0d284]`}>The year-end offer has ended.</p>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function YearEndBundlePage() {
  const active = useOfferActive();
  return (
    <main className="overflow-x-hidden bg-[#0a0807] font-sans text-[#cfc6b0] antialiased">
      <Hero active={active} />
      <Divider />
      <AudioSection />
      <Divider />
      <WhatYouGet />
      <Divider />
      <UseIt />
      <Divider />
      <About />
      <Divider />
      <FinalCTA active={active} />
    </main>
  );
}