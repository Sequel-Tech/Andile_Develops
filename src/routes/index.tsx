import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

// ─── ICONS ───────────────────────────────────────────────────────────────────

function IconArrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function IconChevronDown() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function IconCheck() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8l3.5 3.5L13 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function IconGithub() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  )
}

function IconLinkedIn() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )
}

function IconTwitter() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )
}

// ─── HOOK: SCROLL REVEAL ────────────────────────────────────────────────────

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement
            const delay = el.dataset.delay ?? '0'
            setTimeout(() => el.classList.add('visible'), parseInt(delay))
          }
        })
      },
      { threshold: 0.12 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

// ─── HOOK: NAVBAR SCROLL ────────────────────────────────────────────────────

function useNavScroll() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return scrolled
}

// ─── HERO SLIDESHOW DATA ────────────────────────────────────────────────────

const slides = [
  {
    id: 0,
    label: 'UX/UI Design',
    headline: 'Experiences',
    subheadline: 'Crafted by Design',
    description: 'Every pixel is intentional. We begin with deep research, wireframes, and user-centred flows that transform visitor intent into seamless journeys.',
    accent: '#3B82F6',
    bg: 'radial-gradient(ellipse 80% 60% at 60% 50%, rgba(37,99,235,0.18) 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 20% 80%, rgba(16,185,129,0.08) 0%, transparent 60%)',
    visual: <DesignVisual />,
  },
  {
    id: 1,
    label: 'Web Development',
    headline: 'Built to',
    subheadline: 'Perform at Scale',
    description: 'React, TypeScript, Node.js — modern tools in expert hands. Fast, accessible, SEO-ready websites that work flawlessly across every device.',
    accent: '#10B981',
    bg: 'radial-gradient(ellipse 80% 60% at 40% 50%, rgba(16,185,129,0.15) 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 80% 20%, rgba(37,99,235,0.08) 0%, transparent 60%)',
    visual: <CodeVisual />,
  },
  {
    id: 2,
    label: 'Deployment',
    headline: 'Live in',
    subheadline: 'Minutes, Not Days',
    description: 'CI/CD pipelines, edge networks, and zero-downtime deploys. Your site goes live fast and stays live, backed by enterprise-grade infrastructure.',
    accent: '#F59E0B',
    bg: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(245,158,11,0.12) 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 80% 80%, rgba(37,99,235,0.1) 0%, transparent 60%)',
    visual: <DeployVisual />,
  },
]

// ─── SLIDE VISUALS ──────────────────────────────────────────────────────────

function DesignVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="relative animate-float">
        {/* Mockup frame */}
        <div style={{
          width: 420, maxWidth: '90vw',
          background: 'rgba(13,26,54,0.9)',
          border: '1px solid rgba(59,130,246,0.25)',
          borderRadius: 20,
          padding: 20,
          backdropFilter: 'blur(12px)',
        }}>
          {/* Browser chrome */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 16 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#EF4444' }} />
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#F59E0B' }} />
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#10B981' }} />
            <div style={{ flex: 1, height: 24, background: 'rgba(59,130,246,0.1)', borderRadius: 6, marginLeft: 8 }} />
          </div>
          {/* Wireframe layout */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 10 }}>
            <div style={{ height: 80, background: 'rgba(59,130,246,0.15)', borderRadius: 8, border: '1px dashed rgba(59,130,246,0.3)' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ height: 12, background: 'rgba(240,244,255,0.15)', borderRadius: 4, width: '80%' }} />
              <div style={{ height: 8, background: 'rgba(240,244,255,0.08)', borderRadius: 4 }} />
              <div style={{ height: 8, background: 'rgba(240,244,255,0.08)', borderRadius: 4, width: '60%' }} />
              <div style={{ height: 28, background: 'rgba(59,130,246,0.3)', borderRadius: 6, width: '50%', marginTop: 4 }} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
            {[0,1,2].map(i => (
              <div key={i} style={{ height: 56, background: 'rgba(59,130,246,0.07)', borderRadius: 8, border: '1px dashed rgba(59,130,246,0.2)' }} />
            ))}
          </div>
        </div>
        {/* Floating colour swatch */}
        <div style={{
          position: 'absolute', top: -20, right: -30,
          background: 'rgba(13,26,54,0.95)',
          border: '1px solid rgba(59,130,246,0.2)',
          borderRadius: 12, padding: '10px 14px',
          display: 'flex', gap: 8, alignItems: 'center',
        }} className="animate-float-delayed">
          {['#3B82F6','#10B981','#F59E0B','#EF4444'].map(c => (
            <div key={c} style={{ width: 18, height: 18, borderRadius: '50%', background: c }} />
          ))}
        </div>
      </div>
    </div>
  )
}

