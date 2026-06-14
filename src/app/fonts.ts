import { Poppins } from "next/font/google";

/**
 * Poppins, self-hosted at build time by next/font (no runtime request to Google).
 * Exposed as the `--font-sans` CSS variable and consumed everywhere via tokens.
 */
export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
  display: "swap",
});
