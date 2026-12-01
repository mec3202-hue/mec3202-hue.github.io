import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Mono, DM_Sans } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});
const sans = DM_Sans({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-sans" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://mec3202-hue.github.io"),
  title: "Mason Cunningham — Marketing & Business Analytics",
  description:
    "Portfolio of Mason Cunningham: marketing analytics, business intelligence, SQL, Python, Excel and dashboard projects.",
  openGraph: {
    title: "Mason Cunningham — Marketing & Business Analytics",
    description: "Marketing analytics, business intelligence and dashboard projects.",
    url: "/",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
