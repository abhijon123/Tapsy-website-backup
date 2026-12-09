import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { AudienceHero } from "@/components/audience/AudienceHero";
import { AudienceBenefits } from "@/components/audience/AudienceBenefits";
import { AudienceSteps } from "@/components/audience/AudienceSteps";
import { AudienceShowcase } from "@/components/audience/AudienceShowcase";
import { GigProSuccessStories } from "@/components/audience/GigProSuccessStories";
import { FaqContact } from "@/components/sections/FaqContact";
import { DownloadCTA } from "@/components/sections/DownloadCTA";
import { StickyCTA } from "@/components/sections/StickyCTA";
import { Footer } from "@/components/sections/Footer";
import { gigProVideos } from "@/lib/content";
import { assetUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Gig Pro Marketplace | Get Hired, Deliver & Get Paid | Tapsy",
  description:
    "Tapsy Gig Pro helps local professionals get discovered, send estimates, deliver with video proof, and get paid by card or cash with reviews and payouts built in.",
  openGraph: {
    title: "Gig Pro Marketplace | Get Hired, Deliver & Get Paid | Tapsy",
    description:
      "Build your pro profile, accept jobs, quote with milestones, prove completion on video, and settle payments securely on Tapsy.",
    url: "https://tapsy.app/gig-pro",
  },
};

const benefits = [
  {
    icon: "eye" as const,
    title: "Get discovered nearby",
    body: "Show up in local search by service and area so the right clients find you.",
  },
  {
    icon: "badge" as const,
    title: "Verified to get paid",
    body: "Complete identity and payouts setup so you can accept jobs with confidence.",
  },
  {
    icon: "clapperboard" as const,
    title: "Clear milestone quotes",
    body: "Send estimates customers can approve fast, with optional payment slices.",
  },
  {
    icon: "video" as const,
    title: "Finish with video proof",
    body: "Upload proof, get customer confirmation, and close every job with trust.",
  },
  {
    icon: "zap" as const,
    title: "Card or cash payouts",
    body: "Collect card or cash payments and keep tips and earnings in one place.",
  },
  {
    icon: "megaphone" as const,
    title: "Reviews that bring jobs",
    body: "Earn ratings after each job so your next bookings come easier.",
  },
];

const faqs = [
  {
    q: "What is Tapsy Gig Pro?",
    a: "Gig Pro is Tapsy’s marketplace for local professionals. You build a profile, get discovered for service requests, send estimates, run jobs through contracts, prove completion with video, and get paid by card or cash.",
  },
  {
    q: "What do I need before I can accept jobs?",
    a: "To accept a service request you need three things: an active paid Gig Pro plan (or a sponsored Teams seat), verified Stripe Identity, and active Stripe Connect payouts. The app shows exactly what’s missing on your readiness screen.",
  },
  {
    q: "How do estimates and milestone payments work?",
    a: "You create a draft estimate with line items and an optional 1 to 5 slice payment plan, then send it to the customer. When they approve, Tapsy creates the contract and unlocks the payment slices for checkout.",
  },
  {
    q: "Why is video proof required to finish a job?",
    a: "After you mark a job complete, you upload video proof. The customer reviews it and confirms completion. That dual step protects both sides before reviews and final settlement.",
  },
  {
    q: "Can customers pay with cash?",
    a: "Yes. Customers can declare a cash payment (including options like Zelle, Venmo, Cash App, and more). You confirm receipt in the app. Cash settlements run with 0% platform commission, and any declared tip is confirmed with the payment.",
  },
  {
    q: "Can a business sponsor my Gig Pro plan?",
    a: "Yes. Organizations can purchase Teams seat licenses, invite you, and assign a seat. An active sponsored seat counts toward job eligibility the same way a personal paid plan does.",
  },
  {
    q: "How do I get started as a Gig Pro?",
    a: "Get the Tapsy app, create your Gig Pro persona, complete your profile checklist (services, skills, and service area), set availability, finish identity and payouts setup, then subscribe or accept a Teams seat so you can start accepting jobs.",
  },
];

