import type { Metadata, Viewport } from "next";
import "./globals.css";
import MobileTabBar from "@/components/MobileTabBar";

export const metadata: Metadata = {
  title: "wavr — music where artists keep everything",
  description:
    "A music platform built on Shelby. Artists upload once, set a subscription price, and keep 95% of every payment.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Anybody:wght@900&family=DM+Sans:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="pb-[calc(56px+env(safe-area-inset-bottom))] md:pb-0">
        {children}
        <MobileTabBar />
      </body>
    </html>
  );
}
