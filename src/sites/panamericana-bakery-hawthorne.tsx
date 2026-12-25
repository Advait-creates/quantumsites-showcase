import { Patua_One, Cabin } from "next/font/google";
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

const display = Patua_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Cabin({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("panamericana-bakery-hawthorne");

export default function PanamericanaBakerySite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#fff8ee] pb-24 text-[#3d2414] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <div className="bg-[#b45309] py-2 text-center text-xs tracking-[0.32em] text-white uppercase">
        Hawthorne panadería · Open daily from 5 AM
      </div>
      <header className="mx-auto max-w-5xl px-4 py-10 text-center">
        <h1
          className="text-5xl text-[#b45309] md:text-7xl"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Panamericana Bakery
        </h1>
        <p className="mt-3 text-lg">Hawthorne Blvd</p>
      </header>

      <section className="mx-auto grid max-w-5xl gap-6 px-4 md:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border-4 border-[#3d2414] bg-white p-8">
          <RatingBadge lead={lead} className="bg-[#b45309] text-white" />
          <p className="mt-5 text-lg leading-8">
            Panadería with fresh pan dulce, champurado and homemade tamales
            including Guatemalan-style. Reviewers call it a hidden gem with
            affordable bread. 450+ Google reviews.
          </p>
          <div className="mt-6">
            <CallButton
              phone={lead.phone}
              className="bg-[#3d2414] text-[#fff8ee]"
            />
          </div>
        </div>
        <div className="rounded-[2rem] bg-[#3d2414] p-8 text-[#fff8ee]">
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
          ["Pan dulce", "Fresh pan dulce from the panadería case."],
          ["Champurado", "Champurado is listed among the bakery offerings."],
          ["Tamales", "Homemade tamales, including Guatemalan-style."],
        ].map(([title, copy]) => (
          <article
            key={title}
            className="rounded-3xl bg-[#b45309] p-6 text-white"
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
          heading="Ask the panadería"
          submitLabel="Save demo bakery request"
          intentLabel="Inquiry"
          intentOptions={["Pan dulce", "Tamales", "Hours"]}
          fieldClassName="border-[#3d2414]/20 bg-white"
          buttonClassName="bg-[#b45309] text-white"
          confirmClassName="border-[#b45309]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#3d2414]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#3d2414]/10 bg-[#fff8ee] [&_a]:bg-[#b45309] [&_a]:text-white"
      />
    </div>
  );
}
