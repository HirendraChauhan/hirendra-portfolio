import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hirendra Chauhan - AI Architect & Technical Lead",
  description: "AI Architect and Lead with 14+ years of experience designing production-grade Generative AI systems, LLM-powered applications, and enterprise platforms. Specializing in autonomous agents, RAG pipelines, and scalable cloud-native architectures.",
  keywords: "AI Architect, Machine Learning, LLM, RAG, AWS Bedrock, Technical Lead, Software Engineering, Enterprise AI, Claude, LangChain",
  authors: [{ name: "Hirendra Chauhan" }],
  openGraph: {
    title: "Hirendra Chauhan - AI Architect & Technical Lead",
    description: "AI Architect specializing in production-grade Generative AI systems and enterprise platforms",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
