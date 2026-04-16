import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Portfolio from "@/components/sections/Portfolio";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import CtaClosing from "@/components/sections/CtaClosing";
import ContactForm from "@/components/sections/ContactForm";
import Footer from "@/components/sections/Footer";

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

export default function Home() {
  return (
    <main className={`${inter.variable} ${sora.variable} min-h-screen`}>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Portfolio />
      <Testimonials />
      <Pricing />
      <CtaClosing />
      <ContactForm />
      <Footer />
    </main>
  );
}