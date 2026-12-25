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

export function formatRating(rating: number): string {
  return Number.isInteger(rating) ? rating.toFixed(1) : String(rating);
}

export function formatReviewCount(count: number): string {
  return count.toLocaleString("en-US");
}

export function socialLabel(url: string): string {
  const host = new URL(url).hostname.replace(/^www\./, "");
  if (host.includes("facebook.com")) return "Facebook";
  if (host.includes("booksy.com")) return "Booksy";
  if (host.includes("instagram.com")) return "Instagram";
  return "Website";
}
