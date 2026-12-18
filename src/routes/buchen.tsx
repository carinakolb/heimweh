import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/buchen")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Vibecall buchen - GEGENWIND | Carina Kolb" },
      {
        name: "description",
        content:
          "Buche deinen kostenfreien Vibecall mit Carina. Ein 15-minütiges Kennenlernen, um zu spüren, ob GEGENWIND dein Weg ist.",
      },
      { property: "og:title", content: "Vibecall buchen - GEGENWIND | Carina Kolb" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      {
        property: "og:description",
        content: "Kostenfreies 15-Minuten Kennenlerngespräch mit Carina.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Poppins:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
  component: BuchenPage,
});

const CSS = `
  .bk *, .bk *::before, .bk *::after { box-sizing: border-box; }
  .bk {
    background: var(--brand-beige);
    min-height: 100vh;
    color: var(--brand-forest);
    font-family: "Poppins", system-ui, sans-serif;
    font-weight: 300;
    padding: 40px 24px 80px;
  }
  .bk-wrap { max-width: 1100px; margin: 0 auto; }
  .bk-back {
    display: inline-flex; align-items: center; gap: 8px;
    color: color-mix(in oklab, var(--brand-forest) 65%, transparent); text-decoration: none;
    font-size: 12px; letter-spacing: 0.18em; text-transform: uppercase;
    margin-bottom: 32px; transition: color .25s ease;
  }
  .bk-back:hover { color: var(--brand-forest); }
  .bk-label {
    font-size: 11px; letter-spacing: 0.4em; text-transform: uppercase;
    color: var(--brand-orange-deep); margin-bottom: 18px; text-align: center;
  }
  .bk-title {
    font-family: var(--font-display);
    font-size: clamp(40px, 7vw, 72px);
    font-weight: 800; line-height: 1.05; text-transform: uppercase;
    text-align: center; color: var(--brand-forest);
    margin-bottom: 18px;
  }
  .bk-title em { font-style: normal; color: var(--brand-orange-deep); }
  .bk-sub {
    text-align: center;
    max-width: 620px; margin: 0 auto 48px;
    font-size: 16px; line-height: 1.7;
    color: color-mix(in oklab, var(--brand-forest) 80%, transparent);
  }
  .bk-frame {
    position: relative;
    max-width: 720px; margin: 0 auto;
    background: var(--brand-surface);
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 20px 60px color-mix(in oklab, var(--brand-forest) 12%, transparent), 0 0 0 1px color-mix(in oklab, var(--brand-orange) 25%, transparent);
  }
  .bk-loading {
    position: absolute; inset: 0 0 auto 0; padding: 56px 24px;
    text-align: center; font-size: 15px; font-weight: 400;
    color: color-mix(in oklab, var(--brand-forest) 70%, transparent);
  }
  .bk-cal { position: relative; width: 100%; height: 760px; min-height: 620px; border: 0; display: block; }
  .bk-alt { margin-top: 28px; text-align: center; }
  .bk-alt p { font-size: 15px; line-height: 1.6; font-weight: 400; margin: 0 0 14px; }
  .bk-btn {
    display: inline-flex; align-items: center; justify-content: center;
    min-height: 48px; padding: 14px 28px; border-radius: 999px;
    background: var(--brand-orange); color: var(--brand-surface);
    font-family: var(--font-display); font-weight: 800; font-size: 13px;
    letter-spacing: 0.12em; text-transform: uppercase; text-decoration: none;
    transition: background .25s ease;
  }
  .bk-btn:hover { background: var(--brand-orange-deep); }
  @media (max-width: 720px) {
    .bk { padding: 20px 10px 48px; }
    .bk-back { margin: 0 6px 24px; }
    .bk-title { font-size: clamp(30px, 9.5vw, 44px); }
    .bk-sub { font-size: 15px; margin-bottom: 28px; padding: 0 6px; }
    .bk-frame { border-radius: 10px; }
    .bk-cal { height: 1080px; }
    .bk-btn { width: 100%; max-width: 340px; }
  }
`;

const CALENDLY_URL = "https://calendly.com/carina-kolb/vibe-call";
// Der Kalender wird direkt eingebettet und braucht kein zusätzliches Skript,
// damit er auch mit Werbeblockern und in App-Browsern lädt.
const CALENDLY_EMBED_URL = `${CALENDLY_URL}?embed_domain=carinakolb.ch&embed_type=Inline&hide_event_type_details=1&hide_gdpr_banner=1&background_color=ffffff&text_color=1f3a2e&primary_color=e4572e`;

function BuchenPage() {
  const [height, setHeight] = useState<number | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Calendly meldet seine Inhaltshöhe; so entsteht keine leere Fläche und kein doppeltes Scrollen.
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return;
      setReady(true);
      const data = e.data as { event?: unknown; payload?: { height?: unknown } } | null;
      if (!data || data.event !== "calendly.page_height") return;
      const px = Number.parseFloat(String(data.payload?.height ?? ""));
      // Sehr kleine Zwischenwerte beim Laden ignorieren, sonst bleibt nur ein schmaler Streifen sichtbar.
      if (Number.isFinite(px) && px >= 400) setHeight(Math.ceil(px));
    };
    window.addEventListener("message", onMessage);
    // Falls der Kalender schon vor diesem Code fertig war, blenden wir den Ladehinweis trotzdem aus.
    const timer = window.setTimeout(() => setReady(true), 6000);
    return () => {
      window.removeEventListener("message", onMessage);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="bk">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="bk-wrap">
        <a className="bk-back" href="/">← zurück</a>
        <p className="bk-label">Kostenfreies Kennenlerngespräch</p>
        <h1 className="bk-title">
          Buche deinen <em>Vibecall</em>
        </h1>
        <p className="bk-sub">
          15 Minuten, in denen wir uns gegenseitig spüren. Du erzählst mir, was dich bewegt - und wir schauen gemeinsam, ob GEGENWIND der richtige Weg für dich ist.
        </p>
        <div className="bk-frame">
          {ready ? null : <p className="bk-loading">Kalender wird geladen …</p>}
          <iframe
            className="bk-cal"
            src={CALENDLY_EMBED_URL}
            title="Vibecall mit Carina Kolb buchen"
            loading="eager"
            onLoad={() => setReady(true)}
            {...(height ? { style: { height } } : {})}
          />
        </div>
        <div className="bk-alt">
          <p>Der Kalender erscheint bei dir nicht?</p>
          <a className="bk-btn" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            Kalender direkt öffnen
          </a>
        </div>
      </div>
    </div>
  );
}