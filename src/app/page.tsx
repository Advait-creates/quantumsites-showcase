import { LeadExplorer } from "@/components/showcase/LeadExplorer";
import { getCategories, getNeighborhoods, leads } from "@/data/leads";
import { previousClientSites } from "@/data/previous-sites";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f6f0e6] text-[#1c1712]">
      <header className="border-b border-[#e4d8c6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-serif text-2xl">QuantumSites</p>
          <nav className="flex flex-wrap gap-4 text-sm">
            <a href="#about" className="underline-offset-4 hover:underline">
              About
            </a>
            <a href="#previous" className="underline-offset-4 hover:underline">
              Previous work
            </a>
            <a href="#ready" className="underline-offset-4 hover:underline">
              50 LA sites
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <p className="text-xs tracking-[0.32em] text-[#9a3412] uppercase">
            LA Local Business Showcase
          </p>
          <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-[1.05] md:text-7xl">
            Fifty neighborhood businesses, each with a site that already feels
            like theirs.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5c5146]">
            QuantumSites is a working collection of custom websites for Los
            Angeles area storefronts. Built by{" "}
            <a
              href="https://advait-sharma-portfolio.vercel.app"
              className="underline underline-offset-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              Advait Sharma
            </a>
            . Source on{" "}
            <a
              href="https://github.com/Advait-creates/quantumsites-showcase"
              className="underline underline-offset-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            .
          </p>
        </section>

        <section id="about" className="border-y border-[#e4d8c6] bg-[#1c1712] text-[#f6f0e6]">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-xs tracking-[0.28em] text-[#e7b089] uppercase">
                About QuantumSites
              </p>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl">
                An LA studio portfolio built for real storefronts.
              </h2>
            </div>
            <div className="grid gap-4 text-base leading-8 text-[#e8dccb]">
              <p>
                QuantumSites designs complete, multi-page websites for
                neighborhood businesses: barbershops, bakeries, auto shops,
                tailors, cafes, and the other trades that keep Los Angeles
                moving.
              </p>
              <p>
                Every site in this collection is tailored to the business —
                photography, hours, services, reviews, and a direct line to
                call. The work is meant to feel finished enough to walk into a
                shop and present on the spot.
              </p>
            </div>
          </div>
        </section>

        <section id="previous" className="border-b border-[#e4d8c6] bg-[#efe6d8]">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <p className="text-xs tracking-[0.28em] text-[#9a3412] uppercase">
              Previous client websites
            </p>
            <h2 className="mt-3 font-serif text-4xl">Shipped local storefronts</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {previousClientSites.map((site) => (
                <article
                  key={site.name}
                  className="rounded-[1.75rem] bg-[#f6f0e6] p-6"
                >
                  <p className="text-xs tracking-[0.18em] text-[#9a3412] uppercase">
                    {site.location}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl">{site.name}</h3>
                  <p className="mt-2 text-sm text-[#5c5146]">{site.category}</p>
                  <p className="mt-4 text-sm leading-7 text-[#3b3328]">
                    {site.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-4 text-sm">
                    <a
                      href={site.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline underline-offset-4"
                    >
                      Visit live site
                    </a>
                    <a
                      href={site.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4"
                    >
                      Repository
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="ready" className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-xs tracking-[0.28em] text-[#9a3412] uppercase">
            Ready-to-go
          </p>
          <h2 className="mt-3 font-serif text-4xl">
            50 LA local business websites
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#5c5146]">
            Search by name or street, then filter by category or neighborhood.
            Each card opens a standalone multi-page site built from verified
            listing details and real local photography.
          </p>
          <div className="mt-8">
            <LeadExplorer
              leads={leads}
              categories={getCategories()}
              neighborhoods={getNeighborhoods()}
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e4d8c6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-[#5c5146] md:flex-row md:items-center md:justify-between">
          <p>QuantumSites · LA Local Business Showcase</p>
          <p>
            Built by{" "}
            <a
              href="https://advait-sharma-portfolio.vercel.app"
              className="underline underline-offset-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              Advait Sharma
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
