'use client'

import { useEffect, useRef, useState } from 'react'

const sections = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'resources', label: 'Resources' },
  { id: 'stories', label: 'Stories', href: '/stories' },
  { id: 'tech-insights', label: 'Tech Insights' },
  { id: 'knowledge-hub', label: 'Knowledge Hub', href: '/knowledge-hub' },
  { id: 'faq', label: 'FAQ' },
  { id: 'inquiry', label: 'Contact' },
]

export default function SwipeSectionNav() {
  const [active, setActive] = useState('')
  const refs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const scroller = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const update = () => {
      const threshold = 190
      let current = ''
      for (const section of sections) {
        if (section.href) continue
        const node = document.getElementById(section.id)
        if (node && node.getBoundingClientRect().top <= threshold) current = section.id
      }
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!active) return
    const node = refs.current[active]
    const container = scroller.current
    if (node && container && container.scrollWidth > container.clientWidth) {
      container.scrollTo({ left: node.offsetLeft - container.offsetLeft - (container.clientWidth - node.clientWidth) / 2, behavior: 'smooth' })
    }
  }, [active])

  return (
    <div className="min-w-0 w-full border-t border-white/10 md:w-auto md:border-t-0">
      <nav ref={scroller} aria-label="Website sections — swipe sideways to explore" className="flex w-full snap-x snap-mandatory items-center gap-2 overflow-x-auto overscroll-x-contain px-1 py-3 text-[11px] font-semibold uppercase tracking-wider [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-1 md:overflow-x-auto md:py-0 md:text-xs">
        {sections.map(section => (
          <a key={section.id} ref={node => { refs.current[section.id] = node }} href={section.href ?? `#${section.id}`}
            aria-current={active === section.id ? 'location' : undefined}
            onClick={() => setActive(section.href ? '' : section.id)}
            className={`shrink-0 snap-center whitespace-nowrap rounded-full px-4 py-2.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E9A46B] md:px-3 ${active === section.id ? 'bg-[#D88A4E] text-[#090910]' : 'text-white/65 hover:bg-white/10 hover:text-white'}`}>
            {section.label}
          </a>
        ))}
      </nav>
    </div>
  )
}
