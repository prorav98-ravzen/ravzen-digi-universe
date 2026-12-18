import SessionHeartbeatMount from '@/components/analytics/SessionHeartbeatMount'
import ChristmasEffects from '@/components/seasonal/ChristmasEffects'

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SessionHeartbeatMount />
      <ChristmasEffects />
      {children}
    </>
  )
}
