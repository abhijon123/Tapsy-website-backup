"use client";

import { Navbar } from "@/components/sections/Navbar";
import { StickyCTA } from "@/components/sections/StickyCTA";
import { Footer } from "@/components/sections/Footer";
import { LegalToc } from "@/components/legal/LegalToc";
import { LegalArticle } from "@/components/legal/LegalArticle";
import type { LegalSection } from "@/components/legal/legal-types";

/**
 * Terms & Conditions page shell — independent from Privacy.
 * Edit this file only when changing Terms layout/alignment.
 */
export function TermsLegalPage({
  title,
  description,
  lastUpdated,
  sections,
}: {
  title: string;
  description?: string;
  lastUpdated: string;
  sections: LegalSection[];
}) {
  return (
    <main className="relative flex min-h-screen flex-col bg-white">
      <Navbar />

      <div className="relative overflow-hidden border-b border-zinc-100 bg-[#f7f7f8]">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-violet-200/40 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 top-10 h-56 w-56 rounded-full bg-fuchsia-200/30 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-orange-200/25 blur-3xl"
        />

        <div className="site-rail relative pb-10 pt-28 sm:pb-12 sm:pt-32">
          {/* Terms: header stays left-aligned with the rail / TOC */}
          <header className="flex max-w-2xl flex-col items-start gap-3 text-left">
            <p className="m-0 text-[12px] font-bold uppercase text-violet-600">Legal</p>
            <h1 className="m-0 -ml-[0.08em] text-[clamp(1.85rem,3.6vw,2.75rem)] font-bold leading-[1.15] tracking-normal text-zinc-950">
              {title}
            </h1>
            {description ? (
              <p className="m-0 text-[15px] leading-relaxed tracking-normal text-zinc-500 sm:text-[16px]">
                {description}
              </p>
            ) : null}
            <p className="m-0 text-[13px] tracking-normal text-zinc-400 sm:text-[14px]">
              Last updated: {lastUpdated}
            </p>
          </header>
        </div>
      </div>

      <div className="bg-white pb-12 pt-10 sm:pb-20 sm:pt-12">
        <div className="site-rail">
          <div className="lg:grid lg:grid-cols-[15rem_minmax(0,42rem)] lg:items-start lg:gap-12 xl:grid-cols-[16rem_minmax(0,44rem)] xl:gap-14">
            <aside className="mb-8 hidden min-w-0 lg:sticky lg:top-28 lg:mb-0 lg:block lg:self-start">
              <LegalToc sections={sections} />
            </aside>
            <LegalArticle sections={sections} />
          </div>
        </div>
      </div>

      <StickyCTA />
      <Footer />
    </main>
  );
}
