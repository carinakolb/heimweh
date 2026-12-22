import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import bridgeAsset from "@/assets/carina-bridge.jpeg.asset.json";
import handsAsset from "@/assets/heimweh-hands.jpeg.asset.json";
import faceAsset from "@/assets/heimweh-face.jpeg.asset.json";
import waterfallAsset from "@/assets/heimweh-waterfall.jpeg.asset.json";
import videoAsset from "@/assets/gegenwind-title.mp4.asset.json";
import titlePosterAsset from "@/assets/gegenwind-title.jpg.asset.json";
import video2Asset from "@/assets/heimweh-video-2.mp4.asset.json";
import video3Asset from "@/assets/heimweh-video-3.mp4.asset.json";

const bridgeImg = bridgeAsset.url;
const handsImg = handsAsset.url;
const faceImg = faceAsset.url;
const waterfallImg = waterfallAsset.url;
const video1 = videoAsset.url;
const video2 = video2Asset.url;
const video3 = video3Asset.url;
const IG_URL = "https://instagram.com/carinakolb_";
const EMAIL = "hallo@carinakolb.ch";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "GEGENWIND - Steig auf, statt dich kleinmachen zu lassen | Carina Kolb" },
      {
        name: "description",
        content:
          "GEGENWIND ist die 1:1 Begleitung für Frauen, die ihren eigenen Weg gehen wollen und dafür nur Widerstand bekommen. Raus aus Selbstzweifeln, rein in deine Stimme.",
      },
      { property: "og:title", content: "GEGENWIND - Steig auf, statt dich kleinmachen zu lassen" },
      {
        property: "og:description",
        content:
          "Für Frauen, die nach ihren Werten leben wollen, auch wenn die ganze Familie dagegen ist. Mit Carina Kolb.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Poppins:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
  component: Index,
});

