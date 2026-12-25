import { Libre_Franklin, Playfair_Display } from "next/font/google";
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

const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Libre_Franklin({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const lead = requireLead("eds-barber-shop-gardena");

export default function EdsBarberSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f4efe4] pb-24 text-[#1d2433] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <div className="h-3 bg-[repeating-linear-gradient(90deg,#9b1d2a_0_18px,#f4efe4_18px_28px,#1d3a6e_28px_46px)]" />
      <header className="mx-auto flex max-w-5xl items-end justify-between gap-4 px-4 py-8">
        <div>
          <p className="text-xs tracking-[0.35em] uppercase">Gardena barbershop</p>
          <h1
            className="mt-2 text-5xl md:text-6xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Ed&apos;s Barber Shop
          </h1>
        </div>
        <CallButton
          phone={lead.phone}
          className="hidden bg-[#1d2433] text-[#f4efe4] md:inline-flex"
        />
      </header>

      <section className="mx-auto grid max-w-5xl gap-8 px-4 pb-12 md:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] bg-[#1d2433] p-8 text-[#f4efe4]">
          <RatingBadge lead={lead} className="bg-[#c9a227] text-[#1d2433]" />
          <p
            className="mt-8 text-3xl leading-tight"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Classic cuts from Edward and son.
          </p>
          <p className="mt-4 text-sm leading-7 text-[#f4efe4]/80">
            Appointments and walk-ins. The shop relocated directly across the
            street to 16126 S Western Ave.
          </p>
          {lead.social ? (
            <div className="mt-6">
              <SocialLink url={lead.social} className="text-[#c9a227]" />
            </div>
          ) : null}
        </div>
        <div>
          <p className="text-lg leading-8">
            Fades, tapers, line ups, flattops, beard trims, and shaves — a
            traditional barbershop menu on Western Ave.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-3 text-sm">
            {[
              "Classic cuts",
              "Fades",
              "Tapers",
              "Line ups",
              "Flattops",
              "Beard trims",
              "Shaves",
              "Walk-ins welcome",
            ].map((item) => (
              <li
                key={item}
                className="border-b border-[#1d2433]/15 py-2 tracking-wide"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#1d3a6e] text-[#f4efe4]">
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
              Find the chair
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
              Call ahead
            </h2>
            <div className="mt-4">
              <CallButton
                phone={lead.phone}
                className="bg-[#c9a227] text-[#1d2433]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Request a chair time"
          submitLabel="Save demo appointment request"
          intentLabel="Service"
          intentOptions={[
            "Classic cut",
            "Fade or taper",
            "Beard trim or shave",
            "Walk-in question",
          ]}
          fieldClassName="border-[#1d2433]/20 bg-white"
          buttonClassName="bg-[#9b1d2a] text-white"
          confirmClassName="border-[#1d2433]/15 bg-white"
        />
      </section>

      <FooterCredit className="text-[#1d2433]/60" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#1d2433]/10 bg-[#f4efe4] [&_a]:bg-[#1d2433] [&_a]:text-[#f4efe4]"
      />
    </div>
  );
}
