"use client";

import { useEffect, useRef, useState } from "react";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

interface StarfieldProps {
  on?: boolean;
  motion?: number;
}

export function Starfield({ on = true, motion = 1 }: StarfieldProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let raf: number;
    let w = 0;
    let h = 0;
    let stars: {
      x: number;
      y: number;
      r: number;
      tw: number;
      sp: number;
      depth: number;
      drift: number;
    }[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const make = () => {
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w * h) / 9000);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.3,
        tw: Math.random() * Math.PI * 2,
        sp: 0.004 + Math.random() * 0.012,
        depth: Math.random() * 0.6 + 0.2,
        drift: (Math.random() - 0.5) * 0.18,
      }));
    };
    make();

    const ro = new ResizeObserver(make);
    ro.observe(cv);

    const still = prefersReducedMotion();

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const c = getComputedStyle(document.documentElement)
        .getPropertyValue("--star")
        .trim() || "#e3e9ff";
      for (const s of stars) {
        if (!still) {
          s.tw += s.sp * motion;
          s.x += s.drift * motion;
          if (s.x > w) s.x = 0;
          if (s.x < 0) s.x = w;
        }
        const a = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(s.tw));
        const px = s.x + mouse.current.x * s.depth * 14;
        const py = s.y + mouse.current.y * s.depth * 14;
        ctx.globalAlpha = a;
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, 7);
        ctx.fill();
        if (s.r > 1.2) {
          ctx.globalAlpha = a * 0.5;
          ctx.fillRect(px - s.r * 2.6, py - 0.3, s.r * 5.2, 0.6);
          ctx.fillRect(px - 0.3, py - s.r * 2.6, 0.6, s.r * 5.2);
        }
      }
      ctx.globalAlpha = 1;
      if (!still) raf = requestAnimationFrame(draw);
    };
    draw();

    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [motion]);

  return (
    <canvas
      id="starfield"
      ref={ref}
      style={{ display: on ? "block" : "none", position: "absolute" }}
    />
  );
}

