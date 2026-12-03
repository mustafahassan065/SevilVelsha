import { useEffect, useMemo, useRef } from "react";
import { useLocation } from "react-router";
import { blogPosts } from "../data/blogPosts";

const SITE_NAME = "Sevil Velsha";
const SITE_URL = "https://www.sevilvelsha.com";
const DEFAULT_IMAGE = `${SITE_URL}/images/og-image.jpg`;
const TWITTER_HANDLE = "@sevilVelsha";
const YANDEX_ID = 111528210;

// Funnel / thank-you / private pages: must NOT be indexed by Google
const NOINDEX_PATHS = [
  "/thank-you-book",
  "/voice-control-success",
  "/voice-control-coaching-offer",
  "/voice-control-dashboard",
  "/voice-control-checkout",
  "/voice-free-access",
  "/voice-control-pdf",
  "/voice-audit/thank-you",
];

function upsertMetaByName(name, content) {
  if (!content) return;
  let el = document.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertMetaByProperty(property, content) {
  if (!content) return;
  let el = document.querySelector(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("property", property);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href) {
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function upsertJsonLd(payload) {
  let el = document.getElementById("seo-jsonld");
  if (!el) {
    el = document.createElement("script");
    el.setAttribute("type", "application/ld+json");
    el.setAttribute("id", "seo-jsonld");
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(payload);
}

function SeoManager() {
  const { pathname } = useLocation();
  const isFirstRender = useRef(true);

  const seo = useMemo(() => {
    const cleanPath = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    const base = {
      title: `${SITE_NAME} - Voice of Influence`,
      description:
        "Discover Sevil Velsha, a voice and identity expert helping leaders and professionals communicate with confidence and authenticity.",
      keywords:
        "Sevil Velsha, Voice Coach, Public Speaking, Leadership Communication, Executive Coaching, Personal Branding",
      image: DEFAULT_IMAGE,
      type: "website",
      canonical: `${SITE_URL}${cleanPath}`,
      robots: NOINDEX_PATHS.includes(cleanPath) ? "noindex, nofollow" : "index, follow",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
      },
    };

    if (cleanPath === "/") return base;

    if (cleanPath === "/contact") {
      return {
        ...base,
        title: `Contact | ${SITE_NAME}`,
        description:
          "Contact Sevil Velsha for speaking bookings, partnerships, and coaching inquiries.",
      };
    }

    if (cleanPath === "/book-session" || cleanPath === "/booking") {
      return {
        ...base,
        title: `Book Session | ${SITE_NAME}`,
        description:
          "Schedule your voice coaching session with Sevil Velsha. Select session type, date, and time.",
      };
    }

    if (cleanPath === "/blogs") {
      return {
        ...base,
        title: `Blogs | ${SITE_NAME}`,
        description:
          "Read the latest voice coaching and communication insights from Sevil Velsha.",
      };
    }

    if (cleanPath.startsWith("/blogs/")) {
      const slug = cleanPath.replace("/blogs/", "");
      const post = blogPosts.find((item) => item.slug === slug);
      if (!post) return base;

      return {
        ...base,
        title: `${post.title} | ${SITE_NAME}`,
        description: post.excerpt,
        image: post.image
          ? (post.image.startsWith("http") ? post.image : `${SITE_URL}${post.image.startsWith("/") ? "" : "/"}${post.image}`)
          : DEFAULT_IMAGE,
        type: "article",
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.excerpt,
          image: [post.image || DEFAULT_IMAGE],
          datePublished: "2025-11-30",
          author: { "@type": "Person", name: SITE_NAME },
          publisher: { "@type": "Organization", name: SITE_NAME },
          mainEntityOfPage: `${SITE_URL}${cleanPath}`,
        },
      };
    }

    return base;
  }, [pathname]);

  useEffect(() => {
    document.title = seo.title;
    upsertCanonical(seo.canonical);

    upsertMetaByName("description", seo.description);
    upsertMetaByName("keywords", seo.keywords);
    upsertMetaByName("robots", seo.robots);
    upsertMetaByName("author", SITE_NAME);
    upsertMetaByName("creator", SITE_NAME);
    upsertMetaByName("twitter:card", "summary_large_image");
    upsertMetaByName("twitter:site", TWITTER_HANDLE);
    upsertMetaByName("twitter:title", seo.title);
    upsertMetaByName("twitter:description", seo.description);
    upsertMetaByName("twitter:image", seo.image);

    upsertMetaByProperty("og:type", seo.type);
    upsertMetaByProperty("og:title", seo.title);
    upsertMetaByProperty("og:description", seo.description);
    upsertMetaByProperty("og:url", seo.canonical);
    upsertMetaByProperty("og:site_name", SITE_NAME);
    upsertMetaByProperty("og:locale", "en_US");
    upsertMetaByProperty("og:image", seo.image);
    upsertMetaByProperty("og:image:alt", seo.title);
    upsertMetaByProperty("og:image:width", "1200");
    upsertMetaByProperty("og:image:height", "630");

    upsertJsonLd(seo.jsonLd);
  }, [seo]);

  // SPA page-view tracking (first load is already counted by the init snippets in index.html).
  // GA4 tracks history changes automatically via Enhanced Measurement.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const url = window.location.href;
    if (typeof window.ym === "function") {
      window.ym(YANDEX_ID, "hit", url, { title: document.title });
    }
    if (typeof window.fbq === "function") {
      window.fbq("track", "PageView");
    }
  }, [pathname]);

  return null;
}

export default SeoManager;