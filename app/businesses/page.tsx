import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { AudienceHero } from "@/components/audience/AudienceHero";
import { AudienceBenefits } from "@/components/audience/AudienceBenefits";
import { AudienceSteps } from "@/components/audience/AudienceSteps";
import { AudienceShowcase } from "@/components/audience/AudienceShowcase";
import { FaqContact } from "@/components/sections/FaqContact";
import { StickyCTA } from "@/components/sections/StickyCTA";
import { Footer } from "@/components/sections/Footer";
import { siteVideos } from "@/lib/content";
import { assetUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Customer Video Reviews for Businesses – Grow with Tapsy",
  description:
    "Help your business build trust and attract customers with authentic video testimonials. Collect customer video reviews and showcase real experiences with Tapsy.",
  openGraph: {
    title: "Customer Video Reviews for Businesses – Grow with Tapsy",
    description:
      "Help your business build trust and attract customers with authentic video testimonials. Collect customer video reviews and showcase real experiences with Tapsy.",
    url: "https://tapsy.app/businesses",
  },
};

const benefits = [
  {
    icon: "video" as const,
    title: "Build Trust Through Authentic Video Reviews",
    body: "Let potential customers hear directly from people who have experienced your products or services.",
  },
  {
    icon: "badge" as const,
    title: "Collect Customer Video Testimonials",
    body: "Give satisfied customers an easy way to record and share their experiences.",
  },
  {
    icon: "eye" as const,
    title: "Increase Your Online Visibility",
    body: "Make your business easier to discover through customer-generated video content.",
  },
  {
    icon: "clapperboard" as const,
    title: "Create Engaging Marketing Content",
    body: "Use genuine customer experiences as valuable content for your business presence.",
  },
  {
    icon: "megaphone" as const,
    title: "Strengthen Your Brand Reputation",
    body: "Show people what your business is really about through authentic customer feedback.",
  },
];

export default function BusinessesPage() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-x-clip bg-white">
      <Navbar />
      <AudienceHero
        eyebrow="For businesses"
        title="Let your happy customers"
        titleAccent="tell your"
        typewriterLead=""
        typewriterTexts={["story.", "experience.", "vibe.", "proof."]}
        description="Your customers are your most powerful advocates. Tapsy helps local businesses collect, showcase and share customer video testimonials that build credibility, create stronger connections and help attract new customers."
        imageSrc="/assets/cafe-vibe.jpg"
        imagePosition="object-[center_42%]"
        videoSrc={siteVideos.studio}
        videoPoster={assetUrl("/assets/posters/reel-4.jpg")}
        videoTitle="Customer testimonials"
        videoPlace="Built for local businesses"
        ctaPrimary="Get Tapsy for Your Business"
      />
      <AudienceBenefits
        eyebrow="Business benefits"
        title="Your business deserves"
        titleBridge="more than"
        titleTypewriter={["star ratings.", "text reviews.", "guesswork.", "ads."]}
        description="Customers want to know what it’s really like to visit your business. With Tapsy, turn everyday customer experiences into meaningful social proof."
        benefits={benefits}
        videoSrc={siteVideos.publish}
        videoPoster={assetUrl("/assets/posters/reel-2.jpg")}
        videoTitle="Authentic reviews"
        videoPlace="Trust that converts"
      />
      <AudienceSteps
        eyebrow="How it works for businesses"
        title={
          <>
            <span className="block">Collect video reviews.</span>
            <span className="block">No complicated process.</span>
          </>
        }
        steps={[
          {
            n: "01",
            title: "Get Your Business on Tapsy",
            body: "Create or claim your business profile and make it easier for customers to find you.",
          },
          {
            n: "02",
            title: "Display Your Tapsy QR Code",
            body: "Place your QR code at your counter, reception desk, tables or other convenient locations.",
          },
          {
            n: "03",
            title: "Customers Record Videos",
            body: "Customers record short video reviews on their smartphone, no equipment needed.",
          },
        ]}
      />
      <AudienceShowcase
        eyebrow="Built for every local business"
        title={
          <>
            <span className="block max-sm:whitespace-normal sm:whitespace-nowrap">
              Whatever your business,
            </span>
            <span className="block max-sm:whitespace-normal sm:whitespace-nowrap">
              let customers see it on video
            </span>
          </>
        }
        description="Showcase real customer experiences and attract more people with authentic video reviews."
        points={[
          "Easy video review collection with QR-code access",
          "Short, engaging video content that builds trust",
          "Ideal for restaurants, hotels, salons, gyms, retail & local services",
        ]}
        shots={[
          {
            src: "/assets/cafe-vibe.jpg",
            alt: "Restaurant atmosphere",
            label: "Restaurants",
          },
          {
            src: "/assets/nightlife-vibe.jpg",
            alt: "Local nightlife venue",
            label: "Hotels & venues",
          },
          {
            src: "/assets/why-type-creators.jpg",
            alt: "Service business experience",
            label: "Salons & services",
          },
        ]}
      />
      <FaqContact
        contactTitle="Let’s help your business get discovered"
        contactDescription="Have questions about Tapsy or want to learn how it can support your business? Our team would love to hear from you."
      />
      <StickyCTA />
      <Footer />
    </main>
  );
}
