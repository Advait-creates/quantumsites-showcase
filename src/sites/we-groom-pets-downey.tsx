import { Comfortaa, Nunito_Sans } from "next/font/google";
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

const display = Comfortaa({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("we-groom-pets-downey");

export default function WeGroomPetsSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#eef6fb] pb-24 text-[#1d3a4a] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
        <p
          className="text-2xl font-semibold"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          We Groom Pets
        </p>
        <CallButton
          phone={lead.phone}
          className="bg-[#3b82a0] text-white"
        />
      </header>

      <section className="mx-auto grid max-w-5xl gap-8 px-4 md:grid-cols-2">
        <div className="rounded-[2.5rem] bg-[#1d3a4a] p-8 text-[#eef6fb]">
          <RatingBadge lead={lead} className="bg-[#9fd4ea] text-[#1d3a4a]" />
          <h1
            className="mt-5 text-4xl leading-tight"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Grooming for medium and smaller breeds in Downey.
          </h1>
          <p className="mt-5 text-base leading-7 text-white/80">
            Grooming includes wash, haircut, nail clipping, teeth brushing and
            anal gland extraction. Medium and smaller breeds only. Some reviews
            are mixed.
          </p>
        </div>
        <div className="rounded-[2.5rem] bg-white p-8 shadow-sm">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Salon hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-5">
            <MapsLink lead={lead} />
          </p>
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-5xl gap-4 px-4 md:grid-cols-3">
        {[
          ["Wash & haircut", "Wash and haircut are listed grooming services."],
          ["Nails & teeth", "Nail clipping and teeth brushing are included in the notes."],
          ["Breed size", "Medium and smaller breeds only."],
        ].map(([title, copy]) => (
          <article key={title} className="rounded-[2rem] bg-[#9fd4ea] p-6">
            <h2
              className="text-2xl"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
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
          heading="Request a grooming visit"
          submitLabel="Save demo grooming request"
          intentLabel="Visit"
          intentOptions={["Grooming appointment", "Breed size question", "Hours"]}
          fieldClassName="border-[#1d3a4a]/15 bg-white"
          buttonClassName="bg-[#3b82a0] text-white"
          confirmClassName="border-[#1d3a4a]/10 bg-white"
        />
      </section>

      <FooterCredit className="text-[#1d3a4a]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#1d3a4a]/10 bg-[#eef6fb] [&_a]:bg-[#3b82a0] [&_a]:text-white"
      />
    </div>
  );
}
