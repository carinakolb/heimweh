import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { getThankYouName } from "../lib/thank-you-name.ts";

describe("Name auf der Dankesseite", () => {
  it("übernimmt Vorname und Nachname aus der ThriveCart-Weiterleitung", () => {
    const search = Object.fromEntries(new URLSearchParams("thrivecart%5Bcustomer%5D%5Bfirstname%5D=Anna+Maria&thrivecart%5Bcustomer%5D%5Blastname%5D=M%C3%BCller"));
    assert.equal(getThankYouName(search), "Anna Maria Müller");
  });
  it("unterstützt verschachtelte Daten und bereinigt Leerzeichen", () => {
    assert.equal(getThankYouName({ thrivecart: { customer: { firstname: "  Léa  ", lastname: " Meier " } } }), "Léa Meier");
  });
  it("behält bestehende Namenslinks bei und bleibt ohne Namen neutral", () => {
    assert.equal(getThankYouName({ name: "  Anna   Müller " }), "Anna Müller");
    assert.equal(getThankYouName({}), "");
    assert.equal(getThankYouName({ "thrivecart[customer][firstname]": 123 }), "");
  });
});