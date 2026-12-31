import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Shrikhand } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";
import "./sections.css";

const shrikhand = Shrikhand({
  variable: "--font-shrikhand",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});
const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

// `js` lets motion styles hide content they can reveal again. `entered` skips the sound question for
// anyone who already answered it this visit or followed a link to a section. If the app never
// starts, the timeout lets people in anyway.
const headScript = `(function(){var c=document.documentElement.classList;c.add('js');var e=location.hash.length>1;try{e=e||sessionStorage.getItem('entered')}catch(_){}if(e)c.add('entered');else window.gateFallback=setTimeout(function(){c.add('entered')},8000)})()`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: site.name, url: site.github }],
  openGraph: {
    type: "website",
    url: site.url,
    title: site.title,
    description: site.description,
    siteName: site.name,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name} portfolio` }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#17100d",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: "Developer Relations & Product Intern",
  sameAs: [site.github, site.linkedin],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${shrikhand.variable} ${hanken.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Flags that JS runs so motion styles only hide content when they can reveal it again. */}
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
