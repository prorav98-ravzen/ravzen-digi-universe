import SessionHeartbeatMount from '@/components/analytics/SessionHeartbeatMount'
import ChristmasEffects from '@/components/seasonal/ChristmasEffects'
import AdSlot from '@/components/ads/AdSlot'

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SessionHeartbeatMount />
      <ChristmasEffects />
      <AdSlot zone="universe" position="top" className="mx-auto max-w-7xl px-5 pt-4 md:px-10" />
      {children}
      <AdSlot zone="universe" position="bottom" className="mx-auto max-w-7xl px-5 pb-6 md:px-10" />
    </>
  )
}
