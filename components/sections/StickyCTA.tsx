"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Smartphone } from "lucide-react";
import confetti from "canvas-confetti";
import { goToDownloadCta } from "@/lib/utils";

export function StickyCTA() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const isInnerPage =
    pathname === "/about" ||
    pathname.startsWith("/about/") ||
    pathname === "/blogs" ||
    pathname.startsWith("/blogs/") ||
    pathname === "/businesses" ||
    pathname.startsWith("/businesses/") ||
    pathname === "/gig-pro" ||
    pathname.startsWith("/gig-pro/") ||
    pathname === "/reviewers" ||
    pathname.startsWith("/reviewers/") ||
    pathname === "/terms" ||
    pathname.startsWith("/terms/") ||
    pathname === "/privacy-policy" ||
    pathname.startsWith("/privacy-policy/");

  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector("section");
      const download = document.getElementById("download-cta");
      const footer = document.querySelector("footer");
      const pastHero = window.scrollY > (hero?.clientHeight ?? 640) * 0.55;
      const nearDownload =
        Boolean(download) &&
        download!.getBoundingClientRect().top < window.innerHeight * 0.85;
      // Hide when footer enters the viewport so the pill never covers footer links
      const nearFooter =
        Boolean(footer) &&
        footer!.getBoundingClientRect().top < window.innerHeight - 24;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 280;
      setShow(
        pastHero &&
          !(nearDownload || nearFooter || (isInnerPage && nearBottom))
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isInnerPage]);

  const goDownload = () => {
    confetti({
      particleCount: 36,
      spread: 56,
      origin: { y: 0.92 },
      colors: ["#3B82F6", "#9333EA", "#D946EF", "#FF6A3D"],
    });
    goToDownloadCta();
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 28 }}
          className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
        >
          <button
            onClick={goDownload}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-gradient-tapsy px-5 py-3 text-[14px] font-bold text-white shadow-[0_18px_50px_-12px_rgba(147,51,234,0.55)] transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300 focus-visible:ring-offset-2"
          >
            <Smartphone className="h-4 w-4" />
            Download the App
            {/* <span className="hidden text-[12px] font-medium text-white/80 sm:inline">
              · Free to start
            </span> */}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
