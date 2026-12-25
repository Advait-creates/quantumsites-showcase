import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, it } from "node:test";
import path from "node:path";

const root = process.cwd();

type LeadPhoto = { file: string; alt: string };
type SocialLinks = string | string[] | null;

type Lead = {
  slug: string;
  name: string;
  category: string;
  neighborhood: string;
  address: string;
  phone: string;
  email: string | null;
  social: SocialLinks;
  rating: number;
  reviewCount: number;
  hours: string;
  googleMapsUrl: string;
  notes: string;
  story: string;
  tagline: string;
  photos: LeadPhoto[];
  menuOrServices: { items: { price: string | null }[] }[];
};

type PreviousSite = {
  name: string;
  liveUrl: string;
  category: string;
};

function readJson<T>(relativePath: string): T {
  return JSON.parse(readFileSync(path.join(root, relativePath), "utf8")) as T;
}

function normalizeSocial(social: SocialLinks): string[] {
  if (!social) return [];
  return (Array.isArray(social) ? social : [social]).filter((value) =>
    value.startsWith("https://"),
  );
}

const leads = readJson<Lead[]>("src/data/leads.json");
const previousSites = readJson<PreviousSite[]>("src/data/previous-sites.json");
const phonePattern = /^\(\d{3}\) \d{3}-\d{4}$/;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const personalNeedles = [
  "advait",
  "sharma",
  "quantumsites",
  "advait-sharma-portfolio",
];

describe("verified lead data", () => {
  it("contains exactly 50 businesses", () => {
    assert.equal(leads.length, 50);
  });

  it("gives every lead a unique slug and phone plus required listing fields", () => {
    const slugs = new Set<string>();
    const phones = new Set<string>();

    for (const lead of leads) {
      assert.match(lead.slug, slugPattern, `${lead.name} slug`);
      assert.equal(slugs.has(lead.slug), false, `duplicate slug ${lead.slug}`);
      slugs.add(lead.slug);

      assert.match(lead.phone, phonePattern, `${lead.slug} phone`);
      assert.equal(phones.has(lead.phone), false, `duplicate phone ${lead.phone}`);
      phones.add(lead.phone);

      assert.ok(lead.name.trim().length > 0, `${lead.slug} name`);
      assert.ok(lead.address.includes("CA"), `${lead.slug} address`);
      assert.ok(lead.hours.trim().length > 0, `${lead.slug} hours`);
      assert.ok(lead.neighborhood.trim().length > 0, `${lead.slug} neighborhood`);
      assert.ok(lead.category.trim().length > 0, `${lead.slug} category`);
      assert.ok(lead.story.trim().length > 0, `${lead.slug} story`);
      assert.ok(lead.tagline.trim().length > 0, `${lead.slug} tagline`);
      assert.equal(typeof lead.rating, "number");
      assert.equal(typeof lead.reviewCount, "number");
      assert.ok(lead.reviewCount > 0, `${lead.slug} reviewCount`);
      assert.match(lead.googleMapsUrl, /^https:\/\/www\.google\.com\/maps\//);
      assert.equal(lead.email, null, `${lead.slug} should not invent email`);
      for (const url of normalizeSocial(lead.social)) {
        assert.match(url, /^https:\/\//);
      }
    }

    assert.equal(slugs.size, 50);
    assert.equal(phones.size, 50);
  });

  it("keeps Advait personal contact details out of business data", () => {
    const blob = JSON.stringify(leads).toLowerCase();
    for (const needle of personalNeedles) {
      assert.equal(blob.includes(needle), false, `found ${needle} in leads`);
    }
    assert.equal(blob.includes("@gmail."), false);
    assert.equal(blob.includes("mailto:"), false);
  });

  it("stores every referenced photo under public/sites/<slug>/", () => {
    let photoCount = 0;

    for (const lead of leads) {
      assert.ok(lead.photos.length > 0, `${lead.slug} photos`);
      assert.match(lead.photos[0]?.file ?? "", /^photo-1\.(jpg|png|webp)$/);

      for (const photo of lead.photos) {
        photoCount += 1;
        const filePath = path.join(root, "public/sites", lead.slug, photo.file);
        assert.equal(existsSync(filePath), true, `missing ${filePath}`);
        assert.ok(photo.alt.trim().length > 0, `${lead.slug} ${photo.file} alt`);
      }
    }

    assert.equal(photoCount, 171);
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
  it("registers static multi-page routes for every lead slug", () => {
    const routeFiles = [
      "src/app/sites/[slug]/page.tsx",
      "src/app/sites/[slug]/services/page.tsx",
      "src/app/sites/[slug]/gallery/page.tsx",
      "src/app/sites/[slug]/about/page.tsx",
      "src/app/sites/[slug]/contact/page.tsx",
      "src/app/sites/[slug]/layout.tsx",
    ];

    for (const relativePath of routeFiles) {
      const source = readFileSync(path.join(root, relativePath), "utf8");
      assert.match(source, /generateStaticParams/);
      assert.match(source, /generateMetadata/);
    }
  });

  it("gives every business a distinct theme and keeps showcase chrome off the sites", () => {
    const themes = readFileSync(path.join(root, "src/sites/themes.ts"), "utf8");
    const backgrounds = new Set<string>();
    const layouts = new Set<string>();

    for (const lead of leads) {
      assert.match(themes, new RegExp(`"${lead.slug}"`));
    }

    for (const match of themes.matchAll(/bg: "(#[0-9a-fA-F]{3,8})"/g)) {
      backgrounds.add(match[1].toLowerCase());
    }
    for (const match of themes.matchAll(/layout: "([^"]+)"/g)) {
      layouts.add(match[1]);
    }

    assert.equal(backgrounds.size, 50);
    assert.ok(layouts.size >= 6, "sites should use multiple layout architectures");

    const siteSources = [
      "src/components/sites/SiteShell.tsx",
      "src/components/sites/SiteNav.tsx",
      "src/components/sites/HomeView.tsx",
      "src/components/sites/InnerViews.tsx",
      "src/app/sites/[slug]/layout.tsx",
    ];

    for (const relativePath of siteSources) {
      const source = readFileSync(path.join(root, relativePath), "utf8");
      assert.equal(source.includes("Advait"), false, relativePath);
      assert.equal(source.includes("QuantumSites"), false, relativePath);
      assert.equal(source.includes("advait-sharma"), false, relativePath);
    }
  });
});

describe("showcase homepage", () => {
  it("keeps previous work, about copy, and photo-forward business cards", () => {
    const homepage = readFileSync(path.join(root, "src/app/page.tsx"), "utf8");
    const explorer = readFileSync(
      path.join(root, "src/components/showcase/LeadExplorer.tsx"),
      "utf8",
    );

    assert.match(homepage, /Fifty neighborhood businesses/);
    assert.match(homepage, /50 LA sites/);
    assert.match(homepage, /50 LA local business websites/);
    assert.match(homepage, /About QuantumSites/);
    assert.match(homepage, /Previous client websites/);
    assert.match(homepage, /id="previous"/);
    assert.equal(homepage.includes("currently have no official site"), false);
    assert.match(explorer, /Search businesses/);
    assert.match(explorer, /Category/);
    assert.match(explorer, /Neighborhood/);
    assert.match(explorer, /Open Website →/);
    assert.match(explorer, /photos\[0\]/);
  });
});

describe("photo directories", () => {
  it("keeps a public folder for every lead slug", () => {
    const dirs = readdirSync(path.join(root, "public/sites"));
    for (const lead of leads) {
      assert.equal(dirs.includes(lead.slug), true, `missing folder ${lead.slug}`);
    }
  });
});
