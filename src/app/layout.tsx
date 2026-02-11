import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hema AI | Intelligence Beyond Boundaries",
  description: "Hema AI integrates high-performance neural networks with seamless automation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground selection:bg-primary/20`}
      >
        {/* Navbar */}
        <Navbar />

        {/* Premium Background Layer */}
        <div className="fixed inset-0 -z-10 h-full w-full overflow-hidden">
          <div className="absolute inset-0 bg-background" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_var(--color-primary)_0%,_transparent_50%)] opacity-20" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_100%,_var(--color-primary)_0%,_transparent_50%)] opacity-10" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_var(--color-background)_0%,_transparent_100%)]" />
        </div>

        <main className="relative min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
