import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { describe, it } from "node:test";
import path from "node:path";

const root = process.cwd();

type Lead = {
  slug: string;
  name: string;
  category: string;
  neighborhood: string;
  address: string;
  phone: string;
  email: string | null;
  social: string | null;
  rating: number;
  reviewCount: number;
  hours: string;
  googleMapsUrl: string;
  notes: string;
};

type PreviousSite = {
  name: string;
  liveUrl: string;
  category: string;
};

function readJson<T>(relativePath: string): T {
  return JSON.parse(readFileSync(path.join(root, relativePath), "utf8")) as T;
}

const leads = readJson<Lead[]>("src/data/leads.json");
const previousSites = readJson<PreviousSite[]>("src/data/previous-sites.json");
const phonePattern = /^\(\d{3}\) \d{3}-\d{4}$/;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

describe("verified lead data", () => {
  it("contains exactly 20 businesses", () => {
    assert.equal(leads.length, 20);
  });

  it("gives every lead a valid slug, phone, address, hours, and maps URL", () => {
    const slugs = new Set<string>();

    for (const lead of leads) {
      assert.match(lead.slug, slugPattern, `${lead.name} slug`);
      assert.equal(slugs.has(lead.slug), false, `duplicate slug ${lead.slug}`);
      slugs.add(lead.slug);

      assert.ok(lead.name.trim().length > 0, `${lead.slug} name`);
      assert.match(lead.phone, phonePattern, `${lead.slug} phone`);
      assert.ok(lead.address.includes("CA"), `${lead.slug} address`);
      assert.ok(lead.hours.trim().length > 0, `${lead.slug} hours`);
      assert.ok(lead.neighborhood.trim().length > 0, `${lead.slug} neighborhood`);
      assert.ok(lead.category.trim().length > 0, `${lead.slug} category`);
      assert.equal(typeof lead.rating, "number");
      assert.equal(typeof lead.reviewCount, "number");
      assert.ok(lead.reviewCount > 0, `${lead.slug} reviewCount`);
      assert.match(
        lead.googleMapsUrl,
        /^https:\/\/www\.google\.com\/maps\/place\/\?q=place_id:/,
      );
      assert.equal(lead.email, null, `${lead.slug} should not invent email`);
      if (lead.social) {
        assert.match(lead.social, /^https:\/\//);
      }
    }
  });
});

describe("previous client websites", () => {
  it("keeps the four local storefronts and excludes WessyTrades", () => {
    const local = previousSites.filter(
      (site) =>
        !site.category.toLowerCase().includes("online") &&
        !site.name.toLowerCase().includes("wessytrades"),
    );

    assert.deepEqual(
      local.map((site) => site.name),
      [
        "Hand & Spoon Ice Cream",
        "Racket Swingers",
        "Quickly Boba",
        "Cardzilla Collectibles",
      ],
    );

    for (const site of local) {
      assert.match(site.liveUrl, /^https:\/\//);
    }
  });
});

describe("standalone site pages", () => {
  it("registers a page module for every lead slug", () => {
    const loaderSource = readFileSync(
      path.join(root, "src/sites/load-site.ts"),
      "utf8",
    );
    const pagePath = path.join(root, "src/app/sites/[slug]/page.tsx");

    assert.equal(existsSync(pagePath), true);
    const pageSource = readFileSync(pagePath, "utf8");
    assert.match(pageSource, /generateStaticParams/);
    assert.match(pageSource, /generateMetadata/);

    for (const lead of leads) {
      const siteModule = path.join(root, "src/sites", `${lead.slug}.tsx`);
      assert.equal(existsSync(siteModule), true, `missing page for ${lead.slug}`);
      assert.match(loaderSource, new RegExp(`"${lead.slug}"`));
    }
  });
});
