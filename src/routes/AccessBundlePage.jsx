import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


const BOOK_URL = "/voice-control-pdf";

const COURSE_URL = "/voice-control-dashboard";

const RINA_URL = "https://voicecontrol.tech/dashboard";


const BOOK_COVER_IMG = "/images/pages/book-cover.png"; // asli front cover, flat (seedha, 3D nahi)
const COURSE_PHOTO_IMG = "/images/herogirl.png"; // Sevil ki teaching wali photo
const RINA_SCREEN_IMG = "/images/rinafeedback.png"; // Rina ki feedback screen ka asli screenshot


const serif = "font-['Georgia','Times_New_Roman',serif]";
const goldText =
  "bg-gradient-to-b from-[#fbe9ae] via-[#e9bd55] to-[#b98a2e] bg-clip-text text-transparent [text-shadow:none]";
const goldBtn =
  "inline-flex w-full items-center justify-center rounded-md bg-gradient-to-b from-[#ecc566] to-[#c08f31] px-6 py-[16px] text-center text-[17px] font-bold text-[#1a1306] shadow-[0_8px_26px_rgba(214,163,56,0.28)] ring-1 ring-[#f3d98b]/40 transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#f3d98b]";
const bodyText = "text-[#cfc6b0]";

const ACTIONS = [
  {
    key: "book",
    title: "Voice Control Book",
    label: "Digital PDF",
    text: "Get your copy of the Voice Control book as a PDF.",
    button: "Download the Book",
    href: BOOK_URL,
    img: BOOK_COVER_IMG,
    alt: "Voice Control book front cover",
    fit: "contain",
  },
  {
    key: "course",
    title: "Voice Control Video Course",
    label: "9 lessons unlocked",
    text: "Open the Voice Control course with all nine lessons unlocked.",
    button: "Start the Course",
    href: COURSE_URL,
    img: COURSE_PHOTO_IMG,
    alt: "Sevil Velsha teaching the Voice Control video course",
    fit: "cover",
  },
  {
    key: "rina",
    title: "Rina Pro AI Voice Coach",
    label: "30 days of Pro access",
    text: "Open the Rina app so you can activate your included 30 days of Pro access.",
    button: "Activate Rina Pro",
    href: RINA_URL,
    img: RINA_SCREEN_IMG,
    alt: "Rina feedback screen showing pitch, pace and pause feedback",
    fit: "contain",
  },
];

// Card ke upar asli product visual. Image na mile to saaf placeholder dikhta hai.
function Visual({ src, alt, fit }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative flex h-72 w-full items-center justify-center overflow-hidden rounded-lg border border-[#a67c2a]/40 bg-[radial-gradient(ellipse_at_50%_35%,rgba(140,100,24,0.3),#0a0807_78%)]">
      {failed ? (
        <p className="px-6 text-sm italic text-[#8f866f]">Image yahan aayegi</p>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          draggable="false"
          onError={() => setFailed(true)}
          className={
            fit === "cover"
              ? "h-full w-full object-cover object-top"
              : "h-full w-full object-contain p-5 drop-shadow-[0_14px_26px_rgba(0,0,0,0.65)]"
          }
        />
      )}
    </div>
  );
}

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
                key={a.key}
                className="flex flex-col items-center rounded-xl border border-[#a67c2a]/50 bg-[#100d09] p-5 pb-9 text-center shadow-[0_18px_50px_rgba(0,0,0,0.6)] sm:p-6 sm:pb-10"
              >
                <Visual src={a.img} alt={a.alt} fit={a.fit} />

                <p className="mt-7 rounded-full border border-[#a67c2a]/60 bg-[#d9a93f]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#e9bd55]">
                  {a.label}
                </p>
                <h2 className={`${serif} mt-5 text-2xl font-bold text-[#f0d284]`}>{a.title}</h2>
                <p className={`mt-4 max-w-[300px] text-[17px] leading-[1.85] ${bodyText}`}>{a.text}</p>

                <div className="mt-auto w-full px-2 pt-9 sm:px-3">
                  <ActionLink href={a.href} className={goldBtn}>
                    {a.button}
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