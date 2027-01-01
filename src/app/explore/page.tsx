import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: { absolute: 'Design Services & Resources | RAVZEN' },
  description: 'Explore RAVZEN Creative Studio design services, educational resources, technology insights and free Sinhala font resources in Sri Lanka.',
  alternates: { canonical: '/explore' },
}

const links = [
  { href: '/about-ravzen', name: 'About RAVZEN Graphic', description: 'Meet the designer behind the Bibile-based creative studio.' },
  { href: '/services/packaging-design', name: 'Packaging Design', description: 'Product labels, boxes and print-ready packaging artwork.' },
  { href: '/services/logo-design', name: 'Logo Design', description: 'Distinctive logos and brand identity visuals.' },
  { href: '/services/social-media-design', name: 'Social Media Design', description: 'Facebook, Instagram and promotional graphics.' },
  { href: '/knowledge-hub', name: 'RAVZEN Knowledge Hub', description: 'Explore education, design learning, AI, technology and free resources.' },
  { href: '/resources/free-sinhala-fonts', name: 'Free Sinhala Fonts', description: 'Explore Sinhala, English and Tamil font resources.' },
  { href: '/tech-insights', name: 'RAVZEN Tech Insights', description: 'Read articles about design, AI and technology.' },
]

export default function ExplorePage() {
  return (
    <main className="min-h-screen bg-[#03040a] px-5 py-16 text-white sm:px-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm text-orange-400 hover:underline">← RAVZEN Creative Studio</Link>
        <h1 className="mt-16 text-4xl font-semibold tracking-tight sm:text-5xl">Explore RAVZEN</h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-white/65">Creative design services, educational content and free resources for brands, businesses, students and designers in Sri Lanka.</p>
        <nav aria-label="Explore RAVZEN pages" className="mt-12 grid gap-3 sm:grid-cols-2">
          {links.map(link => (
            <Link key={link.href} href={link.href} className="group rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-colors hover:border-orange-400/70 hover:bg-white/[0.045] focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-400">
              <h2 className="text-lg font-medium group-hover:text-orange-400">{link.name} →</h2>
              <p className="mt-2 text-sm leading-6 text-white/55">{link.description}</p>
            </Link>
          ))}
        </nav>
        <section aria-labelledby="explore-studio" className="mt-14 space-y-5 text-white/70">
          <h2 id="explore-studio" className="text-2xl font-semibold text-white">RAVZEN Graphic — Creative Design in Sri Lanka</h2>
          <p className="leading-8">RAVZEN Graphic, also known as RAVZEN DiGi Universe, is a creative studio based in Bibile, Sri Lanka. This directory helps visitors find the studio&apos;s design services, portfolio, Knowledge Hub and educational resources in one place.</p>
          <p className="leading-8">For a new brand, explore logo design and visual identity. For products going to market, explore packaging and label artwork. Students and curious minds can visit the Knowledge Hub for educational links, design learning, technology insights and digital resources.</p>
          <h3 className="text-lg font-semibold text-white">How to get started</h3>
          <p className="leading-8">Choose the service or resource that matches your needs, review the relevant information, and contact RAVZEN if you have a design project to discuss.</p>
        </section>
        <p className="mt-12 text-sm text-white/60">Ready to discuss a design project? <Link href="/#contact" className="font-semibold text-orange-400 hover:underline">Get in touch with RAVZEN</Link>.</p>
      </div>
    </main>
  )
}
