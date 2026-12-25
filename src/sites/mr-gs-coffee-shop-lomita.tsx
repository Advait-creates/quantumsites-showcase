import { Alfa_Slab_One, Cabin } from "next/font/google";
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

const display = Alfa_Slab_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Cabin({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("mr-gs-coffee-shop-lomita");

export default function MrGsSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f6efe4] pb-24 text-[#3b2416] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <div className="bg-[#b42318] py-2 text-center text-xs tracking-[0.35em] text-[#f6efe4] uppercase">
        Coffee shop · Breakfast, lunch, dinner
      </div>
      <header className="mx-auto max-w-5xl px-4 py-10 text-center">
        <h1
          className="text-5xl text-[#b42318] md:text-7xl"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Mr G&apos;s Coffee Shop
        </h1>
        <p className="mt-3 text-lg">Pacific Coast Hwy · Lomita</p>
      </header>

      <section className="mx-auto grid max-w-5xl gap-6 px-4 md:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border-4 border-[#3b2416] bg-white p-8">
          <RatingBadge lead={lead} className="bg-[#b42318] text-white" />
          <p className="mt-5 text-lg leading-8">
            Coffee shop and steakhouse serving homemade breakfast, lunch, and
            dinner for over two decades. Signature Mr. G&apos;s marinated steak
            and eggs, plus burgers and steaks.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <CallButton
              phone={lead.phone}
              className="bg-[#3b2416] text-[#f6efe4]"
            />
            {lead.social ? <SocialLink url={lead.social} /> : null}
          </div>
        </div>
        <div className="rounded-[2rem] bg-[#3b2416] p-8 text-[#f6efe4]">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Open daily
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-6">
            <MapsLink lead={lead} />
          </p>
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-5xl gap-4 px-4 md:grid-cols-3">
        {[
          ["Steak and eggs", "The signature Mr. G's marinated steak and eggs."],
          ["Burgers & steaks", "A coffee shop that also serves burgers and steaks."],
          ["Homemade plates", "Breakfast, lunch, and dinner for over two decades."],
        ].map(([title, copy]) => (
          <article
            key={title}
            className="rounded-3xl bg-[#b42318] p-6 text-[#f6efe4]"
          >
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
          heading="Call-ahead demo request"
          submitLabel="Save demo request"
          intentLabel="Visit"
          intentOptions={["Breakfast", "Lunch or dinner", "Hours"]}
          fieldClassName="border-[#3b2416]/20 bg-white"
          buttonClassName="bg-[#b42318] text-white"
          confirmClassName="border-[#b42318]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#3b2416]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#3b2416]/10 bg-[#f6efe4] [&_a]:bg-[#b42318] [&_a]:text-white"
      />
    </div>
  );
}