const CSS = `
.gw *, .gw *::before, .gw *::after { margin:0; padding:0; box-sizing:border-box; }
.gw {
  --ink:var(--brand-forest); --ink2:var(--brand-forest-mid); --ink3:var(--brand-forest-soft);
  --cream:var(--brand-beige); --paper:var(--brand-paper);
  --gold:var(--brand-orange); --gold-l:var(--brand-orange-light); --bronze:var(--brand-orange-deep);
  --body:color-mix(in oklab, var(--cream) 84%, transparent); --muted:color-mix(in oklab, var(--cream) 65%, transparent);
  --line:color-mix(in oklab, var(--cream) 10%, transparent); --line-d:color-mix(in oklab, var(--ink) 14%, transparent);
  background:var(--brand-beige); color:var(--cream); font-family:'Poppins',sans-serif; font-weight:300; line-height:1.8; overflow-x:hidden; position:relative;
}
.gw h1, .gw h2, .gw h3, .gw .shout { font-family:var(--font-display); font-weight:800; text-transform:uppercase; letter-spacing:0.012em; line-height:1.02; }
.gw h1 em, .gw h2 em, .gw h3 em, .gw .shout em { font-style:normal; color:var(--gold); }
.gw p { font-size:clamp(15px,1.45vw,17px); color:var(--body); }
.gw .wrap { max-width:1080px; margin:0 auto; }
.gw .narrow { max-width:820px; }
.gw section { padding:130px 52px; }
.gw .label { display:block; font-size:11px; font-weight:500; letter-spacing:0.3em; text-transform:uppercase; color:var(--gold); margin-bottom:26px; }
.gw .h-xl { font-size:clamp(40px,6.4vw,96px); margin-bottom:44px; }
.gw .h-lg { font-size:clamp(34px,5vw,72px); margin-bottom:40px; }
.gw .lead { font-size:clamp(17px,1.8vw,21px); line-height:1.75; color:var(--cream); margin-bottom:22px; }
.gw .soft { font-family:'Poppins',sans-serif; font-weight:500; font-style:normal; }

.gw .light { background:var(--cream); color:var(--ink); }
.gw .light p { color:color-mix(in oklab, var(--ink) 82%, transparent); }
.gw .light .label { color:var(--bronze); }
.gw .light h2 em, .gw .light .shout em { color:var(--bronze); }
.gw .light .lead { color:var(--ink); }

.gw .reveal { opacity:0; transform:translateY(30px); transition:opacity 0.8s ease, transform 0.8s ease; }
.gw .reveal.visible { opacity:1; transform:none; }
.gw .d1 { transition-delay:0.12s; } .gw .d2 { transition-delay:0.24s; } .gw .d3 { transition-delay:0.36s; }

.gw nav { position:fixed; top:0; left:0; right:0; z-index:100; padding:14px 52px; display:flex; justify-content:space-between; align-items:center; gap:16px; background:color-mix(in oklab, var(--ink) 90%, transparent); backdrop-filter:blur(10px); border-bottom:1px solid var(--line); }
.gw .nav-logo { font-size:12px; font-weight:500; letter-spacing:0.28em; text-transform:uppercase; color:var(--gold); text-decoration:none; }
.gw .nav-cta { font-size:11px; font-weight:500; letter-spacing:0.16em; text-transform:uppercase; color:var(--brand-surface); background:var(--gold); text-decoration:none; padding:11px 20px; transition:background 0.3s; white-space:nowrap; }
.gw .nav-cta:hover { background:var(--gold-l); }

.gw .btn { display:inline-flex; align-items:center; justify-content:center; text-align:center; min-height:56px; font-family:'Poppins',sans-serif; font-size:12px; font-weight:600; letter-spacing:0.18em; text-transform:uppercase; text-decoration:none; padding:18px 44px; min-width:340px; max-width:100%; transition:transform 0.3s, background 0.3s, color 0.3s; cursor:pointer; }
.gw .hero .btn { align-self:flex-start; margin-top:36px; animation:gwUp 1s 1s both; }
.gw .btn-gold { background:var(--gold); color:var(--brand-surface); }
.gw .btn-gold:hover { background:var(--gold-l); transform:translateY(-2px); }
.gw .btn-dark { background:var(--ink); color:var(--brand-surface); }
.gw .btn-dark:hover { background:var(--ink3); transform:translateY(-2px); }

.gw .hero { min-height:100vh; min-height:100svh; display:flex; flex-direction:column; justify-content:flex-end; padding:0 52px 96px; position:relative; overflow:hidden; background:var(--ink); }
.gw .hero-bg { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:center top; z-index:0; }
.gw .hero::after { content:''; position:absolute; inset:0; z-index:0; pointer-events:none; background:linear-gradient(to bottom, color-mix(in oklab, var(--ink) 50%, transparent) 0%, color-mix(in oklab, var(--ink) 55%, transparent) 50%, color-mix(in oklab, var(--ink) 94%, transparent) 100%); }
.gw .hero > *:not(.hero-bg) { position:relative; z-index:1; }
.gw .hero-badge { display:inline-flex; align-self:flex-start; align-items:center; gap:10px; font-family:'Poppins',sans-serif; font-size:12px; font-weight:600; letter-spacing:0.16em; text-transform:uppercase; color:var(--brand-surface); background:var(--gold); padding:11px 20px; margin-bottom:22px; animation:gwUp 1s 0.15s both; }
.gw .hero-badge::before { content:''; width:8px; height:8px; border-radius:50%; background:var(--brand-surface); }
.gw .hero-label { font-size:11px; font-weight:500; letter-spacing:0.3em; text-transform:uppercase; color:var(--gold); margin-bottom:18px; animation:gwUp 1s 0.3s both; }
.gw .hero-title { font-size:clamp(34px,12.4vw,184px); line-height:1; margin-bottom:30px; margin-left:-0.03em; animation:gwUp 1s 0.5s both; }
.gw .hero-slogan { font-family:'Poppins',sans-serif; font-weight:500; font-style:normal; font-size:clamp(21px,2.6vw,36px); line-height:1.25; color:var(--cream); max-width:900px; animation:gwUp 1s 0.8s both; }
.gw .hero-slogan b { font-weight:600; color:var(--gold-l); }
.gw .hero > .hero-video-toggle { position:absolute; z-index:2; bottom:24px; right:24px; width:44px; height:44px; display:flex; align-items:center; justify-content:center; border:1px solid color-mix(in oklab, var(--cream) 45%, transparent); border-radius:50%; background:color-mix(in oklab, var(--ink) 58%, transparent); color:var(--cream); cursor:pointer; backdrop-filter:blur(8px); }
.gw .hero > .hero-video-toggle:hover, .gw .hero > .hero-video-toggle:focus-visible { background:color-mix(in oklab, var(--ink) 85%, transparent); border-color:var(--gold); }

.gw .strip { background:var(--gold); color:var(--brand-surface); padding:22px 52px; display:flex; flex-wrap:wrap; justify-content:space-between; gap:10px 32px; }
.gw .strip span { font-family:var(--font-display); font-weight:800; text-transform:uppercase; font-size:clamp(18px,2.4vw,30px); letter-spacing:0.03em; line-height:1.2; }
.gw .strip span.cut { text-decoration:line-through; text-decoration-thickness:3px; opacity:0.55; }

.gw .cards { display:grid; grid-template-columns:repeat(3,1fr); gap:2px; background:var(--line); margin-top:64px; }
.gw .card { background:var(--ink2); padding:44px 36px 40px; display:flex; flex-direction:column; }
.gw .card-num { font-family:var(--font-display); font-weight:800; font-size:15px; letter-spacing:0.1em; color:var(--gold); margin-bottom:14px; }
.gw .card h3 { font-size:clamp(26px,2.6vw,34px); margin-bottom:26px; }
.gw .card ul { list-style:none; display:flex; flex-direction:column; gap:14px; margin-bottom:30px; }
.gw .card li { font-size:15px; line-height:1.65; color:var(--body); padding-left:18px; position:relative; }
.gw .card li::before { content:''; position:absolute; left:0; top:11px; width:8px; height:2px; background:var(--gold); }
.gw .card-inner { margin-top:auto; padding-top:22px; border-top:1px solid var(--line); font-family:'Poppins',sans-serif; font-weight:500; font-style:normal; font-size:clamp(19px,1.9vw,23px); line-height:1.35; color:var(--gold-l); }

.gw .punch { background:var(--ink2); text-align:center; border-top:1px solid var(--line); border-bottom:1px solid var(--line); }
.gw .punch .shout { font-size:clamp(34px,5.6vw,84px); max-width:1000px; margin:0 auto 48px; }

.gw .saetze { list-style:none; margin:20px 0 56px; border-top:2px solid var(--ink); }
.gw .saetze li { display:flex; align-items:baseline; gap:28px; padding:22px 0 18px; border-bottom:1px solid var(--line-d); }
.gw .saetze .n { font-size:12px; font-weight:600; letter-spacing:0.14em; color:var(--bronze); flex-shrink:0; width:26px; }
.gw .saetze .t { font-family:var(--font-display); font-weight:800; text-transform:uppercase; font-size:clamp(28px,5.2vw,70px); line-height:1.04; letter-spacing:0.012em; color:var(--ink); }

.gw .notbox { border-left:3px solid var(--gold); background:var(--ink2); padding:40px 44px; margin:56px 0; }
.gw .notbox ul { list-style:none; display:flex; flex-direction:column; gap:12px; }
.gw .notbox li { font-size:15px; color:var(--brand-surface); text-decoration:line-through; text-decoration-color:color-mix(in oklab, var(--gold) 70%, transparent); }
.gw .light .notbox p { color:var(--brand-surface); }
.gw .statement { font-family:'Poppins',sans-serif; font-weight:500; font-style:normal; font-weight:600; font-size:clamp(26px,3.4vw,46px); line-height:1.25; color:var(--cream); }
.gw .statement em { font-style:normal; color:var(--gold-l); }
.gw .light .statement { color:var(--ink); } .gw .light .statement em { color:var(--bronze); }

.gw .checks { list-style:none; margin-top:20px; border-top:1px solid var(--line-d); }
.gw .checks li { display:flex; gap:22px; align-items:flex-start; padding:24px 0; border-bottom:1px solid var(--line-d); font-size:clamp(16px,1.7vw,20px); font-weight:400; line-height:1.55; color:var(--ink); }
.gw .checks li::before { content:''; width:14px; height:14px; background:var(--bronze); flex-shrink:0; margin-top:8px; transform:rotate(45deg); }

.gw .cta-bar { padding:56px 52px; background:var(--ink2); display:flex; align-items:center; justify-content:space-between; gap:32px 48px; flex-wrap:wrap; border-top:1px solid var(--line); border-bottom:1px solid var(--line); }
.gw .cta-bar-text { font-family:var(--font-display); font-weight:800; text-transform:uppercase; font-size:clamp(24px,3.2vw,44px); line-height:1.08; color:var(--cream); max-width:640px; }
.gw .cta-bar.gold { background:var(--gold); border:none; }
.gw .cta-bar.gold .cta-bar-text { color:var(--ink); }

.gw .turn { text-align:center; background:radial-gradient(ellipse at center top, color-mix(in oklab, var(--gold) 24%, transparent), transparent 62%), var(--ink2); padding:140px 52px; }
.gw .turn .shout { font-size:clamp(56px,11vw,170px); line-height:0.92; margin-bottom:34px; }
.gw .turn p { max-width:620px; margin:0 auto 44px; font-size:clamp(17px,1.8vw,21px); color:var(--cream); }

.gw .moments { margin-top:64px; border-top:1px solid var(--line); }
.gw .moment { display:grid; grid-template-columns:72px minmax(0,1fr); gap:8px 28px; padding:40px 0; border-bottom:1px solid var(--line); }
.gw .moment-n { font-family:var(--font-display); font-weight:800; font-size:44px; line-height:1; color:color-mix(in oklab, var(--gold) 45%, transparent); }
.gw .moment h3 { font-size:clamp(24px,3vw,40px); margin-bottom:14px; }

.gw .steps { display:grid; grid-template-columns:repeat(3,1fr); gap:2px; background:var(--line); margin:64px 0; }
.gw .step { background:var(--ink2); padding:48px 36px; }
.gw .step-n { font-family:var(--font-display); font-weight:800; font-size:76px; line-height:1; color:color-mix(in oklab, var(--gold) 22%, transparent); margin-bottom:12px; }
.gw .step h3 { font-size:30px; margin-bottom:14px; color:var(--gold-l); }
.gw .step p { font-size:15px; }
.gw .learn { list-style:none; display:flex; flex-direction:column; gap:14px; margin:28px 0 48px; }
.gw .learn li { font-size:clamp(15px,1.5vw,17px); color:var(--body); padding-left:26px; position:relative; }
.gw .learn li::before { content:''; position:absolute; left:0; top:13px; width:12px; height:2px; background:var(--gold); }

.gw .ba { display:grid; grid-template-columns:1fr 1fr; gap:2px; margin:56px 0 64px; }
.gw .ba-col { padding:48px 40px; }
.gw .ba-before { background:var(--paper); }
.gw .ba-after { background:var(--ink); }
.gw .ba-col .label { margin-bottom:28px; }
.gw .ba-after .label { color:var(--gold); }
.gw .ba-col ul { list-style:none; display:flex; flex-direction:column; }
.gw .ba-col li { padding:16px 0; font-size:clamp(15px,1.5vw,17px); line-height:1.55; border-bottom:1px solid var(--line-d); }
.gw .ba-before li { color:color-mix(in oklab, var(--ink) 70%, transparent); }
.gw .ba-after li { color:var(--brand-surface); font-weight:400; border-color:var(--line); }
.gw .ba-col li:last-child { border-bottom:none; }

.gw .quotes { display:grid; grid-template-columns:1fr 1fr; gap:2px; background:var(--line); margin-top:56px; }
.gw .quote { background:var(--ink2); padding:44px 40px; }
.gw .quote .label { margin-bottom:18px; }
.gw .quote-text { font-size:clamp(15px,1.5vw,17px); color:var(--body); margin-bottom:16px; }
.gw .quote-result { font-family:'Poppins',sans-serif; font-weight:500; font-style:normal; font-weight:600; font-size:clamp(19px,2vw,24px); line-height:1.35; color:var(--gold-l); }
.gw .quote-meta { display:block; margin-top:18px; font-size:11px; letter-spacing:0.14em; text-transform:uppercase; color:var(--muted); }

.gw .offer-box { border:1px solid color-mix(in oklab, var(--gold) 30%, transparent); padding:52px 48px; margin-top:56px; background:var(--ink); }
.gw .offer-item { display:grid; grid-template-columns:72px minmax(0,1fr); gap:24px; padding:28px 0; border-bottom:1px solid var(--line); }
.gw .offer-item:first-of-type { padding-top:0; } .gw .offer-item:last-child { border-bottom:none; padding-bottom:0; }
.gw .offer-n { font-family:var(--font-display); font-weight:800; font-size:46px; line-height:1; color:var(--gold); }
.gw .offer-t { font-size:clamp(17px,1.8vw,21px); font-weight:500; color:var(--cream); margin-bottom:6px; line-height:1.4; }
.gw .offer-b { font-size:14px; color:var(--muted); }
.gw .why { border:1px solid color-mix(in oklab, var(--gold) 30%, transparent); border-top:none; padding:36px 48px; background:var(--ink2); }
.gw .price { text-align:center; padding:80px 24px 0; }
.gw .price-amount { font-family:var(--font-display); font-weight:800; font-size:clamp(64px,9vw,120px); line-height:1; color:var(--gold); margin-bottom:14px; }
.gw .price-note { font-size:14px; color:var(--muted); margin-bottom:40px; }

.gw .sig { font-family:'Poppins',sans-serif; font-weight:500; font-style:normal; font-size:30px; color:var(--gold); display:block; margin-top:36px; line-height:1.2; }
.gw .sig-sub { font-size:12px; color:var(--muted); letter-spacing:0.1em; margin-top:8px; }

.gw .faq-item { border-bottom:1px solid var(--line-d); }
.gw .faq-item:first-of-type { border-top:2px solid var(--ink); }
.gw .faq-q { width:100%; background:none; border:none; cursor:pointer; text-align:left; font-family:'Poppins',sans-serif; font-size:clamp(16px,1.7vw,20px); font-weight:500; color:var(--ink); padding:26px 0; display:flex; justify-content:space-between; align-items:flex-start; gap:20px; line-height:1.45; }
.gw .faq-icon { font-size:24px; font-weight:300; line-height:1; color:var(--bronze); flex-shrink:0; transition:transform 0.3s; }
.gw .faq-item.open .faq-icon { transform:rotate(45deg); }
.gw .faq-a { padding:0 0 28px; max-width:760px; }

.gw .final { text-align:center; padding:170px 52px; position:relative; overflow:hidden; background:radial-gradient(ellipse at center, color-mix(in oklab, var(--gold) 20%, transparent) 0%, var(--ink) 66%); }
.gw .final::before { content:'GEGENWIND'; position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); font-family:var(--font-display); font-weight:800; font-size:clamp(90px,24vw,400px); color:color-mix(in oklab, var(--gold) 4.5%, transparent); white-space:nowrap; pointer-events:none; }
.gw .final-inner { position:relative; z-index:1; max-width:980px; margin:0 auto; }
.gw .final .shout { font-size:clamp(46px,9vw,140px); line-height:0.95; margin-bottom:34px; }
.gw .final-body { font-family:'Poppins',sans-serif; font-weight:500; font-style:normal; font-size:clamp(22px,2.6vw,34px); line-height:1.35; color:var(--cream); margin-bottom:52px; }
.gw .final-details { font-size:12px; color:var(--muted); margin-top:30px; letter-spacing:0.06em; line-height:2.1; }

.gw .media-section { padding:0; background:var(--ink); }
.gw .media-frame { display:block; width:100%; overflow:hidden; position:relative; background:var(--ink); }
.gw .media-frame img, .gw .media-frame video { display:block; width:100%; height:100%; object-fit:cover; transition:transform 0.8s ease, opacity 0.6s ease; }
.gw a.media-frame:hover img, .gw a.media-frame:hover video { transform:scale(1.02); opacity:0.92; }
.gw .media-frame video.video-up { object-position:center 25%; }
.gw .media-frame video.video-speaker { object-position:85% 60%; transform:scale(1.18); transform-origin:85% 60%; }
.gw .media-tall { height:min(78vh,760px); }
.gw .media-wide { height:min(62vh,620px); }
.gw .media-video { height:min(72vh,680px); }
.gw .media-caption { position:absolute; left:52px; bottom:36px; right:52px; z-index:2; font-family:var(--font-display); font-weight:800; text-transform:uppercase; font-size:clamp(22px,3.2vw,44px); line-height:1.05; color:var(--cream); text-shadow:0 2px 30px color-mix(in oklab, var(--ink) 70%, transparent); pointer-events:none; }
.gw .media-frame::after { content:''; position:absolute; inset:0; background:linear-gradient(to top, color-mix(in oklab, var(--ink) 72%, transparent), transparent 55%); pointer-events:none; z-index:1; }

.gw footer { padding:48px 52px; border-top:1px solid var(--line); }
.gw .footer-contact { display:flex; flex-direction:column; gap:6px; font-size:12px; color:var(--muted); letter-spacing:0.08em; }
.gw .footer-contact a { color:var(--gold); text-decoration:none; }
.gw .footer-contact a:hover { color:var(--gold-l); }
.gw .footer-copy { font-size:11px; color:color-mix(in oklab, var(--cream) 30%, transparent); margin-top:18px; }

/* Exact palette and surface-specific text contrast. */
.gw .hero, .gw .dark-panel, .gw .cta-bar { --cream:var(--brand-surface); --body:var(--brand-surface); --muted:var(--brand-surface); color:var(--brand-surface); background-color:var(--ink); }
.gw .dark-panel { background:var(--ink); }
.gw .hero-title { color:var(--brand-surface); letter-spacing:-0.045em; }
.gw .light { --body:var(--ink); --muted:var(--ink); }
.gw .light p { color:var(--ink); }
.gw .light .quote, .gw .light .step { background:var(--brand-surface); color:var(--ink); }
.gw .light .quote-result, .gw .light .statement em, .gw .light .step h3 { color:var(--gold); }
.gw .light .quote-meta, .gw .light .sig-sub { color:var(--ink); }
.gw .cta-bar.gold { background:var(--gold); }
.gw .cta-bar.gold .cta-bar-text { color:var(--brand-surface); }
.gw .cta-bar .btn-dark { color:var(--brand-surface); }
.gw footer { color:var(--ink); }
.gw .footer-contact, .gw .footer-copy { color:var(--ink); }
.gw .h-xl { font-size:clamp(34px,5.4vw,76px); }
.gw .h-lg { font-size:clamp(30px,4.6vw,64px); }
.gw .media-caption { color:var(--brand-surface); }

@keyframes gwUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:none; } }

@media (max-width: 980px) {
  .gw .cards { grid-template-columns:1fr 1fr; }
}
@media (max-width: 820px) {
  .gw section { padding:84px 24px; }
  .gw .media-section { padding:0; }
  .gw nav { padding:12px 20px; }
  .gw .nav-logo { font-size:10px; letter-spacing:0.2em; }
  .gw .nav-cta { font-size:10px; padding:10px 14px; letter-spacing:0.1em; }
  .gw .hero { padding:0 24px 64px; }
  .gw .hero-bg { object-position:center center; }
  .gw .hero > .hero-video-toggle { bottom:16px; right:16px; }
  .gw .strip { padding:18px 24px; }
  .gw .cards, .gw .steps, .gw .ba, .gw .quotes { grid-template-columns:1fr; }
  .gw .card { padding:36px 26px; }
  .gw .saetze li { gap:14px; }
  .gw .cta-bar { padding:44px 24px; flex-direction:column; align-items:flex-start; }
  .gw .btn { min-width:0; }
  .gw .cta-bar .btn, .gw .turn .btn, .gw .final .btn, .gw .price .btn, .gw .punch .btn, .gw .hero .btn { width:100%; padding:18px 24px; }
  .gw .price { padding-left:0; padding-right:0; }
  .gw .turn { padding:96px 24px; }
  .gw .final { padding:110px 24px; }
  .gw .notbox, .gw .why { padding:30px 24px; }
  .gw .offer-box { padding:36px 24px; }
  .gw .offer-item { grid-template-columns:52px minmax(0,1fr); gap:16px; }
  .gw .offer-n { font-size:34px; }
  .gw .ba-col, .gw .quote, .gw .step { padding:36px 24px; }
  .gw .moment { grid-template-columns:44px minmax(0,1fr); gap:8px 16px; padding:30px 0; }
  .gw .moment-n { font-size:30px; }
  .gw .media-tall { height:min(70vh,560px); } .gw .media-wide { height:min(52vh,440px); } .gw .media-video { height:min(60vh,520px); }
  .gw .media-caption { left:24px; right:24px; bottom:24px; }
  .gw footer { padding:40px 24px; }
}
@media (prefers-reduced-motion: reduce) {
  .gw .reveal { opacity:1; transform:none; transition:none; }
  .gw .hero-badge, .gw .hero-label, .gw .hero-title, .gw .hero-slogan, .gw .hero .btn { animation:none; }
}
`;

