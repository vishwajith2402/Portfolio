import type { Metadata } from "next";
import { Orbitron, Space_Grotesk } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vishwajith Premanand | AI & ML Engineer & Systems Builder",
  description: "Explore the futuristic developer portfolio of Vishwajith Premanand. Aspiring Artificial Intelligence & Machine Learning Engineer specializing in intelligent assistants, ML systems, automation, and predictive modeling.",
  keywords: [
    "Vishwajith Premanand",
    "AI Engineer",
    "ML Engineer",
    "Artificial Intelligence",
    "Machine Learning Portfolio",
    "Student Developer Branding",
    "Data Science Student",
    "Automation Creator",
    "Jarvis AI Phoenix Assistant",
    "Next.js Portfolio",
    "Tailwind CSS Portfolio"
  ],
  authors: [{ name: "Vishwajith Premanand" }],
  creator: "Vishwajith Premanand",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${spaceGrotesk.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-cyber-bg text-slate-100 font-space-grotesk flex flex-col selection:bg-neon-cyan/30 selection:text-neon-cyan">
        {children}
      </body>
    </html>
  );
}
