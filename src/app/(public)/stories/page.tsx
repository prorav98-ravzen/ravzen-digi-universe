import type { Metadata } from 'next'
import Link from 'next/link'
import StoryShare from './StoryShare'
import StoryEngagement from './StoryEngagement'

const whatsapp = '94781556575'
const purchaseMessage = encodeURIComponent('Hello RAVZEN, I would like to enquire about purchasing a premium PDF story or novel.')

export const metadata: Metadata = {
  title: 'RAVZEN Stories | Short Stories & Novels in PDF',
  description: 'Discover original short stories and novels by RAVZEN. Download free PDF editions through cloud links or enquire about premium editions on WhatsApp.',
  alternates: { canonical: '/stories' },
  openGraph: {
    title: 'RAVZEN Stories — Short Stories & Novels',
    description: 'Original stories and novels in PDF format. Free cloud downloads and premium editions by WhatsApp.',
    url: '/stories',
  },
}

export default function StoriesPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#090910] px-5 pb-24 pt-8 text-white sm:pt-12">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-[#D88A4E]/10 blur-[100px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-[28rem] h-96 w-96 rounded-full bg-amber-400/[.07] blur-[110px]" />
      <div className="relative mx-auto max-w-6xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-[#E9A46B] transition hover:text-white">← RAVZEN Graphic</Link>

        <header className="mx-auto max-w-3xl py-20 text-center sm:py-28">
          <p className="text-xs font-bold uppercase tracking-[.32em] text-[#E9A46B]">A world made of words</p>
          <h1 className="mt-5 text-5xl font-semibold tracking-tight sm:text-7xl">RAVZEN <span className="text-[#E9A46B]">Stories</span></h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">කෙටිකතා සහ නවකතා — ඔබේ සිතට සමීප වන කතා, PDF ආකාරයෙන්.<span className="mt-2 block text-sm text-white/45">Short stories and novels in PDF — stories that stay with you.</span></p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/45">Explore original writing from RAVZEN. Choose a free story to download or contact us to purchase a premium edition. <span className="mt-2 block text-white/45">RAVZEN වෙතින් නිර්මාණාත්මක කතා කියවන්න. නොමිලේ බාගත කරගන්න හෝ Premium කෘතියක් මිලදී ගැනීමට අප හා සම්බන්ධ වන්න.</span></p>
        </header>

        <section aria-labelledby="free-stories-title" className="grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-[#E9A46B]/25 bg-white/[.035] p-7 shadow-[0_18px_55px_rgba(0,0,0,.18)] sm:p-9">
            <div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl border border-[#E9A46B]/25 bg-[#D88A4E]/10 text-2xl text-[#E9A46B]" aria-hidden="true">↧</div>
            <p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#E9A46B]">Open access</p>
            <h2 id="free-stories-title" className="mt-3 text-2xl font-semibold">Free PDF Stories <span className="block text-base font-medium text-white/65">නොමිලේ PDF කතා</span></h2>
            <p className="mt-4 text-sm leading-7 text-white/60">නොමිලේ ලබාදෙන කෙටිකතා සහ නවකතා PDF ලෙස MEGA, Google Drive වැනි Cloud සේවාවන් හරහා බාගත කරගත හැකියි. <span className="mt-2 block text-white/45">Download free short stories and novels as PDF files through cloud services such as MEGA or Google Drive.</span></p>
            <div className="mt-7 overflow-hidden rounded-2xl border border-[#E9A46B]/20 bg-black/25">
              <div className="relative overflow-hidden bg-black">
                <img src="/stories/valga-cover.webp" alt="වල්ගා නොහොත් ආයෙත් එනකම් — කෙටිකතාවේ කවරය" className="block h-auto max-h-[560px] w-full object-contain" loading="lazy" decoding="async" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent p-5 pt-16">
                  <p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#F0B17C]">Featured short story · පළමු කතාව</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white drop-shadow-lg">වල්ගා නොහොත් ආයෙත් එනකම් ❤️</h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm leading-7 text-white/70">කඳුකරයේ එක් නිහඬ දවසක නායයෑමක් සියල්ල වෙනස් කළා. පසිඳු අතුරුදන් වුණත්, ටිකිරා නම් පුංචි හදවතක් ඒ පාර දිහා බලාගෙනම හිටියා. තමන්ගේ ආදරණීයයා ආයෙත් එනකම් බලා සිටින ඒ නිහඬ ආදරයේ අවසානය කුමක් වේවිද?</p>
                <p className="mt-2 text-xs leading-6 text-white/40">A moving Sinhala short story about loyalty, loss, and a love that refuses to stop waiting.</p>
                <a href="https://mega.nz/file/FFsCAb5A#pCUhtoM-GhKrbwUqna_qPVbXQFQOd478lMXrF7Kf9zU" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#D88A4E] px-5 py-3 text-sm font-bold text-[#090910] transition hover:bg-[#F0B17C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A46B]">PDF එක නොමිලේ බාගන්න · Download PDF <span aria-hidden="true">↗</span></a>
                <StoryShare title="වල්ගා නොහොත් ආයෙත් එනකම් ❤️" url="https://ravzen-digi-universe.vercel.app/stories" />
                <StoryEngagement />
              </div>
            </div>
          </article>

          <article className="rounded-3xl border border-[#F5A623]/30 bg-gradient-to-br from-[#D88A4E]/[.12] via-white/[.035] to-[#F5A623]/[.06] p-7 shadow-[0_18px_55px_rgba(0,0,0,.18)] sm:p-9">
            <div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl border border-[#F5A623]/30 bg-[#F5A623]/10 text-2xl text-[#F5C16B]" aria-hidden="true">✦</div>
            <p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#F5C16B]">Premium collection</p>
            <h2 className="mt-3 text-2xl font-semibold">Premium PDF Stories <span className="block text-base font-medium text-white/65">මිලදීගත හැකි PDF කතා</span></h2>
            <p className="mt-4 text-sm leading-7 text-white/60">මුදල් ගෙවා ලබාගත හැකි කෙටිකතා සහ නවකතා සඳහා WhatsApp හරහා සම්බන්ධ වන්න. මිල සහ ගෙවීම් විස්තර එහිදී දැනුම් දෙනු ලැබේ. <span className="mt-2 block text-white/45">Contact us on WhatsApp to purchase premium short stories and novels. We will share the price and payment details with you.</span></p>
            <a href={`https://wa.me/${whatsapp}?text=${purchaseMessage}`} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#D88A4E] px-6 py-3 text-sm font-bold text-[#090910] transition hover:bg-[#F0B17C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A46B]">WhatsApp හරහා විමසන්න · Enquire via WhatsApp <span aria-hidden="true">↗</span></a>
          </article>
        </section>

        <section className="mt-12 rounded-3xl border border-white/10 bg-white/[.025] px-6 py-8 text-center sm:px-10 sm:py-10">
          <p className="text-xs font-bold uppercase tracking-[.25em] text-[#E9A46B]">Stories are on the way</p>
          <h2 className="mt-3 text-2xl font-semibold">අලුත් කතා ළඟදීම... <span className="block text-lg text-white/70">New stories coming soon...</span></h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/50">මෙම අංශයට කෘති එක් කරන විට ඒවායේ නම, කෙටි හැඳින්වීම, කවරය, PDF ලබාගැනීමේ සබැඳිය හෝ WhatsApp මිලදීගැනීමේ විස්තර මෙහි පෙන්වනු ඇත. <span className="mt-2 block text-white/40">Each title will include its description, cover, PDF download link or WhatsApp purchase details.</span></p>
        </section>

        <footer className="mt-14 border-t border-white/10 pt-7 text-center text-xs text-white/35">
          RAVZEN Stories · Original writing &amp; PDF editions
        </footer>
      </div>
    </main>
  )
}
