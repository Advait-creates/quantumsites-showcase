import previousSitesJson from "./previous-sites.json";
import type { PreviousClientSite, PreviousSite } from "./types";

const previousSites = previousSitesJson as PreviousSite[];

function locationFromCategory(category: string): string {
  const parenthetical = category.match(/\(([^)]+)\)\s*$/);
  if (!parenthetical) {
    return "Los Angeles area";
  }

  const parts = parenthetical[1].split(",").map((part) => part.trim());
  return parts[parts.length - 1] ?? parenthetical[1];
}

export const previousClientSites: PreviousClientSite[] = previousSites
  .filter(
    (site) =>
      !site.category.toLowerCase().includes("online") &&
      !site.name.toLowerCase().includes("wessytrades"),
  )
  .map((site) => ({
    ...site,
    location: locationFromCategory(site.category),
  }));
