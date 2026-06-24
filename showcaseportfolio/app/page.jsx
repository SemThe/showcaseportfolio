"use client"

import { useEffect, useRef, useState } from "react"

/* ====== Typewriter taglines (hero) ====== */
const TAGLINES = [
  "INTERACTION DESIGN",
  "WEB DEVELOPMENT",
  "CREATIEF DENKEN",
]

/* ====== Data ====== */
const SKILLS = [
  "React / Next.js",
  "TypeScript",
  "JavaScript",
  "CSS / Tailwind",
  "UI / UX Design",
  "GSAP / Animaties",
]

const AMBITIONS = [
  "Geavanceerde motion design",
  "AI-integratie in webapps",
  "Sterke merkidentiteiten bouwen",
]

const TIMELINE = [
  { year: "2026", label: "Op zoek naar een stageplek", sub: "HBO-ICT, klaar voor de praktijk" },
  { year: "2025", label: "LTX Sports Shop", sub: "Premium kitesurf webshop met GSAP" },
  { year: "2024", label: "Lenovo Legion", sub: "Interactieve product showcase" },
  { year: "2023", label: "Start HBO-ICT", sub: "Fontys ICT & Media" },
]

const PROJECTS = [
  {
    num: "01",
    title: "LTX SPORTS SHOP",
    type: "E-COMMERCE / WEB APP",
    year: "2025",
    desc: "Premium kitesurf webshop voor Slingshot. Geen standaard e-commerce, maar een high-end lifestyle merk dat de sfeer van kitesurfen verkoopt.",
    tags: ["Next.js 16", "TypeScript", "GSAP", "CSS Modules"],
    github: "https://github.com/SemThe/ltx-sports-shop",
  },
  {
    num: "02",
    title: "LENOVO LEGION",
    type: "PRODUCT SHOWCASE",
    year: "2024",
    desc: "Interactieve productpagina voor de Lenovo Legion gaming laptoplijn. Donkere, energieke UI die past bij de gaming-cultuur.",
    tags: ["TypeScript", "CSS", "JavaScript"],
    github: "https://github.com/SemThe/lenovolegion",
  },
]

/* ====== Social icons (inline svg) ====== */
function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 5L2 7" />
    </svg>
  )
}
function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 .5 5 .5 5 .5c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 7.5c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}
function LinkedinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

