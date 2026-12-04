import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  CONFIG: yahan sirf paths / links change karne hain                 */
/* ------------------------------------------------------------------ */
const BUNDLE_URL = "https://buy.stripe.com/REPLACE_WITH_49_BUNDLE_LINK"; // dono gold buttons isi par jayenge
const PREVIEW_URL = "https://www.sevilvelsha.com/voice-control-pdf"; // existing free preview
const CURRENCY = "USD"; // checkout ki currency se match karo (USD ya CAD)

const BOOK_IMG = "/images/voice-control-book.png"; // book cover
const RINA_IMG = "/images/rina-screenshot.png"; // real Rina screenshot
const AUTHOR_IMG = "/images/sevil-velsha.png"; // author photo
const AUDIO_SRC = "/audio/rina-before-after.mp3"; // finished 15-second clip

// Offer 31 Dec 2026, 11:59 PM Pacific tak. Midnight PT = 1 Jan 2027, 08:00 UTC (PST)
const OFFER_END_UTC = Date.parse("2027-01-01T08:00:00Z");

// Transcript ko apni final audio ke mutabiq update karna
const TRANSCRIPT = [
  { who: "Before", text: "“Here’s what I recommend.”" },
  { who: "Rina feedback", text: "Short excerpt of Rina’s actual feedback goes here." },
  { who: "After", text: "“Here’s what I recommend.”" },
];

/* ------------------------------------------------------------------ */
/*  Shared bits                                                        */
/* ------------------------------------------------------------------ */
const serif = "font-['Georgia','Times_New_Roman',serif]";

const goldBtn =
  "inline-flex items-center justify-center rounded-full bg-gradient-to-b from-[#e6b54e] to-[#c99a3a] px-10 py-4 text-center text-lg font-bold text-[#1c1608] shadow-[0_8px_22px_rgba(168,128,44,0.45)] transition hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#133d41]";

const outlineBtn =
  "inline-flex items-center justify-center rounded-full border-2 border-[#1a1a1a] bg-transparent px-10 py-4 text-center text-lg font-semibold text-[#1a1a1a] transition hover:bg-[#1a1a1a] hover:text-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#133d41]";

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
    <p className={`text-sm italic leading-relaxed text-[#4b4a42] ${className}`}>
      Offer ends December 31, 2026, at 11:59 p.m. Pacific Time.
    </p>
  );
}