const SPIEGEL: Array<{ title: string; items: string[]; inner: string }> = [
  {
    title: "Am Familientisch",
    items: [
      "Du hörst die Stimmen, bevor jemand spricht: So verhält man sich nicht. Sei ruhig. Wie kannst du nur?",
      "Du lebst deine Werte heimlich, damit niemand enttäuscht ist.",
      "Du fragst alle um Rat, damit du am Ende nichts falsch gemacht hast.",
    ],
    inner: "Eigentlich bist du anderer Meinung. Du schluckst sie nur runter.",
  },
  {
    title: "Im Beruf",
    items: [
      "In Meetings wirst du überhört. Andere reden einfach weiter.",
      "Du hast Ideen und pitchst sie nicht. Du willst mehr Lohn und fragst nicht.",
      "Du sprichst leise und entschuldigst dich ständig.",
    ],
    inner: "Eigentlich weisst du, dass deine Idee die bessere war.",
  },
  {
    title: "Unter Menschen",
    items: [
      "Du lachst leise und verschwindest fast am Tisch.",
      "Du ziehst dich unauffällig an, damit ja niemand hinschaut.",
      "Alle tanzen. Du stehst an der Bar und bist froh, wenn dich keiner bemerkt.",
    ],
    inner: "Eigentlich wärst du so gern einmal zu viel.",
  },
  {
    title: "Mit deinem Potential",
    items: [
      "So viele Ausbildungen. Und trotzdem gehst du damit nicht raus.",
      "Du hältst dein Business klein und traust dich nur, wenn andere vorangehen.",
      "Du likest und repostest. Selbst schreiben? Lieber nicht.",
    ],
    inner: "Eigentlich wüsstest du so viel. Du denkst nur, jemand anderes kann es besser.",
  },
  {
    title: "In Beziehungen",
    items: [
      "Du bleibst, wo es dir nicht guttut: in der Partnerschaft, im Job, im Freundeskreis.",
      "Du bist so fest an deine Familie gebunden, dass sich jede eigene Entscheidung wie Verrat anfühlt.",
      "Du lässt dich führen, statt selbst zu führen.",
    ],
    inner: "Eigentlich willst du gehen. Du wartest nur noch auf Erlaubnis.",
  },
  {
    title: "In dir drin",
    items: [
      "Du bist wütend. Auf die Welt und auf dich.",
      "Morgens nimmst du dir vor, gross zu leuchten. Am Mittag bist du wieder im alten Trott.",
      "Du fühlst dich wie gelähmt und hasst dich dafür, dass du es wieder nicht gesagt hast.",
    ],
    inner: "Eigentlich willst du nur eines: gesehen und gehört werden.",
  },
];

