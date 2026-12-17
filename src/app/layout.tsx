import type { Metadata } from "next";
import { Cinzel_Decorative, Cormorant_Garamond } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const cinzel = Cinzel_Decorative({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:4000",
  ),
  title: "Shashtiaptha Poorthi Invitation — A. Venkataraman & V. Rajeswari",
  description:
    "A. Venkataraman & V. Rajeswari celebrate 60 years of blessings. 21 & 22 December 2026, Monday & Tuesday, S.V. Venkatachalam Chettiar Thirumana Mandapam, Nainamalai Adivaram, Minnampalli, Namakkal District.",
  openGraph: {
    title: "Shashtiaptha Poorthi Invitation",
    description:
      "A. Venkataraman & V. Rajeswari — 21 & 22 December 2026. Join us for the celebration.",
    images: ["/photos/elders-photo.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cinzel.variable} ${cormorant.variable} antialiased`}>
        {children}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
