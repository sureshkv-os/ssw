import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { StickyMobileCta } from "@/components/site/sticky-cta";
import { Analytics } from "@/components/site/analytics";
import { JsonLd } from "@/components/site/json-ld";
import { Toaster } from "@/components/ui/sonner";
import { site, ogImage } from "@/lib/site";
import { localBusinessSchema } from "@/lib/schema";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Custom Sofas & Restoration in Bangalore`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "sofa makers Bangalore",
    "custom sofa Bangalore",
    "sofa repair Bangalore",
    "reupholstery Bangalore",
    "recliner repair",
    "leather sofa restoration",
  ],
  // Site-wide canonical default; each sub-page overrides this with its own.
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Custom Sofas & Restoration in Bangalore`,
    description: site.description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Custom Sofas & Restoration in Bangalore`,
    description: site.description,
    images: [ogImage.url],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pb-14 md:pb-0">
        <Analytics />
        <JsonLd data={localBusinessSchema()} />
        <SiteHeader />
        {children}
        <SiteFooter />
        <StickyMobileCta />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
