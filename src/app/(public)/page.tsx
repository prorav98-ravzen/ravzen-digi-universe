import { Suspense } from 'react'
import { Cormorant_Garamond } from 'next/font/google'
import InsightsSection from '@/components/insights/InsightsSection'
import DigitalResources from '@/components/resources/DigitalResources'
import { parseCatalog, RESOURCE_KEY } from '@/lib/resources/catalog'
import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { SITE_CONFIG } from '@/config/site'
import Image from 'next/image'
import PortfolioExplorer from '@/components/portfolio/PortfolioExplorer'
import VisitorCounters from '@/components/analytics/VisitorCounters'
import AnimatedStudioStat from '@/components/analytics/AnimatedStudioStat'
import ProjectInquiry from '@/components/portfolio/ProjectInquiry'
import StudioFAQ from '@/components/portfolio/StudioFAQ'
import ClientStories, { type ClientStory } from '@/components/portfolio/ClientStories'
import CredentialsSection from '@/components/portfolio/CredentialsSection'
import StudioMotion from '@/components/portfolio/StudioMotion'
import TypewriterHero from '@/components/portfolio/TypewriterHero'
import StudioFooter from '@/components/portfolio/StudioFooter'
import SwipeSectionNav from '@/components/navigation/SwipeSectionNav'

const heroFont = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: { absolute: 'RAVZEN Graphic | Graphic Design Studio in Sri Lanka' },
  description: 'RAVZEN Graphic is a creative design studio in Bibile, Sri Lanka. Explore logo design, branding, packaging, labels and social media artwork.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'RAVZEN Graphic — Graphic Design Studio in Sri Lanka',
    description: 'RAVZEN Graphic, also known as RAVZEN DiGi Universe, offers professional logo design, branding, packaging, labels and social media graphics in Sri Lanka.',
    url: SITE_CONFIG.url,
  },
}

type Project = {
  id: string; title: string; slug: string; short_description: string | null;
  cover_image_url: string | null; gallery_urls: string[] | null;
  price: number | null; currency: string | null;
  category: { name: string } | null
}

