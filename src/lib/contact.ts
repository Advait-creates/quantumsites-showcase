import type { Lead, SocialLinks } from "@/data/types";

export function telHref(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) {
    return `tel:+1${digits}`;
  }
  if (digits.length === 11 && digits.startsWith("1")) {
    return `tel:+${digits}`;
  }
  return `tel:${digits}`;
}

export function splitHours(hours: string): string[] {
  return hours
    .split(";")
    .map((part) => part.trim())
    .filter(Boolean);
}

export function hoursRows(hours: string): { days: string; time: string }[] {
  return splitHours(hours).map((line) => {
    const match = line.match(
      /^((?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)(?:-(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun))?)\s+(.+)$/,
    );
    if (!match) {
      return { days: "Hours", time: line };
    }
    return { days: match[1], time: match[2] };
  });
}

export function formatRating(rating: number): string {
  return Number.isInteger(rating) ? rating.toFixed(1) : String(rating);
}

export function formatReviewCount(count: number): string {
  return count.toLocaleString("en-US");
}

export function normalizeSocial(social: SocialLinks): string[] {
  if (!social) {
    return [];
  }
  const values = Array.isArray(social) ? social : [social];
  return values
    .map((value) => value.trim())
    .filter((value) => value.startsWith("https://"));
}

export function socialLabel(url: string): string {
  const host = new URL(url).hostname.replace(/^www\./, "");
  if (host.includes("facebook.com")) return "Facebook";
  if (host.includes("instagram.com")) return "Instagram";
  if (host.includes("yelp.com")) return "Yelp";
  if (host.includes("booksy.com")) return "Booksy";
  if (host.includes("toasttab.com")) return "Order on Toast";
  if (host.includes("clover.com")) return "Order on Clover";
  return "Website";
}

export function bookingLinks(lead: Lead): string[] {
  return normalizeSocial(lead.social).filter((url) => {
    const host = new URL(url).hostname.replace(/^www\./, "");
    return (
      host.includes("booksy.com") ||
      host.includes("toasttab.com") ||
      host.includes("clover.com")
    );
  });
}

export function formatPrice(price: string | null): string {
  return price ?? "Call for quote";
}

export function photoSrc(slug: string, file: string): string {
  return `/sites/${slug}/${file}`;
}

export function isMenuBusiness(category: string): boolean {
  return /restaurant|bakery|coffee|taqueria|pupuseria|donut|diner|banh mi|kitchen/i.test(
    category,
  );
}

export function catalogLabel(category: string): string {
  return isMenuBusiness(category) ? "Menu" : "Services & Pricing";
}

export function catalogPathLabel(category: string): string {
  return isMenuBusiness(category) ? "Menu" : "Services";
}
