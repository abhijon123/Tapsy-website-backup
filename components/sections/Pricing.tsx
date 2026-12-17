"use client";

import { useState } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { WordsPullUp } from "@/components/ui/words-pull-up";
import { Button } from "@/components/ui/button";
import { MagicCard } from "@/components/ui/magic-card";
import { NumberTicker } from "@/components/ui/number-ticker";
import { BlurFade } from "@/components/ui/blur-fade";
import { cn, goToDownloadCta } from "@/lib/utils";

type Plan = {
  name: string;
  monthly: number;
  yearly: number;
  /** Price decimals (gig plans use real cents, e.g. 29.99) */
  decimals?: number;
  /** Unit label per billing cycle; defaults to "/month" */
  monthlyUnit?: string;
  yearlyUnit?: string;
  blurb: string;
  accent: string;
  featured: boolean;
  cta: string;
  items: string[];
};

type Audience = "business" | "gig";

const businessPlans: Plan[] = [
  {
    name: "Free",
    monthly: 0,
    yearly: 0,
    blurb: "Start free. Record takes and grow your feed.",
    accent: "from-[#3B82F6] to-[#9333EA]",
    featured: false,
    cta: "Get started",
    items: [
      "Review home feed",
      "Basic discovery filters",
      "Up to 3 video uploads",
      "Standard QR share",
      "Community support",
    ],
  },
  {
    name: "Pro",
    monthly: 99,
    yearly: 79,
    blurb: "For creators and venues that want reach and trends.",
    accent: "from-[#9333EA] to-[#D946EF]",
    featured: true,
    cta: "Go Pro",
    items: [
      "Advanced filters",
      "Review trend graphs",
      "Up to 7 videos / week",
      "Unlimited chat",
      "Priority placement",
      "Custom profile link",
    ],
  },
  {
    name: "Enterprise",
    monthly: 199,
    yearly: 159,
    blurb: "Scale verified video reviews across locations.",
    accent: "from-[#D946EF] to-[#FF6A3D]",
    featured: false,
    cta: "Talk to sales",
    items: [
      "Full analytics suite",
      "Custom QR + NFC",
      "Unlimited uploads",
      "Multi-location tools",
      "Priority support",
      "Dedicated success manager",
    ],
  },
];

const gigPlans: Plan[] = [
  {
    name: "Free",
    monthly: 0,
    yearly: 0,
    blurb: "Start free and build your public Gig Pro page.",
    accent: "from-[#3B82F6] to-[#9333EA]",
    featured: false,
    cta: "Get started free",
    items: [
      "Public Gig Pro page",
      "1 Pro Service",
      "1 marketing video upload",
      "Send and receive video quotes",
      "Basic analytics",
    ],
  },
  {
    name: "Premium Pro",
    monthly: 29.99,
    yearly: 149.99,
    decimals: 2,
    monthlyUnit: "/month",
    yearlyUnit: "/year",
    blurb: "Get paid, tipped and sponsored with the full toolkit.",
    accent: "from-[#9333EA] to-[#D946EF]",
    featured: true,
    cta: "Go Premium Pro",
    items: [
      "Public Gig Pro page",
      "Up to 5 Gig Professions",
      "10 marketing video uploads",
      "Get paid and tipped",
      "Get sponsored by a business",
      "Advanced analytics",
    ],
  },
];

