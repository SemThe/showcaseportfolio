"use client"

import { useEffect, useState } from "react"
import Clock from "./clock"

const sections = [
  { id: "home",    label: "HOME"    },
  { id: "about",   label: "ABOUT"   },
  { id: "work",    label: "WORK"    },
  { id: "contact", label: "CONTACT" },
]

export default function Nav() {
  const [active, setActive] = useState("home")
  const [scrolled, setScrolled] = useState(false)

  /* Welke sectie is in beeld? IntersectionObserver i.p.v. scroll-listener */
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-45% 0px -45% 0px" }
    )
    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })

    const topObs = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 }
    )
    const home = document.getElementById("home")
    if (home) topObs.observe(home)

    return () => { obs.disconnect(); topObs.disconnect() }
  }, [])

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      {/* ===== Top bar ===== */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: "var(--z-nav)",
          padding: "18px 36px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: scrolled ? "rgba(5,5,5,0.88)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(0,255,65,0.08)" : "1px solid transparent",
          transition: "background 0.4s var(--ease-out), border-color 0.4s var(--ease-out)",
        }}
      >
        <div style={{ color: "var(--green)", fontSize: "0.62rem", letterSpacing: "0.2em" }}>
          <Clock />
        </div>

        <button
          onClick={() => go("home")}
          style={{
            fontFamily: "var(--font-geist-mono)",
            fontSize: "0.62rem",
            letterSpacing: "0.35em",
            color: "rgba(240,240,240,0.4)",
            background: "none",
            border: "none",
            cursor: "pointer",
            textTransform: "uppercase",
          }}
        >
          ©SEMTHE
        </button>

        {/* Top nav links (desktop) */}
        <nav className="topnav-links" style={{ display: "flex", gap: "26px", alignItems: "center" }}>
          {sections.slice(1).map(({ id, label }) => (
            <button
              key={id}
              onClick={() => go(id)}
              style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.6rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: active === id ? "var(--green)" : "rgba(240,240,240,0.5)",
                transition: "color 0.25s var(--ease-out)",
              }}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      {/* ===== Side nav (Persona game-interface) ===== */}
      <nav
        className="sidenav"
        style={{
          position: "fixed",
          right: "28px",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: "var(--z-sidenav)",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          alignItems: "flex-end",
        }}
      >
        {sections.map(({ id, label }) => {
          const isActive = active === id
          return (
            <button
              key={id}
              onClick={() => go(id)}
              aria-label={label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.55rem",
                  letterSpacing: "0.2em",
                  color: "var(--green)",
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? "translateX(0)" : "translateX(8px)",
                  transition: "opacity 0.3s var(--ease-out), transform 0.3s var(--ease-out)",
                }}
              >
                {label}
              </span>
              <span
                style={{
                  width: isActive ? "26px" : "12px",
                  height: "2px",
                  background: isActive ? "var(--green)" : "rgba(240,240,240,0.3)",
                  boxShadow: isActive ? "0 0 8px var(--green)" : "none",
                  transition: "width 0.3s var(--ease-out), background 0.3s var(--ease-out)",
                }}
              />
            </button>
          )
        })}
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .topnav-links { display: none !important; }
          .sidenav { right: 16px !important; gap: 16px !important; }
        }
      `}</style>
    </>
  )
}
