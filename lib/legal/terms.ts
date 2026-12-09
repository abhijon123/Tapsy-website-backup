import type { LegalSection } from "@/components/legal/legal-types";

/** Sample Terms copy for UI preview — replace with counsel-approved text before launch. */
export const termsLastUpdated = "December 9, 2026";

export const termsDescription =
  "These Terms govern your access to Tapsy, including video reviews, business tools, and the Gig Pro marketplace.";

export const termsSections: LegalSection[] = [
  {
    id: "agreement",
    title: "1. Agreement to these Terms",
    paragraphs: [
      "By downloading, accessing, or using Tapsy (the “App” or “Services”), you agree to these Terms & Conditions and our related policies. If you do not agree, do not use the Services.",
      "We may update these Terms from time to time. Continued use after an update means you accept the revised Terms. The “Last updated” date at the top of this page reflects the latest revision.",
    ],
  },
  {
    id: "accounts",
    title: "2. Accounts and personas",
    paragraphs: [
      "You may create an account and use one or more personas (for example Individual, Business, or Gig Pro). You are responsible for keeping login credentials secure and for activity under your account.",
      "You must provide accurate information and keep it up to date. We may suspend or terminate accounts that violate these Terms or applicable law.",
    ],
    bullets: [
      "You must be legally able to enter a binding agreement in your jurisdiction.",
      "Do not share accounts or impersonate another person or business.",
      "Notify us promptly at hello@tapsy.app if you suspect unauthorized access.",
    ],
  },
  {
    id: "services",
    title: "3. Tapsy Services",
    paragraphs: [
      "Tapsy provides tools to record, share, and discover short-form video reviews; business profiles and related features; and Gig Pro marketplace tools for professionals and customers.",
      "Features may vary by plan, persona, device, or region. We may change, pause, or discontinue features with reasonable notice when practical.",
    ],
  },
  {
    id: "gig-pro",
    title: "4. Gig Pro marketplace",
    paragraphs: [
      "Gig Pros may create profiles, list services, receive service requests, send estimates, manage contracts, and settle payments subject to eligibility requirements (such as verification, payouts setup, and an active plan or sponsored seat).",
      "Customers and Gig Pros are responsible for the jobs they agree to. Tapsy provides the platform and payment tooling; we are not a party to every offline service relationship unless we expressly say otherwise in writing.",
    ],
    bullets: [
      "Estimates, milestones, video proof, and completion confirmation are part of the job workflow.",
      "Card and cash settlement options may carry different platform fees as disclosed in the App.",
      "Reviews must be honest and based on completed work.",
    ],
  },
  {
    id: "payments",
    title: "5. Payments, subscriptions, and tips",
    paragraphs: [
      "Paid plans, marketplace charges, tips, and invoices may be processed by third-party providers (for example Stripe or app-store billing). Additional processor terms may apply.",
      "Prices, taxes, and renewal terms are shown at checkout or in the App. Unless required by law or stated in a Refund Policy, fees are non-refundable once charged.",
    ],
  },
  {
    id: "content",
    title: "6. User content and license",
    paragraphs: [
      "You retain ownership of content you submit (including videos, text, and profile media). You grant Tapsy a worldwide, non-exclusive license to host, display, distribute, and promote that content in connection with the Services.",
      "You represent that you have the rights to the content you upload and that it does not infringe others’ rights or violate law.",
    ],
  },
  {
    id: "prohibited",
    title: "7. Prohibited use",
    paragraphs: [
      "You agree not to misuse the Services, including by posting unlawful, harmful, or deceptive content; scraping or attacking our systems; circumventing safety or payment controls; or using Tapsy to facilitate fraud.",
    ],
  },
  {
    id: "disclaimers",
    title: "8. Disclaimers and limitation of liability",
    paragraphs: [
      "THE SERVICES ARE PROVIDED “AS IS” AND “AS AVAILABLE” TO THE MAXIMUM EXTENT PERMITTED BY LAW. WE DISCLAIM WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.",
      "To the extent permitted by law, Tapsy’s total liability arising out of these Terms or the Services is limited to the amounts you paid to Tapsy for the Services in the twelve (12) months before the claim.",
    ],
  },
  {
    id: "contact",
    title: "9. Contact",
    paragraphs: [
      "Questions about these Terms can be sent to hello@tapsy.app. For privacy-specific requests, see our Privacy Policy when published.",
    ],
  },
];