const SAETZE = [
  "Ich bin anderer Meinung.",
  "Es ist okay, wenn du enttäuscht bist.",
  "Ich finde nicht gut, was ihr sagt.",
  "Ich esse keine Tiere.",
  "Ich trinke keinen Alkohol.",
  "Es ist mir egal, wenn ich Umstände mache.",
  "Ich gehe meinen Weg.",
];

const FUERWEN = [
  "du deinen eigenen Weg gehen willst und dafür nur Gegenwind bekommst.",
  "du nach deinen Werten leben willst, dir aber der Mut fehlt, weil die ganze Familie dagegen ist.",
  "du selbstbewusst entscheiden willst, aber emotional zu fest an deine Familie gebunden bist.",
  "du dich aus einer toxischen Beziehung, Partnerschaft oder einem Beruf lösen willst.",
  "du ein riesiges Potential in dir hast und trotzdem ständig denkst: Jemand anderes kann es besser.",
  "du es allen recht machst und alle um Rat fragst, damit du ja nichts falsch machen kannst.",
];

const MOMENTS: Array<[string, string]> = [
  ["Du sagst im Meeting deinen Vorschlag. Und der Raum hört zu.", "Niemand redet weiter. Du entschuldigst dich nicht. Und du fragst nach dem Lohn, den du verdienst."],
  ["Du sitzt am Familientisch und sagst, was du denkst.", "Jemand ist enttäuscht. Du bleibst ruhig sitzen. Es ist okay."],
  ["Du tanzt. Mitten im Raum.", "Laut singen, wild tanzen, auffallen, zu viel sein. Und es ist dir herzlich egal, wer zuschaut."],
  ["Du gehst mit dem raus, was du kannst.", "Dein Event, dein Business, deine Stimme. Allein, wenn es sein muss. Sichtbar und mit Charakter."],
  ["Du lebst, ohne auf Erlaubnis zu warten.", "Du löst dich von dem, was dich klein hält. Du triffst deine Entscheidungen selbst. Und du vertraust dir."],
];

