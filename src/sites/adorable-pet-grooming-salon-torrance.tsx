import { Fredoka, Nunito } from "next/font/google";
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

const display = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("adorable-pet-grooming-salon-torrance");

export default function AdorablePetGroomingSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#eef8f3] pb-24 text-[#1f3d34] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
        <p
          className="text-2xl font-semibold"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          Adorable Pet Grooming Salon
        </p>
        <CallButton
          phone={lead.phone}
          className="bg-[#ff8a65] text-white"
        />
      </header>

      <section className="mx-auto grid max-w-5xl gap-8 px-4 md:grid-cols-2">
        <div className="rounded-[2.5rem] bg-[#1f3d34] p-8 text-[#eef8f3]">
          <RatingBadge lead={lead} className="bg-[#9be7c4] text-[#1f3d34]" />
          <h1
            className="mt-5 text-5xl leading-tight"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Gentle grooming for dogs who need a calm room.
          </h1>
          <p className="mt-5 text-base leading-7 text-white/80">
            Family-owned dog groomer with 5+ years of experience, trained by Kari
            Yamada Lee. Specializes in Asian-style grooming. Reviewers say
            nervous dogs are comfortable there.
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
          ["Family-owned", "A family-owned dog grooming salon in Torrance."],
          ["Asian-style grooming", "The salon specializes in Asian-style grooming."],
          ["Nervous dogs", "Reviewers say nervous dogs are comfortable there."],
        ].map(([title, copy]) => (
          <article key={title} className="rounded-[2rem] bg-[#9be7c4] p-6">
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
          intentOptions={["Grooming appointment", "Nervous dog question", "Hours"]}
          fieldClassName="border-[#1f3d34]/15 bg-white"
          buttonClassName="bg-[#ff8a65] text-white"
          confirmClassName="border-[#1f3d34]/10 bg-white"
        />
      </section>

      <FooterCredit className="text-[#1f3d34]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#1f3d34]/10 bg-[#eef8f3] [&_a]:bg-[#ff8a65] [&_a]:text-white"
      />
    </div>
  );
}
