import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { getCtaDestination } from "../lib/checkout-links.ts";

describe("Alle Knöpfe führen zum Vibecall", () => {
  it("führt jeden Knopf zur Gesprächsbuchung, keinen zu Stripe", () => {
    for (const label of ["Buche einen Vibecall", "Ich lasse sie raus.", "Ich bleibe stehen.", "Ich steige auf."]) {
      assert.equal(getCtaDestination(label), "/buchen");
    }
  });
  it("enthält auf der Startseite keinen Stripe-Link", () => {
    const page = readFileSync(new URL("../routes/index.tsx", import.meta.url), "utf8");
    assert.equal(/stripe/i.test(page), false);
  });
});
