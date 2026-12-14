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

/**
 * On GitHub Pages, NEXT_PUBLIC_SITE_URL is https://<owner>.github.io/<repo>
 * (includes the repo segment). Locally it is unset so paths stay /assets/...
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

function iconHref(path: string) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  // Deployed Pages: absolute URL under the project site
  if (siteUrl) return `${siteUrl}${clean}`;
  // Local / custom domain with optional basePath
  return `${basePath}${clean}`;
}

const iconMain = iconHref("/assets/icon.png");
const icon32 = iconHref("/assets/tapsy-favicon-32.png");
const icon192 = iconHref("/assets/tapsy-favicon-192.png");
const iconApple = iconHref("/assets/tapsy-apple-touch.png");

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl || "https://tapsy.app"}/`),
  title: siteContent.meta.title,
  description: siteContent.meta.description,
  icons: {
    icon: [
      { url: iconMain, type: "image/png" },
      { url: icon32, sizes: "32x32", type: "image/png" },
      { url: icon192, sizes: "192x192", type: "image/png" },
    ],
    shortcut: icon32,
    apple: [{ url: iconApple, sizes: "180x180", type: "image/png" }],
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
