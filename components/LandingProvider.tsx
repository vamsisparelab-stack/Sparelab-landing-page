"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import HomeLoading from "./HomeLoading";
import type { Landing } from "./landingTypes";

export type { Landing };
export const cmsUrl = (process.env.NEXT_PUBLIC_CMS_URL?.trim() ||
  "https://cms-backend-89u2.onrender.com").replace(/\/+$/, "");
const endpoint = cmsUrl + "/api/v1/public/pages/home";
const LandingContext = createContext<Landing | null>(null);
type Publication = { landing: Landing; seo: Landing["site"]["metadata"] };

export function useLanding() {
  const landing = useContext(LandingContext);
  if (!landing) throw new Error("Missing LandingProvider");
  return landing;
}

const groups = [
  "categories", "footer", "hero", "layout", "navigation", "network",
  "oe-promise", "products", "search", "site", "telemetry", "trust",
  "vehicle-categories", "workflow",
] as const;

function validLanding(page?: Landing): page is Landing {
  return !!page && groups.every(key => page[key] && typeof page[key] === "object")
    && Array.isArray(page.layout.sections) && page.layout.sections.length > 0
    && !!page.site.metadata;
}

async function readPublic(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal, credentials: "omit", cache: "no-store" });
  if (!response.ok) throw new Error(`CMS returned ${response.status}`);
  return (await response.json()).data;
}

export function LandingProvider({ children }: { children: ReactNode }) {
  const [publication, setPublication] = useState<Publication | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(60000)]);
    const preview = window.parent !== window && new URLSearchParams(location.search).has("cmsPreview");
    const root = document.documentElement;
    const applied = new Set<string>();
    let observer: MutationObserver | undefined;
    let stopPreview: (() => void) | undefined;

    if (preview) {
      const origin = new URL(process.env.NEXT_PUBLIC_EDITOR_ORIGIN || location.origin).origin;
      function receive(event: MessageEvent) {
        if (event.origin !== origin || event.source !== window.parent) return;
        if (event.data?.type !== "sparelab:draft") return;
        const page = event.data.landing;
        if (validLanding(page)) setPublication({ landing: page, seo: page.site.metadata });
      }
      window.addEventListener("message", receive);
      window.parent.postMessage({ type: "sparelab:ready" }, origin);
      stopPreview = () => window.removeEventListener("message", receive);
    } else {
      readPublic(endpoint, signal).then(data => {
        if (!validLanding(data?.landing)) throw new Error("Incomplete CMS homepage");
        if (!signal.aborted) setPublication({ landing: data.landing, seo: data.seo ?? data.landing.site.metadata });
      }).catch(error => {
        if (controller.signal.aborted) return;
        console.error("Unable to load the CMS homepage", error);
        setFailed(true);
      });
    }

    readPublic(endpoint + "/design", signal).then(colors => {
      if (!colors || signal.aborted) return;
      function applyTheme() {
        for (const key of applied) root.style.removeProperty(key);
        applied.clear();
        const palette = root.dataset.theme === "dark" ? colors.dark : colors.light;
        for (const [key, value] of Object.entries(palette ?? {})) {
          if (!/^--[a-z0-9-]+$/.test(key) || typeof value !== "string") continue;
          if (!/^(#[a-f0-9]{3,8}|rgb\([0-9.% /]+\)|var\(--[a-z0-9-]+\)|linear-gradient\([a-f0-9#.% ,()/degrb]+\))$/i.test(value)) continue;
          root.style.setProperty(key, value);
          applied.add(key);
        }
      }
      applyTheme();
      observer = new MutationObserver(applyTheme);
      observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    }).catch(() => { /* Keep CSS defaults when design settings are unavailable. */ });

    return () => {
      controller.abort();
      stopPreview?.();
      observer?.disconnect();
      for (const key of applied) root.style.removeProperty(key);
    };
  }, [attempt]);

  if (failed) return (
    <main className="grid min-h-screen place-content-center gap-4 text-center" role="alert">
      <h1 className="text-2xl font-semibold">We couldn’t load the homepage.</h1>
      <button type="button" className="cursor-pointer underline" onClick={() => {
        setFailed(false);
        setAttempt(value => value + 1);
      }}>Try again</button>
    </main>
  );
  if (!publication) return <HomeLoading />;
  const { landing, seo } = publication;
  return (
    <LandingContext.Provider value={landing}>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      {children}
    </LandingContext.Provider>
  );
}
