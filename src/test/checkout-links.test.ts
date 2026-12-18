import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { getCtaDestination } from "../lib/checkout-links.ts";

describe("Gespräch oder direkter Kauf", () => {
  it("führt nur Vibecall-Knöpfe zur Gesprächsbuchung", () => {
    assert.equal(getCtaDestination("Buche einen Vibecall"), "/buchen");
    assert.equal(getCtaDestination("Buche einen kostenfreien VIBECALL"), "/buchen");
  });
  it("führt alle anderen Kaufknöpfe direkt zu Carinas Stripe-Zahlungslink", () => {
    for (const label of ["Ich lasse sie raus.", "Ich bleibe stehen.", "Ich steige auf.", "GEGENWIND jetzt buchen"]) {
      assert.equal(getCtaDestination(label), "https://buy.stripe.com/8x24gA6r950p7Vh7QYcwg00");
    }
  });
});