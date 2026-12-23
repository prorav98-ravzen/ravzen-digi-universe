'use client'

import { useEffect, useId, useRef, useState } from 'react'
import {
  Archive,
  Clock3,
  HeartHandshake,
  MessageCircle,
  RefreshCw,
  Shield,
  ShieldCheck,
  UsersRound,
  type LucideIcon,
} from 'lucide-react'

const commitments: {
  label: string
  value: number
  icon: LucideIcon
  note?: string
}[] = [
  { label: 'Message Response Rate', value: 95, icon: MessageCircle },
  { label: 'Understanding Client Needs', value: 98, icon: UsersRound },
  { label: 'On-Time Delivery', value: 100, icon: Clock3 },
  { label: 'Money-Back Guarantee', value: 100, icon: ShieldCheck },
  { label: 'Real-Time Protection', value: 100, icon: Shield },
  { label: 'Lifetime Artwork Storage', value: 100, icon: Archive },
  { label: 'Unlimited Revisions', value: 100, icon: RefreshCw },
  {
    label: 'Free Artwork for Charities & Non-Profit Organizations',
    value: 100,
    icon: HeartHandshake,
    note: 'Conditions Apply',
  },
]

function CommitmentDonut({
  value,
  label,
  index,
  started,
}: {
  value: number
  label: string
  index: number
  started: boolean
}) {
  const gradientId = useId()
  const radius = 15
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - value / 100)

  return (
    <span
      className="relative grid h-9 w-9 shrink-0 place-items-center"
      role="img"
      aria-label={`${label}: ${value}%`}
    >
      <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF6A2A" />
            <stop offset="32%" stopColor="#F5A623" />
            <stop offset="58%" stopColor="#FFE45C" />
            <stop offset="82%" stopColor="#FFB02E" />
            <stop offset="100%" stopColor="#F04438" />
            <animateTransform attributeName="gradientTransform" type="rotate" from="0 0.5 0.5" to="360 0.5 0.5" dur="5s" repeatCount="indefinite" />
          </linearGradient>
        </defs>
        <circle cx="18" cy="18" r={radius} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="3" />
        <circle
          cx="18" cy="18" r={radius} fill="none" stroke={`url(#${gradientId})`}
          strokeWidth="3" strokeLinecap="round" strokeDasharray={circumference}
          strokeDashoffset={started ? offset : circumference}
          style={{ transition: `stroke-dashoffset 1.4s cubic-bezier(.22,1,.36,1) ${index * 100}ms`, filter: 'drop-shadow(0 0 2px rgba(245,166,35,.35))' }}
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-[9px] font-bold tabular-nums text-[#FFD39C]">{value}%</span>
    </span>
  )
}

export default function ServiceCommitments() {
  const sectionRef = useRef<HTMLElement>(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (typeof IntersectionObserver === 'undefined') {
      setStarted(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      data-studio-reveal
      aria-labelledby="service-commitments-title"
      className="mx-auto max-w-7xl overflow-hidden px-5 pb-10 pt-1 md:px-10"
    >
      <div className="mb-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center sm:justify-between sm:text-left">
        <h2 id="service-commitments-title" className="text-xs font-bold uppercase tracking-[.2em] text-[#E9A46B] sm:text-sm">
          Trust &amp; Service Excellence
        </h2>
        <p className="text-[11px] text-white/40">A commitment you can count on · ඔබට විශ්වාස කළ හැකි සේවාවක්</p>
      </div>

      <div className="trust-marquee relative -mx-5 overflow-hidden py-2 md:-mx-10" aria-label="RAVZEN service commitments">
        <div className="trust-marquee__track flex w-max items-center gap-3 px-3">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center gap-3" aria-hidden={copy === 1}>
              {commitments.map(({ label, value, icon: Icon, note }, index) => (
                <article
                  key={label}
                  className="flex min-h-[62px] max-w-[310px] shrink-0 items-center gap-2.5 rounded-2xl border border-[#D88A4E]/20 bg-white/[.035] px-3 py-2 shadow-[0_8px_24px_rgba(0,0,0,.12)] transition-colors hover:border-[#E9A46B]/45 hover:bg-white/[.055]"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-[#E9A46B]/20 bg-[#D88A4E]/10 text-[#E9A46B]">
                    <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[11px] font-semibold leading-[1.35] text-white/90">{label}</h3>
                    {note && <p className="mt-0.5 text-[9px] font-medium uppercase tracking-[.08em] text-[#E9A46B]">{note}</p>}
                  </div>
                  <CommitmentDonut value={value} label={label} index={index} started={started} />
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .trust-marquee__track {
          animation: trust-marquee-scroll 58s linear infinite;
          will-change: transform;
        }
        .trust-marquee:hover .trust-marquee__track,
        .trust-marquee:focus-within .trust-marquee__track {
          animation-play-state: paused;
        }
        @keyframes trust-marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .trust-marquee__track { animation: none; }
        }
      `}</style>
    </section>
  )
}
