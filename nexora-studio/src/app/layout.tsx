import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nexora Studio | Digital Creative Agency",
  description: "Nexora Studio adalah digital creative agency yang membantu bisnis membangun identitas online profesional melalui website modern, branding visual, dan strategi digital.",
  keywords: ["digital agency", "website development", "UI/UX design", "branding", "SEO", "creative agency"],
  openGraph: {
    title: "Nexora Studio | Digital Creative Agency",
    description: "Bangun identitas online profesional untuk bisnis Anda dengan Nexora Studio",
    type: "website",
    locale: "id_ID",
    siteName: "Nexora Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexora Studio | Digital Creative Agency",
    description: "Bangun identitas online profesional untuk bisnis Anda dengan Nexora Studio",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${sora.variable}`}>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}