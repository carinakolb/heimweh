import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { jsPDF } from "jspdf";
import { parseInvoiceAmount } from "@/lib/invoice-amount";
import { getThankYouName } from "@/lib/thank-you-name";

export const Route = createFileRoute("/danke")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Willkommen bei GEGENWIND | Carina Kolb" },
      { name: "description", content: "Dein erster Schritt ist gemacht. Rahmenvertrag und Rechnung zu deiner GEGENWIND Begleitung." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Willkommen bei GEGENWIND" },
      { property: "og:description", content: "Dein erster Schritt ist gemacht. Hier findest du deine Dokumente und die nächsten Schritte." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  validateSearch: (search: Record<string, unknown>) => ({
    name: getThankYouName(search),
    email: typeof search.email === "string" ? search.email : "",
    order: typeof search.order === "string" ? search.order : "",
    amount: parseInvoiceAmount(search["amount"]),
  }),
  component: DankePage,
});

// ---------- Gegenwind PDF Style Helpers ----------
const GREEN: [number, number, number] = [31, 58, 46];
const ORANGE: [number, number, number] = [228, 87, 46];
const BEIGE: [number, number, number] = [233, 223, 207];
const WHITE: [number, number, number] = [255, 255, 255];
const TEXT_MUTED: [number, number, number] = [84, 108, 96];

function gegenwindHeader(doc: jsPDF, title: string, subtitle?: string) {
  const w = doc.internal.pageSize.getWidth();
  // Green header band
  doc.setFillColor(...GREEN);
  doc.rect(0, 0, w, 55, "F");
  // Orange line
  doc.setDrawColor(...ORANGE);
  doc.setLineWidth(0.4);
  doc.line(20, 58, w - 20, 58);

  doc.setTextColor(...WHITE);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(32);
  doc.text(title.toUpperCase(), w / 2, 28, { align: "center" });

  if (subtitle) {
    doc.setTextColor(...ORANGE);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text(subtitle.toUpperCase(), w / 2, 40, { align: "center" });
  }
}

function gegenwindFooter(doc: jsPDF, line: string) {
  const w = doc.internal.pageSize.getWidth();
  const h = doc.internal.pageSize.getHeight();
  doc.setDrawColor(...ORANGE);
  doc.setLineWidth(0.2);
  doc.line(20, h - 18, w - 20, h - 18);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...TEXT_MUTED);
  doc.text(line, w / 2, h - 11, { align: "center" });
}

function setPageBackground(doc: jsPDF) {
  const w = doc.internal.pageSize.getWidth();
  const h = doc.internal.pageSize.getHeight();
  doc.setFillColor(...BEIGE);
  doc.rect(0, 0, w, h, "F");
}

