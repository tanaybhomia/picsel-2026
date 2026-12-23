"use client";

import { useEffect, useRef } from "react";

let activeScrollRaf: number | null = null;

/**
 * Smoothly scrolls the window to `targetTop` using a requestAnimationFrame tween.
 * Unlike browser-native `behavior: "smooth"`, this animation is never aborted
 * midway if the user clicks anywhere on the page during settling.
 */
export function smoothScrollToY(targetTop: number, durationMs = 540) {
  if (typeof window === "undefined") return;

  if (activeScrollRaf !== null) {
    window.cancelAnimationFrame(activeScrollRaf);
    activeScrollRaf = null;
  }

  const clampedTop = Math.max(0, Math.round(targetTop));
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const now = Date.now();
  const effectiveDuration = reducedMotion
    ? 0
    : Math.min(820, Math.max(360, durationMs));

  if (clampedTop === 0) {
    document.documentElement.dataset.sectionSnapLockUntil = String(
      now + Math.max(120, effectiveDuration + 100),
    );
  }
  document.documentElement.dataset.programmaticScrollUntil = String(
    now + Math.max(120, effectiveDuration + 80),
  );

  if (effectiveDuration <= 0 || Math.abs(window.scrollY - clampedTop) <= 1) {
    window.scrollTo(0, clampedTop);
    return;
  }

  const startY = window.scrollY;
  const delta = clampedTop - startY;
  const startTime = performance.now();

  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

  const step = (nowPerf: number) => {
    const elapsed = nowPerf - startTime;
    const progress = Math.min(1, elapsed / effectiveDuration);
    const eased = easeOutCubic(progress);
    window.scrollTo(0, Math.round(startY + delta * eased));

    if (progress < 1) {
      activeScrollRaf = window.requestAnimationFrame(step);
    } else {
      window.scrollTo(0, clampedTop);
      activeScrollRaf = null;
    }
  };

  activeScrollRaf = window.requestAnimationFrame(step);
}

/**
 * Scrolls cleanly and flush (top = 0px) to the full-viewport StickyPage anchor
 * matching `href` (e.g. "#faq", "#sponsors", "#home", "#worlds").
 */
export function scrollToSectionHref(href: string) {
  if (typeof window === "undefined") return;
  const selector = href.startsWith("#") ? href : `#${href}`;
  const el = document.querySelector<HTMLElement>(selector);
  const anchor = el?.closest<HTMLElement>('[data-sticky-root="true"]') ?? el;
  if (!anchor) return;

  const targetTop = Math.round(anchor.getBoundingClientRect().top + window.scrollY);
  const distance = Math.abs(targetTop - window.scrollY);
  const duration = Math.min(760, Math.max(460, Math.round(distance * 0.16)));
  smoothScrollToY(targetTop, duration);
}

/**
 * Provides full-section snap scrolling after the Welcome signboard prelude so
 * sections advance cleanly edge-to-edge on both downward and upward gestures,
 * while interactive gates (#sponsors chest, #timeline minecart rail) step smoothly
 * on scroll without trapping continuous wheel or trackpad gestures.
 */
