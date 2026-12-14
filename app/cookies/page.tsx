import type { Metadata } from "next";
import { CookieLegalPage } from "@/components/legal/CookieLegalPage";
import {
  cookiesDescription,
  cookiesLastUpdated,
  cookiesSections,
} from "@/lib/legal/cookies";

export const metadata: Metadata = {
  title: "Cookie Policy | Tapsy",
  description:
    "How Tapsy uses cookies and similar technologies across our website, platform features, analytics, and third-party integrations.",
  openGraph: {
    title: "Cookie Policy | Tapsy",
    description:
      "Learn about the types of cookies Tapsy uses, third-party services, and how you can manage your cookie preferences.",
    url: "https://tapsy.app/cookies",
  },
};

export default function CookiesPage() {
  return (
    <CookieLegalPage
      title="Cookie Policy"
      description={cookiesDescription}
      lastUpdated={cookiesLastUpdated}
      sections={cookiesSections}
    />
  );
}

