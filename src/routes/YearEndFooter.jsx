import { Youtube } from "lucide-react";
import React from "react";
import { FaFacebookF, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoIosArrowForward } from "react-icons/io";
import { LuInstagram } from "react-icons/lu";
import { NavLink } from "react-router";

/* Content + links: purane Footer jaisay. Sirf design dark/gold hai. */
const QUICK_LINKS = [
  { label: "Ph.D. researcher in intonation and acoustics", href: "#" },
  { label: "My story", href: "#" },
  { label: "About me", href: "#" },
  { label: "How We Work", href: "#" },
  { label: "Testimonial", href: "#" },
  { label: "Order", href: "#" },
];

const VOICE_CONTROL_LINKS = [
  { label: "Voice Control Video Course", href: "/voice-control-course" },
  { label: "Voice Control Book", href: "/voice-control-book" },
  { label: "Voice Control Coaching", href: "/voice-control-coaching" },
];

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61588183386397", icon: FaFacebookF },
  { label: "Youtube", href: "https://www.youtube.com/@VoiceStudio-t7j", icon: Youtube },
  { label: "Instagram", href: "https://www.instagram.com/sevilvelsha/?igsh=MXVoN29zNWIza2NzdQ%3D%3Ds", icon: LuInstagram },
  { label: "Tik Tok", href: "https://www.tiktok.com/@sevilvelsha?lang=en", icon: FaTiktok },
  { label: "X", href: "https://x.com/sevilvelsha", icon: FaXTwitter },
];

const serif = "font-['Georgia','Times_New_Roman',serif]";
const goldText =
  "bg-gradient-to-b from-[#fbe9ae] via-[#e9bd55] to-[#b98a2e] bg-clip-text text-transparent";
const linkStyle = "text-sm text-[#bdb299] transition hover:text-[#f3cd6a] hover:underline sm:text-base";
const headingStyle = `${serif} mb-5 text-xl font-bold text-[#f0d284] sm:text-2xl`;
const socialStyle =
  "flex size-9 items-center justify-center rounded-md bg-gradient-to-b from-[#ecc566] to-[#c08f31] text-xl text-[#1a1306] transition hover:brightness-110";

function YearEndFooter() {
  return (
    <footer id="blogs" className="border-t border-[#a67c2a]/40 bg-[#0a0807]">
      <div className="mx-auto w-full max-w-7xl px-4 pt-16 sm:px-6 sm:pt-20 md:pt-24 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          <div className="space-y-4 lg:col-span-1">
            <h2 className={`${serif} pb-1 text-2xl font-bold sm:text-3xl ${goldText}`}>Sevil Velsha</h2>
            <p className="text-sm font-medium leading-relaxed text-[#bdb299] sm:text-base">
              Unlock the power of your voice, speak with clarity, authority, and emotional impact. Whether you are
              presenting on stage, leading a team, negotiating a deal, or preparing for TED, your voice is your
              instrument of influence.
            </p>
          </div>

          <div>
            <h3 className={headingStyle}>Quick Links</h3>
            <ul className="space-y-2">
              {QUICK_LINKS.map((item) => (
                <li key={item.label} className="flex items-start gap-2">
                  <span className="pt-1 text-base font-bold text-[#d9a93f]">
                    <IoIosArrowForward />
                  </span>
                  <a className={linkStyle} href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={headingStyle}>Voice Control</h3>
            <ul className="space-y-2">
              {VOICE_CONTROL_LINKS.map((item) => (
                <li key={item.label} className="flex items-start gap-2">
                  <span className="pt-1 text-base font-bold text-[#d9a93f]">
                    <IoIosArrowForward />
                  </span>
                  <NavLink className={linkStyle} to={item.href}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 lg:col-span-2">
            <h3 className={headingStyle}>Stay Connected</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://www.youtube.com/@VoiceStudio-t7j"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkStyle}
                >
                  YouTube: [The Voice Studio - Sevil Velsha]
                </a>
              </li>
              <li>
                <a className={linkStyle} href="https://www.instagram.com/sevilvelsha?igsh=MXVoN29zNWIza2NzdQ%3D%3D">
                  Instagram: @sevil.velsha
                </a>
              </li>
              <li>
                <NavLink className={linkStyle} to="/blog/voice-ui-design-art">
                  Blog: Sound and Presence - Reflections on Speaking, Voice and Performance
                </NavLink>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-2 md:hidden">
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a key={item.label} href={item.href} aria-label={item.label} className={socialStyle}>
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 h-px bg-gradient-to-r from-transparent via-[#a67c2a] to-transparent" />

        <div className="flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-center text-sm font-semibold text-[#bdb299] sm:text-base md:text-left">
            Copyright (c) 2025 Sevil Velsha
          </p>

          <div className="hidden items-center gap-2 md:flex">
            {SOCIAL_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a key={item.label} href={item.href} aria-label={item.label} className={socialStyle}>
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default YearEndFooter;