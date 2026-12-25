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

const originalTwentySlugs = [
  "js-auto-repair-2-gardena",
  "eds-barber-shop-gardena",
  "quality-blends-barbershop-hawthorne",
  "rays-automotive-harbor-city",
  "lannies-alterations-lomita",
  "lomita-lock-and-key-lomita",
  "pepe-the-tailor-torrance",
  "tacos-el-parque-gardena",
  "mr-gs-coffee-shop-lomita",
  "sweeties-bakery-gardena",
  "headquarters-barbershop-lomita",
  "el-chapin-barbershop-hawthorne",
  "village-shoe-repair-rolling-hills-estates",
  "desi-hair-dresser-hawthorne",
  "adorable-pet-grooming-salon-torrance",
  "hair-on-style-beauty-salon-lomita",
  "venus-salon-lomita",
  "jungs-alterations-torrance",
  "lr-barber-shop-hawthorne",
  "blue-windmill-bakery-gardena",
];

describe("verified lead data", () => {
  it("contains exactly 50 businesses", () => {
    assert.equal(leads.length, 50);
  });

  it("keeps the original 20 slugs unchanged and in order", () => {
    assert.deepEqual(
      leads.slice(0, 20).map((lead) => lead.slug),
      originalTwentySlugs,
    );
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

  it("includes the newly added categories and neighborhoods", () => {
    const categories = new Set(leads.map((lead) => lead.category));
    const neighborhoods = new Set(leads.map((lead) => lead.neighborhood));

    for (const category of [
      "Watch & Jewelry Repair",
      "Watch Repair",
      "Jewelry & Watch Repair",
      "Dry Cleaner",
      "Bike Shop",
      "Phone Repair",
      "Coffee Shop",
    ]) {
      assert.equal(categories.has(category), true, `missing category ${category}`);
    }

    for (const neighborhood of [
      "Larchmont",
      "Hollywood",
      "Koreatown",
      "University Park",
      "Alhambra",
      "San Gabriel",
      "Monterey Park",
      "Culver City",
      "Redondo Beach",
      "Long Beach",
      "Lakewood",
      "Silver Lake",
    ]) {
      assert.equal(
        neighborhoods.has(neighborhood),
        true,
        `missing neighborhood ${neighborhood}`,
      );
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

  it("gives every site a matching lead lookup and a distinct theme", () => {
    const backgrounds = new Set<string>();
    const displayFonts = new Set<string>();

    for (const lead of leads) {
      const siteModule = path.join(root, "src/sites", `${lead.slug}.tsx`);
      const source = readFileSync(siteModule, "utf8");

      assert.match(
        source,
        new RegExp(`requireLead\\("${lead.slug}"\\)`),
        `${lead.slug} should load its own verified lead`,
      );
      assert.equal(
        source.includes("20 LA sites") || source.includes("50 LA sites"),
        false,
        `${lead.slug} should not render the showcase navbar`,
      );
      assert.match(source, /lead\.phone/, `${lead.slug} should use verified phone`);
      assert.match(source, /lead\.hours/, `${lead.slug} should use verified hours`);
      assert.match(
        source,
        /googleMapsUrl|MapsLink/,
        `${lead.slug} should use the verified maps listing`,
      );

      const background = source.match(/min-h-screen bg-\[#([0-9a-fA-F]{3,8})\]/);
      assert.ok(background, `${lead.slug} should declare a root background theme`);
      assert.equal(
        backgrounds.has(background[1].toLowerCase()),
        false,
        `${lead.slug} reused background #${background[1]}`,
      );
      backgrounds.add(background[1].toLowerCase());

      const displayFont = source.match(
        /const display = ([A-Za-z0-9_]+)\(/,
      );
      assert.ok(displayFont, `${lead.slug} should declare a display font`);
      displayFonts.add(displayFont[1]);
    }

    assert.equal(backgrounds.size, 50);
    assert.ok(
      displayFonts.size >= 30,
      "site themes should keep a wide range of display fonts",
    );
  });
});

describe("showcase homepage", () => {
  it("updates counts and copy from 20 to 50 while keeping previous work", () => {
    const homepage = readFileSync(path.join(root, "src/app/page.tsx"), "utf8");
    const explorer = readFileSync(
      path.join(root, "src/components/showcase/LeadExplorer.tsx"),
      "utf8",
    );

    assert.match(homepage, /Fifty neighborhood businesses/);
    assert.match(homepage, /50 LA sites/);
    assert.match(homepage, /50 LA local business websites/);
    assert.match(homepage, /Previous client websites/);
    assert.match(homepage, /id="previous"/);
    assert.equal(homepage.includes("Twenty neighborhood"), false);
    assert.equal(homepage.includes("20 LA sites"), false);
    assert.match(explorer, /Search businesses/);
    assert.match(explorer, /Category/);
    assert.match(explorer, /Neighborhood/);
  });
});
