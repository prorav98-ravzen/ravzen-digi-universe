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

function CommitmentDonut({ value, label }: { value: number; label: string }) {
  return (
    <div
      className="relative grid h-[54px] w-[54px] shrink-0 place-items-center rounded-full"
      style={{
        background: `conic-gradient(#F6B66F 0%, #D88A4E ${value}%, rgba(255,255,255,.10) ${value}% 100%)`,
      }}
      role="img"
      aria-label={`${label}: ${value}%`}
    >
      <span className="absolute inset-[5px] rounded-full border border-white/[.06] bg-[#101014]" />
      <span className="relative z-10 text-[12px] font-bold tabular-nums text-[#FFD39C]">
        {value}%
      </span>
    </div>
  )
}

export default function ServiceCommitments() {
  return (
    <section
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
        {commitments.map(({ label, value, icon: Icon, note }) => (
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
            <CommitmentDonut value={value} label={label} />
          </article>
        ))}
      </div>
    </section>
  )
}
