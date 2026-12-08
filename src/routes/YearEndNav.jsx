import React, { useEffect, useRef, useState } from "react";
import { FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { HiOutlineMenu, HiOutlineX, HiChevronDown } from "react-icons/hi";
import { NavLink, useLocation, useNavigate } from "react-router";

/* Content + links: bilkul purane Nav jaisay. Sirf design dark/gold hai. */
const MENU_ITEMS = [
  { label: "About me", sectionId: "about", path: "/#about" },
  { label: "My Story", sectionId: "story", path: "/#story" },
  { label: "What I Do", sectionId: "services", path: "/#services" },
  { label: "Testimonial", sectionId: "testimonial", path: "/#testimonial" },
  { label: "Contact", path: "/contact" },
  { label: "Blogs", path: "/blogs" },
];

const VOICE_CONTROL_ITEMS = [
  { label: "Voice Control Video Course", path: "/voice-control-course" },
  { label: "Voice Control Book", path: "/voice-control-book" },
  { label: "Voice Control Coaching", path: "/voice-control-coaching" },
  { label: "Voice Audit", path: "/voice-audit" },
  { label: "Speaker", path: "/speaker" },
];

const serif = "font-['Georgia','Times_New_Roman',serif]";
const goldText =
  "bg-gradient-to-b from-[#fbe9ae] via-[#e9bd55] to-[#b98a2e] bg-clip-text text-transparent";

function YearEndNav() {
  const [isFixed, setIsFixed] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileVoiceOpen, setIsMobileVoiceOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const isHomePage = location.pathname === "/";

  // Home page par hash se aaye to section tak scroll
  useEffect(() => {
    if (isHomePage && location.hash) {
      const sectionId = location.hash.replace("#", "");
      const section = document.getElementById(sectionId);
      if (section) {
        setTimeout(() => {
          const fixedNavOffset = window.innerWidth >= 1024 ? 88 : 72;
          const sectionTop = section.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: sectionTop - fixedNavOffset, behavior: "smooth" });
          setActiveSection(sectionId);
        }, 100);
      }
    }
  }, [isHomePage, location.hash]);

  // Scroll spy (sirf home page)
  useEffect(() => {
    if (!isHomePage) return;
    const handleActiveSection = () => {
      const scrollAnchor = 140;
      let currentSection = "";
      MENU_ITEMS.forEach((item) => {
        if (!item.sectionId) return;
        const section = document.getElementById(item.sectionId);
        if (!section) return;
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;
        const currentY = window.scrollY + scrollAnchor;
        if (currentY >= sectionTop && currentY < sectionBottom) currentSection = item.sectionId;
      });
      setActiveSection(currentSection);
    };
    window.addEventListener("scroll", handleActiveSection);
    handleActiveSection();
    return () => window.removeEventListener("scroll", handleActiveSection);
  }, [isHomePage]);

  useEffect(() => {
    const handleScroll = () => {
      const fixedThreshold = window.innerWidth >= 768 ? 57 : 0;
      setIsFixed(window.scrollY >= fixedThreshold);
      setHasScrolled(window.scrollY > 0);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setIsDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMenuClick = (item) => {
    setIsMenuOpen(false);
    setIsDropdownOpen(false);

    if (item.path && !item.sectionId) {
      navigate(item.path);
      return;
    }

    if (item.sectionId) {
      if (isHomePage) {
        const section = document.getElementById(item.sectionId);
        if (section) {
          const fixedNavOffset = window.innerWidth >= 1024 ? 88 : 72;
          const sectionTop = section.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: sectionTop - fixedNavOffset, behavior: "smooth" });
          setActiveSection(item.sectionId);
        }
      } else {
        navigate(`/#${item.sectionId}`);
      }
    }
  };

  const liStyle = "cursor-pointer font-semibold transition-colors duration-150 hover:text-[#f3cd6a]";

  const isItemActive = (item) => {
    if (item.path === "/blogs") return location.pathname.startsWith("/blogs");
    if (item.path === "/book-session") return location.pathname === "/book-session";
    if (item.path) return location.pathname === item.path;
    return isHomePage && activeSection === item.sectionId;
  };

  const isVoiceActive = VOICE_CONTROL_ITEMS.some((item) => location.pathname === item.path);

  const active = "text-[#f3cd6a]";
  const idle = "text-[#cfc6b0]";

  return (
    <header className="bg-[#0a0807] text-[#cfc6b0]">
      {/* Top bar */}
      <div className="mx-auto hidden max-w-7xl items-center justify-between border-b border-[#a67c2a]/30 px-5 py-4 text-sm md:flex">
        <a href="mailto:sevilvelsha.com" className="flex items-center gap-1 transition hover:text-[#f3cd6a]">
          <MdEmail className="mt-0.5 text-[#d9a93f]" />
          sevilvelsha.com
        </a>
        <div className={`${serif} italic text-[#bdb299]`}>Voice &amp; Communication Expert | Speaker | Author | Coach</div>
      </div>

      {isFixed && <div className="h-[72px] lg:h-[88px]" />}

      <nav
        className={
          isFixed
            ? `fixed left-0 right-0 top-0 z-50 bg-[#0a0807] ${hasScrolled ? "shadow-[0_6px_24px_rgba(0,0,0,0.7)]" : ""} border-b border-[#a67c2a]/30`
            : "bg-[#0a0807]"
        }
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-5 lg:py-5">
          <div className={`${serif} cursor-pointer select-none text-2xl font-bold sm:text-3xl`}>
            <NavLink to="/" className={goldText}>
              Sevil Velsha
            </NavLink>
          </div>

          <ul className="hidden items-center gap-4 lg:flex xl:gap-6">
            {MENU_ITEMS.map((item, index) => (
              <li key={index}>
                <button
                  type="button"
                  className={`${liStyle} ${isItemActive(item) ? active : idle}`}
                  onClick={() => handleMenuClick(item)}
                >
                  {item.label}
                </button>
              </li>
            ))}

            <li ref={dropdownRef} className="relative">
              <button
                type="button"
                className={`${liStyle} flex items-center gap-1 ${isVoiceActive ? active : idle}`}
                onClick={() => setIsDropdownOpen((prev) => !prev)}
              >
                Voice Control
                <HiChevronDown className={`mt-0.5 transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {isDropdownOpen && (
                <ul className="absolute left-0 top-full z-50 mt-2 min-w-[240px] overflow-hidden rounded-md border border-[#a67c2a]/50 bg-[#100d09] py-1 shadow-[0_14px_40px_rgba(0,0,0,0.7)]">
                  {VOICE_CONTROL_ITEMS.map((item, index) => (
                    <li key={index}>
                      <button
                        type="button"
                        className={`w-full px-4 py-2.5 text-left text-sm font-semibold transition-colors hover:bg-[#d9a93f]/15 hover:text-[#f3cd6a] ${
                          location.pathname === item.path ? "bg-[#d9a93f]/15 text-[#f3cd6a]" : idle
                        }`}
                        onClick={() => {
                          navigate(item.path);
                          setIsDropdownOpen(false);
                        }}
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>

          <a
            href="https://www.instagram.com/sevilvelsha?igsh=MXVoN29zNWIza2NzdQ%3D%3D"
            className="hidden items-center gap-1 font-semibold text-[#e9bd55] transition hover:text-[#f3cd6a] xl:flex"
          >
            <FaInstagram className="mt-1" /> @sevil.Velsha
          </a>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-[#e9bd55] transition hover:bg-[#d9a93f]/15 lg:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? <HiOutlineX className="text-2xl" /> : <HiOutlineMenu className="text-2xl" />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          aria-hidden={!isMenuOpen}
          className={`overflow-hidden bg-[#0a0807] px-4 transition-[clip-path,opacity,max-height,padding] duration-300 ease-out sm:px-5 lg:hidden ${
            isMenuOpen
              ? "max-h-[600px] border-t border-[#a67c2a]/30 pb-4 opacity-100"
              : "pointer-events-none max-h-0 pb-0 opacity-0"
          }`}
          style={{
            clipPath: isMenuOpen
              ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
              : "polygon(0 0, 100% 0, 100% 0, 0 0)",
          }}
        >
          <ul className="flex flex-col gap-2 pt-3">
            {MENU_ITEMS.map((item, index) => (
              <li key={index}>
                <button
                  type="button"
                  className={`w-full rounded-md px-3 py-2 text-left ${liStyle} ${
                    isItemActive(item) ? `bg-[#d9a93f]/15 ${active}` : idle
                  }`}
                  onClick={() => handleMenuClick(item)}
                >
                  {item.label}
                </button>
              </li>
            ))}

            <li>
              <button
                type="button"
                className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left ${liStyle} ${
                  isVoiceActive ? `bg-[#d9a93f]/15 ${active}` : idle
                }`}
                onClick={() => setIsMobileVoiceOpen((prev) => !prev)}
              >
                <span>Voice Control</span>
                <HiChevronDown className={`transition-transform duration-200 ${isMobileVoiceOpen ? "rotate-180" : ""}`} />
              </button>
              {isMobileVoiceOpen && (
                <ul className="ml-3 mt-1 flex flex-col gap-1 border-l-2 border-[#a67c2a]/50 pl-3">
                  {VOICE_CONTROL_ITEMS.map((item, index) => (
                    <li key={index}>
                      <button
                        type="button"
                        className={`w-full rounded-md px-3 py-2 text-left text-sm font-semibold transition-colors hover:bg-[#d9a93f]/15 hover:text-[#f3cd6a] ${
                          location.pathname === item.path ? `bg-[#d9a93f]/15 ${active}` : idle
                        }`}
                        onClick={() => {
                          navigate(item.path);
                          setIsMenuOpen(false);
                          setIsMobileVoiceOpen(false);
                        }}
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>

          <a href="#" className="mt-3 inline-flex items-center gap-1 px-3 font-semibold text-[#e9bd55]">
            <FaInstagram className="mt-1" /> @sevil.Velsha
          </a>

          <a
            href="mailto:sevilvelsha.com"
            className="mt-3 inline-flex items-center gap-1 px-3 font-semibold text-[#e9bd55] md:hidden"
          >
            <MdEmail className="mt-0.5" />
            sevilvelsha.com
          </a>
        </div>
      </nav>
    </header>
  );
}

export default YearEndNav;