// ---------- Rahmenvertrag PDF ----------
function generateRahmenvertrag(name: string) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const w = doc.internal.pageSize.getWidth();
  const marginX = 22;
  const contentW = w - marginX * 2;

  setPageBackground(doc);
  gegenwindHeader(doc, "GEGENWIND", "Steig auf. Steh zu dir.");

  doc.setTextColor(...WHITE);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Rahmenbedingungen - GEGENWIND Begleitung", w / 2, 50, { align: "center" });

  let y = 72;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(...GREEN);
  const intro = `Schön${name ? ` ${name}` : ""}, dass du da bist. Damit unsere Zusammenarbeit für dich so klar und sicher wie möglich ist, findest du hier die Rahmenbedingungen unserer gemeinsamen Zeit.`;
  doc.text(doc.splitTextToSize(intro, contentW), marginX, y);
  y += 22;

  doc.setDrawColor(...ORANGE);
  doc.setLineWidth(0.2);
  doc.line(marginX, y, w - marginX, y);
  y += 10;

  const sections: Array<[string, string]> = [
    [
      "Unsere Zusammenarbeit",
      "GEGENWIND umfasst 3 Monate persönliche Begleitung: 3 Embodiment-Sessions vor Ort, jeden Monat eine; 3 Coaching-Calls à 45 Minuten und ein Workbook. Das gesamte Programm kostet CHF 2’000. Die Termine vereinbaren wir gemeinsam.",
    ],
    [
      "Terminabsagen",
      "Dein Termin ist für dich reserviert. Absagen sind bis 24 Stunden vor dem vereinbarten Termin kostenfrei möglich. Bei kurzfristigeren Absagen oder Nichterscheinen ohne Meldung wird der vollständige Sessionpreis verrechnet. Ich bitte dich das zu respektieren - so wie ich deinen Prozess respektiere.",
    ],
    [
      "Zahlung",
      "Der vereinbarte Betrag wird vor der ersten Session beglichen. Zahlungsmöglichkeiten: Twint, Banküberweisung oder Bitcoin.",
    ],
    [
      "Wichtiger Hinweis",
      "Meine Begleitung ersetzt keine medizinische oder therapeutische Behandlung. Du gehst diesen Weg in voller Eigenverantwortung - und ich begleite dich dabei so ehrlich, tief und präsent wie ich kann.",
    ],
  ];

  for (const [heading, body] of sections) {
    if (y > 250) {
      doc.addPage();
      setPageBackground(doc);
      y = 28;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(...GREEN);
    doc.text(heading.toUpperCase(), marginX, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10.5);
    doc.setTextColor(...GREEN);
    const lines = doc.splitTextToSize(body, contentW);
    doc.text(lines, marginX, y);
    y += lines.length * 5 + 6;
  }

  if (y > 235) {
    doc.addPage();
    setPageBackground(doc);
    y = 28;
  }

  doc.setDrawColor(...ORANGE);
  doc.setLineWidth(0.2);
  doc.line(marginX, y, w - marginX, y);
  y += 10;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...GREEN);
  doc.text("Ich habe die Rahmenbedingungen gelesen und bin einverstanden.", marginX, y);
  y += 14;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(...TEXT_MUTED);
  doc.text("Ort, Datum:", marginX, y);
  doc.setDrawColor(...GREEN);
  doc.line(marginX + 24, y + 1, marginX + 95, y + 1);
  y += 12;
  doc.text("Unterschrift:", marginX, y);
  doc.line(marginX + 24, y + 1, marginX + 95, y + 1);
  y += 12;
  doc.text("Name:", marginX, y);
  doc.setTextColor(...GREEN);
  doc.text(name || "", marginX + 24, y);
  doc.setDrawColor(...GREEN);
  doc.line(marginX + 24, y + 1, marginX + 95, y + 1);

  gegenwindFooter(doc, "Carina Kolb  ·  Pfingstweidstrasse 31, Zürich  ·  hallo@carinakolb.ch");

  doc.save(`Rahmenvertrag_Gegenwind${name ? `_${name.replace(/\s+/g, "_")}` : ""}.pdf`);
}

