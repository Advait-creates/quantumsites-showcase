import { Outfit, Petrona } from "next/font/google";
import { InquiryForm } from "@/components/sites/InquiryForm";
import {
  CallButton,
  FooterCredit,
  HoursList,
  MapsLink,
  MobileCallBar,
  RatingBadge,
  SocialLink,
} from "@/components/sites/SiteChrome";
import { requireLead } from "@/data/leads";

const display = Petrona({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const lead = requireLead("malaya-coffee-silver-lake");

export default function MalayaCoffeeSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f6efe6] pb-24 text-[#3b2418] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="mx-auto max-w-5xl px-4 py-12 text-center">
        <p className="text-xs tracking-[0.4em] text-[#7c4a2d] uppercase">
          Silver Lake · Sunset Blvd
        </p>
        <h1
          className="mt-4 text-5xl md:text-7xl"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Malaya Coffee
        </h1>
        <p className="mt-3 text-lg">Silverlake cafe</p>
      </header>

      <section className="mx-auto grid max-w-5xl gap-6 px-4 md:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] bg-[#3b2418] p-8 text-[#f6efe6]">
          <RatingBadge lead={lead} className="bg-[#c4a574] text-[#3b2418]" />
          <p className="mt-6 text-lg leading-8">
            Filipino-rooted cafe serving coffee and ice cream, known for pandan
            and ube lattes plus mango, banana caramel and strawberry flavors.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <CallButton
              phone={lead.phone}
              className="bg-[#c4a574] text-[#3b2418]"
            />
            {lead.social ? (
              <SocialLink url={lead.social} className="text-[#c4a574]" />
            ) : null}
          </div>
        </div>
        <div className="rounded-[2rem] border border-[#3b2418]/15 bg-white p-8">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Cafe hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-6">
            <MapsLink lead={lead} />
          </p>
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-5xl gap-4 px-4 md:grid-cols-3">
        {[
          ["Pandan latte", "Known for pandan lattes.", "bg-[#dce8c8]"],
          ["Ube latte", "Known for ube lattes.", "bg-[#e4d4f0]"],
          ["Ice cream flavors", "Mango, banana caramel, and strawberry flavors.", "bg-[#f3d2b3]"],
        ].map(([title, copy, tone]) => (
          <article key={title} className={`rounded-3xl p-6 ${tone}`}>
            <h2
              className="text-2xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              {title}
            </h2>
            <p className="mt-3 text-sm leading-7">{copy}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Ask the cafe"
          submitLabel="Save demo cafe request"
          intentLabel="Visit"
          intentOptions={["Coffee", "Ice cream", "Hours"]}
          fieldClassName="border-[#3b2418]/15 bg-white"
          buttonClassName="bg-[#3b2418] text-[#f6efe6]"
          confirmClassName="border-[#3b2418]/15 bg-white"
        />
      </section>

      <FooterCredit className="text-[#3b2418]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#3b2418]/10 bg-[#f6efe6] [&_a]:bg-[#3b2418] [&_a]:text-[#f6efe6]"
      />
    </div>
  );
}
