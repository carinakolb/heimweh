import { PDFDocument, StandardFonts, rgb, PDFFont, PDFPage } from "pdf-lib";

// ---------- Colors (matches website / client PDF) ----------
const GREEN = rgb(31 / 255, 58 / 255, 46 / 255);
const ORANGE = rgb(228 / 255, 87 / 255, 46 / 255);
const BEIGE = rgb(233 / 255, 223 / 255, 207 / 255);
const WHITE = rgb(1, 1, 1);
const TEXT_MUTED = rgb(84 / 255, 108 / 255, 96 / 255);

// A4 in points (pdf-lib default unit is pt; 1mm = 2.83465pt)
const A4_W = 595.28;
const A4_H = 841.89;
const MM = 2.83465;

type FontSet = { regular: PDFFont; bold: PDFFont; italic: PDFFont };

function wrap(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const test = current ? current + " " + word : word;
    if (font.widthOfTextAtSize(test, size) > maxWidth) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function paintPageBackground(page: PDFPage) {
  page.drawRectangle({ x: 0, y: 0, width: A4_W, height: A4_H, color: BEIGE });
}

function drawHeader(page: PDFPage, fonts: FontSet, title: string, subtitle?: string) {
  // green band
  page.drawRectangle({ x: 0, y: A4_H - 55 * MM, width: A4_W, height: 55 * MM, color: GREEN });
  // orange line
  page.drawLine({
    start: { x: 20 * MM, y: A4_H - 58 * MM },
    end: { x: A4_W - 20 * MM, y: A4_H - 58 * MM },
    thickness: 0.6,
    color: ORANGE,
  });
  const titleSize = 28;
  const titleWidth = fonts.bold.widthOfTextAtSize(title, titleSize);
  page.drawText(title, {
    x: (A4_W - titleWidth) / 2,
    y: A4_H - 30 * MM,
    size: titleSize,
    font: fonts.bold,
    color: WHITE,
  });
  if (subtitle) {
    const subSize = 11;
    const subText = subtitle.toUpperCase();
    const subWidth = fonts.bold.widthOfTextAtSize(subText, subSize);
    page.drawText(subText, {
      x: (A4_W - subWidth) / 2,
      y: A4_H - 42 * MM,
      size: subSize,
      font: fonts.bold,
      color: ORANGE,
    });
  }
}

function drawFooter(page: PDFPage, fonts: FontSet, line: string) {
  page.drawLine({
    start: { x: 20 * MM, y: 18 * MM },
    end: { x: A4_W - 20 * MM, y: 18 * MM },
    thickness: 0.3,
    color: ORANGE,
  });
  const size = 9;
  const width = fonts.italic.widthOfTextAtSize(line, size);
  page.drawText(line, {
    x: (A4_W - width) / 2,
    y: 11 * MM,
    size,
    font: fonts.italic,
    color: TEXT_MUTED,
  });
}

// ---------- Rahmenvertrag ----------
export async function generateRahmenvertragPdf(name: string): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const fonts: FontSet = {
    regular: await doc.embedFont(StandardFonts.Helvetica),
    bold: await doc.embedFont(StandardFonts.HelveticaBold),
    italic: await doc.embedFont(StandardFonts.Helvetica),
  };

  let page = doc.addPage([A4_W, A4_H]);
  paintPageBackground(page);
  drawHeader(page, fonts, "GEGENWIND", "Steig auf. Steh zu dir.");

  const marginX = 22 * MM;
  const contentW = A4_W - marginX * 2;

  // top subtitle band
  const topSubtitle = "Rahmenbedingungen - GEGENWIND Begleitung";
  const topSize = 11;
  const topWidth = fonts.italic.widthOfTextAtSize(topSubtitle, topSize);
  page.drawText(topSubtitle, {
    x: (A4_W - topWidth) / 2,
    y: A4_H - 50 * MM,
    size: topSize,
    font: fonts.italic,
    color: WHITE,
  });

  let y = A4_H - 72 * MM;
  const intro = `Schön${name ? ` ${name}` : ""}, dass du da bist. Damit unsere Zusammenarbeit für dich so klar und sicher wie möglich ist, findest du hier die Rahmenbedingungen unserer gemeinsamen Zeit.`;
  const introLines = wrap(intro, fonts.italic, 11, contentW);
  for (const line of introLines) {
    page.drawText(line, { x: marginX, y, size: 11, font: fonts.italic, color: GREEN });
    y -= 14;
  }
  y -= 8;
  page.drawLine({
    start: { x: marginX, y },
    end: { x: A4_W - marginX, y },
    thickness: 0.4,
    color: ORANGE,
  });
  y -= 14;

  const sections: Array<[string, string]> = [
    [
      "Unsere Zusammenarbeit",
      "GEGENWIND umfasst 3 Monate persönliche Begleitung: 3 Embodiment-Sessions vor Ort, jeden Monat eine; 3 Coaching-Calls à 45 Minuten und ein Workbook. Das gesamte Programm kostet CHF 2’000. Die Termine vereinbaren wir gemeinsam.",
    ],
    [
      "Terminabsagen",
      "Dein Termin ist für dich reserviert. Absagen sind bis 24 Stunden vor dem vereinbarten Termin kostenfrei möglich. Bei kurzfristigeren Absagen oder Nichterscheinen ohne Meldung wird der vollständige Sessionpreis verrechnet.",
    ],
    [
      "Zahlung",
      "Der vereinbarte Betrag wird vor der ersten Session beglichen. Zahlungsmöglichkeiten: Twint, Banküberweisung oder Bitcoin.",
    ],
    [
      "Wichtiger Hinweis",
      "Meine Begleitung ersetzt keine medizinische oder therapeutische Behandlung. Du gehst diesen Weg in voller Eigenverantwortung und ich begleite dich dabei so ehrlich, tief und präsent wie ich kann.",
    ],
  ];

  for (const [heading, body] of sections) {
    if (y < 60 * MM) {
      page = doc.addPage([A4_W, A4_H]);
      paintPageBackground(page);
      y = A4_H - 28 * MM;
    }
    page.drawText(heading.toUpperCase(), { x: marginX, y, size: 12, font: fonts.bold, color: GREEN });
    y -= 16;
    const lines = wrap(body, fonts.regular, 10.5, contentW);
    for (const line of lines) {
      page.drawText(line, { x: marginX, y, size: 10.5, font: fonts.regular, color: GREEN });
      y -= 13;
    }
    y -= 8;
  }

  if (y < 80 * MM) {
    page = doc.addPage([A4_W, A4_H]);
    paintPageBackground(page);
    y = A4_H - 28 * MM;
  }

  page.drawLine({
    start: { x: marginX, y },
    end: { x: A4_W - marginX, y },
    thickness: 0.4,
    color: ORANGE,
  });
  y -= 16;

  page.drawText("Ich habe die Rahmenbedingungen gelesen und bin einverstanden.", {
    x: marginX,
    y,
    size: 11,
    font: fonts.bold,
    color: GREEN,
  });
  y -= 22;

  const drawSignatureRow = (label: string, prefill?: string) => {
    page.drawText(label, { x: marginX, y, size: 10.5, font: fonts.regular, color: TEXT_MUTED });
    if (prefill) {
      page.drawText(prefill, {
        x: marginX + 90,
        y,
        size: 10.5,
        font: fonts.regular,
        color: GREEN,
      });
    }
    page.drawLine({
      start: { x: marginX + 90, y: y - 2 },
      end: { x: marginX + 300, y: y - 2 },
      thickness: 0.4,
      color: GREEN,
    });
    y -= 22;
  };

  drawSignatureRow("Ort, Datum:");
  drawSignatureRow("Unterschrift:");
  drawSignatureRow("Name:", name || undefined);

  drawFooter(page, fonts, "Carina Kolb  ·  Eichstutz 12, 8634 Hombrechtikon");

  return doc.save();
}

