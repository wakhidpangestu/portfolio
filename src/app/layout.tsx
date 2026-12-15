import { PROFILE } from "@/data/profile";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.url),
  title: {
    default: `${PROFILE.name} - ${PROFILE.role}`,
    template: `%s | ${PROFILE.name}`,
  },
  description:
    "Software Engineer, Founder & CTO at ZenLab Studio, and Indonesian AI & Web3 Builder based in Jakarta, Indonesia.",
  keywords: [
    "Wakhid Pangestu",
    "Software Engineer Indonesia",
    "ZenLab Studio",
    "Teknify.id",
    "AI Engineer Indonesia",
    "Web3 Builder Indonesia",
    "Full Stack Developer Jakarta",
    "Next.js Developer",
    "TypeScript Developer",
    "ZAP Zero Answer Policy",
    "Zaky",
    "Guyub",
    "Pandu Web3",
    "R303 JUDOLRADAR OS",
    "Vantage Bittensor",
    "Kerb Zama FHEVM",
    "KawanKampus",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.url }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  alternates: {
    canonical: PROFILE.url,
  },
  openGraph: {
    title: `${PROFILE.name} - ${PROFILE.role}`,
    description:
      "Software Engineer, Founder & CTO at ZenLab Studio, and Indonesian AI & Web3 Builder based in Jakarta, Indonesia.",
    url: PROFILE.url,
    siteName: PROFILE.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} - ${PROFILE.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} - ${PROFILE.role}`,
    description:
      "Software Engineer, Founder & CTO at ZenLab Studio, and Indonesian AI & Web3 Builder based in Jakarta, Indonesia.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${PROFILE.url}/#website`,
      url: PROFILE.url,
      name: `${PROFILE.name} Portfolio`,
      description: `${PROFILE.role} based in ${PROFILE.location}.`,
      author: { "@id": `${PROFILE.url}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${PROFILE.url}/#person`,
      name: PROFILE.name,
      url: PROFILE.url,
      image: `${PROFILE.url}${PROFILE.avatar}`,
      jobTitle: "Founder, CTO & Software Engineer",
      email: `mailto:${PROFILE.contact.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jakarta",
        addressCountry: "ID",
      },
      worksFor: {
        "@type": "Organization",
        name: "ZenLab Studio",
        url: PROFILE.contact.studio,
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Universitas Indraprasta PGRI (UNINDRA)",
        url: "https://www.unindra.ac.id/",
      },
      knowsAbout: PROFILE.skills.flatMap((group) => group.items),
      sameAs: [
        PROFILE.contact.github,
        PROFILE.contact.linkedin,
        PROFILE.contact.instagram,
        PROFILE.contact.studio,
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${PROFILE.url}/#projects`,
      name: "Selected Projects by Wakhid Pangestu",
      itemListElement: PROFILE.projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "SoftwareApplication",
          name: project.name,
          description: project.description,
          url: project.website ?? project.github ?? PROFILE.url,
          applicationCategory: "WebApplication",
          author: { "@id": `${PROFILE.url}/#person` },
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#f5f5f7] text-[#1d1d1f]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
