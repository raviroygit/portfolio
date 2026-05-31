import type { Metadata, Viewport } from "next";
import { Karla } from "next/font/google";
import StyledComponentsRegistry from "@/lib/registry";

import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";

const karla = Karla({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-karla",
});

const SITE_URL = "https://ravikumarroy.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ravi Kumar Roy — Full Stack Web Developer",
    template: "%s — Ravi Kumar Roy",
  },
  description:
    "Portfolio of Ravi Kumar Roy, a Full Stack Web Developer specialising in React.js, React Native, Node.js and MSSQL. Projects, skills and experience.",
  keywords: [
    "Ravi Kumar Roy",
    "Full Stack Developer",
    "React Developer",
    "React Native",
    "Node.js",
    "Web Developer",
    "Portfolio",
  ],
  authors: [{ name: "Ravi Kumar Roy" }],
  creator: "Ravi Kumar Roy",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Ravi Kumar Roy — Full Stack Web Developer",
    description:
      "Portfolio of Ravi Kumar Roy, a Full Stack Web Developer specialising in React.js, React Native, Node.js and MSSQL.",
    siteName: "Ravi Kumar Roy",
    images: [{ url: "/img/profile/profile.webp", alt: "Ravi Kumar Roy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ravi Kumar Roy — Full Stack Web Developer",
    description:
      "Portfolio of Ravi Kumar Roy, a Full Stack Web Developer specialising in React.js, React Native, Node.js and MSSQL.",
    images: ["/img/profile/profile.webp"],
  },
  icons: {
    icon: "/img/icons/logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#101018",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ravi Kumar Roy",
  url: SITE_URL,
  jobTitle: "Full Stack Web Developer",
  image: `${SITE_URL}/img/profile/profile.webp`,
  sameAs: [
    "https://www.linkedin.com/in/ravikumarroy",
    "https://github.com/raviroygit",
  ],
  knowsAbout: [
    "React.js",
    "React Native",
    "Node.js",
    "JavaScript",
    "Python",
    "MSSQL",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={karla.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
      </body>
    </html>
  );
}
