import type { LegalSection } from "@/components/legal/legal-types";

/** Sourced from https://tapsy.app/privacy-policy/ */
export const privacyLastUpdated = "December 9, 2026";

export const privacyDescription =
  "This Privacy Policy explains how Tapsy collects, uses, and protects your information when you use our mobile applications, website, and related services (the “Platform”).";

export const privacySections: LegalSection[] = [
  {
    id: "information-we-collect",
    title: "1. Information We Collect",
    paragraphs: ["By using Tapsy, you agree to this Privacy Policy."],
    subsections: [
      {
        title: "Information You Provide",
        bullets: [
          "Account details (name, email address, username, profile photo)",
          "Content you upload (videos, images, reviews, comments)",
          "Business information if you claim or manage a business profile",
          "Communications with support",
        ],
      },
      {
        title: "Automatically Collected Information",
        bullets: [
          "Device data (IP address, device type, operating system, app version)",
          "Usage data (interactions, feature usage, crash logs)",
          "Approximate location derived from IP (if precise location is not enabled)",
        ],
      },
      {
        title: "Location Information (If Enabled)",
        paragraphs: [
          "If you allow location access while using the app, we collect your device’s approximate or precise location to show businesses and reviews that are relevant to your current area.",
          "For example, when you open the search page, we use your location to display nearby businesses and the most relevant reviews close to you.",
          "We do not collect background location data and do not track your location when the app is closed.",
        ],
      },
      {
        title: "Camera & Media Information",
        paragraphs: [
          "If you grant camera or media permissions, we access your camera or photo library only when you actively choose to:",
        ],
        bullets: [
          "Record a video review",
          "Upload a profile picture",
          "Scan a business QR code",
          "Upload business profile images or marketing videos",
        ],
      },
      {
        paragraphs: [
          "We do not access your camera or media without your direct action.",
        ],
      },
      {
        title: "Microphone",
        paragraphs: [
          "Microphone access is used only when recording video reviews that include audio.",
        ],
      },
      {
        title: "Third-Party Login",
        paragraphs: [
          "If you sign in using Apple, Google, or similar services, we receive basic profile information (such as name and email address) as authorized by you and permitted by that provider.",
        ],
      },
    ],
  },
  {
    id: "how-we-use",
    title: "2. How We Use Your Information",
    bullets: [
      "Provide, operate, and improve the Platform",
      "Display nearby businesses and relevant reviews",
      "Enable creation and sharing of video and written reviews",
      "Allow businesses to manage their profiles and upload media",
      "Maintain platform safety, prevent fraud, and moderate content",
      "Respond to support requests",
      "Comply with legal obligations",
    ],
  },
  {
    id: "data-sharing",
    title: "3. Data Sharing",
    paragraphs: [
      "We do not sell your personal information.",
      "We may share information only with:",
    ],
    bullets: [
      "Trusted service providers (cloud hosting, analytics, push notifications)",
      "Legal authorities when required by law",
      "A successor entity in case of merger, acquisition, or restructuring",
    ],
    subsections: [
      {
        paragraphs: [
          "Tapsy does not track users across third-party apps or websites for advertising purposes.",
        ],
      },
    ],
  },
  {
    id: "data-retention",
    title: "4. Data Retention",
    paragraphs: [
      "We retain your information only for as long as necessary to:",
    ],
    bullets: [
      "Provide the Platform",
      "Maintain security and prevent abuse",
      "Comply with legal obligations",
    ],
    subsections: [
      {
        paragraphs: [
          "If you delete your account, your personal information will be deleted or anonymized within a reasonable period, except where retention is required by law.",
        ],
      },
    ],
  },
  {
    id: "your-rights",
    title: "5. Your Rights",
    paragraphs: [
      "Depending on your location, you may have the right to:",
    ],
    bullets: [
      "Access your personal information",
      "Request correction of inaccurate information",
      "Request deletion of your account and personal data",
      "Withdraw consent for specific permissions (such as location)",
    ],
    subsections: [
      {
        paragraphs: [
          "You may submit requests by contacting hello@tapsy.app.",
        ],
      },
    ],
  },
  {
    id: "account-deletion",
    title: "6. Account Deletion",
    paragraphs: [
      "You may delete your account at any time from within the app settings. If you experience issues, you may request deletion by emailing hello@tapsy.app.",
      "Upon deletion, your profile information will be removed or anonymized, though publicly posted reviews may remain in anonymized form to preserve platform integrity.",
    ],
  },
  {
    id: "security",
    title: "7. Security",
    paragraphs: [
      "We implement industry-standard administrative, technical, and organizational safeguards to protect your data. However, no system can guarantee absolute security.",
    ],
  },
  {
    id: "childrens-privacy",
    title: "8. Children’s Privacy",
    paragraphs: [
      "Tapsy is not intended for children under 13 years of age. If we become aware that personal data has been collected from a child under 13 without parental consent, we will delete it promptly.",
    ],
  },
  {
    id: "international-transfers",
    title: "9. International Data Transfers",
    paragraphs: [
      "Your information may be processed in countries other than your own. Where required, we apply appropriate safeguards to protect your data.",
    ],
  },
  {
    id: "policy-updates",
    title: "10. Policy Updates",
    paragraphs: [
      "We may update this Privacy Policy periodically. Significant changes will be communicated within the app or via email. Continued use of the Platform constitutes acceptance of the updated Policy.",
    ],
  },
  {
    id: "contact",
    title: "11. Contact",
    paragraphs: [
      "Tapsy LLC",
      "Email: hello@tapsy.app",
    ],
  },
];
