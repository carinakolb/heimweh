import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { parseInvoiceAmount } from "../lib/invoice-amount.ts";

describe("parseInvoiceAmount", () => {
  it("übernimmt den tatsächlichen Betrag aus Zahl oder URL-Text", () => {
    assert.equal(parseInvoiceAmount(950), 950);
    assert.equal(parseInvoiceAmount("950.50"), 950.5);
  });

  it("verwirft fehlende, ungültige oder nicht positive Beträge", () => {
    assert.equal(parseInvoiceAmount(undefined), undefined);
    assert.equal(parseInvoiceAmount(""), undefined);
    assert.equal(parseInvoiceAmount("unbekannt"), undefined);
    assert.equal(parseInvoiceAmount(0), undefined);
    assert.equal(parseInvoiceAmount(-10), undefined);
  });
});