// ---------- Rechnung ----------
export interface InvoiceInput {
  name: string;
  orderId: string;
  amountCHF?: number; // actual amount paid in CHF
  productName?: string; // e.g. "GEGENWIND BEGLEITUNG"
  dateISO?: string;
}

export async function generateRechnungPdf(input: InvoiceInput): Promise<Uint8Array> {
  const { name, orderId } = input;
  const amount = input.amountCHF;
  const productName = (input.productName ?? "GEGENWIND BEGLEITUNG").toUpperCase();
  const dateObj = input.dateISO ? new Date(input.dateISO) : new Date();
  const dateStr = dateObj.toLocaleDateString("de-CH", { day: "2-digit", month: "2-digit", year: "numeric" });

  const doc = await PDFDocument.create();
  const fonts: FontSet = {
    regular: await doc.embedFont(StandardFonts.Helvetica),
    bold: await doc.embedFont(StandardFonts.HelveticaBold),
    italic: await doc.embedFont(StandardFonts.Helvetica),
  };

  const page = doc.addPage([A4_W, A4_H]);
  paintPageBackground(page);
  drawHeader(page, fonts, "CARINA KOLB", "GEGENWIND");

  const marginX = 22 * MM;
  const contentW = A4_W - marginX * 2;
  let y = A4_H - 78 * MM;

  page.drawText((name || "Kundin").toUpperCase(), {
    x: marginX,
    y,
    size: 11,
    font: fonts.regular,
    color: GREEN,
  });
  y -= 20;

  const invoiceNo = orderId || `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, "0")}${String(dateObj.getDate()).padStart(2, "0")}`;
  page.drawText(`RECHNUNG #${invoiceNo}`, { x: marginX, y, size: 11, font: fonts.bold, color: GREEN });
  const dateW = fonts.regular.widthOfTextAtSize(dateStr, 11);
  page.drawText(dateStr, { x: A4_W - marginX - dateW, y, size: 11, font: fonts.regular, color: GREEN });
  y -= 18;

  // orange table header
  const rowH = 26;
  page.drawRectangle({ x: marginX, y: y - rowH + 8, width: contentW, height: rowH, color: ORANGE });
  const th = (label: string, x: number, right = false) => {
    const size = 9.5;
    const w = fonts.bold.widthOfTextAtSize(label, size);
    page.drawText(label, {
      x: right ? x - w : x,
      y: y - 8,
      size,
      font: fonts.bold,
      color: WHITE,
    });
  };
  th("POS", marginX + 8);
  th("LEISTUNG", marginX + 50);
  th("ANZAHL", marginX + 245);
  th("PREIS", marginX + 305);
  th("BETRAG", A4_W - marginX - 8, true);
  y -= rowH + 10;

  // row
  const rowSize = 10.5;
  const row = (label: string, x: number, right = false) => {
    const w = fonts.regular.widthOfTextAtSize(label, rowSize);
    page.drawText(label, {
      x: right ? x - w : x,
      y,
      size: rowSize,
      font: fonts.regular,
      color: GREEN,
    });
  };
  const hasAmount = typeof amount === "number" && Number.isFinite(amount) && amount > 0;
  const priceStr = hasAmount && typeof amount === "number" ? `CHF ${amount.toFixed(2)}` : "-";
  const totalStr = hasAmount ? priceStr : "Gemäss Bestellung";
  row("1", marginX + 8);
  row(productName, marginX + 50);
  row("1", marginX + 245);
  row(priceStr, marginX + 305);
  row(priceStr, A4_W - marginX - 8, true);
  y -= 22;

  page.drawLine({
    start: { x: marginX, y },
    end: { x: A4_W - marginX, y },
    thickness: 0.5,
    color: ORANGE,
  });
  y -= 18;

  page.drawText("GESAMTSUMME", { x: marginX, y, size: 11, font: fonts.bold, color: GREEN });
  const totalW = fonts.bold.widthOfTextAtSize(totalStr, 11);
  page.drawText(totalStr, { x: A4_W - marginX - totalW, y, size: 11, font: fonts.bold, color: GREEN });
  y -= 32;

  const note = "Der Betrag wurde bereits über ThriveCart bezahlt. Diese Rechnung dient als Beleg. Vielen Dank für dein Vertrauen.";
  const noteLines = wrap(note, fonts.italic, 10.5, contentW);
  for (const line of noteLines) {
    page.drawText(line, { x: marginX, y, size: 10.5, font: fonts.italic, color: GREEN });
    y -= 13;
  }

  y -= 14;
  page.drawText("CARINA KOLB", { x: marginX, y, size: 14, font: fonts.bold, color: ORANGE });

  // Footer dark band
  const footerH = 42 * MM;
  page.drawRectangle({ x: 0, y: 0, width: A4_W, height: footerH, color: GREEN });
  page.drawLine({
    start: { x: 0, y: footerH },
    end: { x: A4_W, y: footerH },
    thickness: 0.6,
    color: ORANGE,
  });
  const fy = footerH - 12 * MM;
  const drawFooterHead = (label: string, x: number) =>
    page.drawText(label.toUpperCase(), { x, y: fy, size: 10, font: fonts.bold, color: WHITE });
  const drawFooterLine = (label: string, x: number, offset: number) =>
    page.drawText(label, {
      x,
      y: fy - offset,
      size: 9.5,
      font: fonts.regular,
      color: WHITE,
    });

  drawFooterHead("Carina Kolb", marginX);
  drawFooterHead("Bankverbindung", A4_W / 2 - 60);
  drawFooterHead("Kontakt", A4_W - marginX - 90);

  drawFooterLine("GEGENWIND", marginX, 14);
  drawFooterLine("Eichstutz 12", marginX, 27);
  drawFooterLine("8634 Hombrechtikon", marginX, 40);

  drawFooterLine("CH 79 8080 8002 4621 7655 1", A4_W / 2 - 60, 14);
  drawFooterLine("SWIFT-BIC RAIFCH22", A4_W / 2 - 60, 27);

  drawFooterLine("079 612 64 15", A4_W - marginX - 90, 14);
  drawFooterLine("carinakolb.ch", A4_W - marginX - 90, 27);

  return doc.save();
}