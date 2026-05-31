import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sufyan Memon | Elite Agentic AI Engineer",
  description: "Portfolio of Sufyan Memon, a Full-Stack & AI Engineer specializing in Agentic Systems and RAG architectures.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#050505] selection:bg-emerald-500/30`}>
        {children}
      </body>
    </html>
  );
}