export function SparkleTrail({ on = true }: { on?: boolean }) {
  useEffect(() => {
    if (!on || prefersReducedMotion()) return;
    let last = 0;
    const spawn = (x: number, y: number) => {
      const el = document.createElement("div");
      el.className = "sparkle";
      el.style.left = x + "px";
      el.style.top = y + "px";
      el.innerHTML =
        '<svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M12 0c1 6 5 10 11 12-6 2-10 6-11 12-1-6-5-10-11-12C7 10 11 6 12 0z"/></svg>';
      el.style.color = ["var(--accent-3)", "var(--accent)", "var(--accent-2)", "var(--star)"][
        (Math.random() * 4) | 0
      ];
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 900);
    };
    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - last < 55) return;
      last = now;
      spawn(
        e.clientX + (Math.random() - 0.5) * 8,
        e.clientY + (Math.random() - 0.5) * 8
      );
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [on]);

  return null;
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  ...rest
}: RevealProps & Record<string, unknown>) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            setSeen(true);
            io.disconnect();
          }
        }),
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${seen ? "in" : ""} ${className}`}
      style={{ transitionDelay: seen ? `${delay}ms` : "0ms" }}
      {...rest}
    >
      {children}
    </div>
  );
}

interface DoodleProps {
  type: string;
  size?: number;
  color?: string;
}

export function Doodle({ type, size = 40, color }: DoodleProps) {
  const s = size;
  const sw: React.CSSProperties = {
    width: s,
    height: s,
    color: color || "currentColor",
  };

  switch (type) {
    case "sparkle":
      return (
        <svg viewBox="0 0 24 24" style={sw}>
          <path
            fill="currentColor"
            d="M12 0c1 6 5 10 11 12-6 2-10 6-11 12-1-6-5-10-11-12C7 10 11 6 12 0z"
          />
        </svg>
      );
    case "star":
      return (
        <svg viewBox="0 0 24 24" style={sw}>
          <path
            fill="currentColor"
            d="M12 1l3 7 7 .5-5.5 4.5L18 21l-6-4-6 4 1.5-8L2 8.5 9 8z"
          />
        </svg>
      );
    case "heart":
      return (
        <svg viewBox="0 0 24 24" style={sw}>
          <path
            fill="currentColor"
            d="M12 21C5 15.5 2 12 2 8.5 2 5.5 4.2 4 6.5 4 8.3 4 10 5 12 7c2-2 3.7-3 5.5-3C19.8 4 22 5.5 22 8.5c0 3.5-3 7-10 12.5z"
          />
        </svg>
      );
    case "moon":
      return (
        <svg viewBox="0 0 24 24" style={sw}>
          <path
            fill="currentColor"
            d="M21 12.8A8 8 0 1111.2 3 6.5 6.5 0 0021 12.8z"
          />
        </svg>
      );
    case "planet":
      return (
        <svg
          viewBox="0 0 36 24"
          style={{
            width: s * 1.5,
            height: s,
            color: color || "currentColor",
          }}
        >
          <circle cx="18" cy="12" r="8" fill="currentColor" />
          <ellipse
            cx="18"
            cy="12"
            rx="16"
            ry="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            opacity=".7"
          />
        </svg>
      );
    case "cloud":
      return (
        <svg
          viewBox="0 0 40 24"
          style={{
            width: s * 1.6,
            height: s,
            color: color || "currentColor",
          }}
        >
          <path
            fill="currentColor"
            d="M11 20a7 7 0 010-14 8 8 0 0115-1 6 6 0 011 12z"
          />
        </svg>
      );
    default:
      return null;
  }
}

const doodleItems = [
  { type: "sparkle", size: 26, top: "16%", left: "12%", depth: 1.4, r: -10, d: 0, c: "var(--star)" },
  { type: "star", size: 20, top: "30%", left: "23%", depth: 0.8, r: 8, d: 0.6, c: "var(--accent-3)" },
  { type: "planet", size: 34, top: "20%", right: "12%", depth: 1.1, r: -6, d: 1.1, c: "var(--accent-2)" },
  { type: "heart", size: 22, top: "62%", left: "16%", depth: 1.2, r: 6, d: 0.3, c: "var(--accent)" },
  { type: "moon", size: 28, top: "60%", right: "17%", depth: 0.9, r: 14, d: 0.9, c: "var(--star)" },
  { type: "sparkle", size: 18, top: "72%", right: "30%", depth: 1.5, r: 0, d: 1.4, c: "var(--accent-3)" },
  { type: "cloud", size: 26, top: "14%", left: "40%", depth: 0.6, r: 0, d: 0.5, c: "rgba(255,255,255,.55)" },
  { type: "star", size: 14, top: "78%", left: "46%", depth: 1.3, r: -12, d: 0.2, c: "var(--star)" },
];

export function FloatingDoodles() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = ref.current;
    if (!wrap || prefersReducedMotion()) return;
    const onMove = (e: PointerEvent) => {
      const cx = e.clientX / window.innerWidth - 0.5;
      const cy = e.clientY / window.innerHeight - 0.5;
      wrap.querySelectorAll<HTMLElement>(".doodle").forEach((d) => {
        const depth = parseFloat(d.dataset.depth || "1");
        d.style.setProperty("--px", `${-cx * depth * 30}px`);
        d.style.setProperty("--py", `${-cy * depth * 30}px`);
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 2,
        pointerEvents: "none",
      }}
    >
      {doodleItems.map((it, i) => (
        <div
          key={i}
          className="doodle"
          data-depth={it.depth}
          style={
            {
              top: it.top,
              left: it.left,
              right: it.right,
              position: "absolute",
              "--r": `${it.r}deg`,
              "--d": `${it.d}s`,
              transform: "translate(var(--px,0), var(--py,0))",
              transition: "transform .5s cubic-bezier(.2,.8,.2,1)",
              animation: "none",
            } as React.CSSProperties
          }
        >
          <div
            style={{
              animation:
                "drift calc(6s / var(--motion)) ease-in-out infinite",
              animationDelay: `${it.d}s`,
            }}
          >
            <Doodle type={it.type} size={it.size} color={it.c} />
          </div>
        </div>
      ))}
    </div>
  );
}