export default async function HomePage() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('design_projects')
    .select('id,title,slug,short_description,cover_image_url,gallery_urls,price,currency,category:categories(name)')
    .eq('status', 'published')
    .order('created_at', { ascending: false })
    .order('id', { ascending: true })
  const projects = error ? [] : (data ?? []) as unknown as Project[]
  const { data: feed } = await supabase.rpc('review_public_feed')
  const approvedReviews = (feed ?? []) as { id: string; artwork_id: string; reviewer_name: string; rating: number; body: string; admin_reply: string | null; verified_client: boolean; created_at: string }[]
  const ratings = approvedReviews.map(row => Number(row.rating)).filter(rating => Number.isFinite(rating) && rating >= 1 && rating <= 5)
  const averageRating = ratings.length ? ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length : null
  const ratingLabel = averageRating === null ? null : averageRating < 1.5 ? 'Poor' : averageRating < 2.5 ? 'Normal' : averageRating < 3.5 ? 'Good' : averageRating < 4.5 ? 'Best' : 'Great'
  const approvedStories = approvedReviews.slice(0, 18)
  const projectById = new Map(projects.map(project => [project.id, project]))
  const clientStories: (ClientStory & {artworkId:string})[] = (approvedStories ?? [])
    .filter(review => typeof review.body === 'string' && review.body.trim().length > 0)
    .map(review => {
      const related = projectById.get(review.artwork_id)
      return {
        id: review.id, artworkId: review.artwork_id, name: review.reviewer_name || 'Client',
        quote: review.body, rating: Number(review.rating) || 5,
        verified: review.verified_client === true,
        projectTitle: related?.title ?? null, projectSlug: related?.slug ?? null,
        adminReply: review.admin_reply ?? null, date: review.created_at ?? null,
      }
    })

  const { data: settingRows } = await supabase.from('site_settings').select('key,value').in('key', [RESOURCE_KEY,'studio_hero_title','studio_hero_description','studio_accent_color','studio_background_color','studio_font_scale','email_primary','whatsapp_primary','social_instagram','social_facebook','studio_completed_projects','studio_experience_years','studio_client_count','studio_upcoming_projects','studio_upcoming_features', ...[1, 2, 3].flatMap(i => [`studio_review_${i}_name`, `studio_review_${i}_quote`, `studio_review_${i}_rating`])])
  const settings = Object.fromEntries((settingRows ?? []).map(row => [row.key, row.value]))
  const hex = (value: string | undefined, fallback: string) => value && /^#[0-9a-fA-F]{6}$/.test(value) ? value : fallback
  const accent = hex(settings.studio_accent_color, '#D88A4E')
  const background = hex(settings.studio_background_color, '#090910')
  const fontScale = Math.max(80, Math.min(125, Number(settings.studio_font_scale) || 100))
  const stats = [
    { label: 'Projects completed', value: settings.studio_completed_projects ?? '800+' },
    { label: 'Years of experience', value: settings.studio_experience_years ?? '9+' },
    { label: 'Satisfied clients', value: settings.studio_client_count ?? '100+' },
  ].filter(stat => stat.value.trim())
  const upcoming = [
    { title: 'Upcoming projects', value: settings.studio_upcoming_projects },
    { title: 'Coming to the studio', value: settings.studio_upcoming_features },
  ].map(group => ({ ...group, items: (group.value ?? '').split('\\n').map((item: string) => item.trim()).filter(Boolean) })).filter(group => group.items.length)
  const websiteIdentity = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.url}/#website`,
    url: `${SITE_CONFIG.url}/`,
    name: 'RAVZEN Graphic',
    alternateName: ['RAVZEN', 'RAVZEN DiGi Universe', 'RAVZEN Graphic Design', 'ravzen.vercel.app'],
    description: SITE_CONFIG.description,
    inLanguage: 'en',
    publisher: { '@id': `${SITE_CONFIG.url}/#organization` },
  }
  return (
    <main className="studio-home relative isolate min-h-screen text-white selection:bg-[#D88A4E]/35" style={{ backgroundColor: background, ["--studio-font-scale" as string]: fontScale / 100, ["--studio-accent" as string]: accent }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteIdentity).replace(/</g, '\\u003c') }} />
      <StudioMotion />
      <div className="studio-aurora" aria-hidden="true" />
      <header className="studio-site-header fixed inset-x-0 top-0 z-[80] border-b border-white/10 bg-[#090910]/95 shadow-lg shadow-black/20 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-5 gap-y-2 px-5 py-3 md:flex-nowrap md:px-10 md:py-5">
          <a href="#home" className="inline-flex shrink-0 items-center" aria-label="RAVZEN — Home"><Image src="/images/ravzen-full-logo.svg" alt="RAVZEN — Imagine. Create. Evolve." width={190} height={46} className="h-auto w-[125px] shrink-0 object-contain sm:w-[165px]" unoptimized priority /></a>
          <SwipeSectionNav />
        </div>
      </header>
      <div aria-hidden="true" className="h-[113px] md:h-[82px]" />

      <section id="home" data-studio-reveal className="relative mx-auto max-w-7xl overflow-hidden px-5 pb-24 pt-24 text-center md:px-10 md:pb-36 md:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center opacity-55 max-md:opacity-30">
          <Image src="/images/sri-lanka-bibile-map-20261212.svg" alt="" width={900} height={900} priority unoptimized className="h-auto w-[78%] max-w-[560px] -translate-y-[2cm] object-contain max-md:w-[82%]" />
        </div>
        <div className="pointer-events-none absolute right-[-10%] top-10 h-80 w-80 rounded-full bg-[#B76E3B]/10 blur-3xl" aria-hidden="true" />
        <p className="mb-7 text-xs font-bold uppercase tracking-[.35em] text-[#E9A46B]">Independent creative studio · Sri Lanka</p>
        <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:items-center sm:gap-8">
          <div className="studio-software-orbit" role="group" aria-label="RAVZEN logo surrounded by creative software icons">
            <div className="studio-software-orbit__track" aria-hidden="true">
              <span className="studio-software-orbit__item" style={{ "--orbit-angle": "0deg" } as React.CSSProperties}><span className="studio-software-orbit__glyph"><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="1" y="1" width="38" height="38" rx="9" fill="#001E36" stroke="#31A8FF" strokeWidth="1.4"/><text x="20" y="26" textAnchor="middle" fontSize="18" fontWeight="700" fill="#31A8FF">Ps</text></svg></span></span>
              <span className="studio-software-orbit__item" style={{ "--orbit-angle": "72deg" } as React.CSSProperties}><span className="studio-software-orbit__glyph"><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="1" y="1" width="38" height="38" rx="9" fill="#330000" stroke="#FF9A00" strokeWidth="1.4"/><text x="20" y="26" textAnchor="middle" fontSize="18" fontWeight="700" fill="#FF9A00">Ai</text></svg></span></span>
              <span className="studio-software-orbit__item" style={{ "--orbit-angle": "144deg" } as React.CSSProperties}><span className="studio-software-orbit__glyph"><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="1" y="1" width="38" height="38" rx="9" fill="#49021F" stroke="#FF3366" strokeWidth="1.4"/><text x="20" y="26" textAnchor="middle" fontSize="18" fontWeight="700" fill="#FF5A83">Id</text></svg></span></span>
              <span className="studio-software-orbit__item" style={{ "--orbit-angle": "216deg" } as React.CSSProperties}><span className="studio-software-orbit__glyph"><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="1" y="1" width="38" height="38" rx="9" fill="#211D32" stroke="#A994FF" strokeWidth="1.4"/><path d="M7 20c4-9 9-9 13 0s9 9 13 0M7 20c4 9 9 9 13 0s9-9 13 0" fill="none" stroke="#B8A5FF" strokeWidth="2.8" strokeLinecap="round"/></svg></span></span>
              <span className="studio-software-orbit__item" style={{ "--orbit-angle": "288deg" } as React.CSSProperties}><span className="studio-software-orbit__glyph"><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="1" y="1" width="38" height="38" rx="9" fill="#10251D" stroke="#6ED6A0" strokeWidth="1.4"/><text x="20" y="25" textAnchor="middle" fontSize="15" fontWeight="800" fill="#8CE8B4">SM</text></svg></span></span>
            </div>
            <Image src="/images/ravzen-header-emblem.svg" alt="RAVZEN logo" width={140} height={115} className="studio-hero-rotating-logo relative z-10 h-auto w-20 shrink-0 object-contain sm:w-28 lg:w-36" unoptimized priority />
          </div>
          <div className={`${heroFont.className} max-w-5xl text-5xl font-normal leading-[1.12] tracking-[-.025em] text-white md:text-7xl lg:text-8xl`}>
          <TypewriterHero />
        </div>
        </div>
        <h1 className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-2 text-center"><span className="text-xs font-bold uppercase tracking-[.3em] text-[#E9A46B] sm:text-sm">RAVZEN GRAPHIC</span><span className="text-[11px] font-medium tracking-[.08em] text-white/55 sm:text-xs">Independent Creative Studio · Bibile, Sri Lanka</span><span className="sr-only">Graphic Design Studio in Bibile, Sri Lanka</span></h1>
        <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
          {settings.studio_hero_description ?? "Trusted, premium graphic design services with unique creative concepts in Sri Lanka. Proudly based in Bibile, Sri Lanka."}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href="#work" className="rounded-full bg-white px-7 py-3 text-sm font-bold text-black hover:bg-[#F6E9DC]">Explore the work ↗</a>
          <a href="/about-ravzen" className="rounded-full border border-white/25 px-7 py-3 text-sm font-bold hover:border-[#D88A4E]">About RAVZEN Graphic ↗</a>
          <a href="#inquiry" className="rounded-full border border-white/25 px-7 py-3 text-sm font-bold hover:border-[#D88A4E]">Start a project</a>
        </div>
      </section>

      {stats.length > 0 && <section data-studio-reveal aria-label="Studio experience" className="mx-auto grid max-w-7xl gap-8 px-5 pb-20 text-center sm:grid-cols-3 md:px-10">
        {stats.map(stat => <div key={stat.label} className="border-b border-[#D88A4E]/40 px-4 pb-5 sm:border-b-0 sm:border-l-0 sm:pb-0">
          <p className={"font-semibold leading-none tracking-[-.035em] tabular-nums text-[#E9A46B] text-4xl md:text-5xl"}><AnimatedStudioStat value={stat.value} /></p>
          <p className="mt-3 text-sm text-white/60">{stat.label}</p>
        </div>)}
      </section>}

      <VisitorCounters numberFontClassName="ravzen-stat-number" />
      <section data-studio-reveal aria-label="Overall client rating and star distribution" className="mx-auto max-w-7xl px-5 pb-12 md:px-10">
        <div className="overflow-hidden rounded-3xl border border-[#D88A4E]/20 bg-[#0D0D10] px-6 py-8 shadow-[0_18px_55px_rgba(0,0,0,.22)] sm:px-9 sm:py-10">
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(280px,1.35fr)] md:items-center md:gap-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.25em] text-[#E9A46B]">Overall client rating</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                <p className="text-6xl font-black leading-none tracking-[-.06em] tabular-nums text-white sm:text-7xl">{averageRating !== null ? averageRating.toFixed(1) : '—'}</p>
                <div className="pt-1">
                  <div className="flex gap-1" role="img" aria-label={averageRating !== null ? `${averageRating.toFixed(1)} out of 5 stars` : 'No ratings yet'}>
                    {[1, 2, 3, 4, 5].map(star => <span key={star} className="relative inline-block text-2xl leading-none text-white/20 sm:text-[27px]" aria-hidden="true">★<span className="absolute inset-0 overflow-hidden text-[#F6A43B]" style={{ width: averageRating === null ? '0%' : `${Math.max(0, Math.min(1, averageRating - star + 1)) * 100}%` }}>★</span></span>)}
                  </div>
                  {ratingLabel && <p className="mt-2 text-sm font-semibold tracking-wide text-[#F6A43B]" aria-label={`Rating quality: ${ratingLabel}`}>{ratingLabel}</p>}
                  <p className="mt-1 text-sm text-white/55">{ratings.length ? `Based on ${ratings.length} approved ${ratings.length === 1 ? 'review' : 'reviews'}` : 'No approved reviews yet'}</p>
                </div>
              </div>
            </div>
            <div className="space-y-4" aria-label="Rating breakdown">
              {[5, 4, 3, 2, 1].map(star => {
                const count = ratings.filter(rating => rating === star).length
                const percentage = ratings.length ? (count / ratings.length) * 100 : 0
                return (
                  <div key={star} className="grid grid-cols-[42px_minmax(0,1fr)_28px] items-center gap-3">
                    <span className="text-sm font-medium tabular-nums text-white/65">{star}★</span>
                    <div className="h-[9px] overflow-hidden rounded-full bg-white/[.075]" role="progressbar" aria-label={`${star} star reviews`} aria-valuemin={0} aria-valuemax={ratings.length} aria-valuenow={count}>
                      <div className="h-full rounded-full bg-[#F6A43B] transition-[width] duration-500" style={{ width: `${percentage}%` }} />
                    </div>
                    <span className="text-right text-sm tabular-nums text-white/65">{count}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <ClientStories stories={clientStories} />

      <section aria-label="Review RAVZEN Graphic on Google" data-studio-reveal className="mx-auto max-w-7xl px-5 pb-16 md:px-10">
        <div className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#D88A4E]/25 bg-white/[.035] px-6 py-7 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#E9A46B]">Your feedback matters</p>
            <h2 className="mt-2 text-xl font-bold text-white">Enjoyed working with RAVZEN Graphic?</h2>
            <p className="mt-2 text-sm text-white/65">Share your experience with us on Google.</p>
          </div>
          <a href="https://g.page/r/CXSuUou289ibEBI/review" target="_blank" rel="noopener noreferrer" aria-label="Write a review for RAVZEN Graphic on Google (opens in a new tab)" className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#D88A4E] px-6 py-3 text-sm font-bold text-[#090910] transition hover:bg-[#E9A46B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A46B]">Review us on Google ↗</a>
        </div>
      </section>

      <section id="work" data-studio-reveal className="mx-auto max-w-7xl px-5 py-24 md:px-10">
        <p className="text-xs font-bold uppercase tracking-[.3em] text-[#E9A46B]">Selected work</p>
        <div className="mb-10 mt-4 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl font-black md:text-5xl">The portfolio<span className="text-[#E9A46B]">.</span></h2>
          <p className="text-sm text-white/75">{projects.length} published projects</p>
        </div>
        {projects.length ? <PortfolioExplorer projects={projects} stories={clientStories} whatsapp={settings.whatsapp_primary || SITE_CONFIG.whatsapp || ''} /> : <p className="rounded-2xl border border-white/10 p-10 text-white/60">Portfolio projects will appear here once published.</p>}
      </section>

      <section id="services" data-studio-reveal className="border-y border-white/10 bg-white/[.025]">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-10 md:grid-cols-3 md:px-10">
          {[
            { name: 'Brand Identity & Logos', href: '/services/logo-design' },
            { name: 'Packaging & Product Labels', href: '/services/packaging-design' },
            { name: 'Social & Marketing Design', href: '/services/social-media-design' },
          ].map(({ name, href }, i) => (
            <a key={href} href={href} className="group border-l border-[#D88A4E]/40 pl-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E9A46B]">
              <span className="text-xs text-[#E9A46B]">0{i + 1}</span>
              <h2 className="mt-2 text-lg font-semibold group-hover:text-[#E9A46B]">{name} <span aria-hidden="true">↗</span></h2>
            </a>
          ))}
        </div>
      </section>

      <nav aria-label="Explore design services and resources" className="mx-auto max-w-7xl px-5 pb-12 md:px-10">
        <a href="/explore" className="inline-flex items-center gap-2 rounded-full border border-[#D88A4E]/40 bg-[#D88A4E]/10 px-6 py-3 text-sm font-semibold text-[#F3C6A0] transition hover:border-[#E9A46B] hover:bg-[#D88A4E]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E9A46B]">
          Explore all design services &amp; free resources <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <DigitalResources items={parseCatalog(settings[RESOURCE_KEY])} whatsapp={settings.whatsapp_primary || SITE_CONFIG.whatsapp || "94781556575"} />

      <section aria-label="Winco Super City sponsored advertisement" className="mx-auto max-w-7xl px-5 pb-20 md:px-10">
        <a href="https://www.facebook.com/share/1E4q2qEGG8/" target="_blank" rel="noopener noreferrer sponsored" aria-label="Advertisement: Winco Super City — visit Facebook" className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-white shadow-[0_18px_55px_rgba(0,0,0,.28)] transition hover:border-pink-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-400">
          <img src="https://vcgmxsbckiodxzxpmiay.supabase.co/storage/v1/object/public/media/portfolio/bb6e5c82-a8bc-4b49-a06f-377644bfc185/c0f8f3d2-f182-4813-8e1d-a25dbf80b854.webp" alt="Winco Super City supermarket promotional advertisement" loading="lazy" className="block h-auto w-full" />
          <span className="absolute right-2 top-2 z-10 rounded bg-black/90 px-2.5 py-1 text-[11px] font-bold tracking-wider text-white shadow-md sm:right-4 sm:top-4">Ads</span>
        </a>
      </section>

      <CredentialsSection />

      <aside id="ravzen-services-ad" aria-label="RAVZEN Graphic advertisement" className="mx-auto max-w-3xl scroll-mt-32 px-5 pb-24 md:px-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full border border-[#D88A4E]/35 bg-[#D88A4E]/10 px-4 py-2 text-xs font-bold text-[#E9A46B]">Advertisement / දැන්වීම</span>
          <span className="text-xs font-semibold tracking-wide text-white/60">RAVZEN Graphic</span>
        </div>
        <a href={settings.social_facebook || 'https://www.facebook.com/share/1DmiMk4N5Q/'} target="_blank" rel="noopener noreferrer" aria-label="RAVZEN Graphic advertisement — visit our Facebook page (opens in a new tab)" className="group block overflow-hidden rounded-2xl border border-white/15 bg-white/[.04] shadow-xl transition hover:border-[#D88A4E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A46B]">
          <img src="https://vcgmxsbckiodxzxpmiay.supabase.co/storage/v1/object/public/media/portfolio/bb6e5c82-a8bc-4b49-a06f-377644bfc185/1ee37580-ebbe-4a1f-b467-1849c3172024.webp" alt="RAVZEN Graphic — packaging, label, editorial, social media, advertising and brand identity design services" width={1536} height={1536} loading="lazy" decoding="async" className="block h-auto w-full" />
          <span className="flex items-center justify-between gap-3 px-5 py-4 text-sm font-semibold text-white"><span>Visit our Facebook page</span><span aria-hidden="true" className="text-[#E9A46B]">↗</span></span>
        </a>
      </aside>

      {upcoming.length > 0 && <section aria-label="What's next" className="mx-auto grid max-w-7xl gap-7 px-5 pb-24 md:grid-cols-2 md:px-10">
        {upcoming.map(group => <div key={group.title} className="rounded-2xl border border-white/10 p-8">
          <p className="text-xs uppercase tracking-[.3em] text-[#E9A46B]">On the horizon</p>
          <h2 className="mt-4 text-2xl font-bold">{group.title}</h2>
          <ul className="mt-6 space-y-4 text-white/65">{group.items.map((item: string, index: number) => <li key={index} className="border-t border-white/10 pt-4">{item}</li>)}</ul>
        </div>)}
      </section>}

      <Suspense fallback={null}><InsightsSection /></Suspense>

      <StudioFAQ />
      <ProjectInquiry whatsapp={settings.whatsapp_primary || SITE_CONFIG.whatsapp || ""} email={settings.email_primary || SITE_CONFIG.email || ""} />
      <div className="mx-auto max-w-7xl px-5 pb-12 text-center md:px-10">
        <a href="https://maps.app.goo.gl/xjwiWCN8RjmPrEdw6" target="_blank" rel="noopener noreferrer" aria-label="View RAVZEN Graphic on Google Maps (opens in a new tab)" className="inline-flex items-center justify-center rounded-full border border-[#D88A4E]/40 bg-[#D88A4E]/10 px-6 py-3 text-sm font-semibold text-[#F3C6A0] transition hover:border-[#E9A46B] hover:bg-[#D88A4E]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A46B]">View on Google Maps ↗</a>
      </div>

      <div className="studio-contact-dock" aria-label="Quick contact">
        <details className="studio-contact-menu">
          <summary aria-label="Open quick contact options">Let&apos;s Talk <span aria-hidden="true">✦</span></summary>
          <div className="studio-contact-options">
            <a href="tel:+94781556575" aria-label="Call RAVZEN at +94 78 155 6575">Call Us ↗</a>
            {(settings.whatsapp_primary || SITE_CONFIG.whatsapp) && <a href={`https://wa.me/${(settings.whatsapp_primary || SITE_CONFIG.whatsapp).replace(/\\D/g, '')}`} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>}
            {(settings.email_primary || SITE_CONFIG.email) && <a href={`mailto:${settings.email_primary || SITE_CONFIG.email}`}>Email ↗</a>}
          </div>
        </details>
      </div>
      <StudioFooter
        fontClassName={heroFont.className}
        whatsapp={settings.whatsapp_primary || SITE_CONFIG.whatsapp || '94781556575'}
        email={settings.email_primary || SITE_CONFIG.email || ''}
        facebook={settings.social_facebook || 'https://www.facebook.com/share/1DmiMk4N5Q/'}
        instagram={settings.social_instagram || 'https://www.instagram.com/ravzen_graphic/'}
      />
    </main>
  )
}
