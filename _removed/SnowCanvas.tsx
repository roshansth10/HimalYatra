"use client";

import React, { useEffect, useRef } from "react";
import { useLowPower } from "@/hooks/useLowPower";

export type SnowVariant = "hero" | "dawn" | "day" | "night";

interface SnowCanvasProps {
  variant?: SnowVariant;
  className?: string;
}

interface Flake {
  x: number;
  y: number;
  z: number; // 0 (far) -> 1 (near)
  radius: number;
  speedY: number;
  baseAlpha: number;
  freq: number;
  phase: number;
  amp: number;
}

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  length: number;
}

function createFlakeSprite(rgb: string): HTMLCanvasElement {
  const size = 32;
  const off = document.createElement("canvas");
  off.width = size;
  off.height = size;
  const ctx = off.getContext("2d");
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, `rgba(${rgb}, 1)`);
    grad.addColorStop(0.45, `rgba(${rgb}, 0.65)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  return off;
}

export default function SnowCanvas({
  variant = "hero",
  className = "",
}: SnowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lowPower = useLowPower();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isStaticOnly = reducedMotion || lowPower;

    // Color & behavior preset per variant
    const config = {
      hero: { rgb: "245, 247, 250", density: 160, min: 14, max: 220, windBase: 14, windGust: 10, speedScale: 1 },
      dawn: { rgb: "255, 238, 220", density: 120, min: 14, max: 160, windBase: 8, windGust: 5, speedScale: 0.72 },
      day: { rgb: "255, 255, 255", density: 185, min: 18, max: 220, windBase: 26, windGust: 20, speedScale: 1.2 },
      night: { rgb: "220, 235, 255", density: 75, min: 10, max: 90, windBase: 9, windGust: 6, speedScale: 0.8 },
    }[variant];

    const sprite = createFlakeSprite(config.rgb);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let flakes: Flake[] = [];
    let stars: Star[] = [];
    let shootingStar: ShootingStar | null = null;
    let nextShootTime = 7 + Math.random() * 8; // 7-15s
    let elapsed = 0;
    let lastTime = 0;
    let rafId = 0;
    let isInView = true;
    let isTabVisible = !document.hidden;

    const initParticles = () => {
      const megapixels = (width * height) / 1_000_000;
      const count = Math.max(
        config.min,
        Math.min(config.max, Math.round(megapixels * config.density))
      );

      flakes = Array.from({ length: count }, () => {
        // Skew z toward 0 so there are more far flakes than near flakes
        const z = Math.pow(Math.random(), 1.65);
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          radius: 0.7 + z * 2.4, // 0.7px - 3.1px
          speedY: (16 + z * 42) * config.speedScale,
          baseAlpha: 0.25 + z * 0.58,
          freq: 0.4 + Math.random() * 0.9,
          phase: Math.random() * Math.PI * 2,
          amp: 6 + z * 16,
        };
      });

      if (variant === "night") {
        const starCount = Math.max(18, Math.min(180, Math.round(megapixels * 260)));
        const skyHeight = height * 0.6;
        stars = Array.from({ length: starCount }, () => ({
          x: Math.random() * width,
          y: Math.random() * skyHeight,
          r: 0.6 + Math.random() * 1.1,
          baseAlpha: 0.3 + Math.random() * 0.6,
          twinkleSpeed: 1.2 + Math.random() * 2.4,
          twinklePhase: Math.random() * Math.PI * 2,
        }));
      } else {
        stars = [];
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const maxDpr = window.innerWidth < 768 ? 1.5 : 2;
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
      if (isStaticOnly) {
        drawFrame(0);
      }
    };

    const drawFrame = (dt: number) => {
      elapsed += dt;
      ctx.clearRect(0, 0, width, height);

      // Night variant: twinkling stars in upper 60% + occasional shooting star
      if (variant === "night" && stars.length > 0) {
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          const twinkle = isStaticOnly
            ? 1
            : 0.55 + 0.45 * Math.sin(elapsed * s.twinkleSpeed + s.twinklePhase);
          ctx.globalAlpha = s.baseAlpha * twinkle;
          ctx.fillStyle = "#E6EEFF";
          ctx.fillRect(s.x, s.y, s.r, s.r);
        }

        if (!isStaticOnly) {
          nextShootTime -= dt;
          if (nextShootTime <= 0 && !shootingStar) {
            shootingStar = {
              x: width * (0.1 + Math.random() * 0.5),
              y: height * (0.05 + Math.random() * 0.25),
              vx: 260 + Math.random() * 140,
              vy: 90 + Math.random() * 70,
              life: 0,
              maxLife: 0.75,
              length: 48 + Math.random() * 32,
            };
            nextShootTime = 7 + Math.random() * 8;
          }

          if (shootingStar) {
            shootingStar.life += dt;
            shootingStar.x += shootingStar.vx * dt;
            shootingStar.y += shootingStar.vy * dt;
            const p = shootingStar.life / shootingStar.maxLife;
            if (p >= 1) {
              shootingStar = null;
            } else {
              const alpha = Math.sin(p * Math.PI);
              const mag = Math.hypot(shootingStar.vx, shootingStar.vy);
              const dx = (shootingStar.vx / mag) * shootingStar.length;
              const dy = (shootingStar.vy / mag) * shootingStar.length;
              const grad = ctx.createLinearGradient(
                shootingStar.x,
                shootingStar.y,
                shootingStar.x - dx,
                shootingStar.y - dy
              );
              grad.addColorStop(0, `rgba(245, 247, 255, ${alpha})`);
              grad.addColorStop(1, "rgba(245, 247, 255, 0)");
              ctx.globalAlpha = 1;
              ctx.strokeStyle = grad;
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.moveTo(shootingStar.x, shootingStar.y);
              ctx.lineTo(shootingStar.x - dx, shootingStar.y - dy);
              ctx.stroke();
            }
          }
        }
      }

      // Smoothly varying wind gust (sum of sines) drifting right
      const gust =
        config.windBase +
        config.windGust *
          (0.6 * Math.sin(elapsed * 0.28) + 0.4 * Math.sin(elapsed * 0.67 + 1.3));

      const fadeZone = Math.min(56, height * 0.14);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        if (dt > 0) {
          const swayVx = Math.cos(elapsed * f.freq + f.phase) * f.amp;
          const windFactor = 0.45 + f.z * 0.85;
          f.x += (gust * windFactor + swayVx) * dt;
          f.y += f.speedY * dt;

          // Recycle at edges
          if (f.y > height + f.radius * 2) {
            f.y = -f.radius * 2;
            f.x = Math.random() * width;
          }
          if (f.x > width + f.radius * 2) {
            f.x = -f.radius * 2;
          } else if (f.x < -f.radius * 2) {
            f.x = width + f.radius * 2;
          }
        }

        // Soft fade-in near top edge
        const topFade = f.y < fadeZone ? Math.max(0, f.y / fadeZone) : 1;
        ctx.globalAlpha = f.baseAlpha * topFade;
        const d = f.radius * 3.2;
        ctx.drawImage(sprite, f.x - d / 2, f.y - d / 2, d, d);
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      if (!isInView || !isTabVisible || isStaticOnly) {
        rafId = 0;
        return;
      }
      const rawDt = lastTime ? (now - lastTime) / 1000 : 0.016;
      lastTime = now;
      const dt = Math.min(0.05, Math.max(0, rawDt)); // Clamp dt to 50ms
      drawFrame(dt);
      rafId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (isStaticOnly || rafId || !isInView || !isTabVisible) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(loop);
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    resize();

    const resizeObs = new ResizeObserver(resize);
    resizeObs.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        isInView = Boolean(entry?.isIntersecting);
        if (isInView && isTabVisible && !isStaticOnly) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    const onVisibility = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && isInView && !isStaticOnly) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    if (!isStaticOnly) {
      startLoop();
    }

    return () => {
      stopLoop();
      resizeObs.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [variant, lowPower]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}
