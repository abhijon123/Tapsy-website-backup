"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { WordsPullUp } from "@/components/ui/words-pull-up";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type FaqItem = { q: string; a: string };

// type="email" alone allows addresses like "name..@site.com", so also reject
// leading, trailing or consecutive dots and require a dot in the domain.
const emailPattern = /^[^\s@.]+(\.[^\s@.]+)*@([^\s@.]+\.)+[^\s@.]{2,}$/;

const contactUrl =
  (process.env.NEXT_PUBLIC_API_BASE_URL || "").replace(/\/+$/, "") +
  (process.env.NEXT_PUBLIC_CONTACT_API || "/api/contact");

async function sendContactMessage(payload: {
  name: string;
  email: string;
  question: string;
}) {
  const genericError = "Something went wrong. Please try again.";
  let res: Response;
  try {
    res = await fetch(contactUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(20000),
    });
  } catch {
    throw new Error("Couldn’t reach the server. Check your connection and try again.");
  }

  const body = await res.json().catch(() => null);
  if (res.ok && body?.status === "success") return;
  if (res.status === 429) {
    throw new Error("Too many attempts. Please wait a moment and try again.");
  }
  if (res.status === 400 && typeof body?.message === "string" && body.message) {
    throw new Error(body.message);
  }
  throw new Error(genericError);
}

const defaultFaqs: FaqItem[] = [
  {
    q: "What is Tapsy for businesses?",
    a: "Tapsy helps businesses collect and showcase authentic customer video reviews, allowing potential customers to see real experiences before choosing a business.",
  },
  {
    q: "How can my business collect video reviews?",
    a: "Businesses can display a Tapsy QR code at their location. Customers scan it and follow the process to record and share their video reviews.",
  },
  {
    q: "Do customers need professional video equipment?",
    a: "No. Customers can record their experiences using their smartphones.",
  },
  {
    q: "Which businesses can use Tapsy?",
    a: "Restaurants, cafés, hotels, salons, gyms, retail stores and other local service providers can use Tapsy.",
  },
  {
    q: "How do video reviews help my business?",
    a: "Video reviews provide visual social proof, help customers understand your offerings and give potential visitors more context when making decisions.",
  },
  {
    q: "Can I share customer video reviews on social media?",
    a: "Tapsy is designed to make sharing video experiences easier. Available sharing options depend on the app's functionality and applicable content permissions.",
  },
  {
    q: "How do I get started?",
    a: "Get the Tapsy app, create or claim your business presence and follow the onboarding process to start collecting customer experiences.",
  },
];

