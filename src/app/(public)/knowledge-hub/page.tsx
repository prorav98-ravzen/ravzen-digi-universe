import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_CONFIG } from '@/config/site'

const route = '/knowledge-hub'

export const metadata: Metadata = {
  title: { absolute: 'RAVZEN Knowledge Hub | Learning, Design & Technology' },
  description: 'A curated knowledge centre for Sri Lankan students, designers, creators and curious minds. Explore education, graphic design, AI, technology and free resources.',
  alternates: { canonical: route },
  openGraph: {
    title: 'RAVZEN Knowledge Hub',
    description: 'Learn, create and explore — educational resources, design guides and technology insights.',
    url: new URL(route, SITE_CONFIG.url).toString(),
    type: 'website',
    locale: 'si_LK',
  },
}

const collections = [
  {
    number: '01',
    eyebrow: 'STUDY & EDUCATION',
    title: 'අධ්‍යාපනය සහ විභාග සූදානම',
    description: 'පාසල් සිසුන්ට, විශේෂයෙන් උසස් පෙළ හදාරන සිසුන්ට, විෂය දැනුම පුළුල් කරගැනීමට සහ ස්වයං අධ්‍යයනයට උපකාරී වන විශ්වාසදායක අධ්‍යාපනික සම්පත්.',
    links: [
      { label: 'e-තක්සලාව — ජාතික ඉ-ඉගෙනුම් ද්වාරය', href: 'https://e-thaksalawa.moe.gov.lk/lcms/?lang=si', external: true },
      { label: 'Channel NIE — ජාතික අධ්‍යාපන ආයතනය', href: 'https://channelnie.nie.ac.lk/', external: true },
      { label: 'විභාග දෙපාර්තමේන්තුව', href: 'https://www.doenets.lk/', external: true },
    ],
  },
  {
    number: '02',
    eyebrow: 'DESIGN & CREATIVITY',
    title: 'Graphic Design ඉගෙනුම',
    description: 'Graphic Design මූලධර්ම, Typography, වර්ණ භාවිතය, Branding, මුද්‍රණ සූදානම සහ නිර්මාණාත්මක ක්‍රියාවලිය පිළිබඳ මාර්ගෝපදේශ.',
    links: [
      { label: 'RAVZEN Tech Insights කියවන්න', href: '/tech-insights' },
      { label: 'නොමිලේ Sinhala Fonts', href: '/resources/free-sinhala-fonts' },
      { label: 'නිර්මාණ සහ Digital Resources', href: '/#resources' },
    ],
  },
  {
    number: '03',
    eyebrow: 'AI & TECHNOLOGY',
    title: 'AI සහ නව තාක්ෂණය',
    description: 'කෘත්‍රිම බුද්ධිය, නව මෘදුකාංග, ඩිජිටල් ආරක්ෂාව සහ දිනෙන් දින වෙනස් වන තාක්ෂණික ලෝකය ගැන සරල හා ගැඹුරු සිංහල විග්‍රහ.',
    links: [
      { label: 'නවතම තාක්ෂණික ලිපි', href: '/tech-insights' },
      { label: 'RAVZEN වෙතින් නිර්මාණාත්මක සම්පත්', href: '/#resources' },
    ],
  },
  {
    number: '04',
    eyebrow: 'FREE DIGITAL RESOURCES',
    title: 'නොමිලේ ඩිජිටල් සම්පත්',
    description: 'නිර්මාණකරුවන්ට, සිසුන්ට සහ කුඩා ව්‍යාපාරවලට ප්‍රයෝජනවත් වන Fonts, Guides සහ තෝරාගත් Digital Resources.',
    links: [
      { label: 'Free Sinhala Fonts Collection', href: '/resources/free-sinhala-fonts' },
      { label: 'සියලුම සම්පත් බලන්න', href: '/#resources' },
    ],
  },
  {
    number: '05',
    eyebrow: 'READING & STORIES',
    title: 'කියවීම සහ නිර්මාණාත්මක ලේඛනය',
    description: 'කෙටිකතා, නිර්මාණාත්මක ලේඛන සහ සිංහල කියවීම් අත්දැකීම්.',
    links: [
      { label: 'RAVZEN Stories වෙත යන්න', href: '/stories' },
    ],
  },
]

function ResourceLink({ label, href, external = false }: { label: string; href: string; external?: boolean }) {
  const className = 'inline-flex items-center gap-2 text-sm font-semibold text-[#F0AD78] transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A46B]'
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{label}<span aria-hidden="true">↗</span></a>
  ) : (
    <Link href={href} className={className}>{label}<span aria-hidden="true">↗</span></Link>
  )
}

