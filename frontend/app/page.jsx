'use client'

import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'

const images = [
  'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80',
  'https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=600&q=80',
  'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80',
]

function RotatingImage() {
  const [current, setCurrent] = useState(0)
  const [prev, setPrev] = useState(null)
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setPrev(current)
      setAnimating(true)
      setCurrent(c => (c + 1) % images.length)
      setTimeout(() => {
        setPrev(null)
        setAnimating(false)
      }, 700)
    }, 3000)
    return () => clearInterval(interval)
  }, [current])

  return (
    <div style={{ position: 'relative', width: 420, height: 320, flexShrink: 0 }}>
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: perspective(800px) rotateY(15deg) scale(0.95); }
          to   { opacity: 1; transform: perspective(800px) rotateY(5deg) scale(1); }
        }
        @keyframes slideOut {
          from { opacity: 1; transform: perspective(800px) rotateY(5deg) scale(1); }
          to   { opacity: 0; transform: perspective(800px) rotateY(-10deg) scale(0.95); }
        }
      `}</style>

      {prev !== null && (
        <img
          key={`prev-${prev}`}
          src={images[prev]}
          alt=""
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            objectFit: 'cover', borderRadius: 24,
            boxShadow: '0 24px 60px rgba(0,0,0,0.15)',
            animation: 'slideOut 0.7s ease forwards',
          }}
        />
      )}
      <img
        key={`curr-${current}`}
        src={images[current]}
        alt=""
        style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover', borderRadius: 24,
          boxShadow: '0 24px 60px rgba(0,0,0,0.15)',
          animation: 'slideIn 0.7s ease forwards',
        }}
      />

      {/* Dots */}
      <div style={{ position: 'absolute', bottom: -24, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 6 }}>
        {images.map((_, i) => (
          <div key={i} style={{
            width: i === current ? 20 : 6, height: 6,
            borderRadius: 3, background: i === current ? '#2563FF' : '#D0D5DD',
            transition: 'all 0.3s'
          }} />
        ))}
      </div>
    </div>
  )
}

export default function LandingPage() {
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
        background: scrolled ? 'rgba(255,255,255,0.95)' : 'transparent',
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
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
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
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        padding: '80px 48px 60px', maxWidth: 1200, margin: '0 auto',
        gap: 60
      }}>
        <div style={{ flex: 1 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: '#EFF4FF', color: '#2563FF', fontSize: 12,
            fontWeight: 600, padding: '6px 14px', borderRadius: 20, marginBottom: 20
          }}>
            <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>
            </svg>
            Simplify Your Group Gifting
          </div>

          <h1 style={{ fontSize: 48, fontWeight: 800, color: '#111827', lineHeight: 1.15, margin: '0 0 20px', letterSpacing: '-1px' }}>
            Gift giving,{' '}
            <span style={{ color: '#2563FF' }}>simplified</span>
            {' '}and collaborative.
          </h1>

          <p style={{ fontSize: 16, color: '#667085', lineHeight: 1.7, margin: '0 0 36px', maxWidth: 440 }}>
            The premium platform for organizing group registries without the stress. Collect wishes, prevent duplicates, and share the joy effortlessly.
          </p>

          <div style={{ display: 'flex', gap: 12 }}>
            <Link href="/register" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: '#2563FF', color: '#fff', fontWeight: 600,
              fontSize: 15, padding: '13px 28px', borderRadius: 12,
              textDecoration: 'none', boxShadow: '0 8px 24px rgba(37,99,255,0.25)'
            }}>
              Create Your Event
            </Link>
            <a href="#features" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: '#F8F9FC', color: '#344054', fontWeight: 600,
              fontSize: 15, padding: '13px 28px', borderRadius: 12,
              textDecoration: 'none', border: '1px solid #EEF1F6'
            }}>
              Explore Categories
            </a>
          </div>
        </div>

        <RotatingImage />
      </section>

      {/* Why PickMyGift */}
      <section id="features" style={{ background: '#F8F9FC', padding: '80px 48px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 32, fontWeight: 800, color: '#111827', margin: '0 0 12px' }}>
              Why choose PickMyGift?
            </h2>
            <p style={{ fontSize: 16, color: '#667085', margin: 0 }}>
              We&apos;ve built the most intuitive tools to make sure every gift given is a gift wanted.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {[
              {
                bg: '#EFF4FF', color: '#2563FF',
                icon: (
                  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"/>
                  </svg>
                ),
                title: 'No duplicates',
                desc: "Our real-time reservation system ensures that once a gift is claimed, it's hidden from other guests. No more awkward double-ups at the party."
              },
              {
                bg: '#FDF2F8', color: '#DB2777',
                icon: (
                  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/>
                  </svg>
                ),
                title: 'Easy sharing',
                desc: 'Send your registry link via WhatsApp, email, or social media. Guests can view and reserve items without needing to create an account.'
              },
              {
                bg: '#F0FDF4', color: '#16A34A',
                icon: (
                  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
                  </svg>
                ),
                title: 'Product scraping',
                desc: 'Simply paste any URL from any store. We automatically grab the image, price, and details to populate your list in seconds.'
              }
            ].map(card => (
              <div key={card.title} style={{
                background: '#fff', border: '1px solid #EEF1F6', borderRadius: 20,
                padding: '28px 24px',
                boxShadow: '0 1px 3px rgba(16,24,40,0.04)'
              }}>
                <div style={{
                  width: 48, height: 48, background: card.bg, color: card.color,
                  borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 16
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

      {/* 3 Steps */}
      <section id="how-it-works" style={{ padding: '80px 48px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ marginBottom: 48 }}>
            <h2 style={{ fontSize: 32, fontWeight: 800, color: '#111827', margin: '0 0 12px' }}>
              Coordination in three steps
            </h2>
            <p style={{ fontSize: 16, color: '#667085', margin: 0 }}>
              Professional gift planning for everyone, from birthdays to corporate milestones.
            </p>
            <div style={{ width: 60, height: 3, background: '#2563FF', borderRadius: 2, marginTop: 16 }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {[
              {
                num: '1',
                img: 'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=400&q=80',
                title: 'Create Your List',
                desc: 'Add items from any website or upload custom requests. Set prices and priority levels to guide your guests.'
              },
              {
                num: '2',
                img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&q=80',
                title: 'Share Private Link',
                desc: 'One simple, beautiful link to share with your group. No app download required for guests to participate.'
              },
              {
                num: '3',
                img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&q=80',
                title: 'Guests Reserve',
                desc: 'Guests claim gifts instantly. Your list stays up-to-date in real-time, eliminating all coordination confusion.'
              }
            ].map(step => (
              <div key={step.num} style={{ position: 'relative' }}>
                <div style={{
                  height: 220, borderRadius: 20, overflow: 'hidden', marginBottom: 20,
                  position: 'relative'
                }}>
                  <img src={step.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{
                    position: 'absolute', top: 16, left: 16,
                    width: 36, height: 36, borderRadius: '50%',
                    background: '#2563FF', color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 15, fontWeight: 800
                  }}>
                    {step.num}
                  </div>
                </div>
                <h3 style={{ margin: '0 0 8px', fontSize: 16, fontWeight: 700, color: '#111827' }}>{step.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: '#667085', lineHeight: 1.6 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

<div className="h-15"></div>

      {/* Categories */}
<section style={{ padding: '0 48px 80px' }}>
  <div style={{ maxWidth: 1200, margin: '0 auto' }}>

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1.1fr 1fr',
        gap: 20,
        height: 420,
      }}
    >

      {/* Wedding */}
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 24,
          height: '100%',
          cursor: 'pointer',
        }}
      >
        <img
          src="/wedding.png"
          alt="Wedding Registry"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0.15) 55%, transparent)',
          }}
        />

        <div
          style={{
            position: 'absolute',
            left: 24,
            bottom: 24,
          }}
        >
          <h3
            style={{
              color: '#fff',
              fontSize: 28,
              fontWeight: 800,
              margin: 0,
            }}
          >
            Wedding Registry
          </h3>

          <p
            style={{
              color: 'rgba(255,255,255,0.85)',
              marginTop: 6,
              fontSize: 14,
            }}
          >
            Coordinate the perfect start to a new life.
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          height: '100%',
        }}
      >

        {/* Birthday */}
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: 24,
            flex: 1,
            cursor: 'pointer',
          }}
        >
          <img
            src="/birthdays.png"
            alt="Birthdays"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />

          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to top, rgba(0,0,0,0.65), transparent 65%)',
            }}
          />

          <div
            style={{
              position: 'absolute',
              left: 20,
              bottom: 18,
            }}
          >
            <h3
              style={{
                color: '#fff',
                fontSize: 22,
                fontWeight: 800,
                margin: 0,
              }}
            >
              Birthdays
            </h3>

            <p
              style={{
                color: 'rgba(255,255,255,0.85)',
                fontSize: 13,
                marginTop: 4,
              }}
            >
              Make every birthday wish come true.
            </p>
          </div>
        </div>

        {/* Baby Shower */}
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: 24,
            flex: 1,
            cursor: 'pointer',
          }}
        >
          <img
            src="/babyshower.png"
            alt="Baby Shower"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />

          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to top, rgba(0,0,0,0.65), transparent 65%)',
            }}
          />

          <div
            style={{
              position: 'absolute',
              left: 20,
              bottom: 18,
            }}
          >
            <h3
              style={{
                color: '#fff',
                fontSize: 22,
                fontWeight: 800,
                margin: 0,
              }}
            >
              Baby Shower
            </h3>

            <p
              style={{
                color: 'rgba(255,255,255,0.85)',
                fontSize: 13,
                marginTop: 4,
              }}
            >
              Get exactly what the new arrival needs.
            </p>
          </div>
        </div>

      </div>

    </div>

  </div>
</section>

<div className="h-30"></div>

{/* CTA Banner */}
      <section style={{ padding: '0 48px 80px', marginTop: 40 }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto',
          background: 'linear-gradient(135deg, #2563FF, #1E40AF)',
          borderRadius: 28,
          padding: '56px 40px',
          textAlign: 'center',
          boxShadow: '0 20px 50px rgba(37,99,255,0.25)'
        }}>
          <h2 style={{
            color: '#fff', fontSize: 30, fontWeight: 800,
            margin: '0 0 14px', letterSpacing: '-0.5px'
          }}>
            Ready to start your next event?
          </h2>
          <p style={{
            color: 'rgba(255,255,255,0.85)', fontSize: 15,
            margin: '0 0 28px', maxWidth: 460, marginLeft: 'auto', marginRight: 'auto'
          }}>
            Create your registry in minutes and let your guests do the rest.
          </p>
          <Link href="/register" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: '#fff', color: '#2563FF', fontWeight: 700,
            fontSize: 15, padding: '13px 32px', borderRadius: 12,
            textDecoration: 'none', boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
          }}>
            Get Started Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#111827', padding: '60px 48px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: 40, marginBottom: 48 }}>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <div style={{ width: 30, height: 30, background: '#2563FF', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="14" height="14" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a4 4 0 00-4-4H6a4 4 0 00-4 4v2h4m8 0V6a4 4 0 014-4h2a4 4 0 014 4v2h-4M3 10h18"/>
                  </svg>
                </div>
                <span style={{ fontWeight: 700, fontSize: 15, color: '#fff' }}>PickMyGift</span>
              </div>
              <p style={{ margin: '0 0 20px', fontSize: 13, color: '#9CA3AF', lineHeight: 1.6, maxWidth: 220 }}>
                Designing the world&apos;s most collaborative and stress-free gifting experiences for every major life moment.
              </p>
            </div>

            {[
              { title: 'Product', links: ['Features', 'Pricing', 'Integrations', 'Changelog'] },
              { title: 'Company', links: ['About Us', 'Careers', 'Press Kit', 'Contact'] },
              { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'] },
              { title: 'Support', links: ['Help Center', 'API Docs', 'Community', 'Status'] },
            ].map(col => (
              <div key={col.title}>
                <p style={{ margin: '0 0 14px', fontSize: 13, fontWeight: 600, color: '#fff' }}>{col.title}</p>
                {col.links.map(link => (
                  <p key={link} style={{ margin: '0 0 10px' }}>
                    <a href="#" style={{ fontSize: 13, color: '#9CA3AF', textDecoration: 'none' }}>{link}</a>
                  </p>
                ))}
              </div>
            ))}
          </div>

          <div style={{ borderTop: '1px solid #1F2937', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ margin: 0, fontSize: 13, color: '#6B7280' }}>© 2026 PickMyGift. All rights reserved.</p>
            <p style={{ margin: 0, fontSize: 13, color: '#6B7280' }}>Designed for Delight · Made for Sharing</p>
          </div>
        </div>
      </footer>
    </div>
  )
}