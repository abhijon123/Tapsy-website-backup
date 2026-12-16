import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Prepends the repository basePath (for GitHub Pages static deployments)
 * while keeping local dev and custom domains working seamlessly.
 */
export function assetUrl(path: string): string {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("data:")) {
    return path;
  }
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  if (basePath && cleanPath.startsWith(`${basePath}/`)) {
    return cleanPath;
  }
  return `${basePath}${cleanPath}`;
}

const PENDING_DOWNLOAD_SCROLL = "tapsy:pending-download-scroll";
let stopSettling: (() => void) | null = null;

/**
 * Layout above the target can still change after a scroll starts (hydration,
 * fonts, animated sections), so re-align for a few seconds. Stops as soon as
 * the user scrolls, taps or presses a key.
 */
function keepAligned(el: HTMLElement) {
  stopSettling?.();
  const events = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
  const startedAt = Date.now();
  let lastY = window.scrollY;

  const stop = () => {
    window.clearInterval(timer);
    events.forEach((e) => window.removeEventListener(e, stop, true));
    stopSettling = null;
  };

  const timer = window.setInterval(() => {
    if (!el.isConnected || Date.now() - startedAt > 6000) return stop();
    const y = window.scrollY;
    const scrolling = Math.abs(y - lastY) > 1;
    lastY = y;
    if (scrolling) return;
    const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    if (Math.abs(el.getBoundingClientRect().top - offset) > 2) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, 250);

  events.forEach((e) => window.addEventListener(e, stop, true));
  stopSettling = stop;
}

/** Scroll to home download banner, or navigate there with correct GitHub Pages basePath. */
export function goToDownloadCta() {
  if (typeof document === "undefined") return;
  const el = document.getElementById("download-cta");
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
    keepAligned(el);
    return;
  }
  try {
    sessionStorage.setItem(PENDING_DOWNLOAD_SCROLL, "1");
  } catch {
    // Storage blocked: the native hash jump still works
  }
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  window.location.assign(`${basePath}/#download-cta`);
}

/**
 * Call when a link to a home-page section (e.g. /#pricing) is clicked from
 * another page. Once the section renders, holds it in place while sections
 * above it change height. Stops on any user input.
 */
export function pinSectionAfterNavigation(id: string) {
  stopSettling?.();
  const events = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
  const clickedAt = Date.now();
  let foundAt = 0;
  let frame = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    events.forEach((e) => window.removeEventListener(e, stop, true));
    stopSettling = null;
  };

  const tick = () => {
    const now = Date.now();
    if (foundAt ? now - foundAt > 6000 : now - clickedAt > 20000) return stop();
    const el = document.getElementById(id);
    if (el && window.location.hash === `#${id}`) {
      foundAt ||= now;
      const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      const delta = el.getBoundingClientRect().top - offset;
      if (Math.abs(delta) > 1) {
        window.scrollTo({ top: window.scrollY + delta, behavior: "instant" });
      }
    }
    frame = requestAnimationFrame(tick);
  };

  events.forEach((e) => window.addEventListener(e, stop, true));
  stopSettling = stop;
  frame = requestAnimationFrame(tick);
}

/**
 * Finishes a goToDownloadCta() that had to load another page first.
 * Inlined into the server HTML so it runs before React: it pins the banner in
 * place on every frame while the page hydrates and sections change height, so
 * the user never sees it land in the wrong spot. Does nothing unless a
 * Download click set the flag, and stops on any user input.
 */
export const downloadCtaArrivalScript = `(function () {
  try {
    var key = ${JSON.stringify(PENDING_DOWNLOAD_SCROLL)};
    if (!sessionStorage.getItem(key) || location.hash !== "#download-cta") return;
    sessionStorage.removeItem(key);
  } catch (e) { return; }
  var events = ["wheel", "touchstart", "pointerdown", "keydown"];
  var startedAt = Date.now();
  var done = false;
  function stop() {
    done = true;
    events.forEach(function (e) { removeEventListener(e, stop, true); });
  }
  events.forEach(function (e) { addEventListener(e, stop, true); });
  function tick() {
    if (done) return;
    if (Date.now() - startedAt > 8000) return stop();
    var el = document.getElementById("download-cta");
    if (el) {
      var offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      var delta = el.getBoundingClientRect().top - offset;
      if (Math.abs(delta) > 1) scrollTo({ top: scrollY + delta, behavior: "instant" });
    }
    requestAnimationFrame(tick);
  }
  tick();
})();`;


