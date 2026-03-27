import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KnowledgeSparkCursor } from "@/components/KnowledgeSparkCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shree Sigandooreswari Educational Trust",
  description: "Nurturing Excellence, Shaping Futures - PUC College",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <KnowledgeSparkCursor />
        <Navbar />
        {/* Global Background Elements for depth */}
        <div className="fixed inset-0 pointer-events-none" style={{ zIndex: -2 }}>
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[150px]" />
        </div>
        <main className="min-h-screen pt-16 relative" style={{ zIndex: 1 }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
