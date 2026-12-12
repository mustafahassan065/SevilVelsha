import { useEffect, useRef, useState } from "react";
import YearEndNav from "./YearEndNav";
import YearEndFooter from "./YearEndFooter";


const BUNDLE_URL = "https://buy.stripe.com/test_cNi8wO0yH23n7HMbZ6gIo07"; 
const PREVIEW_URL = "https://www.sevilvelsha.com/voice-control-pdf"; 

const YANDEX_METRICA_ID = "114986947";
const CURRENCY = "USD"; 

const AUTHOR_IMG = "/images/herogirl.png"; // author photo

const BEFORE_AUDIO_SRC = "/audios/Before.mp3"; // "Before" wali audio
const AFTER_AUDIO_SRC = "/audios/After.mp3"; // "After" wali audio

const BUNDLE_IMG = "/images/pages/bundle3.png"; // hero: laptop + phone + book (3D)
const FINAL_IMG = "/images/pages/final-offer.jpg"; // last section: left side desk photo


const OFFER_END_UTC = Date.parse("2027-01-01T08:00:00Z");


const TRANSCRIPT = [
  { who: "Before", text: "“I have an idea to get back as on check.”" },
  { who: "Rina feedback", text: "Rina AI has brought calmness and composure to the voice." },
  { who: "After", text: "“I have an idea to get back as on check”" },
];


const serif = "font-['Georgia','Times_New_Roman',serif]";


const goldText =
  "bg-gradient-to-b from-[#fbe9ae] via-[#e9bd55] to-[#b98a2e] bg-clip-text text-transparent [text-shadow:none]";

const goldBtn =
  "inline-flex items-center justify-center whitespace-nowrap rounded-md bg-gradient-to-b from-[#ecc566] to-[#c08f31] px-9 py-[16px] text-center text-[18px] font-bold text-[#1a1306] shadow-[0_8px_26px_rgba(214,163,56,0.28)] ring-1 ring-[#f3d98b]/40 transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#f3d98b]";

const outlineBtn =
  "inline-flex items-center justify-center whitespace-nowrap rounded-md border border-[#c9972f] bg-transparent px-9 py-[15px] text-center text-[18px] font-semibold text-[#f0d284] transition hover:bg-[#c9972f]/15 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#f3d98b]";

const bodyText = "text-[#cfc6b0]";


const ymId = () => Number(YANDEX_METRICA_ID) || 0;

function useYandexMetrica() {
  useEffect(() => {
    const id = ymId();
    if (!id || typeof window === "undefined") return;
    window.__ymInited = window.__ymInited || {};
    if (window.__ymInited[id]) return; // StrictMode / dobara mount par double init nahi

    if (!window.ym) {
      window.ym =
        window.ym ||
        function () {
          (window.ym.a = window.ym.a || []).push(arguments);
        };
      window.ym.l = 1 * new Date();
      const exists = Array.from(document.scripts).some((x) => x.src === "https://mc.yandex.ru/metrika/tag.js");
      if (!exists) {
        const k = document.createElement("script");
        k.async = true;
        k.src = "https://mc.yandex.ru/metrika/tag.js";
        document.head.appendChild(k);
      }
    }

    window.ym(id, "init", {
      clickmap: true,
      trackLinks: true,
      accurateTrackBounce: true,
      webvisor: true,
    });
    window.__ymInited[id] = true;
  }, []);
}


const trackGoal = (goal, params) => {
  try {
    const id = ymId();
    if (id && window.ym) window.ym(id, "reachGoal", goal, params);
  } catch (e) {
    
  }
};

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


