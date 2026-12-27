import localFont from "next/font/local";

const satoshi = localFont({
  src: "./Satoshi-Variable.woff2",
  weight: "300 900",
  display: "swap",
  variable: "--font-satoshi",
});
const cabinet = localFont({
  src: "./CabinetGrotesk-Variable.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-cabinet",
});
export const fontVariables = satoshi.variable + " " + cabinet.variable;
