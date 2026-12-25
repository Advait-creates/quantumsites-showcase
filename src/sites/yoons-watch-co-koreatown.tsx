import { Instrument_Serif, Schibsted_Grotesk } from "next/font/google";
import { InquiryForm } from "@/components/sites/InquiryForm";
import {
  CallButton,
  FooterCredit,
  HoursList,
  MapsLink,
  MobileCallBar,
  RatingBadge,
} from "@/components/sites/SiteChrome";
import { requireLead } from "@/data/leads";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("yoons-watch-co-koreatown");

export default function YoonsWatchSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#efe6d4] pb-24 text-[#1f1a14] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="mx-auto flex max-w-5xl items-end justify-between gap-4 px-4 py-8">
        <div>
          <p className="text-xs tracking-[0.32em] uppercase">
            Koreatown · California Market
          </p>
          <h1
            className="mt-2 text-5xl md:text-6xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Yoon&apos;s Watch Co.
          </h1>
        </div>
        <CallButton
          phone={lead.phone}
          className="hidden bg-[#1f1a14] text-[#efe6d4] md:inline-flex"
        />
      </header>

      <section className="mx-auto grid max-w-5xl gap-8 px-4 pb-12 md:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-sm bg-[#1f1a14] p-8 text-[#efe6d4]">
          <RatingBadge lead={lead} className="bg-[#c45c26] text-white" />
          <p
            className="mt-8 text-3xl leading-tight"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            A small watch shop on the second floor of California Market.
          </p>
          <p className="mt-4 text-sm leading-7 text-[#efe6d4]/80">
            Small watch shop on the second floor of California Market (가주마켓).
            Reviewers mention fast battery replacement, and cleaning and
            polishing a vintage Cartier.
          </p>
        </div>
        <div>
          <p className="text-lg leading-8">
            Suite 215c at 450 S Western Ave. Open Monday through Saturday;
            Sunday closed.
          </p>
          <ul className="mt-6 grid gap-3 text-sm">
            {[
              "Watch batteries",
              "Cleaning and polishing",
              "Vintage watch care mentioned in reviews",
              "Second-floor California Market location",
            ].map((item) => (
              <li key={item} className="border-b border-[#1f1a14]/15 py-2">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#c45c26] text-[#efe6d4]">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 md:grid-cols-3">
          <div>
            <h2
              className="text-2xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Hours
            </h2>
            <HoursList hours={lead.hours} className="mt-4" />
          </div>
          <div>
            <h2
              className="text-2xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Find the shop
            </h2>
            <p className="mt-4">
              <MapsLink lead={lead} />
            </p>
          </div>
          <div>
            <h2
              className="text-2xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Call
            </h2>
            <div className="mt-4">
              <CallButton
                phone={lead.phone}
                className="bg-[#efe6d4] text-[#1f1a14]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask about a watch"
          submitLabel="Save demo watch request"
          intentLabel="Service"
          intentOptions={["Battery", "Cleaning or polishing", "Hours"]}
          fieldClassName="border-[#1f1a14]/20 bg-white"
          buttonClassName="bg-[#1f1a14] text-[#efe6d4]"
          confirmClassName="border-[#1f1a14]/15 bg-white"
        />
      </section>

      <FooterCredit className="text-[#1f1a14]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#1f1a14]/10 bg-[#efe6d4] [&_a]:bg-[#1f1a14] [&_a]:text-[#efe6d4]"
      />
    </div>
  );
}