export default function KnowledgeHubPage() {
  return (
    <main className="min-h-screen bg-[#090910] px-5 pb-24 pt-12 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Link href="/" className="text-sm font-medium text-[#F0AD78] transition hover:text-white">← RAVZEN Creative Studio</Link>

        <header className="relative mt-16 overflow-hidden rounded-[2rem] border border-[#D88A4E]/25 bg-[radial-gradient(ellipse_at_top_right,rgba(216,138,78,.17),transparent_48%),linear-gradient(135deg,rgba(255,255,255,.055),rgba(255,255,255,.015))] px-7 py-12 sm:px-12 sm:py-16">
          <p className="text-xs font-bold uppercase tracking-[.3em] text-[#E9A46B]">RAVZEN · LEARN · CREATE · EXPLORE</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-6xl">Knowledge Hub<span className="text-[#E9A46B]">.</span></h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/70 sm:text-lg">
            දැනුම සොයන, අලුත් දේ ඉගෙනගන්නා සහ නිර්මාණශීලීව ඉදිරියට යන්න කැමති හැමෝටම විවෘත ඩිජිටල් දැනුම් මධ්‍යස්ථානයක්.
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-white/50">
            අධ්‍යාපනය, Graphic Design, AI, තාක්ෂණය සහ නොමිලේ ඩිජිටල් සම්පත් — තෝරාගත් මාර්ගෝපදේශ එකම ස්ථානයකින්.
          </p>
        </header>

        <section className="mt-14" aria-labelledby="hub-collections">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.25em] text-[#E9A46B]">Explore knowledge</p>
              <h2 id="hub-collections" className="mt-3 text-3xl font-bold sm:text-4xl">දැනුම් එකතු</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-white/50">ඔබට අවශ්‍ය ක්ෂේත්‍රය තෝරාගෙන අදාළ ලිපි, පාඩම් සහ සම්පත් වෙත පිවිසෙන්න.</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {collections.map(item => (
              <article key={item.number} className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D88A4E]/45 hover:bg-white/[.045] sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-3xl font-light tracking-tight text-[#D88A4E]/80">{item.number}</span>
                  <span className="text-[10px] font-bold tracking-[.2em] text-white/35">{item.eyebrow}</span>
                </div>
                <h3 className="mt-7 text-xl font-bold leading-relaxed text-white group-hover:text-[#F0AD78]">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-white/60">{item.description}</p>
                <div className="mt-7 space-y-4 border-t border-white/10 pt-5">
                  {item.links.map(link => <div key={link.href + link.label}><ResourceLink {...link} /></div>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-3xl border border-[#D88A4E]/20 bg-[#D88A4E]/[.055] px-7 py-9 sm:px-10">
          <p className="text-xs font-bold uppercase tracking-[.25em] text-[#E9A46B]">Our purpose</p>
          <h2 className="mt-3 text-2xl font-bold sm:text-3xl">දැනුම බෙදාගනිමු. අවස්ථා නිර්මාණය කරමු.</h2>
          <p className="mt-4 max-w-3xl text-sm leading-8 text-white/65">
            RAVZEN Knowledge Hub හි අරමුණ වන්නේ ප්‍රයෝජනවත් දැනුම සහ විශ්වාසදායක සම්පත් වැඩි පිරිසකට පහසුවෙන් ළඟා කරදීමයි. බාහිර අධ්‍යාපනික සබැඳි ඒවායේ අදාළ නිල ආයතන වෙත යොමු කරයි. ඒවායේ අන්තර්ගතය සහ යාවත්කාලීන කිරීම් අදාළ ආයතන විසින් පාලනය කරනු ලබයි.
          </p>
          <p className="mt-6 text-xs leading-6 text-white/40">RAVZEN විසින් සකස් කරන ලිපි සහ මාර්ගෝපදේශ සඳහා අදාළ මූලාශ්‍ර හැකි සෑම විටම සඳහන් කරනු ලැබේ. අධ්‍යාපනික හෝ වෘත්තීය තීරණ සඳහා මුල් මූලාශ්‍ර පරීක්ෂා කරන්න.</p>
        </section>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-8">
          <p className="text-sm text-white/55">තවත් දැනුම සහ නිර්මාණාත්මක සම්පත් සොයන්න.</p>
          <Link href="/tech-insights" className="rounded-full bg-[#D88A4E] px-6 py-3 text-sm font-bold text-[#090910] transition hover:bg-[#E9A46B]">Read Tech Insights ↗</Link>
        </div>
      </div>
    </main>
  )
}
