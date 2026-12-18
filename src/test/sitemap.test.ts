import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { sitemapStaticPaths, sitemapXML } from "../lib/sitemap.ts";

const root = createRootRoute({ staticData: { sitemap: false } });
const home = createRoute({ getParentRoute: () => root, path: "/", staticData: { sitemap: true } });
const booking = createRoute({ getParentRoute: () => root, path: "buchen", staticData: { sitemap: true } });
const thanks = createRoute({ getParentRoute: () => root, path: "danke", staticData: { sitemap: false } });
const internal = createRoute({ getParentRoute: () => root, path: "internal", staticData: { sitemap: "exclude-subtree" } });
const child = createRoute({ getParentRoute: () => internal, path: "child", staticData: { sitemap: true } });
const router = createRouter({ routeTree: root.addChildren([home, booking, thanks, internal.addChildren([child])]) });

describe("Seitenverzeichnis", () => {
  it("enthält öffentliche Seiten, aber keine Bestätigungen oder ausgeschlossenen Unterbereiche", () => {
    assert.deepEqual(sitemapStaticPaths(router), ["/", "/buchen"]);
  });
  it("verwendet die öffentliche Domain ohne erfundenes Änderungsdatum", () => {
    const xml = sitemapXML("https://souveraensein.ch", [{ path: "/" }, { path: "/buchen" }]);
    assert.ok(xml.includes("<loc>https://souveraensein.ch/</loc>"));
    assert.ok(xml.includes("<loc>https://souveraensein.ch/buchen</loc>"));
    assert.ok(!xml.includes("lastmod"));
    assert.throws(() => sitemapXML("https://souveraensein.ch", [{ path: "//other.example/" }]));
  });
});
