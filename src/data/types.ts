export type Lead = {
  slug: string;
  name: string;
  category: string;
  neighborhood: string;
  address: string;
  phone: string;
  email: string | null;
  social: string | null;
  rating: number;
  reviewCount: number;
  hours: string;
  googleMapsUrl: string;
  websiteCheck: string;
  notes: string;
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