export default function Home() {
  const [displayed, setDisplayed] = useState("")
  const [taglineIdx, setTaglineIdx] = useState(0)

  /* Typewriter loop */
  useEffect(() => {
    const target = TAGLINES[taglineIdx]
    let i = 0
    setDisplayed("")
    const t = setInterval(() => {
      i++
      setDisplayed(target.slice(0, i))
      if (i >= target.length) {
        clearInterval(t)
        setTimeout(() => setTaglineIdx((p) => (p + 1) % TAGLINES.length), 2000)
      }
    }, 65)
    return () => clearInterval(t)
  }, [taglineIdx])

  /* Scroll reveal voor alle .reveal elementen */
  useEffect(() => {
    const els = document.querySelectorAll(".reveal")
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in")
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <main>
      {/* ====================== HERO ====================== */}
      <section
        id="home"
        className="grid-bg"
        style={{
          minHeight: "100dvh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "120px 36px 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Groene glow */}
        <div style={{
          position: "absolute",
          top: "-10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "80vw",
          maxWidth: "900px",
          height: "420px",
          background: "radial-gradient(ellipse at center, rgba(0,255,65,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        {/* Roterende cirkel (P3R) */}
        <div className="anim-float" style={{
          position: "absolute",
          right: "6%",
          top: "50%",
          transform: "translateY(-50%)",
          width: "min(40vw, 440px)",
          height: "min(40vw, 440px)",
          borderRadius: "50%",
          border: "1px solid var(--green-border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          opacity: 0.7,
        }}>
          <div style={{
            width: "78%", height: "78%", borderRadius: "50%",
            border: "1px solid rgba(0,255,65,0.08)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{
              width: "70%", height: "70%", borderRadius: "50%",
              border: "1px dashed rgba(0,255,65,0.14)",
              animation: "spin-slow 30s linear infinite",
            }} />
          </div>
        </div>

        {/* Status badge */}
        <div className="reveal" style={{ marginBottom: "26px" }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: "10px",
            fontFamily: "var(--font-geist-mono)", fontSize: "0.58rem",
            letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--green)",
            padding: "6px 14px", border: "1px solid var(--green-border)", background: "var(--green-dark)",
          }}>
            <span className="status-dot" />
            BESCHIKBAAR VOOR STAGE 2026
          </span>
        </div>

        {/* Naam */}
        <h1 className="display reveal" style={{
          fontSize: "clamp(4rem, 13vw, 9rem)", color: "var(--white)",
          position: "relative", zIndex: 2,
        }}>
          SEM<br />
          <span style={{ color: "var(--green)", animation: "hero-glow 4s ease-in-out infinite" }}>THE</span>
        </h1>

        {/* Tagline typewriter */}
        <p className="reveal" style={{
          marginTop: "30px", fontFamily: "var(--font-geist-mono)",
          fontSize: "clamp(0.72rem, 1.8vw, 1rem)", letterSpacing: "0.28em",
          textTransform: "uppercase", color: "var(--white-dim)",
        }}>
          {displayed}<span className="anim-blink" style={{ color: "var(--green)" }}>_</span>
        </p>

        {/* Intro */}
        <p className="reveal" style={{
          marginTop: "32px", maxWidth: "440px", fontFamily: "var(--font-geist-mono)",
          fontSize: "0.8rem", lineHeight: 1.8, color: "rgba(240,240,240,0.5)",
        }}>
          HBO-ICT student die creatieve digitale ervaringen maakt. Scherp oog
          voor design, detail en interactie.
        </p>

        {/* CTA */}
        <div className="reveal" style={{ marginTop: "44px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <button className="btn" onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}>
            <span>BEKIJK MIJN WERK</span>
          </button>
          <button className="btn btn-ghost" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
            <span>CONTACT</span>
          </button>
        </div>
      </section>

      {/* ====================== ABOUT ====================== */}
      <section id="about" style={{ padding: "120px 36px", borderTop: "1px solid rgba(0,255,65,0.06)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <h2 className="section-head reveal" style={{ marginBottom: "64px" }}>
            ABOUT<span className="dot">.</span>
          </h2>

          <div className="about-grid" style={{
            display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: "64px", alignItems: "start",
          }}>
            {/* Foto */}
            <div className="reveal hud-bracket" style={{ position: "relative" }}>
              <div style={{ position: "relative", overflow: "hidden", border: "1px solid var(--green-border)" }}>
                <img
                  src="/images/portfoliofoto.png"
                  alt="Sem The, creative web developer"
                  style={{ width: "100%", display: "block", aspectRatio: "852 / 967", objectFit: "cover", filter: "grayscale(0.15) contrast(1.05)" }}
                />
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(to top, rgba(5,5,5,0.55), transparent 45%)",
                }} />
                {/* Scan-lijn */}
                <div style={{
                  position: "absolute", left: 0, width: "100%", height: "2px",
                  background: "linear-gradient(90deg, transparent, var(--green), transparent)",
                  animation: "scan 4s var(--ease-in-out) infinite",
                }} />
                <div style={{
                  position: "absolute", bottom: "14px", right: "14px",
                  fontFamily: "var(--font-geist-mono)", fontSize: "0.55rem", letterSpacing: "0.15em",
                  color: "var(--green)", background: "rgba(5,5,5,0.6)", padding: "4px 8px",
                }}>
                  [CREATIVE_DEVELOPER]
                </div>
              </div>
            </div>

            {/* Bio + skills */}
            <div>
              <p className="reveal" style={{
                fontFamily: "var(--font-geist-mono)", fontSize: "0.86rem", lineHeight: 1.9,
                color: "rgba(240,240,240,0.65)", marginBottom: "20px", maxWidth: "60ch",
              }}>
                Ik ben Sem The, een HBO-ICT student bij Fontys ICT &amp; Media. Ik ontwerp en
                bouw moderne webapplicaties die zowel functioneel als visueel sterk zijn.
              </p>
              <p className="reveal" style={{
                fontFamily: "var(--font-geist-mono)", fontSize: "0.8rem", lineHeight: 1.9,
                color: "rgba(240,240,240,0.4)", marginBottom: "44px", maxWidth: "60ch",
              }}>
                Mijn aanpak combineert een scherp designgevoel met solide techniek. De beste
                producten ontstaan wanneer esthetiek en functionaliteit elkaar versterken.
              </p>

              {/* Skills + ambities */}
              <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px" }}>
                <div className="reveal">
                  <h3 style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.62rem", letterSpacing: "0.25em", color: "var(--green)", marginBottom: "18px" }}>
                    SKILLS
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {SKILLS.map((s) => (
                      <div key={s} className="list-item">
                        <span className="arrow">→</span>{s}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="reveal">
                  <h3 style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.62rem", letterSpacing: "0.25em", color: "var(--green)", marginBottom: "18px" }}>
                    AMBITIES
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {AMBITIONS.map((a) => (
                      <div key={a} className="list-item">
                        <span className="arrow">→</span>{a}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div style={{ marginTop: "96px" }}>
            <h3 className="reveal" style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.62rem", letterSpacing: "0.25em", color: "var(--green)", marginBottom: "36px" }}>
              TIJDLIJN
            </h3>
            <div>
              {TIMELINE.map((item) => (
                <div
                  key={item.year}
                  className="reveal timeline-row"
                  style={{
                    display: "grid", gridTemplateColumns: "90px 1fr", gap: "28px",
                    padding: "26px 0", borderBottom: "1px solid rgba(0,255,65,0.06)", alignItems: "start",
                  }}
                >
                  <div style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.72rem", color: "var(--green)" }}>
                    {item.year}
                  </div>
                  <div>
                    <div style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.82rem", color: "var(--white)", marginBottom: "5px" }}>
                      {item.label}
                    </div>
                    <div style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.68rem", color: "rgba(240,240,240,0.35)" }}>
                      {item.sub}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================== WORK ====================== */}
      <section id="work" style={{ padding: "120px 36px", borderTop: "1px solid rgba(0,255,65,0.06)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <h2 className="section-head reveal" style={{ marginBottom: "16px" }}>
            WORK<span className="dot">.</span>
          </h2>
          <p className="reveal" style={{
            fontFamily: "var(--font-geist-mono)", fontSize: "0.78rem",
            color: "rgba(240,240,240,0.4)", marginBottom: "64px", maxWidth: "44ch", lineHeight: 1.8,
          }}>
            Een selectie van projecten waar ik trots op ben. Van concept tot deployment.
          </p>

          <div className="work-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
            {PROJECTS.map((p) => (
              <a
                key={p.num}
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card reveal hud-bracket"
                style={{ padding: "44px 38px" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "28px" }}>
                  <span style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.55rem", color: "var(--green)", letterSpacing: "0.2em" }}>
                    [{p.num}]
                  </span>
                  <span style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.55rem", color: "var(--white-dim)", letterSpacing: "0.15em" }}>
                    {p.type} · {p.year}
                  </span>
                </div>

                <h3 className="display" style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", color: "var(--white)", marginBottom: "18px" }}>
                  {p.title}
                </h3>

                <p style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.74rem", color: "rgba(240,240,240,0.45)", lineHeight: 1.8, marginBottom: "28px" }}>
                  {p.desc}
                </p>

                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "28px" }}>
                  {p.tags.map((t) => (
                    <span key={t} style={{
                      fontFamily: "var(--font-geist-mono)", fontSize: "0.52rem", letterSpacing: "0.12em",
                      color: "var(--white-dim)", padding: "4px 9px", border: "1px solid rgba(240,240,240,0.1)", textTransform: "uppercase",
                    }}>
                      {t}
                    </span>
                  ))}
                </div>

                <div style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.58rem", color: "var(--green)", letterSpacing: "0.2em", display: "flex", alignItems: "center", gap: "8px" }}>
                  BEKIJK OP GITHUB →
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ====================== CONTACT ====================== */}
      <section id="contact" style={{ padding: "120px 36px", borderTop: "1px solid rgba(0,255,65,0.06)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <h2 className="section-head reveal" style={{ marginBottom: "64px" }}>
            CONTACT<span className="dot">.</span>
          </h2>

          <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px" }}>
            <div className="reveal">
              <p style={{ fontFamily: "var(--font-geist-mono)", fontSize: "1rem", lineHeight: 1.8, color: "rgba(240,240,240,0.75)", marginBottom: "40px", maxWidth: "40ch" }}>
                Interesse in samenwerken of een stageplek? Laten we contact maken.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
                <a href="mailto:semthe.183@gmail.com" className="list-item">
                  <MailIcon /> semthe.183@gmail.com
                </a>
                <a href="https://github.com/SemThe" target="_blank" rel="noopener noreferrer" className="list-item">
                  <GithubIcon /> github.com/SemThe
                </a>
                <a href="https://linkedin.com/in/semthe" target="_blank" rel="noopener noreferrer" className="list-item">
                  <LinkedinIcon /> linkedin.com/in/semthe
                </a>
              </div>
            </div>

            {/* Status box (oude stijl) */}
            <div className="reveal hud-bracket" style={{ border: "1px solid var(--green-border)", padding: "40px", background: "var(--bg-card)" }}>
              <div style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.58rem", color: "var(--green)", letterSpacing: "0.25em", marginBottom: "18px", display: "flex", alignItems: "center", gap: "10px" }}>
                <span className="status-dot" /> [STATUS]
              </div>
              <div style={{ fontFamily: "var(--font-geist-mono)", fontSize: "1.05rem", color: "var(--white)", marginBottom: "14px" }}>
                Beschikbaar voor stage
              </div>
              <div style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.74rem", color: "rgba(240,240,240,0.4)", lineHeight: 1.9 }}>
                HBO-ICT, Fontys ICT &amp; Media<br />
                Open voor stageplekken vanaf 2026<br />
                Focus op frontend en design
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================== FOOTER ====================== */}
      <footer style={{ borderTop: "1px solid rgba(0,255,65,0.1)", padding: "32px 36px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
          <span style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.58rem", color: "rgba(240,240,240,0.35)", letterSpacing: "0.1em" }}>
            © 2026 SEM THE
          </span>
          <span style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.58rem", color: "rgba(240,240,240,0.35)", letterSpacing: "0.1em" }}>
            ONTWORPEN &amp; GEBOUWD DOOR SEM THE
          </span>
        </div>
      </footer>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .skills-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .work-grid { grid-template-columns: 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </main>
  )
}
