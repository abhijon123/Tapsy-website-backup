import type { ReactNode } from "react";
import type { LegalSection } from "@/components/legal/legal-types";

function linkifyEmails(text: string): ReactNode[] {
  const re = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;

  while ((match = re.exec(text)) !== null) {
    if (match.index > last) {
      nodes.push(text.slice(last, match.index));
    }
    const email = match[1];
    nodes.push(
        <a
          key={`email-${i++}`}
          href={`mailto:${email}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm font-medium text-violet-600 underline decoration-violet-300 underline-offset-2 transition hover:text-violet-700 hover:decoration-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/80 focus-visible:ring-offset-2"
        >
          {email}
        </a>
    );
    last = match.index + email.length;
  }

  if (last < text.length) {
    nodes.push(text.slice(last));
  }

  return nodes.length ? nodes : [text];
}

/** Shared section body renderer only — page shells stay independent. */
export function LegalArticle({
  sections,
  children,
}: {
  sections: LegalSection[];
  children?: ReactNode;
}) {
  return (
    <article id="top" className="min-w-0 space-y-8 sm:space-y-9">
      {children}
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="scroll-mt-28"
        >
          <h2 className="text-[clamp(1.15rem,2vw,1.35rem)] font-bold tracking-normal text-zinc-950">
            {section.title}
          </h2>
          <div className="mt-4 space-y-4 text-[15px] leading-[1.75] tracking-normal text-zinc-600 sm:text-[16px] sm:leading-[1.8]">
            {section.paragraphs?.map((p, i) => (
              <p key={`${section.id}-p-${i}`} className="tracking-normal">
                {linkifyEmails(p)}
              </p>
            ))}
            {section.bullets?.length ? (
              <ul className="list-disc space-y-2.5 pl-5 tracking-normal marker:text-fuchsia-400">
                {section.bullets.map((item, i) => (
                  <li key={`${section.id}-b-${i}`} className="tracking-normal pl-1">
                    {linkifyEmails(item)}
                  </li>
                ))}
              </ul>
            ) : null}
            {section.subsections?.map((sub, si) => (
              <div key={`${section.id}-sub-${si}`} className="space-y-3 pt-1">
                {sub.title ? (
                  <h3 className="text-[15px] font-semibold tracking-normal text-zinc-900 sm:text-[16px]">
                    {sub.title}
                  </h3>
                ) : null}
                {sub.paragraphs?.map((p, i) => (
                  <p key={`${section.id}-sub-${si}-p-${i}`} className="tracking-normal">
                    {linkifyEmails(p)}
                  </p>
                ))}
                {sub.bullets?.length ? (
                  <ul className="list-disc space-y-2.5 pl-5 tracking-normal marker:text-fuchsia-400">
                    {sub.bullets.map((item, i) => (
                      <li
                        key={`${section.id}-sub-${si}-b-${i}`}
                        className="tracking-normal pl-1"
                      >
                        {linkifyEmails(item)}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ))}
    </article>
  );
}
