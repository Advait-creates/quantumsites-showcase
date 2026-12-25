export type SocialLinks = string | string[] | null;

export type MenuItem = {
  name: string;
  price: string | null;
  description: string;
};

export type MenuCategory = {
  category: string;
  items: MenuItem[];
};

export type ReviewHighlight = {
  text: string;
  source: string;
};

export type LeadPhoto = {
  file: string;
  alt: string;
};

export type Lead = {
  slug: string;
  name: string;
  category: string;
  neighborhood: string;
  address: string;
  phone: string;
  email: string | null;
  social: SocialLinks;
  rating: number;
  reviewCount: number;
  hours: string;
  googleMapsUrl: string;
  websiteCheck: string;
  notes: string;
  replacedFrom: string | null;
  tagline: string;
  story: string;
  ownerOrStaff: string[];
  highlights: string[];
  menuOrServices: MenuCategory[];
  reviewHighlights: ReviewHighlight[];
  photos: LeadPhoto[];
};

export type PreviousSite = {
  name: string;
  liveUrl: string;
  category: string;
  description: string;
  source: string;
  repo: string;
};

export type PreviousClientSite = PreviousSite & {
  location: string;
};
