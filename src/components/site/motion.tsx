"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Animate existing editorial blocks without changing their layout or interactions.
const revealTargets = [
  ".section-heading",
  ".property-card",
  ".category-card",
  ".guidance-image",
  ".trust-grid > div",
  ".about-preview > div",
  ".testimonial-grid > article",
  ".journey .container > *",
  ".about-story > *",
  ".vision-grid > div",
  ".values-grid > div",
  ".approach-step",
  ".service-row",
  ".contact-section > *",
  ".contact-detail",
  ".contact-note",
  ".contact-map",
  ".detail-section",
  ".detail-gallery",
  ".overview-specs",
  ".enquiry-card",
  ".listing-filters",
  ".results-bar",
  ".empty-results",
  ".footer-grid > div",
  ".amenity-grid > div",
  ".fact-strip > div",
  ".plan-figure",
  ".plan-side",
  ".plan-points li",
  ".plan-table",
  ".plan-location > *",
  ".plan-preview-grid > *",
].join(", ");

export function SiteMotion() {
  const pathname = usePathname();
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const registered = new Set<HTMLElement>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target instanceof HTMLElement) {
            entry.target.dataset["motion"] = "visible";
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -30px 0px" },
    );

    function registerBlocks() {
      if (!document.querySelector('main [data-page-ready="true"]')) return;
      document.querySelectorAll<HTMLElement>(revealTargets).forEach((element) => {
        if (registered.has(element)) return;
        if (element.parentElement?.closest(revealTargets)) return;
        registered.add(element);
        const siblings = element.parentElement?.children;
        const index = siblings ? Array.from(siblings).indexOf(element) : 0;
        element.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 80}ms`);
        // Already-visible content stays readable during hydration and route changes.
        element.dataset["motion"] =
          preference.matches || element.getBoundingClientRect().top < window.innerHeight
            ? "visible"
            : "pending";
        if (!preference.matches && element.dataset["motion"] === "pending") {
          observer.observe(element);
        }
      });
    }

    function updateProgress() {
      frame = 0;
      const scrollY = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const amount = height > 0 ? Math.min(1, Math.max(0, scrollY / height)) : 0;
      progress.current?.style.setProperty("--scroll-progress", String(amount));
      document.documentElement.dataset["scrolled"] = scrollY > 12 ? "true" : "false";
      if (!preference.matches) {
        const shift = Math.min(48, Math.max(0, scrollY * 0.08));
        document.documentElement.style.setProperty("--hero-parallax", `${shift.toFixed(1)}px`);
      } else {
        document.documentElement.style.removeProperty("--hero-parallax");
      }
    }

    function scheduleProgress() {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    }

    function showAll() {
      if (preference.matches) {
        observer.disconnect();
        registered.forEach((element) => {
          element.dataset["motion"] = "visible";
        });
        document.documentElement.style.removeProperty("--hero-parallax");
      }
    }

    function revealFocus(event: FocusEvent) {
      if (!(event.target instanceof HTMLElement)) return;
      const block = event.target.closest<HTMLElement>('[data-motion="pending"]');
      if (block) {
        block.dataset["motion"] = "visible";
        observer.unobserve(block);
      }
    }

    registerBlocks();
    updateProgress();
    const changes = new MutationObserver(() => {
      registerBlocks();
      scheduleProgress();
    });
    changes.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-page-ready"],
    });
    const resize = new ResizeObserver(scheduleProgress);
    resize.observe(document.body);
    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", scheduleProgress);
    document.addEventListener("focusin", revealFocus);
    preference.addEventListener("change", showAll);

    return () => {
      observer.disconnect();
      changes.disconnect();
      resize.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleProgress);
      window.removeEventListener("resize", scheduleProgress);
      document.removeEventListener("focusin", revealFocus);
      preference.removeEventListener("change", showAll);
      delete document.documentElement.dataset["scrolled"];
      document.documentElement.style.removeProperty("--hero-parallax");
      registered.forEach((element) => {
        delete element.dataset["motion"];
        element.style.removeProperty("--reveal-delay");
      });
    };
  }, [pathname]);

  return (
    <div
      ref={progress}
      className="scroll-progress"
      aria-hidden="true"
      data-testid="scroll-progress"
    />
  );
}
