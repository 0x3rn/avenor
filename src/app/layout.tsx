import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AutoHideScrollbar } from "@/components/shell/auto-hide-scrollbar";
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
  title: {
    default: "Avenor — Traffic, cloud costs, and uptime in one place",
    template: "%s | Avenor",
  },
  description:
    "See traffic, search clicks, cloud costs, database usage, deploys, and uptime for every website and app you run—in one read-only dashboard.",
  openGraph: {
    title: "Avenor — Traffic, cloud costs, and uptime in one place",
    description:
      "Connect your analytics, cloud billing, database, and hosting accounts in read-only mode to see every website and app on one clear page.",
    type: "website",
    siteName: "Avenor",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#F7F9FC] text-[#30415D]">
        <AutoHideScrollbar />
        {children}
      </body>
    </html>
  );
}
