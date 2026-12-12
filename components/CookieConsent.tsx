"use client";

import { useEffect, useState } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";

// Same key and values as the fatura-validator zone (heyfinla.com/fatura-kontrol): both share the www.heyfinla.com origin, so one answer covers both.
const KEY = "cookie-consent";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
// The cookie section of the privacy notice lives in the fatura-kontrol zone and covers all of heyfinla.com.
const DETAILS_URL = "/fatura-kontrol/kvkk#cerezler";

function clearGaCookies() {
  const domain = location.hostname.replace(/^www\./, "");
  for (const name of document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => n.startsWith("_ga"))) {
    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
  }
}

/** Footer link that reopens the banner so the visitor can change or withdraw their choice (KVKK). */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button onClick={() => window.dispatchEvent(new Event("cookie-settings"))} className={className}>
      Çerez tercihleri
    </button>
  );
}

/** Analytics cookie banner; Google Analytics loads only after an explicit "accept". */
export default function CookieConsent() {
  const [choice, setChoice] = useState<"granted" | "denied" | null | undefined>(undefined); // undefined = not read yet

  useEffect(() => {
    const v = localStorage.getItem(KEY);
    setChoice(v === "granted" || v === "denied" ? v : null);
    const reopen = () => setChoice(null);
    window.addEventListener("cookie-settings", reopen);
    return () => window.removeEventListener("cookie-settings", reopen);
  }, []);

  function answer(v: "granted" | "denied") {
    const wasGranted = localStorage.getItem(KEY) === "granted";
    localStorage.setItem(KEY, v);
    if (v === "denied" && wasGranted) {
      clearGaCookies();
      location.reload(); // gtag can't be unloaded from a running page
      return;
    }
    setChoice(v);
  }

  if (!GA_ID) return null;
  return (
    <>
      {choice === "granted" && <GoogleAnalytics gaId={GA_ID} />}
      {choice === null && (
        <div role="dialog" aria-labelledby="cookie-title" className="fixed inset-x-4 bottom-4 z-50 max-w-md rounded-3xl border border-line bg-white p-5 text-ink shadow-[0_24px_60px_-24px_rgba(10,10,10,0.3)] sm:left-6 sm:right-auto">
          <p id="cookie-title" className="font-mono text-[11px] font-medium text-faint">→ cerez_tercihi</p>
          <p className="mt-2 text-[14px] leading-relaxed text-muted">
            Siteyi nasıl kullandığını anlamak için Google Analytics çerezleri kullanmak istiyoruz. Reddedersen site aynı şekilde çalışır.{" "}
            <a href={DETAILS_URL} className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">Ayrıntılar</a>
          </p>
          {/* Equal weight on purpose: rejecting must be as easy as accepting. */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button onClick={() => answer("denied")} className="rounded-full border border-ink px-4 py-2 text-sm font-semibold">Reddet</button>
            <button onClick={() => answer("granted")} className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white">Kabul et</button>
          </div>
        </div>
      )}
    </>
  );
}
