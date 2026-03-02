import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "next-themes";
import SplineBackground from "@/components/SplineBackground";
import "./globals.css";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BrandForge AI - Generate Powerful Startup Names & Logos",
  description:
    "Forge powerful startup names, logos, taglines, and brand kits instantly with AI. Your complete brand identity in seconds.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased bg-black text-white">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
        >
          {/* 3D Background - Fixed positioning behind everything */}
          <div className="fixed inset-0 top-0 left-0 w-full h-full -z-50 overflow-hidden">
            <SplineBackground />
          </div>

          {/* Main Content */}
          <div className="relative z-10">
            {children}
          </div>

          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
