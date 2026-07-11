import type { Metadata, Viewport } from "next";
import { Great_Vibes, Cormorant_Garamond, Poppins } from "next/font/google";
import "./globals.css";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "T & P · 05.09.2026.",
  description:
    "Sa neizmernom radošću pozivamo Vas da svojim prisustvom uveličate početak našeg zajedničkog života.",
  icons: {
    icon: "/assets/seal.png",
    apple: "/assets/seal.png",
  },
  openGraph: {
    title: "T & P · Pozivnica",
    description:
      "Svečana sala Exclusive L · 05.09.2026.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f1e8",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="sr"
      className={`${greatVibes.variable} ${cormorant.variable} ${poppins.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