// ---------- Rechnung PDF ----------
function generateRechnung(name: string, orderId: string, amountCHF?: number) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const w = doc.internal.pageSize.getWidth();
  const marginX = 22;
  const contentW = w - marginX * 2;

  setPageBackground(doc);
  gegenwindHeader(doc, "CARINA KOLB", "GEGENWIND");

  let y = 78;

  // Customer name
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(...GREEN);
  doc.text((name || "Kundin").toUpperCase(), marginX, y);

  y += 18;

  // Invoice meta
  const today = new Date();
  const dateStr = today.toLocaleDateString("de-CH", { day: "2-digit", month: "2-digit", year: "numeric" });
  const invoiceNo = orderId || `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}${String(today.getDate()).padStart(2, "0")}-${String(Math.floor(Math.random() * 9000) + 1000)}`;
  const hasAmount = typeof amountCHF === "number" && Number.isFinite(amountCHF) && amountCHF > 0;
  const priceStr = hasAmount && typeof amountCHF === "number" ? `CHF ${amountCHF.toFixed(2)}` : "-";
  const totalStr = hasAmount ? priceStr : "Gemäss Bestellung";

  doc.setTextColor(...GREEN);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text(`RECHNUNG #${invoiceNo}`, marginX, y);
  doc.text(dateStr, w - marginX, y, { align: "right" });

  y += 12;

  // Table header - orange band
  const rowH = 11;
  doc.setFillColor(...ORANGE);
  doc.rect(marginX, y, contentW, rowH, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...WHITE);
  const colX = {
    pos: marginX + 4,
    leistung: marginX + 22,
    anzahl: marginX + 86,
    preis: marginX + 106,
    betrag: w - marginX - 4,
  };
  doc.text("POS", colX.pos, y + 7);
  doc.text("LEISTUNG", colX.leistung, y + 7);
  doc.text("ANZAHL", colX.anzahl, y + 7);
  doc.text("PREIS", colX.preis, y + 7);
  doc.text("BETRAG", colX.betrag, y + 7, { align: "right" });

  y += rowH;

  // Row
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(...GREEN);
  doc.text("1", colX.pos, y + 8);
  doc.text("GEGENWIND BEGLEITUNG", colX.leistung, y + 8);
  doc.text("1", colX.anzahl, y + 8);
  doc.text(priceStr, colX.preis, y + 8);
  doc.text(priceStr, colX.betrag, y + 8, { align: "right" });

  y += 16;
  doc.setDrawColor(...ORANGE);
  doc.setLineWidth(0.3);
  doc.line(marginX, y, w - marginX, y);
  y += 9;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...GREEN);
  doc.text("GESAMTSUMME", marginX, y);
  doc.text(totalStr, w - marginX, y, { align: "right" });

  y += 22;

  // Thank-you note
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(...GREEN);
  const note = `Der Betrag wurde bereits über ThriveCart bezahlt. Diese Rechnung dient als Beleg. Vielen Dank für dein Vertrauen.`;
  doc.text(doc.splitTextToSize(note, contentW), marginX, y);

  y += 18;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(...ORANGE);
  doc.text("CARINA KOLB", marginX, y);

  // Footer band - green
  const h = doc.internal.pageSize.getHeight();
  const footerH = 42;
  doc.setFillColor(...GREEN);
  doc.rect(0, h - footerH, w, footerH, "F");
  doc.setDrawColor(...ORANGE);
  doc.setLineWidth(0.3);
  doc.line(0, h - footerH, w, h - footerH);

  const fy = h - footerH + 12;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...WHITE);
  doc.text("CARINA KOLB", marginX, fy);
  doc.text("BANKVERBINDUNG", w / 2 - 20, fy);
  doc.text("KONTAKT", w - marginX - 30, fy);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(...WHITE);
  doc.text("GEGENWIND", marginX, fy + 6);
  doc.text("hallo@carinakolb.ch", marginX, fy + 11);

  doc.text("CH 79 8080 8002 4621 7655 1", w / 2 - 20, fy + 6);
  doc.text("SWIFT-BIC RAIFCH22", w / 2 - 20, fy + 11);

  doc.text("079 612 64 15", w - marginX - 30, fy + 6);
  doc.text("carinakolb.ch", w - marginX - 30, fy + 11);

  doc.save(`Rechnung_Gegenwind_${invoiceNo}.pdf`);
}

