"use client";

import Image from "next/image";
import { WordsPullUp } from "@/components/ui/words-pull-up";
import { Marquee } from "@/components/ui/marquee";
import { NumberTicker } from "@/components/ui/number-ticker";
import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";

/** Dummy Gig Pro stories distinct from home reviewer testimonials */
const quotes = [
  {
    name: "Andre M.",
    role: "Electrician · Brooklyn",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
    text: "Verified once, then three panel jobs landed in my first week. Clients already trusted the profile.",
  },
  {
    name: "Sofia R.",
    role: "Home cleaner · Miami",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    text: "Video proof ended the back-and-forth. Customer confirms, payment clears, I move to the next booking.",
  },
  {
    name: "Jamal K.",
    role: "Handyman · Austin",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
    text: "Milestone slices mean I get paid as cabinets go in, not after a month of chasing invoices.",
  },
  {
    name: "Nina P.",
    role: "Mobile stylist · LA",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
    text: "Nearby discovery fills my calendar. No lead fees, just clients who watched my service video and booked.",
  },
  {
    name: "Diego L.",
    role: "HVAC tech · Chicago",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
    text: "Cash or card, both sit in my earnings ledger. Tips show up the same day I confirm the job.",
  },
  {
    name: "Priya S.",
    role: "Tutor · Seattle",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
    text: "Clear estimates stopped scope creep. Parents approve the quote, we schedule, and reviews keep referrals coming.",
  },
  {
    name: "Marcus W.",
    role: "Painter · Denver",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    text: "My shop sponsored a Teams seat. I’m payout-ready without juggling a separate subscription.",
  },
];

function QuoteCard({ q }: { q: (typeof quotes)[number] }) {
  return (
    <MagicCard className="w-[260px] shrink-0 rounded-2xl bg-zinc-50 sm:w-[280px]">
      <article className="group flex h-full flex-col justify-between p-4 sm:p-5">
        <div>
          <p className="text-[12px] tracking-[0.16em] text-fuchsia-500">★★★★★</p>
          <p className="mt-2.5 text-[13px] leading-[1.55] text-zinc-700 sm:text-[14px]">
            “{q.text}”
          </p>
        </div>
        <div className="mt-4 flex items-center gap-2.5">
          <div className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-white shadow-md">
            <Image src={q.image} alt={q.name} fill className="media-zoom object-cover" sizes="36px" />
          </div>
          <div>
            <p className="text-[13px] font-bold text-zinc-900">{q.name}</p>
            <p className="text-[11px] text-zinc-500">{q.role}</p>
          </div>
        </div>
      </article>
    </MagicCard>
  );
}

export function GigProSuccessStories() {
  return (
    <section id="gig-pro-stories" className="site-section bg-white">
      <div className="site-rail">
        <BlurFade className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 max-w-3xl">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-violet-600">
              Success stories
            </p>
            <h2 className="type-section mt-2 text-zinc-950">
              <WordsPullUp text="Built by working Gig Pros" />
            </h2>
            <p className="type-lead mt-3 max-w-2xl">
              Real bookings, clearer quotes, and payouts that stick, from trades to tutors.
            </p>
          </div>
          <p className="shrink-0 text-[15px] font-semibold text-zinc-800">
            <NumberTicker value={4.8} decimals={1} className="text-zinc-900" /> pro rating ·{" "}
            <NumberTicker value={2} suffix="K+" className="text-zinc-900" /> jobs closed
          </p>
        </BlurFade>
      </div>

      <div className="relative mt-8">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-20" />
        <Marquee pauseOnHover className="[--duration:44s] [--gap:0.85rem]">
          {quotes.map((q) => (
            <QuoteCard key={q.name} q={q} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
