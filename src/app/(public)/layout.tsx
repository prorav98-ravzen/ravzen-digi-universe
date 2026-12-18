import SessionHeartbeatMount from '@/components/analytics/SessionHeartbeatMount'
import ChristmasEffects from '@/components/seasonal/ChristmasEffects'
import FloatingSoftwareIcons from '@/components/portfolio/FloatingSoftwareIcons'

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SessionHeartbeatMount />
      <ChristmasEffects />
      <FloatingSoftwareIcons />
      {children}
    </>
  )
}
