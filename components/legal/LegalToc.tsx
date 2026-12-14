"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import type { LegalSection } from "@/components/legal/legal-types";
import { cn } from "@/lib/utils";

/** Shared TOC widget — each page controls where/how it's placed. */
export function LegalToc({ sections }: { sections: LegalSection[] }) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    if (!sections.length) return;

    const nodes = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.intersectionRatio);
          } else {
            visible.delete(entry.target.id);
          }
        }
        if (!visible.size) return;
        const top = [...visible.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
        if (top) setActiveId(top);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.2, 0.5, 1] }
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [sections]);

  if (!sections.length) return null;

  return (
    <nav
      aria-label="On this page"
      className="rounded-2xl border border-zinc-100 bg-[#f7f7f8]/80 p-4 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0"
    >
      <p className="m-0 p-0 text-[11px] font-bold uppercase text-zinc-400">On this page</p>
      <ul className="m-0 mt-3 list-none space-y-1 p-0">
        {sections.map((section) => {
          const match = section.title.match(/^(\d+\.)\s*(.*)$/);
          const num = match?.[1];
          const label = match ? match[2] : section.title;

          return (
            <li key={section.id} className="m-0 p-0">
              <a
                href={`#${section.id}`}
                className={cn(
                  "flex items-baseline gap-1.5 rounded-md py-1.5 text-[13px] leading-snug tracking-normal transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/80 focus-visible:ring-offset-2 max-lg:px-2 lg:px-0",
                  activeId === section.id
                    ? "font-semibold text-violet-700 max-lg:bg-violet-50"
                    : "text-zinc-500 hover:text-zinc-900"
                )}
              >
                {num ? (
                  <span className="w-5 shrink-0 tabular-nums">{num}</span>
                ) : null}
                <span>{label}</span>
              </a>
            </li>
          );
        })}
      </ul>
      <a
        href="#top"
        className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-medium text-zinc-400 transition hover:text-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/80 focus-visible:ring-offset-2 max-lg:px-2 lg:mt-6 lg:px-0"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      >
        <ArrowUp className="h-3.5 w-3.5" />
        Back to top
      </a>
    </nav>
  );
}