function BundleVisual() {
  
  const fade =
    "linear-gradient(to right, transparent 0%, #000 9%, #000 93%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 4%, #000 84%, transparent 100%)";
  return (
    <img
      src={BUNDLE_IMG}
      alt="Voice Control book, video course on a laptop, and Rina Pro AI Voice Coach on a phone"
      className="h-auto w-full max-w-[720px] lg:max-w-none lg:origin-top-right lg:scale-[1.06]"
      style={{
        WebkitMaskImage: fade,
        maskImage: fade,
        WebkitMaskComposite: "source-in",
        maskComposite: "intersect",
      }}
      loading="eager"
      draggable="false"
    />
  );
}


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
  const beforeRef = useRef(null);
  const afterRef = useRef(null);
  const chainRef = useRef(false); // center button: Before ke baad After khud chale
  const [active, setActive] = useState("before"); // slider kis track ka hai
  const [playing, setPlaying] = useState(false);
  const [times, setTimes] = useState({ before: 0, after: 0 });
  const [durations, setDurations] = useState({ before: 0, after: 0 });
  const [showTranscript, setShowTranscript] = useState(false);

  const refs = { before: beforeRef, after: afterRef };
  const other = (name) => (name === "before" ? "after" : "before");

  const setTime = (name, v) => setTimes((t) => ({ ...t, [name]: v }));
  const setDuration = (name, v) => setDurations((d) => ({ ...d, [name]: isFinite(v) ? v : 0 }));

  const stopOther = (name) => {
    const o = refs[other(name)].current;
    if (o) {
      o.pause();
      o.currentTime = 0;
    }
    setTime(other(name), 0);
  };

  const startTrack = (name, { chain = false, restart = false } = {}) => {
    const el = refs[name].current;
    if (!el) return;
    chainRef.current = chain;
    trackGoal("audio_play", { track: name });
    stopOther(name);
    if (restart || el.ended) el.currentTime = 0;
    setActive(name);
    const p = el.play();
    if (p && p.catch) p.catch(() => setPlaying(false)); // file na mile / autoplay block
  };

  // Before ya After block par click
  const toggleTrack = (name) => {
    const el = refs[name].current;
    if (!el) return;
    if (active === name && playing) {
      el.pause();
      return;
    }
    startTrack(name, { chain: false });
  };

  // Beech wala button: chal raha ho to pause, warna Before -> After
  const toggleMain = () => {
    const el = refs[active].current;
    if (playing) {
      if (el) el.pause();
      return;
    }
    if (el && el.currentTime > 0 && !el.ended) {
      startTrack(active, { chain: chainRef.current });
    } else {
      startTrack("before", { chain: true, restart: true });
    }
  };

  const handleEnded = (name) => {
    setPlaying(false);
    if (name === "before" && chainRef.current) {
      startTrack("after", { chain: false, restart: true });
    } else {
      chainRef.current = false;
    }
  };

  const trackProps = (name) => ({
    ref: refs[name],
    src: name === "before" ? BEFORE_AUDIO_SRC : AFTER_AUDIO_SRC,
    preload: "metadata",
    onLoadedMetadata: (e) => setDuration(name, e.currentTarget.duration),
    onTimeUpdate: (e) => setTime(name, e.currentTarget.currentTime),
    onPlay: () => {
      setActive(name);
      setPlaying(true);
    },
    onPause: () => {
      if (active === name) setPlaying(false);
    },
    onEnded: () => handleEnded(name),
  });

  const prog = (name) => (durations[name] ? times[name] / durations[name] : 0);
  const beforeOn = active === "before" && playing;
  const afterOn = active === "after" && playing;

  const blockBase =
    "group flex w-full items-center gap-4 rounded-xl border px-4 py-4 text-left transition focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#f3d98b]";

  return (
    <div className="mx-auto max-w-6xl text-center">
      <h2 className={`${serif} pb-1 text-3xl font-bold leading-snug sm:text-5xl ${goldText}`}>
        Hear the difference in 15 seconds.
      </h2>
      <p className={`mx-auto mt-6 max-w-2xl text-[17px] leading-[1.85] sm:text-[18px] ${bodyText}`}>
        Hear the same sentence before and after feedback from Rina. Listen to how a change in pitch gives the
        recommendation a clearer finish.
      </p>

      <audio {...trackProps("before")} />
      <audio {...trackProps("after")} />

      {/* Before ▸ Play ◂ After */}
      <div className="mt-14 flex flex-col items-center gap-8 md:flex-row md:gap-6">
        <button
          type="button"
          onClick={() => toggleTrack("before")}
          aria-label={beforeOn ? "Pause the Before audio" : "Play the Before audio"}
          aria-pressed={beforeOn}
          className={`${blockBase} order-2 md:order-1 md:flex-1 ${
            beforeOn
              ? "border-[#d8d2c2]/70 bg-[#d8d2c2]/10"
              : "border-transparent hover:border-[#a67c2a]/50 hover:bg-[#d9a93f]/5"
          }`}
        >
          <span className={`${serif} text-xl italic text-[#d8d2c2]`}>Before</span>
          <Wave data={BEFORE_BARS} progress={prog("before")} tone="gray" />
        </button>

        <button
          type="button"
          onClick={toggleMain}
          aria-label={playing ? "Pause audio demo" : "Play before and after demo"}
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

        <button
          type="button"
          onClick={() => toggleTrack("after")}
          aria-label={afterOn ? "Pause the After audio" : "Play the After audio"}
          aria-pressed={afterOn}
          className={`${blockBase} order-3 md:flex-1 ${
            afterOn
              ? "border-[#f3cd6a]/70 bg-[#d9a93f]/10"
              : "border-transparent hover:border-[#a67c2a]/50 hover:bg-[#d9a93f]/5"
          }`}
        >
          <Wave data={AFTER_BARS} progress={prog("after")} tone="gold" />
          <span className={`${serif} text-xl italic text-[#f0d284]`}>After</span>
        </button>
      </div>

      {/* Progress (jo track active hai uska) */}
      <div className="mx-auto mt-10 max-w-xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#d9a93f]">
          {active === "before" ? "Before" : "After"}
        </p>
        <input
          type="range"
          min={0}
          max={durations[active] || 0}
          step="0.01"
          value={times[active]}
          onChange={(e) => {
            const v = Number(e.target.value);
            const el = refs[active].current;
            if (el) el.currentTime = v;
            setTime(active, v);
          }}
          aria-label={`${active === "before" ? "Before" : "After"} audio progress`}
          className="h-2 w-full cursor-pointer accent-[#d9a93f]"
        />
        <div className="mt-3 flex justify-between text-sm tabular-nums text-[#bdb299]">
          <span>{fmt(times[active])}</span>
          <span>{fmt(durations[active])}</span>
        </div>
      </div>

      <p className={`${serif} mt-6 text-[15px] italic text-[#bdb299]`}>Just press play. No microphone needed.</p>

      {/* Transcript toggle */}
      <div className="mx-auto mt-8 max-w-2xl border-t border-[#a67c2a]/40 pt-6 text-left">
        <button
          type="button"
          onClick={() => setShowTranscript((v) => !v)}
          aria-expanded={showTranscript}
          aria-controls="audio-transcript"
          className="mx-auto flex items-center gap-2 text-[15px] font-semibold text-[#f0d284] transition hover:text-[#f3cd6a] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#f3d98b]"
        >
          {showTranscript ? "Hide the transcript" : "Read the transcript"}
          <svg
            viewBox="0 0 24 24"
            className={`h-4 w-4 transition-transform duration-200 ${showTranscript ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>

        {showTranscript && (
          <ul id="audio-transcript" className="mt-6 space-y-4">
            {TRANSCRIPT.map((l) => (
              <li key={l.who} className={`text-[16px] leading-[1.8] ${bodyText}`}>
                <span className="mr-3 text-xs font-bold uppercase tracking-wider text-[#d9a93f]">{l.who}</span>
                {l.text}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Sections                                                           */
/* ------------------------------------------------------------------ */
function Hero({ active }) {
  return (
    <section className="bg-[radial-gradient(ellipse_at_72%_40%,rgba(140,100,24,0.28),transparent_62%)] px-4 pb-24 pt-16 sm:px-8 sm:pb-32 sm:pt-20 lg:pb-40 lg:pt-[76px]">
      {/* Desktop: text 40% / image 60%.  Mobile: headline -> image -> details -> price -> buttons */}
      <div className="mx-auto grid max-w-[1500px] gap-x-10 gap-y-10 lg:grid-cols-[2fr_3fr] lg:items-start lg:gap-y-0">
        {/* 1) Badge + headline */}
        <div className="relative z-10 text-center lg:col-start-1 lg:row-start-1 lg:text-left">
          <p className="inline-block rounded-full border border-[#a67c2a]/60 bg-[#d9a93f]/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#e9bd55]">
            Year-End Offer · 50% Off
          </p>

          <h1 className={`${serif} mt-8 pb-1 text-[29px] font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[48px] ${goldText}`}>
            Make your point with a voice people can follow.
          </h1>
        </div>

        {/* 2) Bundle visual: desktop par right (60%), book ka top headline ki pehli line ke barabar */}
        <div className="flex justify-center lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:-mt-[7%] lg:justify-end lg:pt-0">
          <BundleVisual />
        </div>

        {/* 3) Details, price, buttons */}
        <div className="relative z-10 text-center lg:col-start-1 lg:row-start-2 lg:mt-8 lg:text-left">
          <p className={`${serif} mx-auto max-w-xl text-[18px] italic leading-[1.85] lg:mx-0 ${bodyText}`}>
            Speak more clearly and confidently in meetings, interviews, and presentations, with feedback on your own
            delivery.
          </p>

          <p className={`mx-auto mt-6 max-w-xl text-[17px] leading-[1.85] lg:mx-0 ${bodyText}`}>
            <span className="font-bold text-[#f0d284]">What’s included: </span>
            The Voice Control book, the complete nine-lesson video course, and one month of Rina Pro AI Voice Coach.
          </p>

          <div className="mt-12 lg:mt-6">
            <Price />
          </div>

          {active ? (
            <div className="mt-14 flex flex-col items-stretch gap-7 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-8 lg:mt-7 lg:max-w-[440px] lg:flex-col lg:items-stretch lg:gap-4">
              <a href={BUNDLE_URL} onClick={() => trackGoal("bundle_buy_click", { place: "hero" })} className={goldBtn}>
                Get the Year-End Bundle — $49
              </a>
              <a href={PREVIEW_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackGoal("book_preview_click")} className={outlineBtn}>
                Free Book Preview
              </a>
            </div>
          ) : (
            <div className="mt-14 flex flex-col items-stretch gap-7 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-8 lg:mt-7 lg:max-w-[440px] lg:flex-col lg:items-stretch lg:gap-4">
              <p className={`${serif} rounded-md border border-[#a67c2a]/60 bg-[#d9a93f]/10 px-8 py-4 text-center text-lg font-bold text-[#f0d284]`}>
                The year-end offer has ended.
              </p>
              <a href={PREVIEW_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackGoal("book_preview_click")} className={outlineBtn}>
                Free Book Preview
              </a>
            </div>
          )}

          {active && <Deadline className="mt-8 lg:mt-5" />}
        </div>
      </div>
    </section>
  );
}