const LERNST = [
  "deine Meinung zu sagen, ohne Angst vor Ablehnung.",
  "Entscheidungen zu treffen, ohne vorher alle zu fragen.",
  "die Enttäuschung anderer auszuhalten, ohne einzuknicken.",
  "dich von dem zu lösen, was dich klein hält.",
  "dir selbst so viel zuzutrauen wie allen anderen.",
];

const FAQ: Array<[string, string]> = [
  ["Ich bin eher ruhig. Ist GEGENWIND trotzdem etwas für mich?", "Ja. Du musst nicht laut werden. Es geht darum, dass du sagen und tun kannst, was dir wichtig ist. Auf deine Art, in deinem Tempo."],
  ["Was, wenn meine Familie nicht mitzieht?", "GEGENWIND ist kein Aufruf, mit allen zu brechen. Du lernst, bei dir zu bleiben, auch wenn jemand enttäuscht ist. Was du danach entscheidest, entscheidest du selbst."],
  ["Was passiert in einer Session?", "Wir arbeiten mit deinem Körper, deinen Emotionen und deiner Stimme. Genau mit den Momenten, in denen du dich sonst zurückhältst. Es ist kein reines Gespräch, sondern ein gehaltener Prozess."],
  ["Muss ich schon Erfahrung mit Körperarbeit haben?", "Nein. Du wirst achtsam begleitet. Du musst nichts richtig machen und nichts leisten."],
  ["Ist GEGENWIND Therapie?", "Nein. GEGENWIND ersetzt keine Psychotherapie. Es ist eine körperorientierte Begleitung für Selbstvertrauen, Standhaftigkeit und eine eigene Stimme."],
  ["Was ist in GEGENWIND enthalten?", "Drei Monate persönliche 1:1 Begleitung: drei Embodiment-Sessions vor Ort, jeden Monat eine; drei Coaching-Calls à 45 Minuten und ein Workbook. Im kostenfreien Vibecall klären wir, ob es zu dir und deinem Anliegen passt."],
  ["Wo findet es statt?", "In Zürich. Die Sessions finden live und in Präsenz statt. Den genauen Ort schicke ich dir nach der Buchung."],
];

function CtaBar({ text, button, gold }: { text: string; button: string; gold?: boolean }) {
  const buttonClass = gold ? "btn btn-dark reveal d1" : "btn btn-gold reveal d1";
  return (
    <div className={gold ? "cta-bar gold" : "cta-bar"}>
      <p className="cta-bar-text reveal">{text}</p>
      <Link to="/buchen" className={buttonClass}>{button}</Link>
    </div>
  );
}

function Media({ children, size, caption }: { children: ReactNode; size: string; caption: string }) {
  return (
    <section className="media-section">
      <a href={IG_URL} target="_blank" rel="noopener noreferrer" className={`media-frame ${size}`} aria-label="Carina Kolb auf Instagram">
        {children}
        <span className="media-caption">{caption}</span>
      </a>
    </section>
  );
}

