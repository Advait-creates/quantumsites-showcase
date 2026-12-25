import { Fraunces, Nunito_Sans } from "next/font/google";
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

const display = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

const lead = requireLead("el-chapin-barbershop-hawthorne");

export default function ElChapinSite() {
  return (
    <div
      className={`${display.variable} ${body.variable} min-h-screen bg-[#f4e6d4] pb-24 text-[#3d2918] md:pb-0`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <header className="bg-[#c45c26] text-[#fff7ee]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5">
          <p
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            El Chapin Barbershop
          </p>
          <CallButton
            phone={lead.phone}
            className="bg-[#fff7ee] text-[#c45c26]"
          />
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <RatingBadge lead={lead} className="bg-[#3d2918] text-[#f4e6d4]" />
        <h1
          className="mt-5 max-w-3xl text-5xl leading-tight"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Haircuts for men, women, and children on Hawthorne Blvd.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8">
          The shop also offers perms, tints and color, and eyebrow waxing. Open
          seven days, with early Saturday and Sunday hours.
        </p>
        {lead.social ? (
          <div className="mt-5">
            <SocialLink url={lead.social} />
          </div>
        ) : null}
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-4 md:grid-cols-2">
        <div className="rounded-[2rem] bg-[#fff7ee] p-6">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Services
          </h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {[
              "Haircuts for men, women, and children",
              "Perms",
              "Tints and color",
              "Eyebrow waxing",
            ].map((item) => (
              <li key={item} className="border-b border-[#3d2918]/10 py-2">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[2rem] bg-[#3d2918] p-6 text-[#f4e6d4]">
          <h2
            className="text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Hours
          </h2>
          <HoursList hours={lead.hours} className="mt-4" />
          <p className="mt-5">
            <MapsLink lead={lead} />
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <InquiryForm
          businessName={lead.name}
          phone={lead.phone}
          heading="Request a family appointment"
          submitLabel="Save demo appointment request"
          intentLabel="Service"
          intentOptions={[
            "Haircut",
            "Perm or color",
            "Eyebrow waxing",
            "Hours",
          ]}
          fieldClassName="border-[#3d2918]/15 bg-white"
          buttonClassName="bg-[#c45c26] text-white"
          confirmClassName="border-[#c45c26]/20 bg-white"
        />
      </section>

      <FooterCredit className="text-[#3d2918]/55" />
      <MobileCallBar
        phone={lead.phone}
        className="border-[#c45c26]/20 bg-[#f4e6d4] [&_a]:bg-[#c45c26] [&_a]:text-white"
      />
    </div>
  );
}