export function SectionSnapController() {
  const wheelDeltaAccRef = useRef(0);
  const lastWheelTimeRef = useRef(0);
  const lockUntilRef = useRef(0);

  useEffect(() => {
    const getSections = () =>
      Array.from(
        document.querySelectorAll<HTMLElement>('[data-sticky-root="true"]'),
      );

    const getTop = (el: HTMLElement) =>
      Math.round(el.getBoundingClientRect().top + window.scrollY);

    const canInnerScroll = (
      target: EventTarget | null,
      deltaY: number,
    ): boolean => {
      let node = target instanceof HTMLElement ? target : null;
      while (node && node !== document.body) {
        const style = window.getComputedStyle(node);
        const overflowY = style.overflowY;
        if (
          (overflowY === "auto" || overflowY === "scroll") &&
          node.scrollHeight > node.clientHeight + 2
        ) {
          if (
            deltaY > 0 &&
            node.scrollTop + node.clientHeight < node.scrollHeight - 2
          )
            return true;
          if (deltaY < 0 && node.scrollTop > 2) return true;
        }
        node = node.parentElement;
      }
      return false;
    };

    const scrollToY = (top: number) => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const now = Date.now();
      wheelDeltaAccRef.current = 0;
      lockUntilRef.current = now + (reducedMotion ? 120 : 620);
      smoothScrollToY(top, 520);
    };

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey)
        return;
      if (document.querySelector('[role="dialog"], [aria-modal="true"]'))
        return;
      if (canInnerScroll(event.target, event.deltaY)) return;

      const now = Date.now();
      const externalScrollLock = Number(
        document.documentElement.dataset.programmaticScrollUntil || 0,
      );

      // Absorb trailing inertia during an active snap glide, nav jump, or minecart transition.
      if (now < lockUntilRef.current || now < externalScrollLock) {
        event.preventDefault();
        wheelDeltaAccRef.current = 0;
        return;
      }

      const sections = getSections();
      if (sections.length < 2) return;

      const homeSection = sections[1];
      const homeTop = homeSection ? getTop(homeSection) : 0;
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      // WelcomePrelude owns slides 0 -> 1 -> 2 -> #home handoff near the very top.
      const welcomeHandoffUntil = Number(
        document.documentElement.dataset.welcomeHandoffUntil || 0,
      );
      if (
        now < welcomeHandoffUntil ||
        scrollY <= 80 ||
        (homeSection && scrollY < homeTop - 24)
      ) {
        if (now < welcomeHandoffUntil) event.preventDefault();
        return;
      }

      if (Math.abs(event.deltaY) < 4) return;

      // Reset delta accumulator after short idle gap or direction flip.
      if (
        now - lastWheelTimeRef.current > 220 ||
        (wheelDeltaAccRef.current > 0 && event.deltaY < 0) ||
        (wheelDeltaAccRef.current < 0 && event.deltaY > 0)
      ) {
        wheelDeltaAccRef.current = 0;
      }
      lastWheelTimeRef.current = now;

      // Identify the active section using exact layout coordinates.
      const focusY = scrollY + vh * 0.45;
      let currentIdx = sections.findIndex((el) => {
        const top = getTop(el);
        return focusY >= top && focusY < top + el.offsetHeight;
      });
      if (currentIdx === -1) {
        currentIdx =
          focusY >= getTop(sections[sections.length - 1])
            ? sections.length - 1
            : 0;
      }

      const current = sections[currentIdx];
      const sponsorsSection = (
        current.id === "sponsors"
          ? current
          : current.querySelector("#sponsors")
      ) as HTMLElement | null;
      const timelineSection = (
        current.id === "timeline"
          ? current
          : current.querySelector("#timeline")
      ) as HTMLElement | null;
      const top = getTop(current);
      const height = current.offsetHeight;
      const bottom = top + height;
      const tolerance = 32;
      const fitsSingleViewport = height <= vh + tolerance;

      const isDown = event.deltaY > 0;
      const isUp = event.deltaY < 0;
      if (!isDown && !isUp) return;

      // Accumulate small trackpad ticks until a crisp intentional threshold is crossed.
      wheelDeltaAccRef.current += event.deltaY;
      const acc = wheelDeltaAccRef.current;

      // 1. Sponsors Chest gate: first scroll down opens chest and keeps it revealed.
      if (sponsorsSection) {
        const chestOpen = sponsorsSection.dataset.chestOpen === "true";
        if (isDown && !chestOpen) {
          event.preventDefault();
          if (acc < 28) return;
          wheelDeltaAccRef.current = 0;
          lockUntilRef.current = now + 800;
          window.dispatchEvent(
            new CustomEvent("picsel-sponsors-chest", { detail: "open" }),
          );
          return;
        }
      }

      // 2. Timeline Minecart Rail gate: move Creeper forward/backward step-by-step on scroll.
      if (timelineSection) {
        const stageIndex = Number(timelineSection.dataset.stageIndex ?? 0);
        const stageMax = Number(timelineSection.dataset.stageMax ?? 5);
        if (isDown && stageIndex < stageMax) {
          event.preventDefault();
          if (acc < 28) return;
          wheelDeltaAccRef.current = 0;
          lockUntilRef.current = now + 260;
          window.dispatchEvent(
            new CustomEvent("picsel-timeline-step", { detail: "next" }),
          );
          return;
        }
        if (isUp && stageIndex > 0) {
          event.preventDefault();
          if (acc > -28) return;
          wheelDeltaAccRef.current = 0;
          lockUntilRef.current = now + 260;
          window.dispatchEvent(
            new CustomEvent("picsel-timeline-step", { detail: "prev" }),
          );
          return;
        }
      }

      // 3. Full-section snap transitions for single-viewport sections and edges of tall ones.
      if (isDown) {
        const atBottomEdge =
          fitsSingleViewport || scrollY + vh >= bottom - tolerance;
        if (!atBottomEdge || currentIdx >= sections.length - 1) return;

        event.preventDefault();
        if (acc < 28) return;
        scrollToY(getTop(sections[currentIdx + 1]));
        return;
      }

      if (isUp) {
        const atTopEdge = fitsSingleViewport || scrollY <= top + tolerance;
        if (!atTopEdge || currentIdx <= 0) return;

        event.preventDefault();
        if (acc > -28) return;
        const prev = sections[currentIdx - 1];
        const prevTop = getTop(prev);
        const prevHeight = prev.offsetHeight;
        // Align cleanly to the top of standard pages; only land near the bottom of multi-screen tall sections.
        const prevTarget =
          prevHeight <= vh + 110
            ? prevTop
            : Math.max(prevTop, prevTop + prevHeight - vh);
        scrollToY(prevTarget);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (document.querySelector('[role="dialog"], [aria-modal="true"]'))
        return;
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
        return;

      const isDown = event.key === "PageDown" || event.key === "ArrowDown";
      const isUp = event.key === "PageUp" || event.key === "ArrowUp";
      if (!isDown && !isUp) return;

      const sections = getSections();
      if (sections.length < 2) return;

      const homeSection = sections[1];
      const homeTop = homeSection ? getTop(homeSection) : 0;
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      if (scrollY <= 80 || (homeSection && scrollY < homeTop - 24)) return;

      const focusY = scrollY + vh * 0.45;
      let currentIdx = sections.findIndex((el) => {
        const top = getTop(el);
        return focusY >= top && focusY < top + el.offsetHeight;
      });
      if (currentIdx === -1) currentIdx = sections.length - 1;

      const current = sections[currentIdx];
      const sponsorsSection = (
        current.id === "sponsors"
          ? current
          : current.querySelector("#sponsors")
      ) as HTMLElement | null;
      const timelineSection = (
        current.id === "timeline"
          ? current
          : current.querySelector("#timeline")
      ) as HTMLElement | null;
      const top = getTop(current);
      const bottom = top + current.offsetHeight;
      const fitsSingleViewport = current.offsetHeight <= vh + 32;

      if (sponsorsSection) {
        const chestOpen = sponsorsSection.dataset.chestOpen === "true";
        if (isDown && !chestOpen) {
          event.preventDefault();
          window.dispatchEvent(
            new CustomEvent("picsel-sponsors-chest", { detail: "open" }),
          );
          return;
        }
      }

      if (timelineSection) {
        const stageIndex = Number(timelineSection.dataset.stageIndex ?? 0);
        const stageMax = Number(timelineSection.dataset.stageMax ?? 5);
        if (isDown && stageIndex < stageMax) {
          event.preventDefault();
          window.dispatchEvent(
            new CustomEvent("picsel-timeline-step", { detail: "next" }),
          );
          return;
        }
        if (isUp && stageIndex > 0) {
          event.preventDefault();
          window.dispatchEvent(
            new CustomEvent("picsel-timeline-step", { detail: "prev" }),
          );
          return;
        }
      }

      if (
        isDown &&
        (fitsSingleViewport || scrollY + vh >= bottom - 32) &&
        currentIdx < sections.length - 1
      ) {
        event.preventDefault();
        scrollToY(getTop(sections[currentIdx + 1]));
      } else if (
        isUp &&
        (fitsSingleViewport || scrollY <= top + 32) &&
        currentIdx > 0
      ) {
        event.preventDefault();
        const prev = sections[currentIdx - 1];
        const prevTop = getTop(prev);
        const prevTarget =
          prev.offsetHeight <= vh + 110
            ? prevTop
            : Math.max(prevTop, prevTop + prev.offsetHeight - vh);
        scrollToY(prevTarget);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return null;
}
