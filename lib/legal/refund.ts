import type { LegalSection } from "@/components/legal/legal-types";

export const refundLastUpdated = "December 14, 2026";

export const refundDescription =
  "This Refund Policy explains how cancellations, billing disputes, and refund requests are handled across Tapsy subscriptions, business tools, and the Gig Pro marketplace.";

export const refundSections: LegalSection[] = [
  {
    id: "overview",
    title: "1. Overview",
    paragraphs: [
      "Thank you for using Tapsy! This Refund Policy applies to paid plans, platform fees, and marketplace transactions processed through Tapsy (the “App” or “Services”).",
      "Because Tapsy offers both digital subscriptions and marketplace tooling connecting customers with independent Gig Pros, refund eligibility depends on the type of purchase and the payment provider used.",
      "Unless required by applicable law or expressly stated in this Refund Policy, fees and charges are generally non-refundable once processed.",
    ],
  },
  {
    id: "subscriptions-and-plans",
    title: "2. Subscriptions and Paid Plans",
    paragraphs: [
      "Tapsy offers optional paid plans and sponsored seat features for Businesses and Gig Pros. Subscription billing, renewal dates, and pricing are displayed at checkout or within the App prior to purchase.",
    ],
    subsections: [
      {
        title: "A. Canceling a Subscription",
        paragraphs: [
          "You may cancel a recurring subscription at any time before the next renewal date to avoid future charges. When you cancel, your paid features remain active through the end of the current billing cycle.",
        ],
      },
      {
        title: "B. Billing Errors & Duplicate Charges",
        paragraphs: [
          "If you believe you were billed in error, experienced a duplicate charge, or were charged after timely cancellation, please contact us at hello@tapsy.app within 14 days of the transaction with your account email and receipt details.",
        ],
      },
    ],
  },
  {
    id: "app-store-purchases",
    title: "3. App Store & Google Play",
    paragraphs: [
      "If you purchased a subscription or in-app item through the Apple App Store or Google Play Store, your billing relationship is managed directly by Apple or Google.",
    ],
    bullets: [
      "Apple App Store: Refund requests for iOS purchases must be submitted through Apple’s “Report a Problem” portal (reportaproblem.apple.com) or your Apple ID purchase history.",
      "Google Play Store: Refund requests for Android purchases must be submitted through your Google Play account order history or Google Play Help.",
      "Tapsy cannot directly override or issue refunds for transactions processed exclusively by Apple or Google.",
    ],
  },
  {
    id: "gig-pro-marketplace",
    title: "4. Gig Pro Transactions",
    paragraphs: [
      "Tapsy provides estimates, contracts, milestones, video proof, and payment tooling to help customers and independent Gig Pros manage service jobs.",
    ],
    subsections: [
      {
        title: "A. Service Cancellations Before Work Begins",
        paragraphs: [
          "If a customer and Gig Pro mutually agree to cancel a scheduled job before work begins, any unearned milestone or deposit held through Stripe may be refunded in accordance with the agreed estimate or contract terms.",
        ],
      },
      {
        title: "B. Incomplete or Disputed Services",
        paragraphs: [
          "If a job is incomplete or does not match the agreed scope, customers and Gig Pros should first attempt to resolve the issue directly using in-app messaging and milestone review.",
          "If you need assistance with a disputed card payment processed through Tapsy, contact hello@tapsy.app with your job ID, contract details, and supporting video or photo proof.",
        ],
      },
      {
        title: "C. Platform & Processing Fees",
        paragraphs: [
          "Where a transaction has already been settled or a payout has been disbursed to a Gig Pro, third-party payment processing fees (such as Stripe card fees) may be non-refundable.",
        ],
      },
    ],
  },
  {
    id: "tips-and-promotional",
    title: "5. Tips & Credits",
    paragraphs: [
      "Voluntary tips sent to creators or Gig Pros are final and non-refundable once submitted, except in cases of verified unauthorized payment or technical duplication.",
      "Promotional credits, trial offers, and free standees or sponsored seats have no cash value and are not eligible for cash refunds.",
    ],
  },
  {
    id: "how-to-request",
    title: "6. How to Request a Refund",
    paragraphs: [
      "For eligible direct web or Stripe-processed charges, please send your request to hello@tapsy.app and include:",
    ],
    bullets: [
      "Your full name and the email address associated with your Tapsy account.",
      "The transaction date, amount, and receipt or invoice number.",
      "A brief explanation of the reason for your refund request (and job ID, if related to a Gig Pro service).",
    ],
    subsections: [
      {
        paragraphs: [
          "Approved refunds are issued back to the original payment method. Depending on your bank or card issuer, it typically takes 5 to 10 business days for the credit to appear on your statement.",
        ],
      },
    ],
  },
  {
    id: "chargebacks",
    title: "7. Chargebacks & Disputes",
    paragraphs: [
      "We encourage you to contact us at hello@tapsy.app before filing a chargeback with your bank or card issuer so we can investigate and resolve the issue quickly.",
      "Accounts associated with fraudulent or abusive chargebacks may be suspended or terminated in accordance with our Terms & Conditions.",
    ],
  },
  {
    id: "changes",
    title: "8. Policy Updates",
    paragraphs: [
      "We may update this Refund Policy from time to time to reflect changes in our pricing, marketplace features, payment processors, or applicable law. Any updates will be posted on this page with a revised Last Updated date.",
    ],
  },
  {
    id: "contact",
    title: "9. Contact Us",
    paragraphs: [
      "If you have questions about billing, cancellations, or this Refund Policy, please reach out to our support team at hello@tapsy.app.",
    ],
  },
];

