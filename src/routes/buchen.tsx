import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/buchen")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Vibecall buchen - GEGENWIND | Carina Kolb" },
      {
        name: "description",
        content:
          "Buche deinen kostenfreien Vibecall mit Carina. Ein 30-minütiges Kennenlernen, um zu spüren, ob GEGENWIND dein Weg ist.",
      },
      { property: "og:title", content: "Vibecall buchen - GEGENWIND | Carina Kolb" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      {
        property: "og:description",
        content: "Kostenfreies 30-Minuten Kennenlerngespräch mit Carina.",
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
    background: var(--brand-surface);
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 20px 60px color-mix(in oklab, var(--brand-forest) 12%, transparent), 0 0 0 1px color-mix(in oklab, var(--brand-orange) 25%, transparent);
  }
  .bk-cal { width: 100%; height: 1100px; min-height: 1100px; border: 0; display: block; }
  @media (max-width: 720px) {
    .bk { padding: 24px 16px 56px; }
    .bk-cal { height: 1400px; min-height: 1400px; }
  }
`;

function BuchenPage() {
  useEffect(() => {
    // Calendly inline widget script - provides best inline rendering.
    const s = document.createElement("script");
    s.src = "https://assets.calendly.com/assets/external/widget.js";
    s.async = true;
    document.body.appendChild(s);
    return () => {
      s.remove();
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
          30 Minuten, in denen wir uns gegenseitig spüren. Du erzählst mir, was dich bewegt - und wir schauen gemeinsam, ob GEGENWIND der richtige Weg für dich ist.
        </p>
        <div className="bk-frame">
          <div
            className="calendly-inline-widget bk-cal"
            data-url="https://calendly.com/carina-kolb/vibe-call?hide_gdpr_banner=1&background_color=ffffff&text_color=1a1008&primary_color=c9a96e"
          />
        </div>
      </div>
    </div>
  );
}