function CodeVisual() {
  const lines = [
    { indent: 0, text: 'import React from', accent: '#60A5FA' },
    { indent: 0, text: "  'react'", accent: '#34D399' },
    { indent: 0, text: '', accent: '' },
    { indent: 0, text: 'export function', accent: '#60A5FA' },
    { indent: 0, text: '  Hero() {', accent: '#F0F4FF' },
    { indent: 1, text: 'return (', accent: '#F59E0B' },
    { indent: 2, text: '<section', accent: '#60A5FA' },
    { indent: 2, text: '  className=', accent: '#34D399' },
    { indent: 2, text: '  "hero">', accent: '#34D399' },
    { indent: 3, text: '<h1>{title}</h1>', accent: '#F0F4FF' },
    { indent: 3, text: '<p>{desc}</p>', accent: '#F0F4FF' },
    { indent: 2, text: '</section>', accent: '#60A5FA' },
    { indent: 1, text: ')', accent: '#F59E0B' },
    { indent: 0, text: '}', accent: '#F0F4FF' },
    { indent: 0, text: '', accent: '' },
    { indent: 0, text: 'const stack = [', accent: '#F0F4FF' },
    { indent: 1, text: '"React",', accent: '#34D399' },
    { indent: 1, text: '"TypeScript",', accent: '#34D399' },
    { indent: 1, text: '"Tailwind"', accent: '#34D399' },
    { indent: 0, text: ']', accent: '#F0F4FF' },
  ]
  return (
    <div className="flex items-center justify-center w-full h-full">
      <div style={{
        width: 380, maxWidth: '90vw',
        background: 'rgba(13,26,54,0.92)',
        border: '1px solid rgba(16,185,129,0.2)',
        borderRadius: 20,
        overflow: 'hidden',
        backdropFilter: 'blur(12px)',
      }} className="animate-float">
        <div style={{ padding: '12px 16px', borderBottom: '1px solid rgba(16,185,129,0.1)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ display: 'flex', gap: 6 }}>
            {['#EF4444','#F59E0B','#10B981'].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />)}
          </div>
          <span style={{ fontSize: 12, color: '#8896B3', fontFamily: 'monospace', marginLeft: 8 }}>Hero.tsx</span>
        </div>
        <div style={{ padding: '14px 16px', fontFamily: 'monospace', fontSize: 12, lineHeight: 1.7, overflow: 'hidden', maxHeight: 280 }}>
          {lines.map((l, i) => (
            <div key={i} style={{ display: 'flex', paddingLeft: l.indent * 16 }}>
              <span style={{ color: '#2D3A56', marginRight: 16, userSelect: 'none', minWidth: 16 }}>{i + 1}</span>
              <span style={{ color: l.accent || '#8896B3' }}>{l.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function DeployVisual() {
  const steps = [
    { label: 'Code Push', status: 'done', color: '#10B981' },
    { label: 'Build', status: 'done', color: '#10B981' },
    { label: 'Tests', status: 'done', color: '#10B981' },
    { label: 'Edge Deploy', status: 'active', color: '#F59E0B' },
    { label: 'CDN Warm', status: 'pending', color: '#8896B3' },
    { label: 'Live', status: 'pending', color: '#8896B3' },
  ]
  return (
    <div className="flex items-center justify-center w-full h-full">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 360, maxWidth: '90vw' }} className="animate-float">
        {/* Pipeline card */}
        <div style={{
          background: 'rgba(13,26,54,0.92)',
          border: '1px solid rgba(245,158,11,0.2)',
          borderRadius: 20, padding: '20px 24px',
          backdropFilter: 'blur(12px)',
        }}>
          <div style={{ fontSize: 11, color: '#8896B3', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>
            Deployment Pipeline
          </div>
          {steps.map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: i < steps.length - 1 ? 12 : 0 }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                background: s.status === 'done' ? 'rgba(16,185,129,0.15)' : s.status === 'active' ? 'rgba(245,158,11,0.15)' : 'rgba(136,150,179,0.1)',
                border: `1px solid ${s.color}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                {s.status === 'done' ? (
                  <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6l3 3 5-5" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" fill="none"/></svg>
                ) : s.status === 'active' ? (
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#F59E0B', animation: 'pulse 1.5s ease-in-out infinite' }} />
                ) : (
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#8896B3' }} />
                )}
              </div>
              <span style={{ fontSize: 14, color: s.status === 'pending' ? '#8896B3' : '#F0F4FF', fontFamily: 'DM Sans, sans-serif' }}>{s.label}</span>
              {s.status === 'active' && (
                <span style={{ marginLeft: 'auto', fontSize: 11, color: '#F59E0B', fontFamily: 'monospace' }}>running…</span>
              )}
            </div>
          ))}
        </div>
        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          {[['99.9%', 'Uptime'], ['< 200ms', 'TTFB'], ['Global', 'CDN']].map(([val, label]) => (
            <div key={label} style={{
              background: 'rgba(13,26,54,0.9)',
              border: '1px solid rgba(245,158,11,0.15)',
              borderRadius: 12, padding: '12px 14px', textAlign: 'center',
            }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#F59E0B', fontFamily: 'Syne, sans-serif' }}>{val}</div>
              <div style={{ fontSize: 11, color: '#8896B3', marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── NAVBAR ────────────────────────────────────────────────────────────────

function Navbar({ scrolled }: { scrolled: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = ['Home', 'About', 'Services', 'Portfolio', 'Contact']

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <a href="#home" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #2563EB 0%, #10B981 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, fontWeight: 800, color: '#fff', fontFamily: 'Syne, sans-serif',
          }}>A</div>
          <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 17, color: '#F0F4FF' }}>
            Andile<span style={{ color: '#3B82F6' }}>_</span>Develops
          </span>
        </a>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }} className="hidden md:flex">
          {links.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              style={{
                textDecoration: 'none', padding: '8px 14px', borderRadius: 8,
                fontSize: 14, fontWeight: 500, color: '#8896B3',
                transition: 'color 0.2s ease, background 0.2s ease',
                fontFamily: 'DM Sans, sans-serif',
              }}
              onMouseEnter={e => { (e.target as HTMLAnchorElement).style.color = '#F0F4FF'; (e.target as HTMLAnchorElement).style.background = 'rgba(59,130,246,0.08)' }}
              onMouseLeave={e => { (e.target as HTMLAnchorElement).style.color = '#8896B3'; (e.target as HTMLAnchorElement).style.background = 'transparent' }}
            >
              {link}
            </a>
          ))}
          <a href="#contact" style={{ textDecoration: 'none', marginLeft: 8 }}>
            <button className="btn-primary" style={{ padding: '9px 20px', fontSize: 14 }}>
              Get Started <IconArrow />
            </button>
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#F0F4FF', padding: 8, display: 'flex' }}
          className="flex md:hidden"
          aria-label="Menu"
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            {menuOpen ? (
              <path d="M4 4l14 14M18 4L4 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            ) : (
              <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(6,13,31,0.98)', borderTop: '1px solid rgba(59,130,246,0.1)',
          padding: '16px 24px 24px', display: 'flex', flexDirection: 'column', gap: 4,
        }}>
          {links.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{
                textDecoration: 'none', padding: '12px 16px', borderRadius: 8,
                fontSize: 16, color: '#8896B3', fontFamily: 'DM Sans, sans-serif',
              }}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

// ─── HERO SECTION ──────────────────────────────────────────────────────────

function HeroSection() {
  const [active, setActive] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const start = () => {
    intervalRef.current = setInterval(() => {
      setActive(prev => (prev + 1) % slides.length)
    }, 4500)
  }

  useEffect(() => {
    start()
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [])

  const goTo = (i: number) => {
    setActive(i)
    if (intervalRef.current) clearInterval(intervalRef.current)
    start()
  }

  const slide = slides[active]

  return (
    <section id="home" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      {/* Animated background per slide */}
      {slides.map((s, i) => (
        <div
          key={i}
          className={`hero-slide ${i === active ? 'active' : ''}`}
          style={{ background: s.bg }}
        />
      ))}

      {/* Base background */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'var(--navy)',
        zIndex: -1,
      }} />

      {/* Grid overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        zIndex: 0,
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '100px 24px 80px', width: '100%', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}
          className="grid-cols-1 md:grid-cols-2">

          {/* Left: Text */}
          <div>
            {/* Slide label pill */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(59,130,246,0.1)',
              border: '1px solid rgba(59,130,246,0.25)',
              borderRadius: 9999, padding: '6px 14px',
              fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
              color: slide.accent, marginBottom: 24,
              transition: 'color 0.6s ease',
              fontFamily: 'DM Sans, sans-serif',
            }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: slide.accent, transition: 'background 0.6s ease' }} />
              {slide.label}
            </div>

            <h1 style={{
              fontFamily: 'Syne, sans-serif', fontWeight: 800,
              fontSize: 'clamp(48px, 6vw, 80px)', lineHeight: 1.05,
              margin: '0 0 8px', color: '#F0F4FF',
            }}>
              {slide.headline}
            </h1>
            <h1 style={{
              fontFamily: 'Syne, sans-serif', fontWeight: 800,
              fontSize: 'clamp(48px, 6vw, 80px)', lineHeight: 1.05,
              margin: '0 0 32px',
              background: `linear-gradient(135deg, ${slide.accent} 0%, #60A5FA 100%)`,
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              transition: 'all 0.6s ease',
            }}>
              {slide.subheadline}
            </h1>

            <p style={{
              fontSize: 18, lineHeight: 1.7, color: '#8896B3',
              margin: '0 0 40px', maxWidth: 480,
              fontFamily: 'DM Sans, sans-serif',
            }}>
              {slide.description}
            </p>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 60 }}>
              <a href="#contact" style={{ textDecoration: 'none' }}>
                <button className="btn-primary">Let's Build Together <IconArrow /></button>
              </a>
              <a href="#services" style={{ textDecoration: 'none' }}>
                <button className="btn-ghost">View Our Work</button>
              </a>
            </div>

            {/* Slide progress dots */}
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`hero-progress-dot ${i === active ? 'active' : ''}`}
                  aria-label={`Slide ${i + 1}`}
                  style={{ border: 'none', cursor: 'pointer', padding: 0 }}
                />
              ))}
              <span style={{ fontSize: 12, color: '#8896B3', marginLeft: 8, fontFamily: 'DM Sans, sans-serif' }}>
                {String(active + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Right: Visual */}
          <div style={{ height: 420, position: 'relative' }}>
            {slides.map((s, i) => (
              <div key={i} className={`hero-slide ${i === active ? 'active' : ''}`} style={{ position: 'absolute', inset: 0 }}>
                {s.visual}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
        color: '#8896B3', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase',
        fontFamily: 'DM Sans, sans-serif',
      }}>
        <span>Scroll</span>
        <div style={{ animation: 'float 2s ease-in-out infinite' }}>
          <IconChevronDown />
        </div>
      </div>
    </section>
  )
}

// ─── ABOUT SECTION ─────────────────────────────────────────────────────────

function AboutSection() {
  return (
    <section id="about" style={{ padding: '120px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* Background accent */}
      <div style={{
        position: 'absolute', top: '50%', right: -200, width: 600, height: 600,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)',
        transform: 'translateY(-50%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Section header */}
        <div style={{ maxWidth: 700, marginBottom: 80 }}>
          <div className="section-label reveal">Proudly South African</div>
          <h2 className="reveal" data-delay="100" style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 800,
            fontSize: 'clamp(36px, 4.5vw, 58px)', lineHeight: 1.1,
            margin: '0 0 24px',
          }}>
            Helping SA Businesses{' '}
            <span className="text-gradient-green">Thrive Online</span>
          </h2>
          <p className="reveal" data-delay="200" style={{
            fontSize: 18, lineHeight: 1.8, color: '#8896B3',
            maxWidth: 580, fontFamily: 'DM Sans, sans-serif',
          }}>
            We pride ourselves in helping South African businesses thrive online with slick, informative and highly active websites that convert visitors into loyal customers.
          </p>
        </div>

        {/* Mission + Vision cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24, marginBottom: 80 }}>
          {[
            {
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L3 7v10l9 5 9-5V7L12 2z" stroke="#3B82F6" strokeWidth="1.5" strokeLinejoin="round"/>
                  <circle cx="12" cy="12" r="3" stroke="#3B82F6" strokeWidth="1.5"/>
                </svg>
              ),
              label: 'Our Mission',
              title: 'One Click Away',
              text: 'To allow your customers to get your service by the click of a button — removing friction between intent and action.',
              accent: '#3B82F6',
              delay: '0',
              dir: 'reveal-left',
            },
            {
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="#10B981" strokeWidth="1.5"/>
                  <path d="M8 12l2.5 2.5L16 9" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              ),
              label: 'Our Vision',
              title: 'An Interconnected Economy',
              text: 'Build an intertwining network of businesses for customers to see — a living, breathing digital marketplace rooted in South Africa.',
              accent: '#10B981',
              delay: '150',
              dir: 'reveal-right',
            },
          ].map(card => (
            <div
              key={card.label}
              className={card.dir}
              data-delay={card.delay}
              style={{
                background: 'var(--navy-mid)',
                border: `1px solid rgba(${card.accent === '#3B82F6' ? '59,130,246' : '16,185,129'},0.15)`,
                borderRadius: 20, padding: 36,
                position: 'relative', overflow: 'hidden',
              }}
            >
              {/* Corner accent */}
              <div style={{
                position: 'absolute', top: 0, right: 0, width: 120, height: 120,
                background: `radial-gradient(circle at 100% 0%, ${card.accent}14 0%, transparent 70%)`,
              }} />
              <div style={{
                width: 52, height: 52, borderRadius: 14,
                background: `rgba(${card.accent === '#3B82F6' ? '59,130,246' : '16,185,129'},0.1)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20,
              }}>
                {card.icon}
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: card.accent, marginBottom: 8, fontFamily: 'DM Sans, sans-serif' }}>
                {card.label}
              </div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 24, margin: '0 0 12px', color: '#F0F4FF' }}>
                {card.title}
              </h3>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: '#8896B3', margin: 0, fontFamily: 'DM Sans, sans-serif' }}>
                {card.text}
              </p>
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div className="reveal" data-delay="200" style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: 1, background: 'var(--border)', borderRadius: 20, overflow: 'hidden',
        }}>
          {[
            { value: '47+', label: 'Clients Served' },
            { value: '98%', label: 'Client Satisfaction' },
            { value: '3.2×', label: 'Avg Traffic Increase' },
            { value: '< 200ms', label: 'Average Load Time' },
          ].map(stat => (
            <div key={stat.label} style={{
              background: 'var(--navy-mid)', padding: '32px 28px', textAlign: 'center',
            }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 36, color: '#F0F4FF', marginBottom: 4 }}>
                {stat.value}
              </div>
              <div style={{ fontSize: 13, color: '#8896B3', fontFamily: 'DM Sans, sans-serif' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── SERVICES / TECH STACK SECTION ─────────────────────────────────────────

function ServicesSection() {
  const frontendTech = [
    { name: 'React.js', color: '#61DAFB', desc: 'Component-based UIs' },
    { name: 'Tailwind', color: '#06B6D4', desc: 'Utility-first styling' },
  ]
  const backendTech = [
    { name: 'Node.js', color: '#339933', desc: 'Server runtime' },
    { name: 'Laravel', color: '#FF2D20', desc: 'PHP web framework' },
  ]

  const TechCard = ({ item, delay }: { item: { name: string; color: string; desc: string }; delay: number }) => (
    <div
      className="tech-card reveal"
      data-delay={String(delay)}
    >
      <div style={{
        width: 40, height: 40, borderRadius: 10, flexShrink: 0,
        background: `${item.color}18`,
        border: `1px solid ${item.color}40`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{ fontSize: 15, fontWeight: 800, color: item.color, fontFamily: 'Syne, sans-serif' }}>
          {item.name[0]}
        </span>
      </div>
      <div>
        <div style={{ fontWeight: 600, fontSize: 14, color: '#F0F4FF', fontFamily: 'Syne, sans-serif' }}>{item.name}</div>
        <div style={{ fontSize: 12, color: '#8896B3', fontFamily: 'DM Sans, sans-serif' }}>{item.desc}</div>
      </div>
    </div>
  )

  return (
    <section id="services" style={{
      padding: '120px 24px',
      background: 'var(--navy-mid)',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.3), transparent)',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <div className="section-label reveal" style={{ justifyContent: 'center' }}>Tech Stack</div>
          <h2 className="reveal" data-delay="100" style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 800,
            fontSize: 'clamp(32px, 4vw, 52px)', margin: '0 0 20px',
          }}>
            What We Build Your{' '}
            <span className="text-gradient-blue">Website With</span>
          </h2>
          <p className="reveal" data-delay="200" style={{
            fontSize: 17, color: '#8896B3', maxWidth: 520, margin: '0 auto',
            lineHeight: 1.7, fontFamily: 'DM Sans, sans-serif',
          }}>
            Best-in-class tooling, chosen for performance, developer experience, and long-term maintainability.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 40, marginBottom: 60 }}>
          {/* Frontend */}
          <div>
            <div className="reveal" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#3B82F6' }} />
              <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16, color: '#F0F4FF' }}>Frontend</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {frontendTech.map((t, i) => <TechCard key={t.name} item={t} delay={i * 60} />)}
            </div>
          </div>

          {/* Backend */}
          <div>
            <div className="reveal" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10B981' }} />
              <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16, color: '#F0F4FF' }}>Backend & Infrastructure</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {backendTech.map((t, i) => <TechCard key={t.name} item={t} delay={i * 60} />)}
            </div>
          </div>
        </div>

        {/* Google Analytics highlight */}
        <div className="reveal" data-delay="200" style={{
          background: 'linear-gradient(135deg, rgba(59,130,246,0.08) 0%, rgba(16,185,129,0.06) 100%)',
          border: '1px solid rgba(59,130,246,0.2)',
          borderRadius: 20, padding: 40,
          display: 'grid', gridTemplateColumns: 'auto 1fr auto', alignItems: 'center', gap: 28,
        }}>
          <div style={{
            width: 64, height: 64, borderRadius: 16,
            background: 'rgba(245,158,11,0.12)',
            border: '1px solid rgba(245,158,11,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28, flexShrink: 0,
          }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="12" width="4" height="9" rx="1" fill="#F59E0B" opacity="0.6"/>
              <rect x="10" y="6" width="4" height="15" rx="1" fill="#F59E0B" opacity="0.8"/>
              <rect x="17" y="2" width="4" height="19" rx="1" fill="#F59E0B"/>
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#F59E0B', marginBottom: 6, fontFamily: 'DM Sans, sans-serif' }}>
              Business Analytics
            </div>
            <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 22, margin: '0 0 8px', color: '#F0F4FF' }}>
              Google Business Analytics
            </h3>
            <p style={{ fontSize: 14, color: '#8896B3', margin: 0, lineHeight: 1.6, fontFamily: 'DM Sans, sans-serif' }}>
              Every site we build is instrumented with GA4 — understand who visits, where they come from, what they click, and where they drop off. Data-driven decisions that compound over time.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {['Traffic insights', 'Conversion funnels', 'Real-time users', 'Goal tracking'].map(f => (
              <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#8896B3', fontFamily: 'DM Sans, sans-serif' }}>
                <div style={{ width: 16, height: 16, borderRadius: '50%', background: 'rgba(245,158,11,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <IconCheck />
                </div>
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── PORTFOLIO SECTION ─────────────────────────────────────────────────────

function PortfolioSection() {
  const projects = [
    {
      name: 'Nkosi Butchery & Deli',
      type: 'E-commerce',
      desc: 'Full online ordering system with WhatsApp integration — orders up 340% in first quarter.',
      tags: ['React', 'Node.js', 'Stripe'],
      color: '#3B82F6',
      metric: '+340%',
      metricLabel: 'Orders',
    },
    {
      name: 'Zulu Heritage Tours',
      type: 'Booking Platform',
      desc: 'Multi-language booking platform serving 4 SA provinces with real-time availability.',
      tags: ['TypeScript', 'PostgreSQL', 'Netlify'],
      color: '#10B981',
      metric: '4 Provinces',
      metricLabel: 'Coverage',
    },
    {
      name: 'Mama Afrika Kitchen',
      type: 'Restaurant & Catering',
      desc: 'Brand identity, menu showcase, and catering enquiry system with automated quoting.',
      tags: ['React', 'Tailwind', 'Forms'],
      color: '#F59E0B',
      metric: '< 1.8s',
      metricLabel: 'Load Time',
    },
  ]

  return (
    <section id="portfolio" style={{ padding: '120px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64, flexWrap: 'wrap', gap: 20 }}>
          <div>
            <div className="section-label reveal">Portfolio</div>
            <h2 className="reveal" data-delay="100" style={{
              fontFamily: 'Syne, sans-serif', fontWeight: 800,
              fontSize: 'clamp(32px, 4vw, 52px)', margin: '0',
            }}>
              Work that{' '}
              <span className="text-gradient-blue">Speaks for Itself</span>
            </h2>
          </div>
          <p className="reveal" data-delay="150" style={{
            fontSize: 15, color: '#8896B3', maxWidth: 280,
            lineHeight: 1.6, fontFamily: 'DM Sans, sans-serif', margin: 0,
          }}>
            A glimpse at the South African businesses we've taken digital.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
          {projects.map((p, i) => (
            <div
              key={p.name}
              className="reveal"
              data-delay={String(i * 100)}
              style={{
                background: 'var(--navy-mid)',
                border: '1px solid var(--border)',
                borderRadius: 20,
                overflow: 'hidden',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(-6px)'
                el.style.boxShadow = `0 24px 60px ${p.color}18`
                el.style.borderColor = `${p.color}30`
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(0)'
                el.style.boxShadow = 'none'
                el.style.borderColor = 'rgba(59,130,246,0.15)'
              }}
            >
              {/* Project visual placeholder */}
              <div style={{
                height: 200, position: 'relative',
                background: `linear-gradient(135deg, ${p.color}14 0%, rgba(6,13,31,0.8) 100%)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {/* Metric badge */}
                <div style={{
                  textAlign: 'center',
                  background: 'rgba(6,13,31,0.7)',
                  border: `1px solid ${p.color}30`,
                  borderRadius: 16, padding: '16px 24px',
                  backdropFilter: 'blur(8px)',
                }}>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 36, color: p.color }}>{p.metric}</div>
                  <div style={{ fontSize: 12, color: '#8896B3', fontFamily: 'DM Sans, sans-serif' }}>{p.metricLabel}</div>
                </div>
                {/* Type badge */}
                <div style={{
                  position: 'absolute', top: 16, left: 16,
                  background: `${p.color}20`, border: `1px solid ${p.color}30`,
                  borderRadius: 9999, padding: '4px 12px',
                  fontSize: 11, fontWeight: 600, color: p.color, letterSpacing: '0.08em',
                  fontFamily: 'DM Sans, sans-serif',
                }}>
                  {p.type}
                </div>
              </div>

              <div style={{ padding: 28 }}>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 20, margin: '0 0 10px', color: '#F0F4FF' }}>
                  {p.name}
                </h3>
                <p style={{ fontSize: 14, color: '#8896B3', margin: '0 0 20px', lineHeight: 1.6, fontFamily: 'DM Sans, sans-serif' }}>
                  {p.desc}
                </p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {p.tags.map(tag => (
                    <span key={tag} style={{
                      fontSize: 11, fontWeight: 500, color: '#8896B3',
                      background: 'rgba(136,150,179,0.1)',
                      border: '1px solid rgba(136,150,179,0.15)',
                      borderRadius: 6, padding: '3px 10px',
                      fontFamily: 'DM Sans, sans-serif',
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── CONTACT SECTION ───────────────────────────────────────────────────────

function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const formData = new FormData(e.currentTarget)
    try {
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      })
      if (res.ok) {
        setStatus('success')
        ;(e.target as HTMLFormElement).reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" style={{
      padding: '120px 24px',
      background: 'var(--navy-mid)',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(16,185,129,0.3), transparent)',
      }} />
      <div style={{
        position: 'absolute', bottom: -200, left: -200, width: 600, height: 600,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 64, alignItems: 'start' }}>
          {/* Left: CTA copy */}
          <div>
            <div className="section-label reveal">Contact</div>
            <h2 className="reveal" data-delay="100" style={{
              fontFamily: 'Syne, sans-serif', fontWeight: 800,
              fontSize: 'clamp(32px, 4vw, 52px)', margin: '0 0 20px', lineHeight: 1.1,
            }}>
              Ready to Go{' '}
              <span className="text-gradient-green">Digital?</span>
            </h2>
            <p className="reveal" data-delay="200" style={{
              fontSize: 16, color: '#8896B3', lineHeight: 1.8, margin: '0 0 40px',
              fontFamily: 'DM Sans, sans-serif',
            }}>
              Tell us about your business and what you're looking to achieve. We respond to every enquiry within 24 hours.
            </p>
            <div className="reveal" data-delay="300" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { label: 'Discovery Call', text: 'Free 30-min consultation to understand your goals' },
                { label: 'Custom Proposal', text: 'Tailored scope and pricing within 48 hours' },
                { label: 'Build & Launch', text: 'From wireframe to live site, typically 3–6 weeks' },
              ].map((step, i) => (
                <div key={step.label} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                    background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.25)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 13, color: '#3B82F6',
                  }}>
                    {i + 1}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: 15, color: '#F0F4FF', marginBottom: 2 }}>{step.label}</div>
                    <div style={{ fontSize: 13, color: '#8896B3', fontFamily: 'DM Sans, sans-serif' }}>{step.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="reveal" data-delay="150" style={{
            background: 'var(--navy)',
            border: '1px solid var(--border)',
            borderRadius: 24, padding: 40,
          }}>
            {status === 'success' ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{
                  width: 64, height: 64, borderRadius: '50%',
                  background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px',
                }}>
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path d="M5 14l7 7 11-11" stroke="#10B981" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 22, color: '#F0F4FF', margin: '0 0 10px' }}>Message Sent!</h3>
                <p style={{ color: '#8896B3', fontFamily: 'DM Sans, sans-serif', lineHeight: 1.6 }}>
                  We'll get back to you within 24 hours. Ke a leboga!
                </p>
                <button onClick={() => setStatus('idle')} className="btn-ghost" style={{ marginTop: 24 }}>
                  Send Another
                </button>
              </div>
            ) : (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
              >
                <input type="hidden" name="form-name" value="contact" />
                <p style={{ display: 'none' }}>
                  <label>Don't fill this out: <input name="bot-field" /></label>
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#8896B3', marginBottom: 8, fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.05em' }}>
                      NAME *
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Sipho Dlamini"
                      required
                      className="form-field"
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#8896B3', marginBottom: 8, fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.05em' }}>
                      EMAIL *
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="sipho@business.co.za"
                      required
                      className="form-field"
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#8896B3', marginBottom: 8, fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.05em' }}>
                    PHONE
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+27 82 000 0000"
                    className="form-field"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#8896B3', marginBottom: 8, fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.05em' }}>
                    YOUR MESSAGE *
                  </label>
                  <textarea
                    name="message"
                    placeholder="Tell us about your business and what you're looking to build..."
                    required
                    rows={4}
                    className="form-field"
                    style={{ resize: 'vertical', minHeight: 120 }}
                  />
                </div>

                {status === 'error' && (
                  <div style={{
                    background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)',
                    borderRadius: 10, padding: '12px 16px',
                    fontSize: 13, color: '#FCA5A5', fontFamily: 'DM Sans, sans-serif',
                  }}>
                    Something went wrong. Please try again or email us directly.
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-primary"
                  disabled={status === 'sending'}
                  style={{ justifyContent: 'center', opacity: status === 'sending' ? 0.7 : 1 }}
                >
                  {status === 'sending' ? 'Sending…' : <>Send Message <IconArrow /></>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── FOOTER ────────────────────────────────────────────────────────────────

function Footer() {
  const links = {
    Services: ['UX/UI Design', 'Web Development', 'Deployment', 'Analytics', 'Maintenance'],
    Company: ['About Us', 'Portfolio', 'Blog', 'Careers', 'Contact'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
  }

  return (
    <footer style={{
      background: 'var(--navy)',
      borderTop: '1px solid var(--border)',
      padding: '72px 24px 40px',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background accent */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: 800, height: 200,
        background: 'radial-gradient(ellipse, rgba(59,130,246,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Top row */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 64, flexWrap: 'wrap' }}
          className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'linear-gradient(135deg, #2563EB 0%, #10B981 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18, fontWeight: 800, color: '#fff', fontFamily: 'Syne, sans-serif',
              }}>A</div>
              <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 17, color: '#F0F4FF' }}>
                Andile<span style={{ color: '#3B82F6' }}>_</span>Develops
              </span>
            </div>
            <p style={{ fontSize: 14, color: '#8896B3', lineHeight: 1.7, margin: '0 0 28px', maxWidth: 260, fontFamily: 'DM Sans, sans-serif' }}>
              Building the future of South African digital businesses — one pixel at a time.
            </p>
            {/* Social icons */}
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { icon: <IconGithub />, label: 'GitHub', href: '#' },
                { icon: <IconLinkedIn />, label: 'LinkedIn', href: '#' },
                { icon: <IconTwitter />, label: 'Twitter', href: '#' },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: 'var(--navy-mid)',
                    border: '1px solid var(--border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#8896B3', textDecoration: 'none',
                    transition: 'color 0.2s ease, border-color 0.2s ease, background 0.2s ease',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.color = '#3B82F6'
                    el.style.borderColor = 'rgba(59,130,246,0.3)'
                    el.style.background = 'rgba(59,130,246,0.08)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.color = '#8896B3'
                    el.style.borderColor = 'rgba(59,130,246,0.15)'
                    el.style.background = 'var(--navy-mid)'
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 13, color: '#F0F4FF', marginBottom: 20, letterSpacing: '0.05em' }}>
                {title.toUpperCase()}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {items.map(item => (
                  <a
                    key={item}
                    href="#"
                    style={{ fontSize: 14, color: '#8896B3', textDecoration: 'none', fontFamily: 'DM Sans, sans-serif', transition: 'color 0.2s ease' }}
                    onMouseEnter={e => { (e.target as HTMLAnchorElement).style.color = '#F0F4FF' }}
                    onMouseLeave={e => { (e.target as HTMLAnchorElement).style.color = '#8896B3' }}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'var(--border)', marginBottom: 28 }} />

        {/* Bottom row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontSize: 13, color: '#8896B3', fontFamily: 'DM Sans, sans-serif' }}>
            © 2025 Andile_Develops. Built with pride in South Africa.
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10B981' }} />
            <span style={{ fontSize: 12, color: '#8896B3', fontFamily: 'DM Sans, sans-serif' }}>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── ROOT COMPONENT ─────────────────────────────────────────────────────────

function HomePage() {
  const scrolled = useNavScroll()
  useScrollReveal()

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar scrolled={scrolled} />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
