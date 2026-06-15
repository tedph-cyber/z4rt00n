"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Starfield, Reveal, Doodle, FloatingDoodles } from "./effects";
import { MENU, CLIPS, CATEGORIES, SERVICES, TAGS, type Clip } from "./data";

function ImageSlot({
  id,
  placeholder,
  style,
}: {
  id?: string;
  placeholder?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className="image-slot" id={id} style={style}>
      <div className="placeholder">{placeholder || "drop your image"}</div>
    </div>
  );
}

function Hero({ motion = 1 }: { motion?: number }) {
  const title = "Z4RTOON";
  return (
    <header className="hero">
      <Starfield on={true} motion={motion} />
      <div className="hero__glow" />
      <FloatingDoodles />
      <div className="hero__inner">
        <h1 className="logo" aria-label={title}>
          {title.split("").map((c, i) => (
            <span
              className="ch"
              key={i}
              style={{ "--d": `${(i % 6) * 0.18}s` } as React.CSSProperties}
            >
              {c === " " ? "\u00A0" : c}
            </span>
          ))}
        </h1>
        <p className="hero__tag">
          &middot; animation &middot; illustration &middot; slice-of-life &middot;
        </p>
      </div>
      <div className="scrollcue">
        scroll
        <svg width="20" height="12" viewBox="0 0 20 12" fill="none">
          <path
            d="M2 2l8 7 8-7"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </header>
  );
}

function Typewriter({ text, speed = 90 }: { text: string; speed?: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= text.length) return;
    const t = setTimeout(() => setN(n + 1), speed);
    return () => clearTimeout(t);
  }, [n, text, speed]);
  return (
    <span>
      {text.slice(0, n)}
      <span className="cursor">|</span>
    </span>
  );
}

