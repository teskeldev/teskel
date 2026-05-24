import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://teskel.dev"),
  title: {
    default: "Teskel — Secure every AI agent before production",
    template: "%s · Teskel",
  },
  description:
    "Teskel is the AI security control plane for enterprise teams. Automated red-teaming, policy guardrails, data masking, sandboxed runtime, and observability for modern LLM applications.",
  openGraph: {
    title: "Teskel — Secure every AI agent before production",
    description:
      "Build AI fast. Govern it safely. Deploy with confidence. The AI security control plane for enterprise teams.",
    url: "https://teskel.dev",
    siteName: "Teskel",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Teskel — Secure every AI agent before production",
    description:
      "The AI security control plane for enterprise teams. Red-team, govern, and deploy AI safely.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen bg-white font-sans text-ink-900 antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
