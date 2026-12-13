"use client";

import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type FrameSubscriber = (time: number, velocity: number) => void;

interface SmoothScrollContextType {
  lenis: Lenis | null;
  scrollTo: (target: string | number | HTMLElement, options?: Record<string, unknown>) => void;
  isReducedMotion: boolean;
  subscribeFrame: (cb: FrameSubscriber) => () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextType>({
  lenis: null,
  scrollTo: () => {},
  isReducedMotion: false,
  subscribeFrame: () => () => {},
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const subscribersRef = useRef<Set<FrameSubscriber>>(new Set());
  const velocityRef = useRef<number>(0);
  const pathname = usePathname();

  const subscribeFrame = useCallback((cb: FrameSubscriber) => {
    subscribersRef.current.add(cb);
    return () => {
      subscribersRef.current.delete(cb);
    };
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const isDesktopViewport = window.innerWidth >= 1024;
    setIsReducedMotion(motionQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches);
    };
    motionQuery.addEventListener("change", handleMotionChange);

    // Disable Lenis on touch devices, narrow viewports, or reduced motion
    const enableLenis = !motionQuery.matches && finePointer && isDesktopViewport;
    let lenis: Lenis | null = null;

    if (enableLenis) {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 0.95,
      });

      lenisRef.current = lenis;
      setLenisInstance(lenis);

      lenis.on("scroll", (e: { velocity?: number }) => {
        velocityRef.current = e?.velocity ?? 0;
        ScrollTrigger.update();
      });
    }

    // Single unified RAF loop (gsap.ticker) for Lenis, CustomCursor, and scroll-velocity effects
    const tickerCallback = (time: number) => {
      if (lenis) {
        lenis.raf(time * 1000);
      }
      if (subscribersRef.current.size > 0) {
        const vel = velocityRef.current;
        subscribersRef.current.forEach((cb) => cb(time, vel));
      }
    };

    if (enableLenis || (!motionQuery.matches && finePointer)) {
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    }

    return () => {
      motionQuery.removeEventListener("change", handleMotionChange);
      gsap.ticker.remove(tickerCallback);
      if (lenis) {
        lenis.destroy();
      }
      lenisRef.current = null;
      setLenisInstance(null);
      velocityRef.current = 0;
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    let rafId = 0;
    const timeout = setTimeout(() => {
      rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }, 120);

    return () => {
      clearTimeout(timeout);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  const scrollTo = (
    target: string | number | HTMLElement,
    options?: Record<string, unknown>
  ) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, options);
    } else if (typeof window !== "undefined") {
      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "smooth" });
      } else if (typeof target === "string") {
        document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
      } else if (target instanceof HTMLElement) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <SmoothScrollContext.Provider
      value={{
        lenis: lenisInstance,
        scrollTo,
        isReducedMotion,
        subscribeFrame,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
