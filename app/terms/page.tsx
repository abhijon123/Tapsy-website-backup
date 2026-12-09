import type { Metadata } from "next";
import { TermsLegalPage } from "@/components/legal/TermsLegalPage";
import {
  termsDescription,
  termsLastUpdated,
  termsSections,
} from "@/lib/legal/terms";

export const metadata: Metadata = {
  title: "Terms & Conditions | Tapsy",
  description:
    "Read Tapsy’s Terms & Conditions for using the app, video reviews, business tools, and Gig Pro marketplace.",
  openGraph: {
    title: "Terms & Conditions | Tapsy",
    description:
      "Terms governing access to Tapsy, including accounts, Gig Pro, payments, and user content.",
    url: "https://tapsy.app/terms",
  },
};

export default function TermsPage() {
  return (
    <TermsLegalPage
      title="Terms & Conditions"
      description={termsDescription}
      lastUpdated={termsLastUpdated}
      sections={termsSections}
    />
  );
}
