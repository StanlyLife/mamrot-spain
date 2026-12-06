import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.scss";

const geistSans = localFont({
  src: "../fonts/geist/geist-latin-variable.woff2",
  variable: "--font-geist-sans", weight: "100 900", style: "normal",
  display: "swap", adjustFontFallback: "Arial",
});

const playfair = localFont({
  src: "../fonts/playfair-display/playfair-display-latin-variable.woff2",
  variable: "--font-luxury", weight: "400 900", style: "normal",
  display: "swap", adjustFontFallback: "Times New Roman",
});

const title = "CarSpa Marbella | Permanently closed";
const description = "CarSpa Marbella is permanently closed. Discover our next chapter at CarSpa Troms in Tromsø, Norway: carspatroms.no.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://www.carspamarbella.es"),
  alternates: { canonical: "https://www.carspamarbella.es/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "CarSpa Marbella",
    title,
    description,
    url: "https://www.carspamarbella.es/",
  },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${playfair.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
