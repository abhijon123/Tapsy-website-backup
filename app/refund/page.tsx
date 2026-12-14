import type { Metadata } from "next";
import { RefundLegalPage } from "@/components/legal/RefundLegalPage";
import {
  refundDescription,
  refundLastUpdated,
  refundSections,
} from "@/lib/legal/refund";

export const metadata: Metadata = {
  title: "Refund Policy | Tapsy",
  description:
    "Read Tapsy’s Refund Policy covering paid plans, App Store & Google Play billing, Gig Pro marketplace transactions, and how to request a refund.",
  openGraph: {
    title: "Refund Policy | Tapsy",
    description:
      "How cancellations, billing disputes, and refunds work across Tapsy subscriptions and the Gig Pro marketplace.",
    url: "https://tapsy.app/refund",
  },
};

export default function RefundPage() {
  return (
    <RefundLegalPage
      title="Refund Policy"
      description={refundDescription}
      lastUpdated={refundLastUpdated}
      sections={refundSections}
    />
  );
}