export default function GigProPage() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-x-clip bg-white">
      <Navbar />
      <AudienceHero
        eyebrow="For Gig Pros"
        title="Get hired for local gigs."
        titleAccent="Deliver."
        typewriterLead=""
        typewriterTexts={["Get paid.", "Build trust.", "Grow reviews.", "Scale up."]}
        description="Tapsy Gig Pro takes you from profile and verification to discovery, quoting, contracts, video-proof completion, and payouts so customers can find you, hire you, and pay you without lead fees."
        imageSrc="/assets/gig-pro-hero.jpg"
        imagePosition="object-[58%_center]"
        videoSrc={gigProVideos.hero}
        videoPoster={assetUrl("/assets/gig-pro-hero.jpg")}
        videoTitle="Your Journey with Gig Pro"
        videoPlace="Hire · Deliver · Get paid"
        ctaPrimary="Join as a Gig Pro"
      />
      <AudienceBenefits
        eyebrow="Gig Pro benefits"
        title="Your book of work"
        titleBridge="deserves"
        titleTypewriter={["real leads.", "clear quotes.", "fair payouts.", "proof on video."]}
        description="Get discovered, quote with clarity, deliver with proof, and get paid. Built for working pros."
        benefits={benefits}
        videoSrc={gigProVideos.benefits}
        videoPoster={assetUrl("/assets/gig-pro-hero.jpg")}
        videoTitle="Jobs that convert"
        videoPlace="Estimates to payouts"
      />
      <AudienceSteps
        eyebrow="How Gig Pro works"
        title={
          <>
            <span className="block">Setup. Quote. Deliver.</span>
            <span className="block">Get paid with proof.</span>
          </>
        }
        steps={[
          {
            n: "01",
            title: "Build a ready profile",
            body: "Create your Gig Pro persona, add services and skills, set availability, then complete identity, Connect payouts, and a paid plan or Teams seat.",
          },
          {
            n: "02",
            title: "Win the job with a clear estimate",
            body: "Accept incoming service requests, send versioned quotes with line items and optional milestone payment plans, and lock the contract when the customer approves.",
          },
          {
            n: "03",
            title: "Deliver, prove it, settle",
            body: "Run the job, upload video proof, wait for customer confirmation, then collect card or cash payments and close with reviews that grow your next bookings.",
          },
        ]}
      />
      <AudienceShowcase
        eyebrow="Built for working professionals"
        title={
          <>
            <span className="block max-sm:whitespace-normal sm:whitespace-nowrap">
              Local gigs. Real clients.
            </span>
            <span className="block max-sm:whitespace-normal sm:whitespace-nowrap">
              Payments you can trust.
            </span>
          </>
        }
        description="Whether you work solo or under a Teams seat, Tapsy helps clients find you, watch your work, hire you, and pay you with video proof and ratings that travel with your profile."
        points={[
          "Discovery by location, category, price, and working status",
          "Milestone slices, tips, invoices, and an earnings ledger",
          "Ideal for trades, home services, beauty, fitness, and local specialists",
        ]}
        shots={[
          {
            src: "/assets/gig-pro-hero.jpg",
            alt: "Gig Pro working on-site for a client",
            label: "On the job",
          },
          {
            src: "/assets/blogs/blog-inline-recording.jpg",
            alt: "Video proof of completed work",
            label: "Video proof",
          },
          {
            src: "/assets/blogs/blog-ugc-purchase.jpg",
            alt: "Customers hiring and paying pros",
            label: "Hire & pay",
          },
        ]}
      />
      <GigProSuccessStories />
      <FaqContact
        contactTitle="Questions about Gig Pro?"
        contactDescription="Want help getting payout-ready, understanding estimates, or joining a Teams seat? Reach out and we’ll help you get set up."
        faqs={faqs}
      />
      <DownloadCTA
        titleLead="Join as a Gig Pro."
        titleOneLine
        typewriterTexts={[
          "Get hired.",
          "Deliver proof.",
          "Get paid.",
          "Download Tapsy.",
        ]}
        description="Create your profile, get verified, and start taking jobs. Hire, deliver, and get paid on Tapsy. Grab the app and set up your Gig Pro persona."
      />
      <StickyCTA />
      <Footer />
    </main>
  );
}
