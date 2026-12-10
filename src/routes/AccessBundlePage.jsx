import { useEffect } from "react";
import { Link } from "react-router-dom";

/* ------------------------------------------------------------------ */
/*  CONFIG: teeno buttons ke links yahan hain                          */
/* ------------------------------------------------------------------ */
// 1) Book: wahi page jo "Free Book Preview" button par khulta hai
const BOOK_URL = "/voice-control-pdf";
// 2) Video course: nine lessons wala course dashboard (= https://sevilvelsha.com/voice-control-dashboard)
const COURSE_URL = "/voice-control-dashboard";
// 3) Rina app: 30 days Pro activate karne ke liye
const RINA_URL = "https://voicecontrol.tech/dashboard";

/* ------------------------------------------------------------------ */
/*  Design tokens (Year-End page jaisay)                               */
/* ------------------------------------------------------------------ */
const serif = "font-['Georgia','Times_New_Roman',serif]";
const goldText =
  "bg-gradient-to-b from-[#fbe9ae] via-[#e9bd55] to-[#b98a2e] bg-clip-text text-transparent [text-shadow:none]";
const goldBtn =
  "inline-flex w-full items-center justify-center rounded-md bg-gradient-to-b from-[#ecc566] to-[#c08f31] px-6 py-[16px] text-center text-[17px] font-bold text-[#1a1306] shadow-[0_8px_26px_rgba(214,163,56,0.28)] ring-1 ring-[#f3d98b]/40 transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#f3d98b]";
const bodyText = "text-[#cfc6b0]";

const ICONS = {
  book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5zm2 14h13M9 7h6",
  video: "M4 5h16v11H4zM8 20h8M12 16v4M10 8.5v4l4-2z",
  mic: "M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3",
};

const ACTIONS = [
  {
    step: "1",
    icon: ICONS.book,
    title: "The Book",
    text: "Get your copy of the Voice Control book as a PDF.",
    label: "Download the Book",
    href: BOOK_URL,
  },
  {
    step: "2",
    icon: ICONS.video,
    title: "The Video Course",
    text: "Open the Voice Control course with all nine lessons unlocked.",
    label: "Watch the Video Course",
    href: COURSE_URL,
  },
  {
    step: "3",
    icon: ICONS.mic,
    title: "Rina Pro Voice AI",
    text: "Open the Rina app so you can activate your included 30 days of Pro access.",
    label: "Activate 30 Days of Voice AI",
    href: RINA_URL,
  },
];

// Site ke andar ke path ke liye <Link>, bahar ke link ke liye normal <a>
function ActionLink({ href, className, children }) {
  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

function Divider() {
  return <div className="mx-auto h-px w-full max-w-6xl bg-gradient-to-r from-transparent via-[#a67c2a] to-transparent" />;
}

/* ------------------------------------------------------------------ */
/*  Chota navbar + footer (sirf is page ke liye)                       */
/* ------------------------------------------------------------------ */
function MiniNav() {
  return (
    <header className="border-b border-[#a67c2a]/30 bg-[#0a0807]">
      <div className="mx-auto flex max-w-7xl items-center justify-center px-5 py-5 sm:justify-start sm:px-8">
        <Link to="/" className={`${serif} text-2xl font-bold sm:text-3xl ${goldText}`}>
          Sevil Velsha
        </Link>
      </div>
    </header>
  );
}

function MiniFooter() {
  return (
    <footer className="border-t border-[#a67c2a]/30 bg-[#0a0807]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-8 text-center sm:flex-row sm:px-8 sm:text-left">
        <p className="text-sm font-semibold text-[#bdb299] sm:text-base">Copyright (c) 2025 Sevil Velsha</p>
        <Link to="/" className="text-sm text-[#bdb299] transition hover:text-[#f3cd6a] hover:underline sm:text-base">
          sevilvelsha.com
        </Link>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function AccessBundlePage() {
  // Ye private page hai, search engines mein nahi aana chahiye
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Access Your Bundle | Sevil Velsha";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    window.scrollTo(0, 0);
    return () => {
      document.title = prevTitle;
      document.head.removeChild(meta);
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-[#0a0807] font-sans text-[#cfc6b0] antialiased">
      <MiniNav />

      <main className="flex-1">
        {/* Welcome */}
        <section className="bg-[radial-gradient(ellipse_at_50%_30%,rgba(140,100,24,0.28),transparent_62%)] px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-28 lg:pt-32">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-block rounded-full border border-[#a67c2a]/60 bg-[#d9a93f]/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#e9bd55]">
              Payment confirmed
            </p>

            <h1 className={`${serif} mt-8 pb-1 text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl ${goldText}`}>
              Access Your Bundle
            </h1>

            <p className={`${serif} mx-auto mt-8 max-w-xl text-[18px] italic leading-[1.85] sm:text-[19px] ${bodyText}`}>
              Thank you. Your Voice Control Year-End Bundle is ready. Use the three buttons below to open the book,
              the video course, and your 30 days of Rina Pro.
            </p>
          </div>
        </section>

        <Divider />

        {/* Three actions */}
        <section className="px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3 md:gap-10">
            {ACTIONS.map((a) => (
              <article
                key={a.step}
                className="flex flex-col items-center rounded-xl border border-[#a67c2a]/50 bg-[#100d09] px-7 pb-9 pt-10 text-center shadow-[0_18px_50px_rgba(0,0,0,0.6)]"
              >
                <span className="flex h-24 w-24 items-center justify-center rounded-full border border-[#a67c2a]/60 bg-[#d9a93f]/10 text-[#e9bd55] shadow-[0_0_30px_rgba(217,169,63,0.15)]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-11 w-11"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={a.icon} />
                  </svg>
                </span>

                <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-[#d9a93f]">Step {a.step}</p>
                <h2 className={`${serif} mt-3 text-2xl font-bold text-[#f0d284]`}>{a.title}</h2>
                <p className={`mt-4 max-w-[300px] text-[17px] leading-[1.85] ${bodyText}`}>{a.text}</p>

                <div className="mt-auto w-full pt-9">
                  <ActionLink href={a.href} className={goldBtn}>
                    {a.label}
                  </ActionLink>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <MiniFooter />
    </div>
  );
}