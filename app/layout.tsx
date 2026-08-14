import type { Metadata } from "next";
import { Noto_Sans_Devanagari, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["500", "700", "900"],
  variable: "--font-devanagari",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "टेम्पो वाला — हर रास्ते का साथी",
  description:
    "हर सुबह, हर गली, हर मोड़ पर — टेम्पो वाला। एक सिनेमाई सफर, भारत की सड़कों की धड़कन के साथ।",
  icons: {
    icon: "/assets/audio/download (31).jpg",
  },
};

import { Analytics } from "@vercel/analytics/react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi" className={`${devanagari.variable} ${inter.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
