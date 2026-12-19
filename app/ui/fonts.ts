import { Inter } from "next/font/google";
import localFont from "next/font/local";

export const nunito = localFont({
  src: "../../public/fonts/Nunito.ttf",
  display: "swap",
  weight: "200 1000",
  variable: "--font-nunito",
  // The generated Arial fallback would sit ahead of Inter in the stack.
  adjustFontFallback: false,
});

export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const ttTrailer = localFont({
  src: "../../public/fonts/tttrailer.ttf",
  display: "swap",
  style: "italic",
  weight: "800",
});