function IntroRow({ bio }: { bio: string }) {
  return (
    <section className="introrow" id="top">
      <Reveal className="card artist" delay={0}>
        <span className="pin" />
        <h3>
          <span className="flower">✿</span> Meet the artist{" "}
          <span className="flower">✿</span>
        </h3>
        <img
          src="/images/doki%20doki.jpg"
          alt="Zartoon"
          className="image-slot"
          style={{ width: "100%", height: 240, objectFit: "cover", borderRadius: 16, border: "3px solid #fff" }}
        />
      </Reveal>

      <Reveal className="card hello" delay={80}>
        <h2>
          <Typewriter text="Hello!" /> <span className="wave">👋</span>
        </h2>
        <div className="divider">✧ · — · — · ♡ · — · — · ✧</div>
        <p>{bio}</p>
      </Reveal>

      <Reveal className="card menu" delay={160}>
        <h3>Menu</h3>
        <ul>
          {MENU.map((m) => (
            <li key={m.label}>
              <a href={m.href}>
                <span className="ic">
                  <Doodle type={m.icon} size={16} />
                </span>
                {m.label}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

function ClipCard({
  clip,
  onOpen,
}: {
  clip: Clip;
  onOpen: (c: Clip) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const empty = clip.empty;
  const onMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(700px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg) translateY(-6px) scale(1.02)`;
  }, []);
  const reset = useCallback(() => {
    if (ref.current) ref.current.style.transform = "";
  }, []);

  return (
    <div
      className={`clip ${empty ? "empty" : ""}`}
      ref={ref}
      onMouseMove={empty ? undefined : onMove}
      onMouseLeave={reset}
      onClick={() => !empty && onOpen(clip)}
    >
      {!empty && (
        <div className="clip__heart">
          <Doodle type="heart" size={18} />
        </div>
      )}
      <div className="clip__poster">
        {clip.poster ? (
          <img className="clip__img" src={clip.poster} alt={clip.title || ""} loading="lazy" />
        ) : (
          <ImageSlot
            id={`poster-${clip.id}`}
            placeholder={empty ? "drop your work here" : `frame · ${clip.title}`}
          />
        )}
        {clip.dur && <div className="clip__dur">{clip.dur}</div>}
        {!empty && (
          <div className="clip__overlay">
            <div className="clip__play">
              <svg width="22" height="22" viewBox="0 0 24 24">
                <path fill="currentColor" d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        )}
      </div>
      <div className="clip__meta">
        {empty ? (
          <span className="addhint">drop an image &middot; or ask to embed a video</span>
        ) : (
          <>
            <h4>{clip.title}</h4>
            <span>{clip.kind}</span>
          </>
        )}
      </div>
    </div>
  );
}

function Gallery({ onOpen }: { onOpen: (c: Clip) => void }) {
  const [cat, setCat] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const VISIBLE = 6;
  const shown = CLIPS.filter((c) => cat === "All" || c.cat === cat);
  const visible = expanded ? shown : shown.slice(0, VISIBLE);
  const pickCat = (c: string) => {
    setCat(c);
    setExpanded(false);
  };

  return (
    <section className="section" id="portfolio">
      <Reveal className="section-head">
        <div>
          <div className="kicker">my little gallery</div>
          <h2>Portfolio</h2>
        </div>
        <hr className="dashes" />
      </Reveal>
      <div className="filterbar">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={cat === c ? "active" : ""}
            onClick={() => pickCat(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="gallery">
        {visible.map((c, i) => (
          <Reveal key={c.id} delay={Math.min((i % 3) * 90, 180)}>
            <ClipCard clip={c} onOpen={onOpen} />
          </Reveal>
        ))}
      </div>
      {shown.length > VISIBLE && (
        <div className="showmore">
          <button className="btn" onClick={() => setExpanded(!expanded)}>
            {expanded ? "\u2191 show less" : `show all ${shown.length} \u2661`}
          </button>
        </div>
      )}
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <Reveal className="section-head">
        <div>
          <div className="kicker">a little more</div>
          <h2>About Me</h2>
        </div>
        <hr className="dashes" />
      </Reveal>
      <Reveal className="card about">
        <div className="about-grid">
          <div>
            <p>
              I&apos;m Zartoon — an animator and illustrator drawn to quiet,
              ordinary moments: a hand catching the light, a walk through
              spring, a letter read at dusk. I love giving characters real
              weight and feeling, one frame at a time.
            </p>
            <p>
              I&apos;m still learning and growing, and I like sharing the messy
              middle as much as the finished pieces. Thanks for spending a
              moment in my little corner. ♡
            </p>
            <div className="tags">
              {TAGS.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="about-art" aria-hidden="true">
            <span className="blob-face">◍ ‿ ◍</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Services() {
  return (
    <section className="section" id="services">
      <Reveal className="section-head">
        <div>
          <div className="kicker">let&apos;s make something</div>
          <h2>Services</h2>
        </div>
        <hr className="dashes" />
      </Reveal>
      <div className="services">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={i * 90}>
            <div className="card svc">
              <div className="badge" style={{ color: s.c }}>
                <Doodle type={s.icon} size={28} />
              </div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
              <div className="price">{s.price}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    const target = e.currentTarget as HTMLElement;
    const r = target.getBoundingClientRect();
    for (let i = 0; i < 14; i++) {
      const el = document.createElement("div");
      el.className = "sparkle";
      el.style.left = r.left + r.width / 2 + "px";
      el.style.top = r.top + 40 + "px";
      el.style.color = ["var(--accent)", "var(--accent-3)", "var(--accent-2)"][
        i % 3
      ];
      el.innerHTML =
        '<svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M12 0c1 6 5 10 11 12-6 2-10 6-11 12-1-6-5-10-11-12C7 10 11 6 12 0z"/></svg>';
      document.body.appendChild(el);
      const ang = (i / 14) * Math.PI * 2;
      el.animate(
        [
          { transform: "translate(0,0) scale(.4)", opacity: 1 },
          {
            transform: `translate(${Math.cos(ang) * 90}px, ${Math.sin(ang) * 90 - 20}px) scale(.2)`,
            opacity: 0,
          },
        ],
        { duration: 800, easing: "cubic-bezier(.2,.7,.3,1)" }
      );
      setTimeout(() => el.remove(), 820);
    }
    setTimeout(() => setSent(false), 2600);
  };

  return (
    <section className="section" id="contact">
      <Reveal className="section-head">
        <div>
          <div className="kicker">say hi</div>
          <h2>Contact</h2>
        </div>
        <hr className="dashes" />
      </Reveal>
      <Reveal className="card contact">
        <div className="contact-grid">
          <div>
            <h3>Let&apos;s tell a little story together ♡</h3>
            <p className="lead">
              Commissions, collabs, or just to say hello — I&apos;d love to hear
              from you. I usually reply within a day or two.
            </p>
            <div className="socials">
              <a href="#" aria-label="Instagram" title="Instagram">
                <Doodle type="heart" size={20} />
              </a>
              <a href="#" aria-label="YouTube" title="YouTube">
                <Doodle type="star" size={20} />
              </a>
              <a href="#" aria-label="Email" title="Email">
                <Doodle type="cloud" size={20} />
              </a>
            </div>
          </div>
          <form className="cute" onSubmit={submit}>
            <input type="text" placeholder="your name" required />
            <input type="email" placeholder="your email" required />
            <textarea placeholder="tell me about your idea…" required />
            <button className={`btn ${sent ? "sent" : ""}`} type="submit">
              {sent ? "sent with love ♡" : "send message"}
            </button>
          </form>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>
        &copy; 2026 Z4RTOON &middot; Made with love{" "}
        <span className="hb">♥</span>
      </p>
    </footer>
  );
}

interface LightboxProps {
  clip: Clip | null;
  onClose: () => void;
}

function Lightbox({ clip, onClose }: LightboxProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className={`lb ${clip ? "open" : ""}`} onClick={onClose}>
      {clip && (
        <div className="lb__box" onClick={(e) => e.stopPropagation()}>
          <div className="lb__stage">
            {clip.video ? (
              <video
                src={clip.video}
                poster={clip.poster}
                controls
                autoPlay
                playsInline
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  background: "#2c1a33",
                }}
              />
            ) : clip.poster ? (
              <img
                src={clip.poster}
                alt={clip.title || ""}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  background: "#2c1a33",
                }}
              />
            ) : (
              <>
                <ImageSlot
                  id={`poster-${clip.id}`}
                  placeholder={`drop the clip frame · ${clip.title}`}
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
                />
                <div className="lb__hint">
                  ▶ video placeholder — upload a clip and I&apos;ll embed it here
                </div>
              </>
            )}
          </div>
          <div className="lb__bar">
            <h3>{clip.title}</h3>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 12,
                color: "var(--ink-soft)",
              }}
            >
              {clip.kind} &middot; {clip.dur}
            </span>
            <button className="lb__close" onClick={onClose} aria-label="close">
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export { Hero, IntroRow, Gallery, About, Services, Contact, Footer, Lightbox };
