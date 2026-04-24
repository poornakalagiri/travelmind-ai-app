import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ["latin"], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: "TravelMind AI",
  description: "Your intelligent travel planner",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-navy min-h-screen flex flex-col`}>
        <nav className="fixed top-0 w-full z-50 glass px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold font-serif text-gold">TravelMind AI</div>
          <div className="space-x-6 text-sm font-medium">
            <a href="/" className="hover:text-electricBlue transition-colors">Home</a>
            <a href="/destinations" className="hover:text-electricBlue transition-colors">Destinations</a>
            <a href="/plan" className="hover:text-electricBlue transition-colors">Plan Trip</a>
            <a href="/dashboard" className="hover:text-electricBlue transition-colors">Dashboard</a>
          </div>
        </nav>
        <main className="flex-grow pt-20">
          {children}
        </main>
      </body>
    </html>
  );
}