function Price({ center = false, large = false }) {
  return (
    <div className={`flex flex-wrap items-baseline gap-x-4 gap-y-1 ${center ? "justify-center" : ""}`}>
      <span className="text-base text-[#4b4a42]">
        <span className="text-[#4b4a42] line-through decoration-[#b08d57] decoration-2">$98</span>{" "}
        purchased separately
      </span>
      <span className={`${serif} font-extrabold leading-none text-[#133d41] ${large ? "text-6xl" : "text-5xl"}`}>
        $49
        <span className="ml-2 align-middle font-sans text-sm font-semibold tracking-wide text-[#a8802c]">
          {CURRENCY}
        </span>
      </span>
      <span className="text-base font-semibold text-[#133d41]">year-end price</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Audio demo                                                         */
/* ------------------------------------------------------------------ */
function fmt(s) {
  if (!isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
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

  return (
    <div className="mt-10 rounded-2xl border border-[#ebe0c8] bg-[#fcf8f0] p-6 shadow-[0_8px_22px_rgba(120,90,30,0.1)] sm:p-8">
      <h2 className={`${serif} text-2xl font-bold leading-snug text-[#133d41]`}>
        Hear the difference in 15 seconds.
      </h2>
      <p className="mt-3 text-[15.5px] leading-relaxed text-[#4b4a42]">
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

      <div className="mt-6 flex items-center gap-4">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause audio demo" : "Play audio demo"}
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#e6b54e] to-[#c99a3a] text-[#1c1608] shadow-[0_6px_16px_rgba(168,128,44,0.45)] transition hover:brightness-105 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#133d41]"
        >
          {playing ? (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        <div className="flex-1">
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
            className="h-2 w-full cursor-pointer accent-[#b08d57]"
          />
          <div className="mt-1 flex justify-between text-xs tabular-nums text-[#4b4a42]">
            <span>{fmt(time)}</span>
            <span>{fmt(duration)}</span>
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm italic text-[#4b4a42]">Just press play. No microphone needed.</p>

      <details className="mt-5 border-t border-[#ebe0c8] pt-4">
        <summary className="cursor-pointer text-sm font-semibold text-[#133d41]">Read the transcript</summary>
        <ul className="mt-4 space-y-3">
          {TRANSCRIPT.map((l) => (
            <li key={l.who} className="text-[15px] leading-relaxed text-[#4b4a42]">
              <span className="mr-2 text-xs font-bold uppercase tracking-wider text-[#a8802c]">{l.who}</span>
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
    <section className="bg-[#f6efe6] px-5 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        {/* Copy: mobile par pehle aata hai (offer, price, buttons, deadline), images baad mein */}
        <div className="text-center lg:text-left">
          <p className="inline-block rounded-full bg-[#f3e4c4] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#a8802c]">
            Year-End Offer · 50% Off
          </p>

          <h1 className={`${serif} mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-[#1a1a1a] sm:text-5xl lg:text-[56px]`}>
            Make your point with a voice people can follow.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-[17px] leading-[1.75] text-[#555] lg:mx-0">
            Speak more clearly and confidently in meetings, interviews, and presentations. Learn how pitch, pacing,
            and pauses shape what people hear, then get feedback on your own delivery.
          </p>

          <p className="mx-auto mt-5 max-w-xl text-[16px] leading-[1.75] text-[#4b4a42] lg:mx-0">
            <span className="font-bold text-[#133d41]">What’s included: </span>
            The Voice Control book, the complete nine-lesson video course, and one month of Rina Pro AI Voice Coach.
          </p>

          <div className="mt-8">
            <Price center={false} />
          </div>

          {active ? (
            <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <a href={BUNDLE_URL} className={goldBtn}>
                Get the Year-End Bundle — $49
              </a>
              <a href={PREVIEW_URL} target="_blank" rel="noopener noreferrer" className={outlineBtn}>
                Free Book Preview
              </a>
            </div>
          ) : (
            <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <p className={`${serif} rounded-full border border-[#ebe0c8] bg-[#fcf8f0] px-8 py-4 text-center text-lg font-bold text-[#133d41]`}>
                The year-end offer has ended.
              </p>
              <a href={PREVIEW_URL} target="_blank" rel="noopener noreferrer" className={outlineBtn}>
                Free Book Preview
              </a>
            </div>
          )}

          {active && <Deadline className="mt-4" />}

          <div className="text-left">
            <AudioDemo />
          </div>
        </div>

        {/* Images: desktop par copy ke saath, mobile par neeche */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <img
            src={BOOK_IMG}
            alt="Voice Control book cover"
            className="mx-auto w-3/5 drop-shadow-[0_18px_30px_rgba(60,40,10,0.28)] sm:w-1/2 lg:w-[62%]"
            loading="eager"
            draggable="false"
          />
          <img
            src={RINA_IMG}
            alt="Screenshot of Rina Pro AI Voice Coach feedback"
            className="mx-auto -mt-10 w-full rounded-2xl border border-[#ebe0c8] bg-white shadow-[0_18px_40px_rgba(60,40,10,0.22)] sm:w-4/5 lg:ml-auto lg:mr-0 lg:-mt-24 lg:w-[88%]"
            loading="lazy"
            draggable="false"
          />
        </div>
      </div>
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
    <section className="bg-gradient-to-b from-[#f9f4ea] to-[#f3ebdc] px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className={`${serif} text-center text-3xl font-bold text-[#133d41] sm:text-4xl`}>What you get</h2>

        <div className="mt-12 overflow-hidden rounded-2xl border border-[#ebe0c8] bg-[#fcf8f0] shadow-[0_8px_22px_rgba(120,90,30,0.1)]">
          {/* header (desktop) */}
          <div className="hidden grid-cols-[1.1fr_2fr_auto] gap-8 border-b border-[#ebe0c8] bg-[#f3e4c4]/60 px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-[#a8802c] md:grid">
            <span>Included</span>
            <span>What it gives the buyer</span>
            <span className="text-right">Separate price</span>
          </div>

          {rows.map((r) => (
            <div
              key={r.item}
              className="grid gap-3 border-b border-[#ebe0c8] px-6 py-7 sm:px-8 md:grid-cols-[1.1fr_2fr_auto] md:items-start md:gap-8"
            >
              <h3 className={`${serif} text-xl font-bold leading-snug text-[#133d41]`}>{r.item}</h3>
              <p className="text-[15.5px] leading-[1.75] text-[#4b4a42]">{r.desc}</p>
              <p className={`${serif} text-2xl font-bold text-[#133d41] md:text-right`}>{r.price}</p>
            </div>
          ))}

          <div className="flex items-center justify-between gap-4 border-b border-[#ebe0c8] px-6 py-5 sm:px-8">
            <span className="text-base text-[#4b4a42]">Purchased separately</span>
            <span className="text-xl font-semibold text-[#4b4a42] line-through decoration-[#b08d57] decoration-2">$98</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 bg-[#f3e4c4]/60 px-6 py-6 sm:px-8">
            <div>
              <p className={`${serif} text-xl font-bold text-[#133d41]`}>Year-end bundle</p>
              <p className="mt-1 text-sm font-bold uppercase tracking-wider text-[#a8802c]">Save $49</p>
            </div>
            <p className={`${serif} text-5xl font-extrabold leading-none text-[#133d41]`}>$49</p>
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
    <section className="bg-[#f6efe6] px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className={`${serif} text-center text-3xl font-bold text-[#133d41] sm:text-4xl`}>
          Use it the next time you speak
        </h2>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {useCases.map((u) => (
            <div key={u.where} className="flex flex-col items-center text-center">
              <span className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-[#f1dfae] text-[#bf8f2d]">
                <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={u.icon} />
                </svg>
              </span>
              <p className="mt-6 max-w-[280px] text-[16.5px] leading-[1.75] text-[#4b4a42]">
                <span className={`${serif} font-bold text-[#133d41]`}>{u.where}, </span>
                {u.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="bg-gradient-to-b from-[#f9f4ea] to-[#f3ebdc] px-5 py-20 sm:py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <img
          src={AUTHOR_IMG}
          alt="Sevil Velsha, English intonation researcher and author"
          className="mx-auto w-full max-w-sm mix-blend-multiply"
          loading="lazy"
          draggable="false"
        />
        <div className="text-center md:text-left">
          <h2 className={`${serif} text-3xl font-bold text-[#133d41] sm:text-4xl`}>About Sevil Velsha</h2>
          <p className="mt-6 text-[17px] leading-[1.85] text-[#4b4a42]">
            Sevil Velsha is an English intonation researcher and the author of{" "}
            <em>Voice Control: Speak with Confidence, Influence, and Authority</em>. Her work examines how pitch,
            emphasis, and pauses shape what listeners hear. In Voice Control, she brings that research to life with
            pitch diagrams and playable audio demonstrations.
          </p>
        </div>
      </div>
    </section>
  );
}

function FinalCTA({ active }) {
  return (
    <section className="bg-[#f6efe6] px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-2xl rounded-[20px] border border-[#ebe0c8] bg-[#fcf8f0] px-6 py-12 text-center shadow-[0_8px_22px_rgba(120,90,30,0.1)] sm:px-12">
        <h2 className={`${serif} text-3xl font-bold leading-snug text-[#133d41] sm:text-4xl`}>
          Start with one sentence you want to deliver better.
        </h2>
        <p className="mx-auto mt-5 max-w-md text-[17px] leading-[1.75] text-[#4b4a42]">
          Get the Voice Control book, all nine video lessons, and one month of Rina Pro.
        </p>

        <div className="mt-8">
          <Price center large />
        </div>

        {active ? (
          <>
            <div className="mt-9">
              <a href={BUNDLE_URL} className={`${goldBtn} w-full sm:w-auto sm:px-12 sm:text-xl`}>
                Get the Year-End Bundle — $49
              </a>
            </div>
            <Deadline className="mt-5" />
          </>
        ) : (
          <p className={`${serif} mt-9 text-xl font-bold text-[#133d41]`}>The year-end offer has ended.</p>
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
    <main className="font-sans text-[#4b4a42] antialiased">
      <Hero active={active} />
      <WhatYouGet />
      <UseIt />
      <About />
      <FinalCTA active={active} />
    </main>
  );
}