// ---------- Page ----------
function DankePage() {
  const { name, order, amount } = Route.useSearch();
  const [downloaded, setDownloaded] = useState<{ vertrag: boolean; rechnung: boolean }>({
    vertrag: false,
    rechnung: false,
  });

  const firstName = name?.split(" ")[0] || "";

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
        {/* Header */}
        <div className="text-center animate-fade-up">
          <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--gold)]">
            Gegenwind · Willkommen
          </p>
          <h1 className="text-display mt-6 text-5xl md:text-7xl leading-[1.05] text-[color:var(--cream)]">
            {firstName ? (
              <>
                Schön, dass du da&nbsp;bist,
                <br />
                <span className="font-medium text-[color:var(--gold)]">{firstName}</span>.
              </>
            ) : (
              <>
                Schön, dass du
                <br />
                <span className="font-medium text-[color:var(--gold)]">da bist</span>.
              </>
            )}
          </h1>
          <div className="mx-auto mt-8 h-px w-24 bg-[color:var(--gold)]/60" />
          <p className="mx-auto mt-8 max-w-xl text-base md:text-lg leading-relaxed text-[color:var(--text-body)] font-light">
            Deine Anmeldung ist angekommen. Ich melde mich innert 48&nbsp;Stunden persönlich
            bei dir, um den ersten Termin zu vereinbaren, und sende dir den Anamnesebogen
            per Mail oder WhatsApp.
          </p>
          <p className="mx-auto mt-4 max-w-xl text-sm text-[color:var(--text-muted)] font-medium">
            Bis dahin - atme. Du hast den ersten Schritt gemacht. Jetzt geht es aufwärts.
          </p>
          <p className="mx-auto mt-6 max-w-xl text-sm text-[color:var(--text-muted)]">
            Deinen Rahmenvertrag und deine Rechnung findest du gleich hier. Lade beide am besten jetzt herunter.
          </p>
        </div>

        {/* Downloads */}
        <div className="mt-20 grid gap-6 md:grid-cols-2">
          <DownloadCard
            label="Rahmenvertrag"
            description="Die Rahmenbedingungen unserer 1:1 Begleitung. Bitte unterschrieben zur ersten Session mitbringen."
            done={downloaded.vertrag}
            onClick={() => {
              generateRahmenvertrag(name);
              setDownloaded((d) => ({ ...d, vertrag: true }));
            }}
          />
          <DownloadCard
            label="Rechnung"
            description="Dein Beleg über die geleistete Zahlung - für deine Unterlagen."
            done={downloaded.rechnung}
            onClick={() => {
              generateRechnung(name, order, amount);
              setDownloaded((d) => ({ ...d, rechnung: true }));
            }}
          />
        </div>

        {/* Next steps */}
        <div className="mt-20 border-t border-[color:var(--gold)]/20 pt-12">
          <h2 className="text-display text-2xl md:text-3xl text-[color:var(--cream)] text-center">
            Wie es weitergeht
          </h2>
          <ol className="mx-auto mt-10 max-w-xl space-y-6 text-[color:var(--text-body)] font-light">
            <Step n="01" text="Lade deinen Rahmenvertrag und deine Rechnung gleich hier oben herunter." />
            <Step n="02" text="Innert 48 Stunden melde ich mich persönlich bei dir für die Terminvereinbarung." />
            <Step n="03" text="Ich sende dir den Anamnesebogen per Mail oder WhatsApp zu." />
            <Step n="04" text="Wir starten unsere gemeinsame Zeit - in deinem Tempo, in deinem Prozess." />
          </ol>
        </div>

        <p className="mt-20 text-center text-xs uppercase tracking-[0.35em] text-[color:var(--text-muted)]">
          Carina Kolb · GEGENWIND
        </p>
      </div>
    </main>
  );
}

function DownloadCard({
  label,
  description,
  done,
  onClick,
}: {
  label: string;
  description: string;
  done: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group relative flex flex-col items-start gap-4 border border-[color:var(--gold)]/30 bg-[color:var(--brand-surface)] p-8 text-left transition-all hover:border-[color:var(--gold)] hover:bg-[color:var(--brand-surface)]"
    >
      <div className="flex w-full items-center justify-between">
        <span className="text-xs uppercase tracking-[0.3em] text-[color:var(--gold)]">PDF</span>
        <span className="text-xs text-[color:var(--text-muted)]">
          {done ? "↻ Erneut laden" : "↓ Herunterladen"}
        </span>
      </div>
      <h3 className="text-display text-3xl text-[color:var(--cream)]">{label}</h3>
      <p className="text-sm leading-relaxed text-[color:var(--text-body)] font-light">
        {description}
      </p>
      <span className="mt-2 inline-block border-b border-[color:var(--gold)] pb-0.5 text-sm tracking-wider text-[color:var(--gold)] transition-all group-hover:border-[color:var(--gold-light)] group-hover:text-[color:var(--gold-light)]">
        {done ? "Nochmal laden" : "Jetzt laden"}
      </span>
    </button>
  );
}

function Step({ n, text }: { n: string; text: string }) {
  return (
    <li className="flex gap-5">
      <span className="text-display text-2xl text-[color:var(--gold)] leading-none pt-1">
        {n}
      </span>
      <span className="flex-1 leading-relaxed">{text}</span>
    </li>
  );
}