function Index() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [heroPlaying, setHeroPlaying] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayingState = () => setHeroPlaying(!video.paused);
    const startIfAllowed = () => {
      if (motionPreference.matches || document.hidden) return;
      video.play().catch(() => setHeroPlaying(false));
    };
    const handleMotionPreference = () => {
      if (motionPreference.matches) video.pause();
      else startIfAllowed();
    };
    const handleVisibility = () => {
      if (!document.hidden) startIfAllowed();
    };

    video.addEventListener("play", syncPlayingState);
    video.addEventListener("pause", syncPlayingState);
    motionPreference.addEventListener("change", handleMotionPreference);
    document.addEventListener("visibilitychange", handleVisibility);
    handleMotionPreference();
    syncPlayingState();

    return () => {
      video.pause();
      video.removeEventListener("play", syncPlayingState);
      video.removeEventListener("pause", syncPlayingState);
      motionPreference.removeEventListener("change", handleMotionPreference);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const toggleHeroVideo = () => {
    const video = heroVideoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => setHeroPlaying(false));
    else video.pause();
  };

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    document.querySelectorAll(".gw .reveal").forEach((el) => obs.observe(el));

    const videos = Array.from(document.querySelectorAll<HTMLVideoElement>(".gw video:not([data-hero-video])"));
    const playVideo = (video: HTMLVideoElement) => {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.preload = "auto";
      video.play().catch(() => {});
    };

    videos.forEach((video) => {
      video.load();
      playVideo(video);
      video.addEventListener("loadeddata", () => playVideo(video));
      video.addEventListener("canplay", () => playVideo(video));
    });

    const videoObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) playVideo(e.target as HTMLVideoElement);
        });
      },
      { threshold: 0, rootMargin: "55% 0px" }
    );
    videos.forEach((el) => videoObs.observe(el));

    const resumeVideos = () => {
      if (!document.hidden) videos.forEach(playVideo);
    };
    document.addEventListener("visibilitychange", resumeVideos);

    return () => {
      obs.disconnect();
      videoObs.disconnect();
      document.removeEventListener("visibilitychange", resumeVideos);
    };
  }, []);

  return (
    <div className="gw">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <nav>
        <Link to="/" className="nav-logo">Carina Kolb</Link>
        <Link to="/buchen" className="nav-cta">Buche einen Vibecall</Link>
      </nav>

      {/* HERO */}
      <header className="hero">
        <video
          ref={heroVideoRef}
          data-hero-video
          src={video1}
          poster={titlePosterAsset.url}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="hero-bg"
          aria-hidden="true"
        />
        <button type="button" className="hero-video-toggle" onClick={toggleHeroVideo} aria-label={heroPlaying ? "Video pausieren" : "Video abspielen"}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {heroPlaying ? <path d="M6 4h4v16H6zm8 0h4v16h-4z" /> : <path d="M7 4v16l14-8z" />}
          </svg>
        </button>
        <p className="hero-badge">Early Bird noch bis 23.12.</p>
        <p className="hero-label">Für Frauen, die ihren eigenen Weg gehen</p>
        <h1 className="hero-title">Gegen<em>wind</em></h1>
        <p className="hero-slogan">
          Wie du mit dem Gegenwind <b>aufsteigst</b>, statt dich von ihm auf den Boden drücken zu lassen.
        </p>
        <Link to="/buchen" className="btn btn-gold">Ich will aufsteigen.</Link>
      </header>

      <div className="strip" aria-label="Zu leise, zu anders, zu viel? Genau richtig.">
        <span className="cut">Zu leise</span>
        <span className="cut">Zu anders</span>
        <span className="cut">Zu viel</span>
        <span>Genau richtig.</span>
      </div>

      {/* WERTSCHÄTZUNG */}
      <section className="light">
        <div className="wrap">
          <span className="label reveal">Bevor wir anfangen</span>
          <h2 className="h-xl reveal d1">Du bist nicht zu leise.<br /><em>Du wurdest leise gemacht.</em></h2>
          <div className="narrow">
            <p className="lead reveal">
              Du hast Werte, für die du brennst. Ideen, die gut sind. Eine Meinung, die zählt. Und einen Kopf, der verdammt schlagfertig ist.
            </p>
            <p className="reveal" style={{ marginBottom: 22 }}>
              Nur hört das niemand. Weil du früh gelernt hast, dass es sicherer ist, still zu sein, keine Umstände zu machen und zuerst alle anderen zu fragen. So kannst du nichts falsch machen. Und so lebst du ein Leben, das andere für dich entschieden haben.
            </p>
            <p className="statement reveal">GEGENWIND ist für die Frau, die das nicht mehr mitmacht. <em>Auch wenn die ganze Familie dagegen ist.</em></p>
          </div>
        </div>
      </section>

      <Media size="media-video" caption="Du musst nicht zurück. Du darfst deinen Weg gehen.">
        <img src={bridgeImg} alt="Frau geht entschlossen ihren eigenen Weg" loading="lazy" />
      </Media>

      <CtaBar gold text="Leise war gestern." button="Ich mache das nicht mehr mit." />

      {/* SPIEGEL */}
      <section id="kennst" className="dark-panel">
        <div className="wrap">
          <span className="label reveal">Kommt dir das bekannt vor?</span>
          <h2 className="h-xl reveal d1">In deinem Kopf sagst du es.<br /><em>Laut sagst du es nie.</em></h2>
          <div className="cards">
            {SPIEGEL.map((c, i) => (
              <div className="card reveal" key={c.title}>
                <span className="card-num">0{i + 1}</span>
                <h3>{c.title}</h3>
                <ul>
                  {c.items.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <p className="card-inner">{c.inner}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PUNCH */}
      <section className="punch dark-panel">
        <p className="shout reveal">
          Die Frau in deinem Kopf ist stark, mutig und unerschütterlich.<br />
          <em>Es gibt sie. Sie kam nur noch nie raus.</em>
        </p>
        <Link to="/buchen" className="btn btn-gold reveal d1">Ich lasse sie raus.</Link>
      </section>

      {/* SÄTZE */}
      <section className="light">
        <div className="wrap">
          <span className="label reveal">Sätze, die du bald laut aussprichst</span>
          <ol className="saetze">
            {SAETZE.map((t, i) => (
              <li className="reveal" key={t}>
                <span className="n">0{i + 1}</span>
                <span className="t">{t}</span>
              </li>
            ))}
          </ol>
          <p className="statement reveal">Ohne Herzrasen. <em>Ohne dich danach drei Tage lang zu erklären.</em></p>
        </div>
      </section>

      <CtaBar text="Deine Stimme zählt." button="Ich sage es laut." />

      <Media size="media-tall" caption="Bei dir bleiben. Auch wenn es stürmt.">
        <img src={handsImg} alt="Hände, die den eigenen Bauch halten" loading="lazy" />
      </Media>

      {/* REFRAME */}
      <section className="light">
        <div className="wrap">
          <span className="label reveal">Die Wahrheit über Gegenwind</span>
          <h2 className="h-xl reveal d1">Ein Flugzeug hebt nicht mit Rückenwind ab.<br /><em>Es startet gegen den Wind.</em></h2>
          <div className="narrow">
            <p className="lead reveal">
              Das Kopfschütteln am Tisch, der Widerstand deiner Familie, das ewige „Wie kannst du nur?“ sind kein Beweis, dass du falsch liegst. Sie sind der Beweis, dass du dich bewegst.
            </p>
            <p className="reveal">
              Bisher hast du gelernt, dich zu ducken, sobald der Wind kommt. In GEGENWIND lernst du, stehen zu bleiben und ihn zu nutzen. Was dich bis heute auf den Boden gedrückt hat, trägt dich dann nach oben.
            </p>
            <div className="notbox reveal">
              <span className="label">GEGENWIND ist nicht</span>
              <ul>
                <li>ein Programm, das dich zu jemandem macht, der du nicht bist</li>
                <li>noch ein Mindset-Spruch für den Badezimmerspiegel</li>
                <li>eine Anleitung, hart und kalt zu werden</li>
              </ul>
            </div>
            <p className="statement reveal">Du musst nicht anders werden. <em>Du musst nur aufhören, dich zurückzuhalten.</em></p>
          </div>
        </div>
      </section>

      <CtaBar gold text="Genug geduckt?" button="Ich stelle mich in den Wind." />

      {/* FÜR WEN */}
      <section className="light">
        <div className="wrap">
          <span className="label reveal">Für wen</span>
          <h2 className="h-lg reveal d1">Gegenwind ist für dich, wenn</h2>
          <ul className="checks">
            {FUERWEN.map((t) => <li className="reveal" key={t}>{t}</li>)}
          </ul>
        </div>
      </section>

      <Media size="media-video" caption="Raum einnehmen ist kein Talent. Es ist eine Entscheidung.">
        <video src={video3} muted loop playsInline autoPlay preload="auto" />
      </Media>

      {/* WENDE */}
      <section className="turn dark-panel">
        <span className="label reveal">Und dann</span>
        <p className="shout reveal d1">dreht <em>der Wind.</em></p>
        <p className="reveal d2">Nicht weil plötzlich alle einverstanden sind. Sondern weil du stehen bleibst.</p>
        <Link to="/buchen" className="btn btn-gold reveal d3">Ich bleibe stehen.</Link>
      </section>

      {/* DESIRE */}
      <section className="light">
        <div className="wrap">
          <span className="label reveal">Lass uns vorspulen</span>
          <h2 className="h-xl reveal d1">So sieht es aus,<br /><em>wenn du Raum einnimmst.</em></h2>
          <div className="moments">
            {MOMENTS.map(([title, body], i) => (
              <div className="moment reveal" key={title}>
                <span className="moment-n">0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBar text="Dieses Leben wartet nicht auf Erlaubnis." button="Ich nehme meinen Raum ein." />

      {/* METHODE */}
      <section className="light">
        <div className="wrap">
          <span className="label reveal">Wie es wirkt</span>
          <h2 className="h-xl reveal d1">Nicht lauter werden.<br /><em>Standhaft werden.</em></h2>
          <p className="lead narrow reveal d2">
            Selbstzweifel sitzen nicht im Kopf. Sie sitzen im Körper: im engen Hals, im flachen Atem, im Wegducken. Deshalb arbeiten wir genau dort.
          </p>
          <div className="steps reveal">
            <div className="step">
              <div className="step-n">01</div>
              <h3>Stand</h3>
              <p>Du lernst, im Körper stehen zu bleiben, wenn Widerstand kommt. Ohne dich zu ducken. Ohne zu erstarren.</p>
            </div>
            <div className="step">
              <div className="step-n">02</div>
              <h3>Stimme</h3>
              <p>Die Sätze aus deinem Kopf kommen raus. Zuerst in einem sicheren Raum. Dann am Tisch, im Meeting, im Leben.</p>
            </div>
            <div className="step">
              <div className="step-n">03</div>
              <h3>Aufwind</h3>
              <p>Kritik, Kopfschütteln, Widerstand: Was dich gebremst hat, wird zu dem, was dich trägt.</p>
            </div>
          </div>
          <div className="narrow">
            <h3 className="reveal" style={{ fontSize: "clamp(26px,3vw,40px)" }}>In Gegenwind lernst du:</h3>
            <ul className="learn reveal">
              {LERNST.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <p className="statement reveal">Du wirst nicht perfekt. <em>Du wirst unübersehbar.</em></p>
          </div>
        </div>
      </section>

      <CtaBar gold text="Stand. Stimme. Aufwind." button="Ich werde standhaft." />

      <Media size="media-video" caption="Schwach sein dürfen. Und trotzdem vorangehen.">
        <video src={video2} muted loop playsInline autoPlay preload="auto" className="video-up" />
      </Media>

      {/* VORHER / NACHHER */}
      <section className="light">
        <div className="wrap">
          <h2 className="h-xl reveal">So kommst du.<br /><em>So gehst du.</em></h2>
          <div className="ba reveal d1">
            <div className="ba-col ba-before">
              <span className="label">So kommst du vielleicht</span>
              <ul>
                <li>leise, angepasst, fremdbestimmt.</li>
                <li>voller Selbstzweifel und mit dem Gefühl, eine Aussenseiterin zu sein.</li>
                <li>wütend auf dich, weil du es wieder nicht gesagt hast.</li>
                <li>gebunden an die Meinung deiner Familie.</li>
                <li>mit einem Potential, das niemand sieht.</li>
              </ul>
            </div>
            <div className="ba-col ba-after">
              <span className="label">So gehst du</span>
              <ul>
                <li>mit einer Stimme, die man hört.</li>
                <li>mit Entscheidungen, die deine sind.</li>
                <li>standhaft, auch wenn jemand enttäuscht ist.</li>
                <li>frei von dem, was dich klein gehalten hat.</li>
                <li>sichtbar mit allem, was du kannst.</li>
              </ul>
            </div>
          </div>
          <p className="statement reveal">Du gehst nicht als neue Person. <em>Du gehst als die, die du in deinem Kopf schon immer warst.</em></p>
        </div>
      </section>

      <CtaBar text="Diese Version von dir gibt es schon." button="Ich hole sie raus." />

      {/* STIMMEN */}
      <section className="light">
        <div className="wrap">
          <span className="label reveal">Stimmen</span>
          <h2 className="h-xl reveal d1">Was passiert, wenn eine Frau aufhört,<br /><em>sich klein zu halten.</em></h2>
          <div className="quotes">
            <div className="quote reveal">
              <span className="label">Klar vor der eigenen Familie</span>
              <p className="quote-text">"Ich habe gerade mein schönstes, ehrlichstes Gespräch mit meiner Mutter gehabt. Ich konnte ihr ganz ehrlich sagen, wie mich alles verletzt hat, und konnte klar zu mir und meinen Grenzen und Bedürfnissen stehen."</p>
              <p className="quote-result">Wir sind am Schluss weinend in den Armen gelegen. Das hat so gut getan.</p>
              <span className="quote-meta">Nach der Begleitung</span>
            </div>
            <div className="quote reveal d1">
              <span className="label">Stark im Beruf</span>
              <p className="quote-text">"Heute Morgen hatte ich in der Arbeit direkt ein super schwieriges Thema. Aber nicht mal das hat mich geärgert und ich konnte es ohne Aufschieben direkt angehen."</p>
              <p className="quote-result">Motiviert. Und das mitten im Alltag.</p>
              <span className="quote-meta">Nach der Begleitung</span>
            </div>
            <div className="quote reveal">
              <span className="label">Mehr Tatendrang</span>
              <p className="quote-text">"Ich fühle mich weiterhin recht ausgeglichen und mehr bei mir. Gerade fühlt sich alles voll in Ordnung an, so wie es ist."</p>
              <p className="quote-result">Ich merke, dass ich jetzt viel mehr Tatendrang spüre als in den letzten Wochen.</p>
              <span className="quote-meta">Wochen nach der Begleitung</span>
            </div>
            <div className="quote reveal d1">
              <span className="label">Gehalten und verstanden</span>
              <p className="quote-text">"Vielen Dank für diese wundervolle, tiefe und transformierende Session. Ich habe mich unglaublich verstanden, gehalten und gut aufgehoben gefühlt."</p>
              <p className="quote-result">Es wirkt nach. Und wird jeden Tag noch leichter.</p>
              <span className="quote-meta">Session-Feedback</span>
            </div>
          </div>
        </div>
      </section>

      <CtaBar gold text="Jetzt bist du dran." button="Ich halte mich nicht mehr klein." />

      <Media size="media-tall" caption="Du darfst gesehen werden.">
        <img src={faceImg} alt="Frau mit geschlossenen Augen, ganz bei sich" loading="lazy" />
      </Media>

      {/* ANGEBOT */}
      <section id="angebot" className="dark-panel">
        <div className="wrap">
          <span className="label reveal">Das Angebot</span>
          <h2 className="h-xl reveal d1">Gegenwind.<br /><em>Meine 1:1 Begleitung für dich.</em></h2>
          <p className="lead narrow reveal d2">Drei Monate für deinen eigenen Weg. Nicht noch mehr Meinungen darüber, was du tun solltest. Sondern Raum, um dich selbst zu spüren, deine Werte ernst zu nehmen und für deine Entscheidungen einzustehen.</p>

          <div className="offer-box reveal">
            <span className="label">3 Monate. Persönlich. Für dich.</span>
            <div className="offer-item">
              <span className="offer-n">01</span>
              <div>
                <h3 className="offer-t">3 EMBODIMENT-SESSIONS VOR ORT</h3>
                <p className="offer-b">Jeden Monat eine Session mit mir. Wir arbeiten mit deinem Körper und deinen Emotionen, dort, wo du dich zurückhältst, obwohl du eigentlich etwas anderes willst. Du darfst üben, Raum einzunehmen und bei dir zu bleiben.</p>
              </div>
            </div>
            <div className="offer-item">
              <span className="offer-n">02</span>
              <div>
                <h3 className="offer-t">3 COACHING-CALLS À 45 MINUTEN</h3>
                <p className="offer-b">Raum für deine konkreten Situationen: das Gespräch mit deiner Familie, die Grenze in deiner Beziehung, die Entscheidung im Beruf. Wir schauen auf deine Werte und darauf, wie dein nächster eigener Schritt aussehen kann.</p>
              </div>
            </div>
            <div className="offer-item">
              <span className="offer-n">03</span>
              <div>
                <h3 className="offer-t">DEIN WORKBOOK</h3>
                <p className="offer-b">Dein persönlicher Begleiter zum Reflektieren und Festhalten. Damit du deine Erkenntnisse nicht nur im Gespräch spürst, sondern sie auch in deinen Alltag mitnimmst.</p>
              </div>
            </div>
          </div>
          <div className="why reveal">
            <p className="offer-t">DU MUSST DICH NICHT GEGEN ALLE STELLEN. DU DARFST DICH FÜR DICH ENTSCHEIDEN.</p>
            <p className="offer-b">Körperarbeit, Coaching und Reflexion greifen ineinander. Für mehr Vertrauen in dich und einen Weg, der zu deinen Werten passt, auch wenn nicht alle mitgehen.</p>
          </div>
          <div className="price reveal">
            <p className="price-amount" style={{ fontSize: "clamp(40px,7vw,96px)", textTransform: "uppercase" }}>Early Bird</p>
            <p className="price-note" style={{ color: "var(--gold)", fontWeight: 600, marginBottom: 8 }}>Noch bis 23.12.</p>
            <p className="price-note">Für das gesamte Programm über 3 Monate.<br />3 Embodiment-Sessions vor Ort · 3 Coaching-Calls à 45 Minuten · 1 Workbook</p>
            <p className="offer-b" style={{ marginBottom: 24 }}>Bereit für deinen eigenen Weg? Im kostenfreien Vibecall schauen wir gemeinsam, ob GEGENWIND zu dir passt.</p>
            <Link to="/buchen" className="btn btn-gold">Buche einen kostenfreien Vibecall</Link>
          </div>
        </div>
      </section>

      {/* CARINA */}
      <section className="light">
        <div className="wrap">
          <span className="label reveal">Wer ich bin</span>
          <h2 className="h-xl reveal d1">Ich passe in keine Reihe.<br /><em>Und genau das ist meine Stärke.</em></h2>
          <div className="narrow">
            <p className="lead reveal">
              Ich bin alles andere als perfekt. Ich baue mir meine Welt so, wie sie mir gefällt. Und ich habe gelernt, jeden Gegenwind als Aufwind zu nutzen.
            </p>
            <p className="reveal" style={{ marginBottom: 18 }}>
              Ich gehe für Tiere auf die Strasse. Ich führe Gespräche, ohne mich aus der Ruhe bringen zu lassen. Ich darf schwach sein, zusammenbrechen, mich dem Leben ganz hingeben. Und gleichzeitig vorangehen.
            </p>
            <p className="reveal">
              Neben mir sollst du dich nicht klein fühlen. Du sollst merken, was in dir steckt.
            </p>
            <div className="notbox reveal">
              <p>Ich arbeite körperorientiert und traumasensibel. Ich kitzle das Potential aus dir heraus, das du selbst noch nicht siehst, und gebe dir die Standhaftigkeit, es zu leben.</p>
            </div>
            <span className="sig reveal">Carina</span>
            <p className="sig-sub reveal">Somatic Coach · Core Emotional Bodywork · Zürich</p>
          </div>
        </div>
      </section>

      <Media size="media-wide" caption="Was dich bremsen sollte, trägt dich.">
        <img src={waterfallImg} alt="Frau am Wasserfall" loading="lazy" />
      </Media>

      <CtaBar gold text="Lerne mich im Vibecall persönlich kennen." button="Buche einen Vibecall" />

      {/* FAQ */}
      <section className="light">
        <div className="wrap narrow">
          <h2 className="h-lg reveal">Häufige Fragen</h2>
          {FAQ.map(([q, a], i) => (
            <div className={openFaq === i ? "faq-item open" : "faq-item"} key={q}>
              <button type="button" className="faq-q" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                {q}
                <span className="faq-icon" aria-hidden="true">+</span>
              </button>
              {openFaq === i ? <p className="faq-a">{a}</p> : null}
            </div>
          ))}
        </div>
      </section>

      {/* FINAL */}
      <section className="final dark-panel">
        <div className="final-inner">
          <span className="label reveal">Hör gut zu</span>
          <p className="shout reveal d1">Du bist verdammt gut<br /><em>für diese Welt.</em></p>
          <p className="final-body reveal d2">
            Hör auf, auf Erlaubnis zu warten.<br />
            Stell dich in den Wind.
          </p>
          <div className="reveal d3">
            <Link to="/buchen" className="btn btn-gold">Ich steige auf.</Link>
          </div>
          <p className="final-details reveal">
            3 Monate persönliche 1:1 Begleitung mit Carina Kolb<br />
            <strong style={{ color: "var(--gold)" }}>Early Bird noch bis 23.12.</strong><br />
            Dein erster Schritt: ein kostenfreier Vibecall.
          </p>
        </div>
      </section>

      <footer>
        <div className="footer-contact">
          <a href={IG_URL} target="_blank" rel="noopener noreferrer">@carinakolb_</a>
          <a href="tel:+41796126415">079 612 64 15</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <span>Zürich</span>
        </div>
        <p className="footer-copy">© 2026 Carina Kolb · Zürich</p>
      </footer>
    </div>
  );
}
