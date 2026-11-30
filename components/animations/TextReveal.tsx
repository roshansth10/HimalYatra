"use client";

import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface TextRevealProps {
  children: string;
  type?: "lines" | "chars" | "scrub" | "words";
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  className?: string;
  delay?: number;
  triggerHook?: string;
}

export default function TextReveal({
  children,
  type = "words",
  as: Component = "div",
  className = "",
  delay = 0,
}: TextRevealProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;

      const el = containerRef.current;
      if (!el) return;

      if (type === "scrub") {
        const words = el.querySelectorAll(".reveal-word");
        gsap.fromTo(
          words,
          { opacity: 0.18, color: "#9AA5B1" },
          {
            opacity: 1,
            color: "var(--color-ink)",
            stagger: 0.05,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              end: "bottom 45%",
              scrub: 0.6,
            },
          }
        );
      } else if (type === "chars") {
        const chars = el.querySelectorAll(".reveal-char");
        gsap.fromTo(
          chars,
          { y: 35, opacity: 0, rotateZ: 3 },
          {
            y: 0,
            opacity: 1,
            rotateZ: 0,
            duration: 0.8,
            stagger: 0.02,
            ease: "power3.out",
            delay,
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
            },
          }
        );
      } else {
        const spans = el.querySelectorAll(".reveal-inner");
        gsap.fromTo(
          spans,
          { yPercent: 115, rotateZ: 1 },
          {
            yPercent: 0,
            rotateZ: 0,
            duration: 1.1,
            stagger: 0.07,
            ease: "power4.out",
            delay,
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    },
    { scope: containerRef, dependencies: [type, delay, children] }
  );

  // Render tokens depending on type
  if (type === "scrub") {
    const words = children.split(" ");
    return (
      <Component
        ref={containerRef as any}
        className={className}
        style={{ willChange: "color, opacity" }}
      >
        {words.map((word, i) => (
          <span
            key={i}
            className="reveal-word"
            style={{ display: "inline-block", marginRight: "0.28em", transition: "color 0.2s" }}
          >
            {word}
          </span>
        ))}
      </Component>
    );
  }

  if (type === "chars") {
    const chars = Array.from(children);
    return (
      <Component
        ref={containerRef as any}
        className={className}
        style={{ overflow: "hidden", display: "inline-block" }}
      >
        {chars.map((char, i) => (
          <span
            key={i}
            className="reveal-char"
            style={{
              display: "inline-block",
              whiteSpace: char === " " ? "pre" : "normal",
              willChange: "transform, opacity",
            }}
          >
            {char}
          </span>
        ))}
      </Component>
    );
  }

  // Default: masked word/line rise
  const words = children.split(" ");
  return (
    <Component ref={containerRef as any} className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          className="reveal-mask"
          style={{
            display: "inline-block",
            overflow: "hidden",
            marginRight: "0.28em",
            verticalAlign: "bottom",
          }}
        >
          <span
            className="reveal-inner"
            style={{
              display: "inline-block",
              willChange: "transform",
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </Component>
  );
}