function PlanCard({
  plan,
  yearly,
}: {
  plan: Plan;
  yearly: boolean;
}) {
  const price = yearly ? plan.yearly : plan.monthly;
  const unit = (yearly ? plan.yearlyUnit : plan.monthlyUnit) ?? "/month";

  return (
    <div className="relative h-full pt-4">
      {plan.featured && (
        <span className="absolute left-6 top-0 z-20 rounded-full bg-gradient-tapsy px-3 py-1 text-[12px] font-bold text-white shadow-sm">
          Most popular
        </span>
      )}
      <MagicCard
        contentClassName="h-full"
        className={cn(
          "h-full rounded-[28px] bg-white",
          plan.featured
            ? "shadow-[0_24px_60px_-28px_rgba(147,51,234,0.45)] ring-1 ring-fuchsia-200"
            : "shadow-[0_16px_40px_-28px_rgba(15,10,40,0.25)]"
        )}
      >
        <article className="flex h-full flex-col p-6 sm:p-7">
          <div className={cn("h-1.5 w-14 rounded-full bg-gradient-to-r", plan.accent)} />
          <p className="mt-5 text-[15px] font-bold uppercase tracking-[0.12em] text-zinc-500">
            {plan.name}
          </p>
          <p className="mt-2 flex items-baseline gap-1">
            <span className="text-[2.75rem] font-extrabold tracking-tight leading-none sm:text-[3rem]">
              $
              <NumberTicker value={price} decimals={plan.decimals ?? 0} duration={500} />
            </span>
            <span className="text-[15px] font-medium text-zinc-400">{unit}</span>
          </p>
          <p className="mt-3 min-h-[3rem] text-[15px] leading-relaxed text-zinc-500">
            {plan.blurb}
          </p>

          <ul className="mt-6 flex-1 space-y-3 border-t border-zinc-100 pt-5">
            {plan.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[15px] leading-snug text-zinc-700"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-fuchsia-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Button
            size="lg"
            variant={plan.featured ? "gradient" : "outline"}
            className="mt-7 w-full"
            onClick={goToDownloadCta}
          >
            {plan.cta}
          </Button>
        </article>
      </MagicCard>
    </div>
  );
}

export function Pricing() {
  const [yearly, setYearly] = useState(false);
  const [audience, setAudience] = useState<Audience>("business");
  const plans = audience === "business" ? businessPlans : gigPlans;
  const [slide, setSlide] = useState(1); // start on the featured plan (index 1 in both sets)

  const switchAudience = (next: Audience) => {
    if (next === audience) return;
    setAudience(next);
    setSlide(1);
  };

  const go = (dir: -1 | 1) => {
    setSlide((i) => (i + dir + plans.length) % plans.length);
  };

  return (
    <section id="pricing" className="site-section bg-zinc-50">
      <div className="site-rail">
        <BlurFade className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl min-w-0">
            <h2 className="type-section text-zinc-950">
              <WordsPullUp text="Pricing" />
            </h2>
            <p className="type-lead mt-3">
              {audience === "business"
                ? "From first take to multi location brand. Pick a plan that grows with you."
                : "Start free. Upgrade when you are ready to get paid."}
            </p>
          </div>

          {/* Audience tabs — right, same spot/size as the old billing pill */}
          <div
            role="tablist"
            aria-label="Pricing audience"
            className="flex max-w-full shrink-0 flex-wrap rounded-full bg-white p-1 shadow-[0_8px_24px_-16px_rgba(15,10,40,0.35)]"
          >
              {(
                [
                  ["business", "For Businesses"],
                  ["gig", "For Gig Pros"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  role="tab"
                  aria-selected={audience === key}
                  onClick={() => switchAudience(key)}
                  className={cn(
                    "rounded-full px-4 py-2 text-[13px] font-semibold transition sm:px-5 sm:text-[14px]",
                    audience === key ? "bg-gradient-tapsy text-white" : "text-zinc-500"
                  )}
                >
                  {label}
                </button>
            ))}
          </div>
        </BlurFade>

        {/* Billing switch — left */}
        <BlurFade>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span
              className={cn(
                "text-[14px] font-semibold transition",
                !yearly ? "text-zinc-950" : "text-zinc-400"
              )}
            >
              Monthly
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={yearly}
              aria-label="Bill yearly"
              onClick={() => setYearly((v) => !v)}
              className={cn(
                "relative h-7 w-12 rounded-full transition-colors",
                yearly ? "bg-gradient-tapsy" : "bg-zinc-300"
              )}
            >
              <span
                className={cn(
                  "absolute left-0.5 top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform",
                  yearly && "translate-x-5"
                )}
              />
            </button>
            <span
              className={cn(
                "text-[14px] font-semibold transition",
                yearly ? "text-zinc-950" : "text-zinc-400"
              )}
            >
              Yearly
            </span>
            <span className="rounded-full bg-gradient-tapsy px-3 py-1 text-[12px] font-bold text-white">
              {audience === "business" ? "Save 20%" : "Save 58%"}
            </span>
          </div>
        </BlurFade>

        {/* Desktop / large — full grid (3-up business, 2-up gig) */}
        <BlurFade key={`grid-${audience}`} className="hidden lg:block">
          <div
            className={cn(
              "mt-10 grid items-stretch gap-7",
              audience === "business" ? "grid-cols-3" : "grid-cols-6"
            )}
          >
            {plans.map((plan, i) => (
              <div
                key={`${audience}-${plan.name}`}
                className={cn(
                  audience === "gig" && "col-span-2",
                  audience === "gig" && i === 0 && "col-start-2"
                )}
              >
                <PlanCard plan={plan} yearly={yearly} />
              </div>
            ))}
          </div>
        </BlurFade>

        {/* Mobile / tablet — one card + slider controls */}
        <div className="mt-10 lg:hidden">
          <div className="mx-auto w-full max-w-md">
            <PlanCard
              key={`${audience}-${plans[slide].name}`}
              plan={plans[slide]}
              yearly={yearly}
            />
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous plan"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              {plans.map((plan, i) => (
                <button
                  key={plan.name}
                  type="button"
                  aria-label={`Show ${plan.name} plan`}
                  aria-current={i === slide}
                  onClick={() => setSlide(i)}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    i === slide
                      ? "w-7 bg-gradient-tapsy"
                      : "w-2 bg-zinc-300 hover:bg-zinc-400"
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next plan"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-3 text-center text-[12px] font-medium text-zinc-400">
            {slide + 1} / {plans.length} · {plans[slide].name}
          </p>
        </div>
      </div>
    </section>
  );
}
