import { Bebas_Neue, DM_Sans } from "next/font/google";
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

const display = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
});

const lead = requireLead("quality-blends-barbershop-hawthorne");

export default function QualityBlendsSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#07090d] pb-24 text-white md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
        <p
          className="text-3xl tracking-wide"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          Quality Blends
        </p>
        <p className="text-xs tracking-[0.3em] text-[#4de1ff] uppercase">
          Hawthorne
        </p>
      </header>

      <section className="relative overflow-hidden border-y border-white/10">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,#07090d_20%,#102033_55%,#07090d)]" />
        <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-[#4de1ff]/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <RatingBadge lead={lead} className="bg-[#4de1ff] text-[#07090d]" />
            <h1
              className="mt-6 text-7xl leading-none md:text-8xl"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              Modern cuts.
              <br />
              Late chairs.
            </h1>
            <p className="mt-6 max-w-md text-base leading-7 text-white/75">
              Walk-ins and appointments. Se Habla Español. Reviewers praise the
              modern shop design and barbers Bruce and Jessie.
            </p>
            <div className="mt-8">
              <CallButton
                phone={lead.phone}
                className="bg-[#4de1ff] text-[#07090d]"
              />
            </div>
          </div>
          <div className="grid gap-4">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-xs tracking-[0.25em] text-[#4de1ff] uppercase">
                Open late
              </p>
              <HoursList hours={lead.hours} className="mt-3" />
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-xs tracking-[0.25em] text-[#4de1ff] uppercase">
                Crenshaw Blvd
              </p>
              <p className="mt-3">
                <MapsLink lead={lead} />
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-12 md:grid-cols-3">
        {["Walk-ins", "Appointments", "Se Habla Español"].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-[#4de1ff]/30 px-5 py-8 text-center"
          >
            <p
              className="text-4xl"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              {item}
            </p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12">
        <div className="rounded-[2rem] bg-white p-6 text-[#07090d]">
          <InquiryForm
            businessName={lead.name}
            phone={lead.phone}
            heading="Hold a demo appointment"
            submitLabel="Save demo booking request"
            intentLabel="Visit type"
            intentOptions={["Walk-in question", "Appointment request", "Hours"]}
            fieldClassName="border-black/15 bg-[#f4f7fb]"
            buttonClassName="bg-[#07090d] text-[#4de1ff]"
            confirmClassName="border-black/10 bg-[#f4f7fb]"
          />
        </div>
      </section>

      <FooterCredit className="text-white/40" />
      <MobileCallBar
        phone={lead.phone}
        className="border-white/10 bg-[#07090d] [&_a]:bg-[#4de1ff] [&_a]:text-[#07090d]"
      />
    </div>
  );
}
