'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function AboutPage() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (

    <div style={{ fontFamily: 'var(--font-geist-sans, system-ui)', color: '#111827', background: '#fff' }}>

      {/* Navbar */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? 'rgba(255,255,255,255)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid #EEF1F6' : 'none',
        transition: 'all 0.3s',
        padding: '0 48px', height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>

        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-[#EEF3FF] flex items-center justify-center flex-shrink-0 overflow-hidden">
            <img
              src="/gift-removebg.png"
              alt="PickMyGift-logo"
              width={32}
              height={32}
              style={{ objectFit: 'contain' }}
            />
          </div>
          <span className="text-[18px] font-bold text-[#111827] tracking-tight leading-none">
            PickMyGift
          </span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          {[
            { label: 'Features', href: '/#features' },
            { label: 'How it works', href: '/#how-it-works' },
            { label: 'About', href: '/about' },
          ].map(item => (
            <a key={item.label} href={item.href}
              style={{ fontSize: 14, color: '#667085', textDecoration: 'none', fontWeight: 500 }}>
              {item.label}
            </a>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link href="/login" style={{ fontSize: 14, color: '#344054', textDecoration: 'none', fontWeight: 500, padding: '8px 16px' }}>
            Login
          </Link>
          <Link href="/register" style={{
            fontSize: 14, color: '#fff', fontWeight: 600,
            background: '#2563FF', padding: '9px 20px',
            borderRadius: 10, textDecoration: 'none',
            boxShadow: '0 4px 12px rgba(37,99,255,0.2)'
          }}>
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        position: 'relative',
        minHeight: 640,
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden'
      }}>
        <img
          src="https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1400&q=80"
          alt="Gift exchange"
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            objectFit: 'cover'
          }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to right, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.6) 35%, rgba(255,255,255,0.1) 60%, transparent 100%)'
        }} />

        <div style={{ position: 'relative', padding: '120px 48px 60px', maxWidth: 560 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: '#EFF4FF', color: '#2563FF', fontSize: 12,
            fontWeight: 600, padding: '6px 14px', borderRadius: 20, marginBottom: 18
          }}>
            WHO WE ARE
          </div>

          <h1 style={{ fontSize: 32, fontWeight: 800, color: '#111827', lineHeight: 1.3, margin: '0 0 18px' }}>
            Our Mission: To bring <span style={{ color: '#2563FF' }}>joy</span> back to giving.
          </h1>

          <p style={{ fontSize: 15, color: '#475467', lineHeight: 1.7, margin: '0 0 32px' }}>
            PickMyGift was born from a simple belief: the act of giving should be as delightful as receiving. We coordinate the chaos so you can focus on the celebration.
          </p>

          <div style={{ display: 'flex', gap: 12 }}>
            <Link href="/register" style={{
              display: 'inline-flex', alignItems: 'center',
              background: '#2563FF', color: '#fff', fontWeight: 600,
              fontSize: 14, padding: '12px 24px', borderRadius: 10,
              textDecoration: 'none', boxShadow: '0 8px 24px rgba(37,99,255,0.25)'
            }}>
              Start Your Next Event
            </Link>
            <a href="#how-it-works" style={{
              display: 'inline-flex', alignItems: 'center',
              background: '#fff', color: '#2563FF', fontWeight: 600,
              fontSize: 14, padding: '12px 24px', borderRadius: 10,
              textDecoration: 'none', border: '1px solid #D6E0FF'
            }}>
              Learn How It Works
            </a>
          </div>
        </div>
      </section>

      {/* Story */}
      <section style={{ padding: '80px 48px' }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto',
          display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 48, alignItems: 'center'
        }}>
          <div>
            <p style={{ color: '#2563FF', fontWeight: 600, fontSize: 14, margin: '0 0 12px' }}>
              No More Double-Gifted Toasters
            </p>
            <p style={{ fontSize: 15, color: '#475467', lineHeight: 1.7, margin: '0 0 18px' }}>
              It started at a wedding where the happy couple received four identical high-end toasters. While the gesture was generous, the lack of coordination turned a celebratory moment into a logistics headache for the newlyweds.
            </p>
            <p style={{ fontSize: 15, color: '#475467', lineHeight: 1.7, margin: '0 0 18px' }}>
              We realized that group gifting — whether for birthdays, baby showers, or office retirements — was fundamentally broken. Spreadsheets, messy email threads, and Venmo requests were draining the joy out of collective generosity.
            </p>
            <p style={{ fontSize: 15, color: '#111827', fontWeight: 600, lineHeight: 1.7, margin: 0 }}>
              PickMyGift is the solution. A streamlined, elegant platform where coordination happens effortlessly in the background.
            </p>
          </div>

          <div style={{
            borderRadius: 24, overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(16,24,40,0.12)'
          }}>
            <img
              src="https://plus.unsplash.com/premium_photo-1719521337950-dc2cc985f197?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Toasters"
              style={{ width: '100%', height: 320, objectFit: 'cover', display: 'block' }}
            />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section style={{ background: '#F8F9FC', padding: '80px 48px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: '#111827', margin: '0 0 12px' }}>Our Core Values</h2>
            <p style={{ fontSize: 15, color: '#667085', margin: 0 }}>The principles that guide every feature we build.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {[
              {
                bg: '#EFF4FF', color: '#2563FF',
                icon: (
                  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                  </svg>
                ),
                title: 'Simplicity',
                desc: 'We remove the friction from coordination. If it\'s not intuitive, it doesn\'t belong on PickMyGift. We prioritize clarity over complexity.'
              },
              {
                bg: '#F0FDF4', color: '#16A34A',
                icon: (
                  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                  </svg>
                ),
                title: 'Transparency',
                desc: 'Everyone knows what\'s reserved and what\'s still needed. No surprises, no hidden fees, just honest coordination for every event.'
              },
              {
                bg: '#FDF2F8', color: '#DB2777',
                icon: (
                  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                  </svg>
                ),
                title: 'Joy',
                desc: 'Gifting is a celebration of connection. We build tools that protect that feeling of delight, making sure the focus stays on the person being honored.'
              }
            ].map(card => (
              <div key={card.title} style={{
                background: '#fff', border: '1px solid #EEF1F6',
                borderRadius: 20, padding: '28px 24px',
                boxShadow: '0 1px 3px rgba(16,24,40,0.04)'
              }}>
                <div style={{
                  width: 48, height: 48, background: card.bg, color: card.color,
                  borderRadius: 14, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', marginBottom: 16
                }}>
                  {card.icon}
                </div>
                <h3 style={{ margin: '0 0 10px', fontSize: 16, fontWeight: 700, color: '#111827' }}>{card.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: '#667085', lineHeight: 1.6 }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

<div className="h-25"></div>


      {/* CTA Banner */}
      <section style={{ padding: '0 48px 80px' }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto',
          background: 'linear-gradient(135deg, #2563FF, #1E40AF)',
          borderRadius: 28,
          padding: '56px 40px',
          textAlign: 'center',
          boxShadow: '0 20px 50px rgba(37,99,255,0.25)'
        }}>
          <h2 style={{
            color: '#fff', fontSize: 26, fontWeight: 800,
            margin: '0 0 12px', letterSpacing: '-0.5px'
          }}>
            Ready to organize your first event?
          </h2>
          <p style={{
            color: 'rgba(255,255,255,0.85)', fontSize: 14,
            margin: '0 0 28px', maxWidth: 440, marginLeft: 'auto', marginRight: 'auto'
          }}>
            Join over 50,000 organizers who have made their celebrations more collaborative and less stressful.
          </p>
          <Link href="/register" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: '#fff', color: '#2563FF', fontWeight: 700,
            fontSize: 14, padding: '13px 32px', borderRadius: 12,
            textDecoration: 'none', boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
          }}>
            Start Your Next Event
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#fff', padding: '48px 48px 32px', borderTop: '1px solid #EEF1F6' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40, marginBottom: 40 }}>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <div style={{ width: 10, height: 10, background: '#2563FF', borderRadius: '50%' }} />
                <span style={{ fontWeight: 700, fontSize: 15, color: '#111827' }}>PickMyGift</span>
              </div>
              <p style={{ margin: 0, fontSize: 13, color: '#667085', lineHeight: 1.6, maxWidth: 220 }}>
                Making collaborative gifting effortless and joyful for everyone.
              </p>
            </div>

            {[
              { title: 'Platform', links: ['How it Works', 'Registry Search', 'Mobile App'] },
              { title: 'Company', links: [{ label: 'About Us', active: true }, 'Careers', 'Blog'] },
              { title: 'Support', links: ['Help Center', 'Privacy Policy', 'Terms of Service'] },
            ].map(col => (
              <div key={col.title}>
                <p style={{ margin: '0 0 14px', fontSize: 13, fontWeight: 700, color: '#111827' }}>{col.title}</p>
                {col.links.map(link => {
                  const isObj = typeof link === 'object'
                  const label = isObj ? link.label : link
                  return (
                    <p key={label} style={{ margin: '0 0 10px' }}>
                      <a href="#" style={{
                        fontSize: 13,
                        color: isObj && link.active ? '#2563FF' : '#667085',
                        fontWeight: isObj && link.active ? 600 : 400,
                        textDecoration: 'none'
                      }}>{label}</a>
                    </p>
                  )
                })}
              </div>
            ))}
          </div>

          <div style={{ borderTop: '1px solid #EEF1F6', paddingTop: 20, textAlign: 'center' }}>
            <p style={{ margin: 0, fontSize: 12.5, color: '#98A2B3' }}>
              © 2026 PickMyGift. All rights reserved. Designed with love for better gifting.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}