function AudioSection() {
  return (
    <section className="px-5 py-24 sm:px-8 sm:py-32 lg:py-40">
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
    <section className="px-5 py-24 sm:px-8 sm:py-32 lg:py-40">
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


const USEIT_CSS = `
/* Cards: quick staggered fade + slight rise (har card apne scroll par chalta hai) */
.ue-card{opacity:0;transform:translateY(18px)}
.ue-card.ue-in{animation:ue-reveal .6s cubic-bezier(.2,.7,.2,1) both;animation-delay:var(--d)}
@keyframes ue-reveal{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}

/* Meeting: pitch line draw hoti hai, end par dot gently neeche girta hai aur wahin ruka rehta hai */
.ue-pitch{stroke-dasharray:1;stroke-dashoffset:0}
.ue-in .ue-pitch{animation:ue-draw 1.1s cubic-bezier(.4,.1,.25,1) both;animation-delay:calc(var(--d) + .45s)}
@keyframes ue-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.ue-pitchdot{transform-box:fill-box;transform-origin:center;filter:drop-shadow(0 0 4px #f3cd6a)}
.ue-in .ue-pitchdot{animation:ue-drop .7s ease-out both;animation-delay:calc(var(--d) + 1.35s)}
@keyframes ue-drop{0%{opacity:0;transform:translateY(-5px) scale(.3)}60%{opacity:1;transform:translateY(1.5px) scale(1.5)}100%{opacity:1;transform:none}}

/* Interview: haath tez shuru hota hai, phir saaf slow hota hai; "slow down" halka sa roshan */
.ue-in .ue-hand{animation:ue-hand 2.6s cubic-bezier(.08,.6,.2,1) both;animation-delay:calc(var(--d) + .45s)}
@keyframes ue-hand{from{transform:rotate(60deg)}to{transform:rotate(450deg)}}
.ue-in .ue-slow{animation:ue-glow 1.4s ease-in-out both;animation-delay:calc(var(--d) + 1.5s)}
@keyframes ue-glow{from{opacity:.18;color:#8f866f;text-shadow:none}to{opacity:1;color:#f3cd6a;text-shadow:0 0 10px rgba(243,205,106,.7)}}
.ue-in .ue-hl{animation:ue-hl 2.2s cubic-bezier(.2,.7,.3,1) both;animation-delay:calc(var(--d) + .8s)}
@keyframes ue-hl{from{background-size:0% 2px}to{background-size:100% 2px}}

/* Presentation: dot screen par chalta hai, ek beat ruk kar main point roshan karta hai */
.ue-dot{opacity:0}
.ue-in .ue-dot{animation:ue-dot 2.3s ease-in-out both;animation-delay:calc(var(--d) + .45s)}
@keyframes ue-dot{0%{transform:translateX(0);opacity:0}8%{opacity:1}38%{transform:translateX(42px);opacity:1}72%{transform:translateX(42px);opacity:1}90%{transform:translateX(42px);opacity:0}100%{transform:translateX(42px);opacity:0}}
.ue-main{filter:drop-shadow(0 0 5px #f3cd6a)}
.ue-in .ue-main{animation:ue-light .7s ease-out both;animation-delay:calc(var(--d) + 2.05s)}
@keyframes ue-light{from{opacity:.18;filter:none}to{opacity:1;filter:drop-shadow(0 0 5px #f3cd6a)}}
.ue-in .ue-late{animation:ue-fade .7s ease-out both;animation-delay:calc(var(--d) + 2.05s)}
@keyframes ue-fade{from{opacity:0}to{opacity:1}}

@media (prefers-reduced-motion: reduce){
  .ue-card{opacity:1!important;transform:none!important}
  .ue-card,.ue-card *{animation:none!important}
}
`;

function useInViewOnce(threshold = 0.2) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

const iconProps = {
  viewBox: "0 0 100 100",
  className: "h-14 w-14",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

function MeetingIcon() {
  return (
    <svg {...iconProps}>
      <path d="M18 24H82a8 8 0 0 1 8 8V62a8 8 0 0 1-8 8H46L32 84V70H18a8 8 0 0 1-8-8V32a8 8 0 0 1 8-8Z" />
      <path
        className="ue-pitch"
        pathLength="1"
        d="M22 40C30 36 38 35 46 38C54 41 60 42 66 49C71 54 75 57 78 58"
        stroke="#f3cd6a"
        strokeWidth="3.2"
      />
      <circle className="ue-pitchdot" cx="78" cy="58" r="3.6" fill="#f3cd6a" stroke="none" />
    </svg>
  );
}

function InterviewIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="50" cy="50" r="36" />
      <path d="M50 18v6M50 76v6M18 50h6M76 50h6" strokeWidth="2" />
      <g className="ue-hand" style={{ transformOrigin: "50px 50px", transform: "rotate(60deg)" }}>
        <line x1="50" y1="50" x2="50" y2="26" stroke="#f3cd6a" strokeWidth="3.4" />
      </g>
      <line x1="50" y1="50" x2="50" y2="36" strokeWidth="3" opacity="0.55" transform="rotate(200 50 50)" />
      <circle cx="50" cy="50" r="3.4" fill="#f3cd6a" stroke="none" />
    </svg>
  );
}

function PresentationIcon() {
  return (
    <svg {...iconProps}>
      <rect x="12" y="18" width="76" height="52" rx="4" />
      <path d="M50 70v10M36 82h28" />
      <path d="M22 30h22" opacity="0.5" strokeWidth="2.2" />
      <path d="M22 38h14" opacity="0.35" strokeWidth="2.2" />
      <rect className="ue-main" x="54" y="48" width="24" height="12" rx="2.5" fill="#f3cd6a" stroke="none" />
      <circle className="ue-dot" cx="24" cy="54" r="3.8" fill="#f3cd6a" stroke="none" />
    </svg>
  );
}

const USE_CASES = [
  {
    key: "meeting",
    where: "In a meeting",
    Icon: MeetingIcon,
    quote: (
      <>
        “I recommend option two. <span className="text-[#f3cd6a]">↘</span>”
      </>
    ),
    teach: "A gold pitch line falls on two, showing where to lower the pitch.",
  },
  {
    key: "interview",
    where: "In an interview",
    Icon: InterviewIcon,
    caption: "slow down",
    quote: (
      <>
        “We cut turnaround time by{" "}
        <span
          className="ue-hl bg-gradient-to-r from-[#f3cd6a] to-[#f3cd6a] bg-[length:100%_2px] bg-bottom bg-no-repeat pb-0.5"
        >
          three days
        </span>
        .”
      </>
    ),
    teach: "The highlight moves more slowly across three days, showing which detail to give more time.",
  },
  {
    key: "presentation",
    where: "In a presentation",
    Icon: PresentationIcon,
    quote: (
      <>
        “Here’s what changed.{" "}
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#d9a93f]">[pause]</span>{" "}
        <span className="ue-late">We doubled our capacity.</span>”
      </>
    ),
    teach: "The reveal pauses for one beat before the main point appears, so visitors experience the timing.",
  },
];

function UseCard({ u, i }) {
  const [ref, seen] = useInViewOnce(0.25);
  return (
    <article
      ref={ref}
      className={`ue-card flex flex-col items-center rounded-xl border border-[#a67c2a]/50 bg-[#100d09] px-7 pb-10 pt-10 text-center shadow-[0_18px_50px_rgba(0,0,0,0.6)] ${seen ? "ue-in" : ""}`}
      style={{ "--d": `${i * 0.18}s` }}
    >
      <span className="relative mb-10 flex h-24 w-24 items-center justify-center rounded-full border border-[#a67c2a]/60 bg-[#d9a93f]/10 text-[#e9bd55] shadow-[0_0_30px_rgba(217,169,63,0.15)]">
        <u.Icon />
        {u.caption && (
          <span className="ue-slow absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.22em] text-[#f3cd6a]">
            {u.caption}
          </span>
        )}
      </span>

      <h3 className={`${serif} text-2xl font-bold text-[#f0d284]`}>{u.where}</h3>

      <p className={`${serif} mt-6 rounded-lg border border-[#a67c2a]/30 bg-[#d9a93f]/5 px-5 py-4 text-[19px] italic leading-[1.7] text-[#efe3b8]`}>
        {u.quote}
      </p>

      <p className={`mt-6 max-w-[320px] text-[17px] leading-[1.85] ${bodyText}`}>{u.teach}</p>
    </article>
  );
}

function UseIt() {
  return (
    <section className="px-5 py-24 sm:px-8 sm:py-32 lg:py-40">
      <style>{USEIT_CSS}</style>
      <div className="mx-auto max-w-6xl">
        <h2 className={`${serif} pb-1 text-center text-4xl font-bold sm:text-5xl ${goldText}`}>
          Use it the next time you speak
        </h2>

        <div className="mt-16 grid gap-8 md:grid-cols-3 md:gap-10">
          {USE_CASES.map((u, i) => (
            <UseCard key={u.key} u={u} i={i} />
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
    <section className="overflow-hidden px-5 pb-[76px] pt-28 sm:px-8 sm:pt-36 lg:pt-48">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[1fr_1.1fr] md:gap-24">
        {/* Photo: ~1cm lamba (scaleY, top se) + neeche ~2cm khali jagah (section pb-[76px]) */}
        <div className="pb-[38px]">
          <img
            src={AUTHOR_IMG}
            alt="Sevil Velsha, English intonation researcher and author"
            className={`mx-auto block h-auto w-full max-w-md origin-top scale-y-[1.06] md:max-w-none ${fadeMask}`}
            loading="lazy"
            draggable="false"
          />
        </div>
        <div className="pb-8 text-center md:pb-0 md:text-left">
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

/* ------------------------------------------------------------------ */
/*  Final offer image + animated laptop waveform                       */
/* ------------------------------------------------------------------ */
/*
  Waveform ki position desktop screenshot se li gayi hai (image ke "cover" crop ke hisaab se
  khud adjust hoti hai). Agar overlay thoda hila hua lage to sirf yeh numbers badlo:
    cx, cy : waveform ka center (px, reference box ke andar)
    w, h   : waveform ki chaurai / unchai
    rot    : tilt (degrees)
  WAVE_DEBUG = true karo to laal outline dikhegi.
*/
const WAVE_DEBUG = false;
const WAVE_REF = { boxW: 1110, boxH: 1300, cx: 366, cy: 160, w: 182, h: 66, rot: -10 };

const WAVE_N = 44;
const WAVE_BARS = Array.from({ length: WAVE_N }, (_, i) => {
  const t = i / (WAVE_N - 1);
  const env = 0.2 + 0.8 * Math.pow(Math.sin(Math.PI * t), 1.15);
  const rest = Math.max(0.1, Math.min(1, env * (0.45 + 0.55 * Math.abs(Math.sin(i * 1.7 + 0.4)))));
  return {
    rest,
    a: (0.35 + 1.05 * Math.abs(Math.sin(i * 2.1))).toFixed(2),
    b: (0.3 + 0.95 * Math.abs(Math.cos(i * 1.3 + 1))).toFixed(2),
    c: (0.4 + 0.85 * Math.abs(Math.sin(i * 3.1 + 2))).toFixed(2),
    delay: ((i % 7) * 0.014).toFixed(3),
  };
});

const WAVE_CSS = `
.wf{opacity:0;transition:opacity .2s ease-out}
.wf.wf-on{opacity:1}
.wf-bar{transform-origin:50% 50%}
.wf-on .wf-bar{animation:wf-speak 1.4s ease-in-out both;animation-delay:var(--wd)}
@keyframes wf-speak{
  0%{transform:scaleY(.12)}
  18%{transform:scaleY(var(--a))}
  38%{transform:scaleY(var(--b))}
  58%{transform:scaleY(var(--c))}
  78%{transform:scaleY(var(--b))}
  100%{transform:scaleY(1)}
}
`;

function FinalImage() {
  const boxRef = useRef(null);
  const imgRef = useRef(null);
  const [nat, setNat] = useState(null);
  const [box, setBox] = useState(null);
  const [play, setPlay] = useState(false);

  // image ka asli size
  useEffect(() => {
    const im = imgRef.current;
    if (im && im.complete && im.naturalWidth) setNat({ w: im.naturalWidth, h: im.naturalHeight });
  }, []);

  // box ka size (resize par bhi)
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // sirf ek baar, jab final offer nazar aaye (reduced-motion par nahi)
  useEffect(() => {
    const el = boxRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // object-cover + object-left ka hisaab: reference box se image ke andar, phir maujooda box par
  let rect = null;
  if (nat && box && box.w && box.h) {
    const R = WAVE_REF;
    const refScale = Math.max(R.boxW / nat.w, R.boxH / nat.h);
    const refOffY = (R.boxH - nat.h * refScale) / 2;
    const nx = R.cx / refScale;
    const ny = (R.cy - refOffY) / refScale;
    const s = Math.max(box.w / nat.w, box.h / nat.h);
    const offY = (box.h - nat.h * s) / 2;
    rect = { cx: nx * s, cy: ny * s + offY, w: (R.w / refScale) * s, h: (R.h / refScale) * s };
  }

  return (
    <div ref={boxRef} className="relative md:min-h-[640px]">
      <style>{WAVE_CSS}</style>
      <img
        ref={imgRef}
        src={FINAL_IMG}
        alt="Voice Control book, video lesson on a laptop and Rina Pro on a phone, with a notebook reading I speak with clarity and confidence"
        className="block h-auto w-full object-cover [mask-image:linear-gradient(to_bottom,#000_70%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,#000_70%,transparent_100%)] md:absolute md:inset-0 md:h-full md:object-left md:[mask-image:linear-gradient(to_right,#000_72%,transparent_100%)] md:[-webkit-mask-image:linear-gradient(to_right,#000_72%,transparent_100%)]"
        loading="lazy"
        draggable="false"
        onLoad={(e) => setNat({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
      />

      {rect && (
        <div
          aria-hidden="true"
          className={`wf pointer-events-none absolute z-10 ${play ? "wf-on" : ""}`}
          style={{
            left: rect.cx - rect.w / 2,
            top: rect.cy - rect.h / 2,
            width: rect.w,
            height: rect.h,
            transform: `rotate(${WAVE_REF.rot}deg)`,
            outline: WAVE_DEBUG ? "1px solid red" : "none",
          }}
        >
          {/* purani static waveform ko dhakne ke liye halka dark patch */}
          <div
            className="absolute"
            style={{
              inset: "-24% -12%",
              background: "radial-gradient(ellipse at center, rgba(12,9,7,0.94) 0%, rgba(12,9,7,0.9) 55%, rgba(12,9,7,0) 100%)",
            }}
          />
          <div className="absolute inset-0 flex items-center justify-between">
            {WAVE_BARS.map((b, i) => (
              <span
                key={i}
                className="wf-bar block rounded-full"
                style={{
                  width: `${(100 / WAVE_N) * 0.5}%`,
                  height: `${b.rest * 100}%`,
                  background: "linear-gradient(to bottom,#fbe9ae,#e9bd55 55%,#b98a2e)",
                  boxShadow: "0 0 6px rgba(243,205,106,0.55)",
                  "--a": b.a,
                  "--b": b.b,
                  "--c": b.c,
                  "--wd": `${b.delay}s`,
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function FinalCTA({ active }) {
  return (
    <section className="overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1400px] md:grid-cols-[1.05fr_1fr]">
        {/* Left: desk photo (fades into the black) + animated laptop waveform */}
        <FinalImage />

        {/* Right: copy */}
        <div className="flex flex-col justify-center px-5 pb-24 text-center sm:px-8 md:py-32 md:pl-4 md:pr-12 lg:pr-20">
          <h2 className={`${serif} pb-1 text-4xl font-bold leading-[1.2] sm:text-5xl ${goldText}`}>
            Start with one sentence you want to deliver better.
          </h2>
          <p className={`${serif} mx-auto mt-8 max-w-lg text-[19px] leading-[1.85] ${bodyText}`}>
            Get the Voice Control book, all nine video lessons, and one month of Rina Pro.
          </p>

          <div className="mt-12">
            <Price center large />
          </div>

          {active ? (
            <>
              <div className="mt-12">
                <a href={BUNDLE_URL} onClick={() => trackGoal("bundle_buy_click", { place: "final" })} className={`${goldBtn} w-full sm:w-auto sm:px-14 sm:text-xl`}>
                  Get the Year-End Bundle — $49
                </a>
              </div>
              <Deadline className="mt-6" />
            </>
          ) : (
            <p className={`${serif} mt-12 text-2xl font-bold text-[#f0d284]`}>The year-end offer has ended.</p>
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function YearEndBundlePage() {
  const active = useOfferActive();
  useYandexMetrica();
  return (
    <div className="overflow-x-hidden bg-[#0a0807]">
      <YearEndNav />
      <main className="font-sans text-[#cfc6b0] antialiased">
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
      <YearEndFooter />
    </div>
  );
}