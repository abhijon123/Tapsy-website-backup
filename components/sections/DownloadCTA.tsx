"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { AppStoreBadge, GooglePlayBadge } from "@/components/ui/store-badges";
import { TypewriterText } from "@/components/ui/hero-4";
import { assetUrl, downloadCtaArrivalScript } from "@/lib/utils";

const defaultTypewriter = [
  "Start watching.",
  "Start sharing.",
  "Start discovering.",
  "Download Tapsy.",
];

export function DownloadCTA({
  titleLead = "Stop guessing.",
  typewriterTexts = defaultTypewriter,
  description = "Your next great discovery starts with Tapsy. Explore authentic video reviews, share your experiences and discover local businesses in a more engaging way.",
  /** Keep lead + typewriter on one line (sm+); slightly wider copy column */
  titleOneLine = false,
}: {
  titleLead?: string;
  typewriterTexts?: string[];
  description?: string;
  titleOneLine?: boolean;
} = {}) {
  return (
    <section id="download-cta" className="site-section-tight scroll-mt-16 bg-white">
      {/* Executes from the server HTML only; inert when React renders it client-side */}
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: downloadCtaArrivalScript }}
      />
      <div className="site-rail">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] text-white">
            <Image
              src={assetUrl("/assets/download-cta-official.png")}
              alt=""
              fill
              priority
              className="ken-burns object-cover object-[72%_center] sm:object-center"
              sizes="(max-width: 1280px) 100vw, 1280px"
            />

            <div className="relative z-10 flex min-h-[320px] items-center px-5 py-10 sm:min-h-[380px] sm:px-12 sm:py-14 lg:min-h-[420px] lg:px-16 lg:py-16">
              <div
                className={
                  titleOneLine
                    ? "flex w-full max-w-[48rem] min-w-0 flex-col gap-5"
                    : "flex w-full max-w-[38rem] min-w-0 flex-col gap-5"
                }
              >
                <h2
                  className={
                    titleOneLine
                      ? "whitespace-nowrap text-[clamp(1.2rem,3.4vw,2.2rem)] font-semibold tracking-[-0.02em] leading-[1.2] text-white drop-shadow-[0_1px_12px_rgba(76,29,149,0.35)] max-[380px]:whitespace-normal"
                      : "text-[clamp(1.5rem,4.2vw,2.35rem)] font-semibold tracking-[-0.02em] leading-[1.2] text-white drop-shadow-[0_1px_12px_rgba(76,29,149,0.35)]"
                  }
                >
                  {titleLead}{" "}
                  <TypewriterText
                    gradient={false}
                    className="text-white"
                    texts={typewriterTexts}
                  />
                </h2>
                <p className="text-[15px] leading-[1.55] text-white/95 sm:text-[18px] sm:leading-[1.55]">
                  {description}
                </p>

                <div className="mt-1 flex flex-wrap gap-3.5 sm:gap-4">
                  <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}>
                    <AppStoreBadge />
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}>
                    <GooglePlayBadge />
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