export function FaqContact({
  contactTitle = "We’d love to hear from you",
  contactDescription = "Have questions about Tapsy, need support, or want to share feedback? Our team would love to hear from you.",
  faqs = defaultFaqs,
}: {
  contactTitle?: string;
  contactDescription?: string;
  faqs?: FaqItem[];
} = {}) {
  const [open, setOpen] = useState(-1);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  return (
    <section id="faq" className="site-section bg-[#f7f7f8]">
      <div className="site-rail grid items-start gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        {/* Contact — sticky on desktop so it doesn’t leave a dead gap beside tall FAQs */}
        <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <Reveal from="left">
            <h2 className="max-w-full text-[clamp(1.65rem,2.8vw,2.35rem)] font-extrabold tracking-[-0.04em] text-zinc-950">
              <WordsPullUp text={contactTitle} className="w-full flex-wrap" />
            </h2>
            <p className="mt-3 max-w-lg text-[16px] leading-relaxed text-zinc-500 sm:text-[17px]">
              {contactDescription}
            </p>

            <form
              className="mt-8 space-y-4"
              onInput={() => {
                setError("");
                setStatus((s) => (s === "sent" ? "idle" : s));
              }}
              onSubmit={async (e) => {
                e.preventDefault();
                if (status !== "idle") return;
                const form = e.currentTarget;
                const field = (key: string) =>
                  form.elements.namedItem(key) as
                    | HTMLInputElement
                    | HTMLTextAreaElement;
                const email = field("email");
                if (!emailPattern.test(email.value)) {
                  email.setCustomValidity("Please enter a valid email address.");
                  email.reportValidity();
                  return;
                }
                for (const key of ["name", "question"]) {
                  const input = field(key);
                  if (!input.value.trim()) {
                    input.setCustomValidity("Please fill out this field.");
                    input.reportValidity();
                    return;
                  }
                }

                setError("");
                setStatus("sending");
                try {
                  await sendContactMessage({
                    name: field("name").value.trim(),
                    email: email.value,
                    question: field("question").value.trim(),
                  });
                  form.reset();
                  setStatus("sent");
                } catch (err) {
                  setStatus("idle");
                  setError((err as Error).message);
                }
              }}
            >
              <fieldset
                disabled={status === "sending"}
                className="min-w-0 space-y-4"
              >
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  name="name"
                  onInput={(e) => e.currentTarget.setCustomValidity("")}
                  placeholder="Enter your name"
                  className="rounded-2xl border border-zinc-200 bg-white px-4 py-3.5 text-[15px] text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-fuchsia-300 focus:ring-2 focus:ring-fuchsia-100"
                />
                <input
                  required
                  type="email"
                  name="email"
                  onInput={(e) => e.currentTarget.setCustomValidity("")}
                  placeholder="Enter your email"
                  className="rounded-2xl border border-zinc-200 bg-white px-4 py-3.5 text-[15px] text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-fuchsia-300 focus:ring-2 focus:ring-fuchsia-100"
                />
              </div>
              <textarea
                required
                name="question"
                onInput={(e) => e.currentTarget.setCustomValidity("")}
                rows={8}
                placeholder="Tell us about your question..."
                className="w-full resize-none rounded-2xl border border-zinc-200 bg-white px-4 py-3.5 text-[15px] text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-fuchsia-300 focus:ring-2 focus:ring-fuchsia-100"
              />
              <button
                type="submit"
                className="rounded-2xl bg-gradient-tapsy px-7 py-3.5 text-[15px] font-bold text-white shadow-[0_12px_30px_-12px_rgba(217,70,239,0.55)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : status === "sent" ? "Sent" : "Submit"}
              </button>
              </fieldset>
              <div aria-live="polite">
                {error && <p className="text-[14px] text-red-600">{error}</p>}
                {status === "sent" && (
                  <p className="text-[14px] text-emerald-700">
                    Thanks! Your message has been sent.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>

        {/* FAQ — slides in from right, meets contact */}
        <Reveal from="right" delay={0.06} className="min-w-0">
          <h2 className="max-w-full text-[clamp(1.65rem,2.8vw,2.35rem)] font-extrabold tracking-[-0.04em] text-zinc-950">
            <WordsPullUp text="Frequently asked questions" className="w-full flex-wrap" />
          </h2>
          <p className="mt-3 max-w-lg text-[16px] leading-relaxed text-zinc-500 sm:text-[17px]">
            Got questions? Here are some quick answers to help you get started with Tapsy.
          </p>

          <div className="mt-8 flex flex-col gap-3.5">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <button
                  key={item.q}
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3.5 text-left shadow-[0_1px_2px_rgba(15,10,40,0.03)] transition hover:border-zinc-300 focus-visible:border-fuchsia-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-200 sm:px-5"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="text-[15px] font-semibold leading-snug text-zinc-900 sm:text-[16px]">
                      {item.q}
                    </span>
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-tapsy text-white shadow-sm transition-transform duration-200",
                        isOpen && "rotate-45"
                      )}
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.5} />
                    </span>
                  </span>
                  <div
                    className={cn(
                      "grid transition-all duration-300 ease-out",
                      isOpen ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="text-[15px] leading-relaxed text-zinc-500">{item.a}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
