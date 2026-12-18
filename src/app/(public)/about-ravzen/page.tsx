import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_CONFIG } from '@/config/site'

export const metadata: Metadata = {
  title: { absolute: 'About RAVZEN Graphic | Design Journey Since 2016, Website Launched 2026' },
  description: 'Discover the story of RAVZEN Graphic: a graphic design journey that began in 2016 and an official website launched in November 2026.',
  alternates: { canonical: '/about-ravzen' },
  openGraph: { title: 'About RAVZEN Graphic — Design Journey Since 2016', description: 'The creative career began in 2016. The RAVZEN Graphic website was newly launched in November 2026.', url: '/about-ravzen' },
}
const identity = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': `${SITE_CONFIG.url}/about-ravzen#about`,
  url: `${SITE_CONFIG.url}/about-ravzen`,
  name: 'About RAVZEN Graphic',
  mainEntity: { '@type': 'Organization', '@id': `${SITE_CONFIG.url}/#organization`, name: 'RAVZEN Graphic', alternateName: ['RAVZEN', 'RAVZEN DiGi Universe', 'RAVZEN Graphic Design'], url: SITE_CONFIG.url },
}
const milestones = [
  { date: '2016', title: 'The graphic design journey begins', detail: 'The professional journey in graphic design began, building practical skills in visual communication and creative production.' },
  { date: '2018', title: 'Creative competition recognition', detail: 'Earned a top-three placement in a creative photo-manipulation competition, marking an early milestone in the design journey.' },
  { date: '2018–2021', title: 'Design and print-production experience', detail: 'Worked as a Graphic Designer and Machine Operator at Galgedara Marketing (Pvt) Ltd, gaining hands-on experience with artwork and production.' },
  { date: '2024–Present', title: 'Senior digital and visual graphic design', detail: 'Continues professional work as a Senior Digital & Visual Graphic Designer at Leaves Stationery Company, a business division of Galgedara Marketing (Pvt) Ltd.' },
  { date: 'November 2026', title: 'RAVZEN website officially launched', detail: 'The RAVZEN Graphic website was created and launched as a new online home for the studio’s portfolio, services and project inquiries.' },
]
export default function AboutRavzenPage() {
  return <main className="min-h-screen bg-[#090910] px-5 py-20 text-white sm:py-28">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(identity).replace(/</g, '\\u003c') }} />
    <div className="mx-auto max-w-3xl">
      <Link href="/" className="text-sm text-orange-300 hover:underline">← RAVZEN Graphic homepage</Link>
      <p className="mt-12 text-sm font-semibold uppercase tracking-[.2em] text-orange-300">Independent creative studio · Bibile, Sri Lanka</p>
      <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">About RAVZEN Graphic</h1>
      <p className="mt-8 text-lg leading-9 text-white/80">RAVZEN Graphic is an independent graphic design studio in Bibile, Sri Lanka. The studio also uses the name RAVZEN DiGi Universe. These names refer to the same creative portfolio and design services presented on this website.</p>

      <section aria-labelledby="timeline-heading" className="mt-14">
        <div className="rounded-3xl border border-[#D88A4E]/25 bg-gradient-to-br from-[#D88A4E]/10 via-white/[.025] to-transparent p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-[#E9A46B]">Two dates · Two different milestones</p>
          <h2 id="timeline-heading" className="mt-3 text-2xl font-bold sm:text-3xl">Our journey, clearly told</h2>
          <p className="mt-4 leading-7 text-white/70">2016 marks the beginning of the graphic design career — not the age of this website. The RAVZEN Graphic website is a new digital platform, officially launched in November 2026.</p>
          <div className="mt-8 space-y-0">
            {milestones.map((item, index) => <div key={item.date} className="relative grid grid-cols-[112px_minmax(0,1fr)] gap-4 pb-8 last:pb-0 sm:grid-cols-[140px_minmax(0,1fr)]">
              <div className="relative">
                <span className="inline-flex rounded-full border border-[#E9A46B]/30 bg-[#D88A4E]/10 px-3 py-1.5 text-[11px] font-bold tracking-wide text-[#F3C6A0]">{item.date}</span>
                {index !== milestones.length - 1 && <span aria-hidden="true" className="absolute left-[19px] top-9 h-[calc(100%-1.5rem)] w-px bg-gradient-to-b from-[#D88A4E]/60 to-white/10" />}
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-white sm:text-lg">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-white/65">{item.detail}</p>
              </div>
            </div>)}
          </div>
          <div className="mt-8 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <p className="text-[10px] font-bold uppercase tracking-[.18em] text-white/45">Professional experience</p>
              <p className="mt-2 text-xl font-semibold text-[#E9A46B]">Since 2016</p>
              <p className="mt-1 text-xs text-white/55">Graphic design career</p>
            </div>
            <div className="rounded-2xl border border-[#D88A4E]/25 bg-[#D88A4E]/[.07] p-4">
              <p className="text-[10px] font-bold uppercase tracking-[.18em] text-white/45">Website launch</p>
              <p className="mt-2 text-xl font-semibold text-[#E9A46B]">November 2026</p>
              <p className="mt-1 text-xs text-white/55">Official RAVZEN website</p>
            </div>
          </div>
        </div>
      </section>

      <h2 className="mt-14 text-2xl font-bold">The designer behind RAVZEN</h2>
      <p className="mt-5 leading-8 text-white/75">Ravindu Zekara Hemantha is the graphic designer behind RAVZEN Graphic. His creative career began in 2016, with experience in branding, product packaging, stationery and print-ready artwork. His work combines visual design with practical knowledge of print production.</p>
      <p className="mt-5 leading-8 text-white/75">He worked as a Graphic Designer and Machine Operator at Galgedara Marketing (Pvt) Ltd from 2018 to 2021, and has worked as a Senior Digital &amp; Visual Graphic Designer at Leaves Stationery Company, a business division of Galgedara Marketing (Pvt) Ltd, since 2024.</p>
      <h2 className="mt-12 text-2xl font-bold">What RAVZEN Graphic does</h2>
      <p className="mt-5 leading-8 text-white/75">The studio creates visual communication for businesses, products and promotional campaigns. Work includes logo design, brand identity, packaging and product labels, social media artwork, print-ready marketing materials and other graphic design projects. Browse the portfolio to see actual artwork and the range of styles.</p>
      <h2 className="mt-12 text-2xl font-bold">Design services in Sri Lanka</h2>
      <p className="mt-5 leading-8 text-white/75">Based in Bibile, RAVZEN Graphic works on design briefs for businesses and individuals in Sri Lanka. A useful project inquiry includes the intended audience, brand name, required sizes, language, reference materials, deadline and printing or digital publishing requirements.</p>
      <nav aria-label="Explore RAVZEN services" className="mt-8 flex flex-wrap gap-3 text-sm">
        <Link className="rounded-full border border-white/25 px-5 py-3 hover:border-orange-300" href="/services/logo-design">Logo design</Link>
        <Link className="rounded-full border border-white/25 px-5 py-3 hover:border-orange-300" href="/services/packaging-design">Packaging design</Link>
        <Link className="rounded-full border border-white/25 px-5 py-3 hover:border-orange-300" href="/services/social-media-design">Social media design</Link>
        <Link className="rounded-full border border-white/25 px-5 py-3 hover:border-orange-300" href="/#work">Explore the portfolio</Link>
      </nav>
      <h2 className="mt-12 text-2xl font-bold">Find the official RAVZEN Graphic website</h2>
      <p className="mt-5 leading-8 text-white/75">The official portfolio is <a href={SITE_CONFIG.url} className="text-orange-300 underline">ravzen.vercel.app</a>. It was launched in November 2026. For new projects, use the contact options on the homepage. You can also follow the studio&apos;s <a className="text-orange-300 underline" href="https://www.instagram.com/ravzen_graphic/" target="_blank" rel="noopener noreferrer">Instagram profile</a> for design updates.</p>
    </div>
  </main>
}
