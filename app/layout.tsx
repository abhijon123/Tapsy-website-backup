import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { siteContent } from "@/lib/content";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tapsy.app"),
  title: siteContent.meta.title,
  description: siteContent.meta.description,
  icons: {
    icon: [
      { url: "/assets/tapsy-favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/tapsy-favicon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/assets/tapsy-favicon-32.png",
    apple: [{ url: "/assets/tapsy-apple-touch.png", sizes: "180x180", type: "image/png" }],
  },
  keywords: [
    "Tapsy",
    "video review platform",
    "video reviews",
    "local business discovery",
    "authentic customer reviews",
    "customer video testimonials",
    "30-second reviews",
  ],
  openGraph: {
    title: siteContent.meta.title,
    description: siteContent.meta.description,
    type: "website",
    url: "https://tapsy.app",
    images: [
      {
        url: "/assets/app-reel-bellavista.png",
        width: 1200,
        height: 630,
        alt: "Tapsy Video Review Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.meta.title,
    description: siteContent.meta.description,
    images: ["/assets/app-reel-bellavista.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
