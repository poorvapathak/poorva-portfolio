import { Besley, Martian_Mono, Piazzolla } from "next/font/google";

/** Headings, brand, list titles. */
export const besley = Besley({
  subsets: ["latin"],
  variable: "--font-besley",
  display: "swap",
  style: ["normal", "italic"],
});

/** Body text. */
export const piazzolla = Piazzolla({
  subsets: ["latin"],
  variable: "--font-piazzolla",
  display: "swap",
  style: ["normal", "italic"],
});

/** Labels, dates, indexes, numbers. */
export const martian = Martian_Mono({
  subsets: ["latin"],
  variable: "--font-martian",
  display: "swap",
});
