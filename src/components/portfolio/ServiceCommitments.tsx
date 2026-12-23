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
  { label: 'Message Response Rate', value: 98, icon: MessageCircle },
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
  const radius = 22
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - value / 100)

  return (
    <div
      className="relative grid h-[54px] w-[54px] shrink-0 place-items-center"
      role="img"
      aria-label={`${label}: ${value}%`}
    >
      <svg
        viewBox="0 0 54 54"
        className="h-full w-full -rotate-90 overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF6A2A" />
            <stop offset="32%" stopColor="#F5A623" />
            <stop offset="58%" stopColor="#FFE45C" />
            <stop offset="82%" stopColor="#FFB02E" />
            <stop offset="100%" stopColor="#F04438" />
            <animateTransform
              attributeName="gradientTransform"
              type="rotate"
              from="0 0.5 0.5"
              to="360 0.5 0.5"
              dur="5s"
              repeatCount="indefinite"
            />
          </linearGradient>
        </defs>
        <circle
          cx="27"
          cy="27"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,.10)"
          strokeWidth="4.5"
        />
        <circle
          cx="27"
          cy="27"
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={started ? offset : circumference}
          style={{
            transition: `stroke-dashoffset 1.65s cubic-bezier(.22,1,.36,1) ${index * 190}ms`,
            filter: 'drop-shadow(0 0 3px rgba(245,166,35,.38))',
          }}
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-[12px] font-bold tabular-nums text-[#FFD39C]">
        {value}%
      </span>
    </div>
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
      { threshold: 0.18 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      data-studio-reveal
      aria-labelledby="service-commitments-title"
      className="mx-auto max-w-7xl px-5 pb-20 pt-2 md:px-10"
    >
      <div className="mb-7 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[.28em] text-[#E9A46B]">
          Trust &amp; Service Excellence
        </p>
        <h2
          id="service-commitments-title"
          className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
        >
          A Commitment You Can Count On
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-white/55">
          Professional service, clear communication and lasting support — every step of the way.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {commitments.map(({ label, value, icon: Icon, note }, index) => (
          <article
            key={label}
            className="group flex min-h-[104px] items-center gap-3 rounded-2xl border border-[#D88A4E]/20 bg-white/[.035] px-4 py-4 shadow-[0_12px_35px_rgba(0,0,0,.12)] transition duration-300 hover:-translate-y-0.5 hover:border-[#E9A46B]/50 hover:bg-white/[.055]"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#E9A46B]/20 bg-[#D88A4E]/10 text-[#E9A46B]">
              <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-[12px] font-semibold leading-[1.45] text-white/90 sm:text-[13px]">
                {label}
              </h3>
              {note && (
                <p className="mt-1 text-[10px] font-medium uppercase tracking-[.09em] text-[#E9A46B]">
                  {note}
                </p>
              )}
            </div>
            <CommitmentDonut
              value={value}
              label={label}
              index={index}
              started={started}
            />
          </article>
        ))}
      </div>
    </section>
  )
}
