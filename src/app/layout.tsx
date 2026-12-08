import type { Metadata, Viewport } from "next";
import { Inter, Nunito } from "next/font/google";
import { event } from "@/content";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

export const metadata: Metadata = {
  // Isi NEXT_PUBLIC_SITE_URL (mis. https://undangan.example.com) agar gambar OG benar saat dibagikan
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: event.meta.title,
  description: event.meta.description,
  openGraph: {
    title: event.meta.title,
    description: event.meta.description,
    type: "website",
    locale: "id_ID",
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${nunito.variable} ${inter.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
