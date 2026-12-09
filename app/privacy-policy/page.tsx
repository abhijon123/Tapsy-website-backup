import type { Metadata } from "next";
import { PrivacyLegalPage } from "@/components/legal/PrivacyLegalPage";
import {
  privacyDescription,
  privacyLastUpdated,
  privacySections,
} from "@/lib/legal/privacy";

export const metadata: Metadata = {
  title: "Privacy Policy | Tapsy",
  description:
    "How Tapsy collects, uses, and protects your information when you use our mobile apps, website, and related services.",
  openGraph: {
    title: "Privacy Policy | Tapsy",
    description:
      "Learn how Tapsy handles account data, location, camera permissions, retention, and your privacy rights.",
    url: "https://tapsy.app/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <PrivacyLegalPage
      title="Privacy Policy"
      description={privacyDescription}
      lastUpdated={privacyLastUpdated}
      sections={privacySections}
    />
  );
}
