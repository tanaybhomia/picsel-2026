"use client";

import { useEffect, useRef } from "react";

/**
 * Provides full-section snap scrolling after the Welcome signboard prelude so
 * sections advance cleanly edge-to-edge on both downward and upward gestures,
 * while genuinely taller interactive sections scroll naturally internally and
 * snap cleanly at their top and bottom boundaries.
 */
export function SectionSnapController() {
  const wheelIdleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const gestureConsumedRef = useRef(false);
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
      const clampedTop = Math.max(0, Math.round(top));
      const now = Date.now();
      lockUntilRef.current = now + (reducedMotion ? 120 : 750);
      if (clampedTop === 0) {
        document.documentElement.dataset.sectionSnapLockUntil = String(
          now + 850,
        );
      }
      window.scrollTo({
        top: clampedTop,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    };

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey)
        return;
      if (document.querySelector('[role="dialog"], [aria-modal="true"]'))
        return;
      if (canInnerScroll(event.target, event.deltaY)) return;

      if (wheelIdleTimerRef.current) {
        clearTimeout(wheelIdleTimerRef.current);
      }
      wheelIdleTimerRef.current = setTimeout(() => {
        gestureConsumedRef.current = false;
      }, 180);

      const now = Date.now();

      // Prevent trailing trackpad/wheel momentum from cancelling an active snap glide.
      if (now < lockUntilRef.current) {
        event.preventDefault();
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

      if (Math.abs(event.deltaY) < 6) return;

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
      const top = getTop(current);
      const height = current.offsetHeight;
      const bottom = top + height;
      const tolerance = 32;
      const fitsSingleViewport = height <= vh + tolerance;

      const isDown = event.deltaY > 0;
      const isUp = event.deltaY < 0;
      if (!isDown && !isUp) return;

      // Two-step Loot Chest gate on Sponsors: 1st scroll opens chest, 2nd scroll advances cleanly.
      if (sponsorsSection) {
        const chestOpen = sponsorsSection.dataset.chestOpen === "true";
        if (isDown && !chestOpen) {
          event.preventDefault();
          if (gestureConsumedRef.current) return;
          gestureConsumedRef.current = true;
          lockUntilRef.current = now + 850;
          window.dispatchEvent(
            new CustomEvent("picsel-sponsors-chest", { detail: "open" }),
          );
          return;
        }
        if (isUp && chestOpen) {
          event.preventDefault();
          if (gestureConsumedRef.current) return;
          gestureConsumedRef.current = true;
          lockUntilRef.current = now + 850;
          window.dispatchEvent(
            new CustomEvent("picsel-sponsors-chest", { detail: "close" }),
          );
          return;
        }
      }

      if (isDown) {
        const atBottomEdge =
          fitsSingleViewport || scrollY + vh >= bottom - tolerance;
        if (!atBottomEdge || currentIdx >= sections.length - 1) return;

        event.preventDefault();
        if (gestureConsumedRef.current) return;

        gestureConsumedRef.current = true;
        scrollToY(getTop(sections[currentIdx + 1]));
        return;
      }

      if (isUp) {
        const atTopEdge = fitsSingleViewport || scrollY <= top + tolerance;
        if (!atTopEdge || currentIdx <= 0) return;

        event.preventDefault();
        if (gestureConsumedRef.current) return;

        gestureConsumedRef.current = true;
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
        if (isUp && chestOpen) {
          event.preventDefault();
          window.dispatchEvent(
            new CustomEvent("picsel-sponsors-chest", { detail: "close" }),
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
      if (wheelIdleTimerRef.current) clearTimeout(wheelIdleTimerRef.current);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return null;
}
