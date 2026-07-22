'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Playfair_Display, Amiri, Tajawal } from 'next/font/google'
import EventCreateModal from '../components/EventCreateModal'
import { C } from '@/lib/theme'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
})
const amiri = Amiri({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  variable: '--font-arabic',
})
const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '700'],
  variable: '--font-tajawal',
})



/* ------------------------------------------------------------------ */
/*  Hook : révèle un bloc au scroll (fade + translate)                 */
/* ------------------------------------------------------------------ */
function useReveal() {
  const [el, setEl] = useState(null)
  const [visible, setVisible] = useState(false)

  const ref = (node) => {
    setEl(node)
  }

  useEffect(() => {
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [el])

  return { ref, visible }
}

function Reveal({ children, className = '', delay = 0 }) {
  const { ref, visible } = useReveal()
  return (
    <div
      ref={ref}
      className={className}
      style={{
        transitionProperty: 'opacity, transform',
        transitionDuration: '700ms',
        transitionTimingFunction: 'cubic-bezier(.22,1,.36,1)',
        transitionDelay: `${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
      }}
    >
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Compteur animé pour les stats                                      */
/* ------------------------------------------------------------------ */
function CountUp({ to, suffix = '' }) {
  const { ref, visible } = useReveal()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!visible) return
    const duration = 1400
    const start = performance.now()
    let raf
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(to * eased))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [visible, to])

  return (
    <span ref={ref}>
      {value.toLocaleString('fr-FR')}
      {suffix}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/*  Séparateur "point de broderie" — motif khaima récurrent            */
/* ------------------------------------------------------------------ */
function StitchDivider({ tone = 'light' }) {
  return (
    <div
      aria-hidden
      style={{
        height: 2,
        width: '100%',
        backgroundImage: `repeating-linear-gradient(90deg, ${
          tone === 'light' ? C.gold : C.goldLight
        } 0 8px, transparent 8px 18px)`,
        opacity: 0.55,
      }}
    />
  )
}

/* ------------------------------------------------------------------ */
/*  Données : occasions (9 types)                                      */
/* ------------------------------------------------------------------ */
const OCCASIONS = [
  {
    type: 'wedding',
    fr: 'Mariage',
    ar: 'زفاف',
    img: 'https://plus.unsplash.com/premium_photo-1711188859131-b10ed3b10c22?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    type: 'baby-shower',
    fr: 'Baby Shower',
    ar: 'حفل استقبال المولود',
    img: 'https://plus.unsplash.com/premium_photo-1710535991663-2a297c1cdcb3?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE1fHx8ZW58MHx8fHx8',
  },
  {
    type: 'birthday',
    fr: 'Anniversaire',
    ar: 'عيد ميلاد',
    img: 'https://plus.unsplash.com/premium_photo-1692880429643-c0f3c9489046?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D',
  },
  {
    type: 'aqiqa',
    fr: 'Aqiqa/Sboûe',
    ar: 'عقيقة/سبوع',
    img: '/aqiqa.png',
  },
  {
    type: 'graduation',
    fr: 'Remise de diplôme',
    ar: 'تخرج',
    img: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z3JhZHVhdGlvbiUyMGNlbGVicmF0aW9ufGVufDB8fDB8fHww',
  },
  {
    type: 'other',
    fr: 'Autre',
    ar: 'مناسبة أخرى',
    img: '/autre.png',
  },
]

/* ------------------------------------------------------------------ */
/*  Données : les 4 étapes                                             */
/* ------------------------------------------------------------------ */
const STEPS = [
  {
    n: '01',
    ar: 'اختار الكادوات',
    desc: 'زيد أي حاجة عجباتك من أي متجر. لصق الرابط، و حنا نكملو الباقي.',
    color: '#E08A3E',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 12v9H4v-9M2 7h20v5H2V7zm10 0V4a2 2 0 10-2 2h2zm0 0V4a2 2 0 112 2h-2z" />
    ),
  },
  {
    n: '02',
    ar: 'شير الرابط ديالك',
    desc: 'رابط واحد زوين ل واتساب، إنستغرام، الإيميل. بلا ما تحمّل تطبيق.',
    color: '#7A1E29',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.68 13.34a3 3 0 100-2.68m0 2.68a3 3 0 110-2.68m0 2.68l6.64 3.32m-6.64-6l6.64-3.32m0 0a3 3 0 105.36-2.68 3 3 0 00-5.36 2.68zm0 9.32a3 3 0 105.36 2.68 3 3 0 00-5.36-2.68z" />
    ),
  },
  {
    n: '03',
    ar: 'الصحاب كيجيزو',
    desc: 'المدعوين كيضغطو مرة وحدة. بلا تكرار، بلا مسجات محرجة.',
    color: '#16332A',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m5-6.13a4 4 0 110 8 4 4 0 010-8zm7 8a4 4 0 00-3-3.87" />
    ),
  },
  {
    n: '04',
    ar: 'تلقى بالفرحة',
    desc: 'كل كادو، بالضبط اللي بغيتي. ف كل مرة.',
    color: '#C79A49',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
    ),
  },
]

const PROBLEMS = [
  { fr: 'Doublons', ar: 'مكرر', rot: -3, img: '/problems/repeated.png', icon: 'M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z' },
  { fr: 'Mauvaise taille', ar: 'غير مناسب', rot: 2, img: '/problems/doesntfit.png', icon: 'M4 4l16 16M4 4v6h6M20 20v-6h-6' },
  { fr: 'Déjà possédé', ar: 'عندي منو', rot: -2, img: '/problems/same.png', icon: 'M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M3 16l6-3.5M21 16l-6-3.5' },
  { fr: 'Pas ton style', ar: 'ماشي ذوقك', rot: 3, img: '/problems/gout.png', icon: 'M15 9a3 3 0 11-6 0 3 3 0 016 0zM12 21c-4-4-8-7-8-11a8 8 0 1116 0c0 4-4 7-8 11z' },
]

const TESTIMONIALS = [
  { quote: ' والله، ما كانت شي حاجة معاودة. العرس ديالي كان كامل', name: 'Salma B.', city: 'Casablanca', color: C.garnet },
  { quote: 'أخيرًا، منصة مصممة خصيصًا لينا ولكل مناسباتنا', name: 'Youssef R.', city: 'Rabat', color: C.pine },
  { quote: 'عائلتي عجباتها الفكرة. كانت سهلة ليهم و تجربة مميزة بالنسبة ليا', name: 'Imane E.', city: 'Marrakech', color: C.gold },
]

/* ------------------------------------------------------------------ */
/*  Sous-composants (chacun porte son propre hook useReveal)           */
/* ------------------------------------------------------------------ */
function ProblemCard({ p, i }) {
  const { ref, visible } = useReveal()
  return (
    <div
      ref={ref}
      className="card-tilt rounded-2xl overflow-hidden relative transition-transform duration-500 h-[180px] md:h-[220px]"
      style={{
        boxShadow: '0 4px 20px rgba(36,28,20,0.1)',
        transform: visible ? `translateY(0) rotate(${p.rot}deg)` : 'translateY(24px) rotate(0deg)',
        opacity: visible ? 1 : 0,
        transitionDelay: `${i * 90}ms`,
      }}
    >
      <img src={p.img} alt={p.ar} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(20,15,10,0.75), rgba(20,15,10,0.1) 55%, transparent)' }} />
      <p dir="rtl" className="font-arabic absolute left-4 right-4 bottom-4 text-[22px] md:text-[26px] text-right" style={{ color: '#FBF7ED' }}>
        {p.ar}
      </p>
    </div>
  )
}

function OccasionCard({ o, i, clicked, onChoose }) {
  const { ref, visible } = useReveal()
  return (
    <div
      ref={ref}
      onClick={() => onChoose(o.type)}
      className="relative rounded-2xl overflow-hidden cursor-pointer group h-[180px] md:h-[240px]"
      style={{
        opacity: visible ? 1 : 0,
        transform: `translateY(${visible ? 0 : 24}px) scale(${clicked ? 0.96 : 1})`,
        transition: 'opacity .6s, transform .3s',
        transitionDelay: `${(i % 3) * 90}ms`,
      }}
    >
      <img src={o.img} alt={o.fr} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(22,20,14,0.78), rgba(22,20,14,0.1) 55%, transparent)' }} />
      <div dir="rtl" className="absolute right-3 bottom-3 md:right-4 md:bottom-4 text-right">
  <p className="font-arabic text-[20px] md:text-[26px] leading-tight" style={{ color: C.goldLight }}>{o.ar}</p>
  <p className="font-display text-[12px] md:text-[14px] text-white">{o.fr}</p>
</div>
    </div>
  )
}

function StepsTimeline() {
  const stepsWrap = useReveal()
  return (
    <div ref={stepsWrap.ref} className="relative pl-2">
      <div className="flex flex-col gap-10 md:gap-14">
        {STEPS.map((s, i) => (
          <div
            key={s.n}
            className="flex flex-row-reverse items-start gap-5 relative"
            style={{
              opacity: stepsWrap.visible ? 1 : 0,
              transform: `translateX(${stepsWrap.visible ? 0 : 16}px)`,
              transition: `opacity .6s ease ${i * 220}ms, transform .6s ease ${i * 220}ms`,
            }}
          >
            <div className="flex-1 text-right">
              <p className="text-[12px] font-semibold mb-1" style={{ color: C.muted }}>خطوة {s.n}</p>
              <p className="font-arabic text-[22px] md:text-[28px] mb-1.5" style={{ color: C.ink }}>{s.ar}</p>
              <p className="text-[14px] leading-relaxed max-w-[420px] mr-0 ml-auto" style={{ color: C.muted }}>{s.desc}</p>
            </div>
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 relative z-10"
              style={{ background: s.color, boxShadow: '0 8px 18px rgba(0,0,0,0.18)' }}
            >
              <svg width="22" height="22" fill="none" stroke="white" strokeWidth="1.8" viewBox="0 0 24 24">
                {s.icon}
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function TestimonialCard({ t, i }) {
  const { ref, visible } = useReveal()
  return (
    <div
      ref={ref}
      className="bg-white rounded-2xl p-6"
      style={{
        boxShadow: '0 4px 20px rgba(36,28,20,0.06)',
        opacity: visible ? 1 : 0,
        transform: `translateY(${visible ? 0 : 20}px)`,
        transition: `opacity .6s ease ${i * 120}ms, transform .6s ease ${i * 120}ms`,
      }}
    >
      <div className="w-8 h-0.5 mb-4" style={{ background: C.gold }} />
      <p className="font-display italic text-[16px] leading-snug mb-5" style={{ color: C.ink }}>« {t.quote} »</p>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[13px] font-bold" style={{ background: t.color }}>
          {t.name[0]}
        </div>
        <div>
          <p className="text-[13px] font-semibold" style={{ color: C.ink }}>{t.name}</p>
          <p className="text-[11.5px]" style={{ color: C.muted }}>{t.city}</p>
        </div>
      </div>
    </div>
  )
}

/* ==================================================================== */

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false)
  const [selectedEventType, setSelectedEventType] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [clickedCard, setClickedCard] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)

  const handleChooseEventType = (type) => {
    setClickedCard(type)
    setSelectedEventType(type)
    setTimeout(() => {
      setModalOpen(true)
      setClickedCard(null)
    }, 150)
  }

  const closeModal = () => {
    setModalOpen(false)
    setSelectedEventType(null)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
className={`${playfair.variable} ${amiri.variable} ${tajawal.variable}`}      style={{ background: C.cream, color: C.ink, fontFamily: 'var(--font-tajawal), system-ui, sans-serif' }}
    >
      <style>{`
      @keyframes slideIn {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}
        @keyframes floatY { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes dealIn {
          from { opacity: 0; transform: translateY(30px) rotate(0deg) scale(.9); }
        }
        @keyframes pulseGlow {
          0%,100% { box-shadow: 0 0 0 0 rgba(199,154,73,0.35); }
          50% { box-shadow: 0 0 0 14px rgba(199,154,73,0); }
        }
        .font-display { font-family: var(--font-playfair), serif; }
        .font-arabic { font-family: var(--font-arabic), serif; }        .card-tilt:hover { transform: translateY(-6px) rotate(0deg) !important; }
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important; }
        }
      `}</style>

{/* ============================ NAVBAR ============================ */}
<nav
  dir="rtl"
  style={{
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
    background: scrolled ? 'rgba(247,241,228,0.95)' : 'transparent',
    backdropFilter: scrolled ? 'blur(14px)' : 'none',
    borderBottom: scrolled ? `1px solid rgba(199,154,73,0.25)` : 'none',
    transition: 'all .35s',
  }}
  className="px-5 md:px-12 h-16 flex items-center justify-between"
>
  {/* Logo — droite en RTL */}
  <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
    
      <img src="/logo.png" alt="مناسبتي" width={26} height={26} style={{ objectFit: 'contain' }} />
    
    <span
      className="text-[17px] md:text-[18px] font-bold tracking-tight leading-none transition-colors duration-300"
      style={{ color: scrolled ? C.ink : '#FBF7ED' }}
    >
      مناسبتي
    </span>
  </Link>

  {/* Liens — centre, visibles uniquement sur desktop */}
  <div className="hidden md:flex items-center gap-8">
    {[
      { label: 'المشكل', id: 'probleme' },
      { label: 'المناسبات', id: 'occasions' },
      { label: 'كيف يعمل', id: 'etapes' },
    ].map((item) => (
      <button
        key={item.id}
        onClick={() => {
          document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }}
        className="font-arabic text-[15px] font-medium hover:opacity-70 transition-colors duration-300"
        style={{ color: scrolled ? C.muted : 'rgba(251,247,237,0.85)' }}
      >
        {item.label}
      </button>
    ))}
  </div>

  {/* Gauche en RTL — desktop : connexion + CTA / mobile : hamburger */}
  <div className="flex items-center gap-2 md:gap-3">
    <Link
      href="/login"
      className="hidden sm:inline-block font-arabic text-[14px] font-medium px-3 py-2 transition-colors duration-300"
      style={{ color: scrolled ? C.ink : '#FBF7ED' }}
    >
      تسجيل الدخول
    </Link>
    <Link
      href="/register"
      className="hidden md:inline-block font-arabic text-[14px] font-semibold px-4 md:px-5 py-2.5 rounded-full text-white"
      style={{ background: C.garnet, boxShadow: '0 6px 16px rgba(122,30,41,0.3)' }}
    >
     أنشئ قائمتي
    </Link>

    {/* Hamburger — mobile uniquement */}
    <button
      onClick={() => setMenuOpen(true)}
      className="md:hidden flex items-center justify-center w-9 h-9 flex-shrink-0"
      aria-label="Menu"
    >
      <svg width="22" height="22" fill="none" stroke={scrolled ? C.ink : '#FBF7ED'} strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>
  </div>
</nav>

{/* ============================ MENU MOBILE (drawer) ============================ */}
{menuOpen && (
  <div className="fixed inset-0 z-[110] md:hidden">
    {/* Overlay */}
    <div
      className="absolute inset-0"
      style={{ background: 'rgba(20,15,10,0.5)' }}
      onClick={() => setMenuOpen(false)}
    />
    {/* Panneau — glisse depuis la droite (cohérent RTL) */}
    <div
      dir="rtl"
      className="absolute top-0 right-0 h-full w-[78%] max-w-[320px] flex flex-col px-6 py-6"
      style={{
        background: C.creamSoft,
        boxShadow: '-10px 0 30px rgba(0,0,0,0.15)',
        animation: 'slideIn .3s ease-out',
      }}
    >
      <div className="flex items-center justify-between mb-10">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center overflow-hidden" style={{ background: C.pine }}>
            <img src="/gift-removebg.png" alt="مناسبتي" width={22} height={22} style={{ objectFit: 'contain' }} />
          </div>
          <span className="text-[16px] font-bold" style={{ color: C.ink }}>مناسبتي</span>
        </Link>
        <button onClick={() => setMenuOpen(false)} className="w-9 h-9 flex items-center justify-center" aria-label="Fermer">
          <svg width="20" height="20" fill="none" stroke={C.ink} strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="flex flex-col gap-1">
        {[
          { label: 'المشكل', id: 'probleme' },
          { label: 'المناسبات', id: 'occasions' },
          { label: 'كيف يعمل', id: 'etapes' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setMenuOpen(false)
              setTimeout(() => {
                document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }, 200)
            }}
            className="font-arabic text-right text-[18px] font-medium py-3.5"
            style={{ color: C.ink, borderBottom: '1px solid rgba(36,28,20,0.08)' }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-auto flex flex-col gap-3">
        <Link
          href="/login"
          onClick={() => setMenuOpen(false)}
          className="font-arabic text-center text-[14px] font-medium py-3 rounded-full"
          style={{ color: C.ink, border: `1.5px solid rgba(36,28,20,0.15)` }}
        >
          تسجيل الدخول
        </Link>
        <Link
          href="/register"
          onClick={() => setMenuOpen(false)}
          className="font-arabic text-center text-[15px] font-semibold py-3.5 rounded-full text-white"
          style={{ background: C.garnet, boxShadow: '0 6px 16px rgba(122,30,41,0.3)' }}
        >
أنشئ قائمتي
        </Link>
      </div>
    </div>
  </div>
)}

      {/* ============================ HERO ============================ */}
      <section
        dir="rtl"
        className="relative overflow-hidden min-h-[100svh] flex items-end md:items-center"
      >
        {/* Photo plein cadre */}
        <img
          src="https://images.unsplash.com/photo-1609220136736-443140cffec6?w=1600&q=80&auto=format&fit=crop"
          alt="Famille marocaine réunie autour de cadeaux"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Voile sombre — plus fort à droite (RTL) là où repose le texte, dégradé vers la gauche */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to left, rgba(20,15,10,0.15) 0%, rgba(20,15,10,0.55) 45%, rgba(20,15,10,0.85) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(20,15,10,0.75), transparent 55%)' }}
        />

        {/* NOUVEAU — fondu de sortie, la photo "disparaît" dans le fond crème */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40 md:h-56 pointer-events-none z-[5]"
          style={{ background: `linear-gradient(to bottom, transparent, ${C.cream})` }}
        />

        {/* Badge "gratuit" — coin haut, côté départ en RTL */}
        <Reveal className="absolute top-24 md:top-28 right-5 md:right-12 z-10">
          <div
            className="inline-flex items-center gap-2 text-[11px] font-semibold px-3.5 py-2 rounded-full"
            style={{ background: 'rgba(251,247,237,0.12)', color: '#FBF7ED', border: '1px solid rgba(251,247,237,0.25)', backdropFilter: 'blur(6px)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: C.gold }} />
            مجاني   Free
          </div>
        </Reveal>

        <div className="relative z-10 w-full px-5 md:px-12 pb-14 md:pb-20 pt-40">
          <div className="max-w-[720px]">
            <Reveal delay={80}>
              <h1 className="font-arabic text-[36px] leading-[1.55] md:text-[54px] md:leading-[1.5] mb-6 text-right" style={{ color: '#FBF7ED' }}>
                شحال من كادو استقبلتي {' '}
                <span className="italic" style={{ color: C.goldLight }}>
                  و ما استعملتيه حتى مرة؟
                </span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="text-[15px] md:text-[17px] leading-relaxed mb-9 max-w-[520px] mr-0 ml-auto text-right" style={{ color: 'rgba(251,247,237,0.8)' }}>
                كل مناسبة كتستاهل كادوات اللي بغيتي بصح. أنشئ القائمة ديالك ف جوج دقايق، شاركها مع اللي كتحب — بلا ما تخلّص والو.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="flex flex-wrap justify-end gap-3 mb-5">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 font-semibold text-[15px] text-white px-7 py-3.5 rounded-full"
                  style={{ background: C.garnet, boxShadow: '0 10px 26px rgba(122,30,41,0.4)' }}
                >
                  ← أنشئ قائمتي
                </Link>
                <a
                  href="#probleme"
                  className="inline-flex items-center gap-2 font-semibold text-[15px] px-7 py-3.5 rounded-full"
                  style={{ background: 'rgba(251,247,237,0.08)', color: '#FBF7ED', border: '1.5px solid rgba(251,247,237,0.3)' }}
                >
                  كمل الحكاية ↓
                </a>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <p className="text-[12.5px] text-right" style={{ color: 'rgba(251,247,237,0.55)' }}>
                🎁 مجاني 100% · بلا كارط بانكية · بلا تطبيق تحمّل
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ====================== LE VRAI PROBLÈME ====================== */}
      <section id="probleme" dir="rtl" className="px-5 md:px-12 py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto">
          <Reveal className="text-center">
            <p className="text-[11px] font-bold tracking-[0.18em] mb-3" style={{ color: C.garnet }}>
              المشكل
            </p>
            <h2 className="font-arabic text-[32px] leading-[1.6] md:text-[46px] md:leading-[1.6] mb-10 md:mb-14" style={{ color: C.ink }}>
              كل مناسبة، <span className="italic" style={{ color: C.garnet }}>نفس الحكاية.</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {PROBLEMS.map((p, i) => (
              <ProblemCard key={p.fr} p={p} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== GRAND ÉNONCÉ ARABE ==================== */}
      <section
  dir="rtl"
  className="relative px-5 md:px-12 py-10 md:py-16 my-6 md:my-10 text-center"
>
        <div className="max-w-[720px] mx-auto relative z-10">
          <Reveal delay={100}>
            <h2 className="font-arabic text-[34px] leading-[1.5] md:text-[52px] md:leading-[1.5] mb-6" style={{ color: C.pine }}>
              حيت هادي مناسبتك، <span style={{ color: C.garnet }}>ماشي مناسبة أي حد.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="font-arabic text-[16px] md:text-[19px] mb-10" style={{ color: C.muted }}>
               كتستاهل كادوات اللي غادي تبقى فبالك، ماشي فالخزانة ديالك.
            </p>
          </Reveal>
          <Reveal delay={280}>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 font-arabic text-[16px] px-8 py-3.5 rounded-full text-white"
              style={{ background: C.garnet, boxShadow: '0 12px 30px rgba(122,30,41,0.3)' }}
            >
              ← أنشئ قائمتي· مجاناً
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ========================= OCCASIONS ========================= */}
      <section id="occasions" className="px-5 md:px-12 py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
    <div className="text-center mb-10 md:mb-14">
    <h2 dir="rtl" className="font-arabic text-[40px] md:text-[56px]" style={{ color: C.ink }}>
      اختار <span style={{ color: C.garnet }}>المناسبة</span> ديالك
    </h2>
  </div>
</Reveal>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
            {OCCASIONS.map((o, i) => (
              <OccasionCard
                key={o.type}
                o={o}
                i={i}
                clicked={clickedCard === o.type}
                onChoose={handleChooseEventType}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="px-5 md:px-12"><StitchDivider /></div>

      {/* =========================== ÉTAPES =========================== */}
<section id="etapes" dir="rtl" className="px-5 md:px-12 py-16 md:py-24" style={{ background: C.creamSoft }}>
  <div className="max-w-[820px] mx-auto">
    <Reveal>
      <h2 className="font-arabic text-[30px] md:text-[44px] leading-[1.5] mb-12 md:mb-16 text-right" style={{ color: C.ink }}>
        التجربة، <span style={{ color: C.garnet }}>خطوة بخطوة.</span>
      </h2>
    </Reveal>

    <StepsTimeline />
  </div>
</section>

{/* ====================== TABLEAU DE BORD ====================== */}
<section dir="rtl" className="px-5 md:px-12 py-16 md:py-24">
  <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
    <Reveal>
      <h2 className="font-arabic text-[34px] md:text-[48px] leading-[1.5] mb-5 text-right" style={{ color: C.ink }}>
        زوين، <span style={{ color: C.garnet }}>ف كل تفصيل.</span>
      </h2>
      <p className="font-arabic text-[17px] md:text-[20px] mb-8 text-right" style={{ color: C.muted }}>
        تطبيق كيبان بحال إلا تصاوب خصيصاً ليك.
      </p>
      <ul className="space-y-3">
  {[
    'زيد من أي متجر لي بغيتي',
    'شارك الرابط ديالك ف كليك وحدة',
    'تذكيرات أوتوماتيك للمدعوين ديالك',
 ].map((t) => (
                <li key={t} className="flex items-center gap-3 text-[15px]" style={{ color: C.ink }}>
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: C.gold }} />
                  {t}
                </li>
              ))}
            </ul>
    </Reveal>

    <Reveal delay={140}>
  <div className="relative mx-auto max-w-[300px]">
    <div
      className="relative rounded-[36px] p-2.5 mx-auto"
      style={{ background: C.garnetDark, boxShadow: '0 30px 60px rgba(22,20,14,0.3)' }}
    >
      {/* Encoche */}
      <div className="flex justify-center py-2">
        <div className="w-16 h-1.5 rounded-full" style={{ background: 'rgba(251,247,237,0.3)' }} />
      </div>

      <div className="relative rounded-[28px] overflow-hidden" style={{ background: C.creamSoft }}>
        <div dir="rtl" className="p-5 pb-24 max-h-[540px] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <div className="text-right">
              <p className="text-[12px] font-semibold" style={{ color: C.muted }}>القائمة ديالك</p>
              <p className="font-arabic text-[24px]" style={{ color: C.ink }}>سبوع لينا</p>
            </div>
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: C.garnetDark }}
            >
              <span style={{ color: '#fff', fontSize: 18 }}>♥</span>
            </div>
          </div>

          {/* Carte progression */}
          <div className="rounded-2xl p-4 mb-4" style={{ background: '#fff', boxShadow: '0 4px 14px rgba(36,28,20,0.06)' }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[13px] font-semibold" style={{ color: C.ink }}>18 من 24 محجوزين</span>
              <span className="text-[13px] font-bold" style={{ color: C.ink }}>75%</span>
            </div>

            {/* Barre de progression — remplissage ancré à droite (physique) */}
            <div className="relative h-2 rounded-full mb-3 overflow-hidden" style={{ background: 'rgba(36,28,20,0.08)' }}>
              <div
                className="absolute top-0 h-full rounded-full"
                style={{ right: 0, width: '75%', background: C.garnet }}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span style={{ fontSize: 13 }}>👥</span>
                <span className="text-[12px]" style={{ color: C.muted }}>42 مدعو</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span style={{ fontSize: 13 }}>📦</span>
                <span className="text-[12px]" style={{ color: C.muted }}>24 كادو</span>
              </div>
            </div>
          </div>

          {/* Liste des articles */}
          {[
            { name: 'سرير الدراري بالمطرح', brand: 'IKEA · 1 890 MAD', status: 'reserved', color: '#F3C9A3' },
            { name: 'طقم أتاي فخار', brand: 'Zara Home · 790 MAD', status: 'available', color: '#B9DDC4' },
            { name: 'قماط حرير للبيبي', brand: 'Etsy · 420 MAD', status: 'reserved', color: '#F3B9C6' },
            { name: 'معطر و شمعة', brand: 'Sephora · 580 MAD', status: 'available', color: '#F0E1A0' },
          ].map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-3 rounded-2xl px-3 py-3 mb-2.5"
              style={{ background: '#fff', boxShadow: '0 2px 10px rgba(36,28,20,0.05)' }}
            >
              {/* DOM order (RTL) : icône (droite) → texte (milieu) → badge (gauche) */}
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: item.color }}
              >
                <span style={{ fontSize: 16 }}>🎁</span>
              </div>

              <div className="text-right flex-1">
                <p className="font-semibold text-[14px] mb-0.5" style={{ color: C.ink }}>{item.name}</p>
                <p className="text-[11px]" style={{ color: C.muted }}>{item.brand}</p>
              </div>

              <span
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 flex-shrink-0 whitespace-nowrap"
                style={{
                  background: item.status === 'reserved' ? 'rgba(22,51,42,0.1)' : 'rgba(36,28,20,0.06)',
                  color: item.status === 'reserved' ? C.pine : C.muted,
                }}
              >
                {item.status === 'reserved' ? '✓ محجوز' : 'خاوي'}
              </span>
            </div>
          ))}
        </div>

        {/* Barre du bas fixe — lien + partage */}
        <div
          className="absolute bottom-2.5 left-2.5 right-2.5 rounded-[22px] flex items-center justify-between px-3 py-2.5"
          style={{ background: C.garnetDark }}
        >
          <p className="font-arabic text-[13px]" style={{ color: '#FBF7ED' }}>شير القائمة ديالك</p>
          <div
            className="flex items-center gap-1.5 rounded-full px-3 py-1.5"
            style={{ background: 'rgba(251,247,237,0.15)' }}
          >
            <svg width="12" height="12" fill="none" stroke="#FBF7ED" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.5-1.5M10.172 13.828a4 4 0 005.656 0l4-4a4 4 0 10-5.656-5.656l-1.5 1.5" />
            </svg>
            <span className="text-[12px]" style={{ color: '#FBF7ED' }}>lyra.co/lina</span>
          </div>
        </div>

        {/* Indicateur de scroll (décoratif) */}
        <div
          className="absolute top-16 bottom-24 -right-0.5 w-1 rounded-full"
          style={{ background: 'rgba(36,28,20,0.15)' }}
        >
          <div className="w-full h-14 rounded-full" style={{ background: 'rgba(36,28,20,0.35)' }} />
        </div>
      </div>
    </div>
  </div>
</Reveal>
  </div>

  <Reveal delay={220}>
    <div className="text-center mt-12 md:mt-16">
      <Link
        href="/register"
        className="inline-flex items-center gap-2 font-arabic text-[16px] px-8 py-3.5 rounded-full text-white"
        style={{ background: C.garnetDark, boxShadow: '0 10px 26px rgba(122,30,41,0.35)' }}
      >
                 أنشئ قائمتي · مجاناً ← 
      </Link>
    </div>
  </Reveal>
</section>

{/* ==================== STATS + TÉMOIGNAGES ==================== */}
<section dir="rtl" className="px-5 md:px-12 py-16 md:py-24" style={{ background: C.creamSoft }}>
  <div className="max-w-[1200px] mx-auto">
    <Reveal>
      <div className="grid grid-cols-3 gap-4 md:gap-10 pb-10 md:pb-12 mb-10 md:mb-12" style={{ borderBottom: '1px solid rgba(36,28,20,0.1)' }}>
        {[
          { to: 12400, suffix: '+', label: 'عائلة مغربية' },
          { to: 38900, suffix: '', label: 'كادو تحجز' },
          { to: 6, suffix: '+', label: 'نوع ديال المناسبات' },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-display font-bold text-[26px] md:text-[42px]" style={{ color: C.ink }}>
              <CountUp to={s.to} suffix={s.suffix} />
            </p>
            <p className="font-arabic text-[15px] md:text-[19px] mt-1" style={{ color: C.garnet }}>{s.label}</p>
          </div>
        ))}
      </div>
    </Reveal>

    <Reveal>
      <p className="font-arabic text-center text-[22px] md:text-[30px] mb-8 md:mb-10" style={{ color: C.ink }}>
        شنو كيقولو <span style={{ color: C.garnet }}>الناس اللي جربات</span>
      </p>
    </Reveal>

    <div className="grid md:grid-cols-3 gap-5">
      {TESTIMONIALS.map((t, i) => (
        <TestimonialCard key={t.name} t={t} i={i} />
      ))}
    </div>
  </div>
</section>

      {/* ===================== CTA FINAL (arabe, sombre) ===================== */}
      <section dir="rtl" className="relative px-5 md:px-12 py-20 md:py-28 my-16 md:my-24 mx-3 md:mx-8 overflow-hidden rounded-[32px] text-center">
        <div
          className="absolute inset-0"
          style={{ background: `radial-gradient(circle at 25% 30%, ${C.garnet} 0%, ${C.garnetDark} 55%, #1a0508 130%)` }}
        />
        <div className="relative z-10 max-w-[680px] mx-auto">
          <Reveal>
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-5" style={{ color: C.goldLight }}>
              جوج دقايق. بلا مجهود.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-arabic text-[30px] leading-[1.5] md:text-[46px] md:leading-[1.5] mb-8" style={{ color: '#FBF7ED' }}>
              القائمة كاملة ديالك، <span style={{ color: C.goldLight }}>غير جوج دقايق و تكون فيدك.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="font-arabic text-[15px] mb-9" style={{ color: 'rgba(251,247,237,0.75)' }}>
               بلا كارط بانكية · بلا تطبيق تحمّل
            </p>
          </Reveal>
          <Reveal delay={280}>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 font-arabic text-[16px] px-8 py-3.5 rounded-full"
                style={{ background: C.creamSoft, color: C.garnetDark, animation: 'pulseGlow 2.4s ease-in-out infinite' }}
              >
                ← أنشئ قائمتي · مجاناً
              </Link>
              <a
                href="#occasions"
                className="inline-flex items-center gap-2 font-arabic text-[16px] px-8 py-3.5 rounded-full"
                style={{ border: '1.5px solid rgba(251,247,237,0.35)', color: '#FBF7ED' }}
              >
              اختار المناسبة ديالك
                    </a>
            </div>
          </Reveal>
        </div>
      </section>
      
{/* ============================ FOOTER ============================ */}
<footer className="px-5 md:px-12 pt-16 pb-8" dir="rtl">
  <div className="max-w-[1200px] mx-auto">
    <div className="grid grid-cols-3 md:grid-cols-5 gap-6 md:gap-10 mb-12">
      <div className="col-span-3 md:col-span-2">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: C.garnet }}>
            <span style={{ color: '#fff', fontWeight: 800, fontSize: 13 }}>PG</span>
          </div>
          <span className="font-tajawal text-[15px]" style={{ color: C.ink }}>مناسبتي</span>
        </div>
        <p className="text-[13px] leading-relaxed max-w-[240px]" style={{ color: C.muted }}>
          قوائم هدايا مصممة خصيصًا للعائلات المغربية — بسيطة، أنيقة، وبلا تكرار.
        </p>
      </div>
      {[
        { title: 'المنتج', links: ['المناسبات', 'كيف يعمل'] },
        { title: 'الشركة', links: ['من نحن', 'تواصل معنا'] },
        { title: 'قانوني', links: ['الخصوصية', 'الشروط والأحكام'] },
      ].map((col) => (
        <div key={col.title}>
          <p className="text-[12px] md:text-[12.5px] font-semibold mb-3 md:mb-3.5" style={{ color: C.garnet }}>{col.title}</p>
          {col.links.map((l) => (
            <p key={l} className="mb-2 md:mb-2.5">
              <a href="#" className="text-[12px] md:text-[12.5px] transition-colors hover:opacity-70" style={{ color: C.muted }}>{l}</a>
            </p>
          ))}
        </div>
      ))}
    </div>
    <div
      className="flex flex-col md:flex-row gap-2 justify-between items-center pt-6"
      style={{ borderTop: `1px solid rgba(122,30,41,0.15)` }}
    >
      <p className="text-[12.5px] text-center md:text-right" style={{ color: C.muted }}>© 2026 مناسبتي. جميع الحقوق محفوظة.</p>
      <p className="font-arabic text-[13px]" style={{ color: C.garnet }}>صُنع بحب في المغرب 🇲🇦</p>
    </div>
  </div>
</footer>

{/* ===================== STICKY CTA (mobile / tablette uniquement) ===================== */}
<div
  dir="rtl"
  className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-[90] px-2"
  style={{ width: 'min(94%, 380px)' }}
>
  <Link
    href="/register"
    className="flex items-center justify-between gap-3 w-full px-5 py-3.5 rounded-full"
    style={{
      background: C.garnetDark,
      boxShadow: '0 12px 30px rgba(68,13,20,0.4)',
      border: '1px solid rgba(251,247,237,0.15)',
    }}
  >
    <span
      className="text-[12px] font-medium flex-shrink-0"
      style={{ color: 'rgba(251,247,237,0.7)' }}
    >
      مجاناً
    </span>
    <span className="flex items-center gap-2 font-tajawal text-[14px] font-semibold" style={{ color: '#FBF7ED' }}>
أنشئ قائمتك
      <svg width="16" height="16" fill="none" stroke="#FBF7ED" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l-7 7 7 7" />
      </svg>
    </span>
  </Link>
</div>

      {modalOpen && <EventCreateModal eventType={selectedEventType} onClose={closeModal} />}
    </div>
  )
}