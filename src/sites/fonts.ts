import {
  Abril_Fatface,
  Alfa_Slab_One,
  Anton,
  Archivo_Black,
  Barlow,
  Barlow_Condensed,
  Bebas_Neue,
  Bitter,
  Bodoni_Moda,
  Cabin,
  Cinzel,
  Cormorant_Garamond,
  DM_Sans,
  DM_Serif_Display,
  Figtree,
  Fraunces,
  Instrument_Serif,
  Josefin_Sans,
  Karla,
  Lato,
  Libre_Baskerville,
  Libre_Franklin,
  Manrope,
  Mulish,
  Newsreader,
  Nunito,
  Nunito_Sans,
  Oswald,
  Outfit,
  Petrona,
  Playfair_Display,
  Rubik,
  Source_Sans_3,
  Special_Elite,
  Work_Sans,
} from "next/font/google";

export const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
});

export const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
});

export const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
});

export const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cinzel",
});

export const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces-site",
});

export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
});

export const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-baskerville",
});

export const abrilFatface = Abril_Fatface({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-abril",
});

export const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
});

export const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-bodoni",
});

export const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

export const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo-black",
});

export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument",
});

export const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-newsreader",
});

export const petrona = Petrona({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-petrona",
});

export const bitter = Bitter({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-bitter",
});

export const josefin = Josefin_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-josefin",
});

export const alfaSlab = Alfa_Slab_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-alfa",
});

export const specialElite = Special_Elite({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-special-elite",
});

export const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow-condensed",
});

export const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-source-sans",
});

export const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-nunito-sans",
});

export const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
});

export const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit-site",
});

export const libreFranklin = Libre_Franklin({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-libre-franklin",
});

export const karla = Karla({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-karla",
});

export const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
});

export const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
});

export const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-work-sans",
});

export const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
});

export const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-nunito",
});

export const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-figtree",
});

export const mulish = Mulish({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mulish",
});

export const cabin = Cabin({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cabin",
});

export const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rubik",
});

export const displayFonts = {
  playfair: playfairDisplay,
  oswald,
  bebas: bebasNeue,
  cinzel,
  fraunces,
  cormorant,
  baskerville: libreBaskerville,
  abril: abrilFatface,
  dmSerif,
  bodoni,
  anton,
  archivo: archivoBlack,
  instrument: instrumentSerif,
  newsreader,
  petrona,
  bitter,
  josefin,
  alfa: alfaSlab,
  elite: specialElite,
  condensed: barlowCondensed,
} as const;

export const bodyFonts = {
  source: sourceSans,
  nunitoSans,
  barlow,
  outfit,
  franklin: libreFranklin,
  karla,
  manrope,
  dmSans,
  work: workSans,
  lato,
  nunito,
  figtree,
  mulish,
  cabin,
  rubik,
} as const;

export type DisplayFontKey = keyof typeof displayFonts;
export type BodyFontKey = keyof typeof bodyFonts;

export const displayFontVars: Record<DisplayFontKey, string> = {
  playfair: "--font-playfair",
  oswald: "--font-oswald",
  bebas: "--font-bebas",
  cinzel: "--font-cinzel",
  fraunces: "--font-fraunces-site",
  cormorant: "--font-cormorant",
  baskerville: "--font-baskerville",
  abril: "--font-abril",
  dmSerif: "--font-dm-serif",
  bodoni: "--font-bodoni",
  anton: "--font-anton",
  archivo: "--font-archivo-black",
  instrument: "--font-instrument",
  newsreader: "--font-newsreader",
  petrona: "--font-petrona",
  bitter: "--font-bitter",
  josefin: "--font-josefin",
  alfa: "--font-alfa",
  elite: "--font-special-elite",
  condensed: "--font-barlow-condensed",
};

export const bodyFontVars: Record<BodyFontKey, string> = {
  source: "--font-source-sans",
  nunitoSans: "--font-nunito-sans",
  barlow: "--font-barlow",
  outfit: "--font-outfit-site",
  franklin: "--font-libre-franklin",
  karla: "--font-karla",
  manrope: "--font-manrope",
  dmSans: "--font-dm-sans",
  work: "--font-work-sans",
  lato: "--font-lato",
  nunito: "--font-nunito",
  figtree: "--font-figtree",
  mulish: "--font-mulish",
  cabin: "--font-cabin",
  rubik: "--font-rubik",
};
