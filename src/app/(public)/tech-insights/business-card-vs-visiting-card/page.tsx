import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_CONFIG } from '@/config/site'
import ArticleShare from '@/components/insights/ArticleShare'

export const metadata: Metadata = {
  title: { absolute: 'Business Card සහ Visiting Card අතර වෙනස | RAVZEN' },
  description: 'Business Card සහ Visiting Card යන නම් දෙකේ සැබෑ වෙනස, භාවිතය, අන්තර්ගතය, ප්‍රමාණ, නිර්මාණය සහ මුද්‍රණය ගැන සවිස්තරාත්මක සිංහල මාර්ගෝපදේශය.',
  alternates: { canonical: '/tech-insights/business-card-vs-visiting-card' },
  authors: [{ name: 'RAVZEN Tech Insights' }],
  openGraph: {
    type: 'article',
    locale: 'si_LK',
    title: 'Business Card සහ Visiting Card අතර සැබෑ වෙනස කුමක්ද?',
    description: 'නම් දෙකේ භාවිතය, අරමුණ, නිර්මාණය සහ මුද්‍රණය ගැන පැහැදිලි මාර්ගෝපදේශයක්.',
    url: '/tech-insights/business-card-vs-visiting-card',
    images: [SITE_CONFIG.ogImage],
  },
  twitter: { card: 'summary_large_image', title: 'Business Card සහ Visiting Card අතර වෙනස', images: [SITE_CONFIG.ogImage] },
}

const sections = [
  { id: 'introduction', title: '1. මුලින්ම තේරුම් ගත යුතු මූලික කරුණ', paragraphs: [
    'Business Card සහ Visiting Card කියන වචන දෙක මුද්‍රණ ක්ෂේත්‍රයේදී බොහෝ විට එකම කුඩා සම්බන්ධතා කාඩ්පත හැඳින්වීමට භාවිතා වෙනවා. විශේෂයෙන්ම ශ්‍රී ලංකාව, ඉන්දියාව සහ දකුණු ආසියානු රටවල “Visiting Card” යන නම බහුලව ඇසෙන අතර, ජාත්‍යන්තර ව්‍යාපාරික සන්නිවේදනයේ “Business Card” යන නම වඩාත් පොදුයි.',
    'ඒ නිසා මේ දෙක සම්පූර්ණයෙන්ම වෙනස් නිෂ්පාදන දෙකක් කියලා හෝ ඒවාට අනිවාර්යයෙන්ම වෙනස් ප්‍රමාණ තිබෙනවා කියලා කියන්න බැහැ. සැබෑ වෙනස තේරුම් ගන්න නම් ඒවා භාවිතා කරන සන්දර්භය, අරමුණ සහ කාඩ්පතේ අන්තර්ගතය සලකා බැලිය යුතුයි.'
  ]},
  { id: 'meaning', title: '2. Business Card යනු කුමක්ද?', paragraphs: [
    'Business Card එකක් යනු පුද්ගලයෙකුගේ හෝ ආයතනයක වෘත්තීය අනන්‍යතාවය සහ සම්බන්ධතා තොරතුරු කෙටියෙන් ඉදිරිපත් කරන කාඩ්පතක්. එය ව්‍යාපාරික හමුවීම්, සම්මන්ත්‍රණ, ප්‍රදර්ශන, සාකච්ඡා, සේවා හඳුන්වාදීම් සහ ජාලගත සම්බන්ධතා ගොඩනැගීමේදී භාවිතා කරනවා.',
    'එහි අරමුණ නම සහ දුරකථන අංකය ලබාදීම පමණක් නොවෙයි. සමාගමක හෝ වෘත්තිකයෙකුගේ brand identity එක, වෘත්තීයභාවය සහ සේවා ක්ෂේත්‍රය කෙටි වේලාවකින් මතකයේ රැඳෙන ආකාරයට ඉදිරිපත් කිරීමත් වැදගත් අරමුණක්.'
  ]},
  { id: 'visiting', title: '3. Visiting Card යනු කුමක්ද?', paragraphs: [
    'Visiting Card යන නම ඉතිහාසමය වශයෙන් පුද්ගලයෙකු වෙනත් පුද්ගලයෙකුගේ නිවසකට හෝ ස්ථානයකට පැමිණි බව හඳුන්වාදීමට, තම අනන්‍යතාවය දැනුම්දීමට හෝ නැවත සම්බන්ධ වීමට අවශ්‍ය තොරතුරු තැබීමට භාවිතා කළ “calling card” හෙවත් හඳුන්වාදීමේ කාඩ්පත් සම්ප්‍රදාය සමඟ සම්බන්ධයි.',
    'කාලයත් සමඟ එම නම දකුණු ආසියාවේ වෘත්තීය සම්බන්ධතා කාඩ්පත් සඳහාත් භාවිතා වුණා. අද ශ්‍රී ලංකාවේ මුද්‍රණාලයක “Visiting Card එකක්” ඉල්ලන විට සාමාන්‍යයෙන් අදහස් කරන්නේ නම, තනතුර, ව්‍යාපාරය සහ දුරකථන තොරතුරු ඇතුළත් කුඩා සම්බන්ධතා කාඩ්පතක්.'
  ]},
  { id: 'difference', title: '4. ප්‍රධාන වෙනස්කම් — සරලව සසඳමු', paragraphs: [
    'සාම්ප්‍රදායික අර්ථයෙන් බලන විට Visiting Card එක පුද්ගල හඳුන්වාදීම සහ සම්බන්ධ වීම කෙරෙහි අවධානය යොමු කළ අතර Business Card එක වෘත්තීය හෝ ව්‍යාපාරික අනන්‍යතාවය ඉදිරිපත් කිරීම කෙරෙහි වැඩි අවධානයක් යොමු කරනවා. නමුත් අද භාවිතයේදී මේ සීමාවන් බොහෝ දුරට එකිනෙකට මිශ්‍ර වී තිබෙනවා.'
  ]},
  { id: 'content', title: '5. කාඩ්පතක ඇතුළත් කළ යුතු තොරතුරු', paragraphs: [
    'කාඩ්පතේ අරමුණ අනුව තොරතුරු තෝරාගත යුතුයි. පුද්ගලික සේවා සපයන්නෙකුට නම, සේවාව සහ සෘජු දුරකථන අංකය ප්‍රමුඛ විය හැකියි. ආයතනයක නියෝජිතයෙකුට තනතුර, සමාගමේ නම, වෙබ් අඩවිය සහ නිල email ලිපිනය වැදගත් වෙනවා.',
    'අවශ්‍ය නම් WhatsApp, සමාජ මාධ්‍ය ගිණුම්, QR code, ලිපිනය සහ සේවා ලැයිස්තුවක් එකතු කළ හැකියි. එහෙත් කුඩා ඉඩකඩකට හැකි තරම් තොරතුරු පුරවන්න යාමෙන් කියවීම අපහසු වන නිසා, සම්බන්ධ වීමට අවශ්‍ය ප්‍රධාන තොරතුරු පමණක් තෝරාගැනීම වඩා හොඳයි.'
  ]},
  { id: 'design', title: '6. හොඳ කාඩ්පත් නිර්මාණයක තිබිය යුතු ලක්ෂණ', paragraphs: [
    'පළමුවෙන්ම කියවීමට පහසු typography එකක් තෝරාගන්න. නම සහ brand name එකට පැහැදිලි hierarchy එකක් දෙන්න. Logo එක, වර්ණ සහ අකුරු සමාගමේ අනෙකුත් branding materials සමඟ ගැළපිය යුතුයි. අනවශ්‍ය decorations, icons සහ විවිධ font වර්ග අධික ලෙස භාවිතා කිරීමෙන් වළකින්න.',
    'කාඩ්පතේ ඉදිරිපස සහ පසුපස දෙපසම සැලසුම් කළ හැකියි. ඉදිරිපස brand identity සහ ප්‍රධාන තොරතුරු තබා, පසුපස QR code එකක්, සේවා කෙටි ලැයිස්තුවක් හෝ අමතර සම්බන්ධතා තොරතුරු තැබිය හැකියි. නමුත් දෙපසම තොරතුරු අධික නොකරන්න.'
  ]},
  { id: 'size-print', title: '7. ප්‍රමාණය, කඩදාසි සහ මුද්‍රණය', paragraphs: [
    'Business Card සහ Visiting Card සඳහා ලෝකය පුරා එකම අනිවාර්ය ප්‍රමාණයක් නැහැ. වෙළඳපොළ සහ මුද්‍රණාලය අනුව 90 × 50 mm, 85 × 55 mm හෝ 3.5 × 2 inch වැනි ප්‍රමාණ හමුවෙනවා. ඒ නිසා artwork එක සකස් කිරීමට පෙර භාවිතා කරන මුද්‍රණාලයෙන් අවසන් trim size එක තහවුරු කරගන්න.',
    'මුද්‍රණයට artwork සකස් කරන විට bleed, safe area, CMYK colour mode, resolution සහ font handling ගැන සැලකිලිමත් විය යුතුයි. සාමාන්‍යයෙන් trim edge එකෙන් ඇතුළට ආරක්ෂිත margin එකක් තැබීම, අවශ්‍ය bleed එක මුද්‍රණාලයෙන් ලබාගැනීම සහ high-resolution PDF එකක් ලබාදීම වැදගත්. නිශ්චිත bleed අගය සහ PDF preset එක මුද්‍රණාලයේ workflow එක අනුව තහවුරු කරන්න.',
    'කඩදාසි තේරීමේදී GSM අගය පමණක් නොව paper type, surface finish, stiffness සහ භාවිත අරමුණත් සලකා බලන්න. Matte, gloss, textured, uncoated, laminated හෝ special finishing වැනි විකල්ප අතරින් brand එකට ගැළපෙන එක තෝරාගන්න. Foil, embossing හෝ spot UV වැනි finishing ක්‍රම premium පෙනුමක් ලබාදිය හැකි නමුත් ඒවා අවශ්‍යතාවය සහ පිරිවැය අනුව තීරණය කළ යුතුයි.'
  ]},
  { id: 'mistakes', title: '8. බහුලව සිදුවන වැරදි', paragraphs: [
    'අකුරු ඉතා කුඩා කිරීම, අඩු contrast ඇති වර්ණ යෙදීම, වැරදි දුරකථන අංක හෝ email ලිපින යෙදීම, logo එක pixelated වීම, QR code එක පරීක්ෂා නොකිරීම සහ bleed/safe margin නොසලකා හැරීම පොදු වැරදි කිහිපයක්.',
    'තවත් වැදගත් කරුණක් වන්නේ screen එකේ පෙනෙන වර්ණය සහ මුද්‍රණයේ ලැබෙන වර්ණය එකිනෙකට වෙනස් විය හැකි බවයි. විශේෂයෙන් brand colour එක ඉතා වැදගත් නම්, bulk print කිරීමට පෙර proof එකක් පරීක්ෂා කිරීම ප්‍රයෝජනවත්.'
  ]},
  { id: 'choose', title: '9. ඔබට අවශ්‍ය වන්නේ කුමන කාඩ්පතද?', paragraphs: [
    'ඔබ මුද්‍රණාලයකින් සාමාන්‍යයෙන් Visiting Card එකක් ඉල්ලුවත්, Business Card එකක් ඉල්ලුවත් බොහෝ අවස්ථාවල ඔබට ලැබෙන්නේ එකම වර්ගයේ සම්බන්ධතා කාඩ්පතක්. වැදගත් වන්නේ නම කුමක්ද යන්නට වඩා එය භාවිතා කරන්නේ කාටද, කුමන අවස්ථාවකද සහ කුමන පණිවිඩයක් ලබාදීමටද යන්නයි.',
    'ඔබේ ව්‍යාපාරය හෝ වෘත්තීය සේවාව නිවැරදිව නියෝජනය කරන, කියවීමට පහසු, මතකයේ රැඳෙන සහ මුද්‍රණයට තාක්ෂණිකව නිවැරදි artwork එකක් තෝරාගන්න. එවිට එය නිකම්ම කඩදාසි කැබැල්ලක් නොව ඔබේ brand එක හඳුන්වාදෙන කුඩා නියෝජිතයෙක් බවට පත්වෙනවා.'
  ]},
]

const faqs = [
  ['Business Card සහ Visiting Card එකම දෙයක්ද?', 'අද බොහෝ වෙළඳපොළවල මේ නම් දෙක එකම සම්බන්ධතා කාඩ්පත සඳහා භාවිතා වෙනවා. නමුත් ඒවායේ සාම්ප්‍රදායික අර්ථ සහ භාවිත සන්දර්භය වෙනස් විය හැකියි.'],
  ['Visiting Card එකකට වෙනම ප්‍රමාණයක් තිබෙනවාද?', 'නැහැ. Visiting Card සඳහා ලෝකය පුරා එකම අනිවාර්ය ප්‍රමාණයක් නැහැ. අවසන් ප්‍රමාණය මුද්‍රණාලය සහ වෙළඳපොළ අනුව තහවුරු කළ යුතුයි.'],
  ['Business Card එකකට QR code එකක් දැමිය හැකිද?', 'ඔව්. Website, portfolio, contact details හෝ WhatsApp වෙත යොමු කරන QR code එකක් එක් කළ හැකියි. මුද්‍රණයට පෙර එය scan කර නිවැරදිව ක්‍රියාකරන බව පරීක්ෂා කරන්න.'],
  ['කාඩ්පතේ දෙපසම මුද්‍රණය කළ යුතුද?', 'අනිවාර්ය නැහැ. අමතර තොරතුරු හෝ QR code එකක් අවශ්‍ය නම් දෙපස මුද්‍රණය ප්‍රයෝජනවත්. සරල නිර්මාණයකට එක් පැත්තක් ප්‍රමාණවත් විය හැකියි.'],
]

export default function BusinessCardGuidePage() {
  const url = new URL('/tech-insights/business-card-vs-visiting-card', SITE_CONFIG.url).toString()
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Business Card සහ Visiting Card අතර සැබෑ වෙනස කුමක්ද?',
    description: 'Business Card සහ Visiting Card යන නම් දෙකේ භාවිතය, අරමුණ, නිර්මාණය සහ මුද්‍රණය ගැන සවිස්තරාත්මක සිංහල මාර්ගෝපදේශය.',
    inLanguage: 'si-LK',
    datePublished: '2026-12-20T18:30:00+05:30',
    dateModified: '2026-12-20T18:30:00+05:30',
    mainEntityOfPage: url,
    url,
    author: { '@type': 'Organization', name: 'RAVZEN Tech Insights', url: SITE_CONFIG.url },
    publisher: { '@type': 'Organization', name: 'RAVZEN', url: SITE_CONFIG.url },
    mainEntity: {
      '@type': 'FAQPage',
      mainEntity: faqs.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  }
  return <article className="mx-auto max-w-3xl [overflow-wrap:anywhere]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <Link href="/tech-insights" className="inline-block py-2 text-sm text-white/75">← RAVZEN Tech Insights</Link>
    <p className="mt-8 text-xs font-bold uppercase tracking-[.22em] text-[#FF9A62]">Design · Printing · Business Identity · 8 min read</p>
    <h1 className="mt-5 text-3xl font-black leading-relaxed sm:text-5xl sm:leading-snug">Business Card සහ Visiting Card අතර සැබෑ වෙනස කුමක්ද?</h1>
    <p className="mt-6 text-lg leading-9 text-white/80">නම් දෙකෙන් අදහස් කරන්නේ එකම කාඩ්පතද? ඒවායේ අරමුණ, භාවිතය, නිර්මාණය සහ මුද්‍රණය වෙනස් වන්නේ කොහොමද? ව්‍යාපාරිකයෙකුට, වෘත්තිකයෙකුට සහ මුද්‍රණ ක්ෂේත්‍රයට සම්බන්ධ ඕනෑම අයෙකුට වැදගත් වන පැහැදිලි සිංහල මාර්ගෝපදේශයක්.</p>
    <p className="mt-6 text-sm text-white/65"><time dateTime="2026-12-20">2026 දෙසැම්බර් 20</time> · RAVZEN Tech Insights</p>
    <ArticleShare title="Business Card සහ Visiting Card අතර සැබෑ වෙනස කුමක්ද?" url={url} />
    <aside className="my-10 rounded-2xl border border-white/10 bg-white/[.03] p-6"><h2 className="font-bold">ලිපියේ අන්තර්ගතය</h2><ol className="mt-4 space-y-3 text-sm leading-7 text-white/70">{sections.map(section => <li key={section.id}><a href={`#${section.id}`} className="hover:text-[#FF9A62] hover:underline">{section.title}</a></li>)}<li><a href="#faq" className="hover:text-[#FF9A62] hover:underline">10. නිතර අසන ප්‍රශ්න</a></li></ol></aside>
    {sections.map(section => <section key={section.id} id={section.id} className="mt-10 scroll-mt-8"><h2 className="mb-5 text-2xl font-bold leading-relaxed">{section.title}</h2>{section.paragraphs.map((paragraph, i) => <p key={i} className="mb-5 text-base leading-[2.1] text-white/80 sm:text-lg">{paragraph}</p>)}
      {section.id === 'difference' && <div className="my-7 overflow-x-auto rounded-2xl border border-white/10"><table className="w-full min-w-[560px] text-left text-sm"><thead className="bg-white/[.06] text-[#FFB27D]"><tr><th className="p-4">සසඳන කරුණ</th><th className="p-4">Business Card</th><th className="p-4">Visiting Card</th></tr></thead><tbody className="divide-y divide-white/10 text-white/80"><tr><td className="p-4 font-semibold">සාම්ප්‍රදායික අරමුණ</td><td className="p-4">ව්‍යාපාරික / වෘත්තීය අනන්‍යතාව</td><td className="p-4">පුද්ගල හඳුන්වාදීම / සම්බන්ධ වීම</td></tr><tr><td className="p-4 font-semibold">අද භාවිතය</td><td className="p-4">වෘත්තීය සම්බන්ධතා කාඩ්පත</td><td className="p-4">බොහෝවිට එම කාඩ්පතම</td></tr><tr><td className="p-4 font-semibold">තොරතුරු</td><td className="p-4">නම, තනතුර, ආයතනය, සම්බන්ධතා</td><td className="p-4">නම, සේවාව / ව්‍යාපාරය, සම්බන්ධතා</td></tr><tr><td className="p-4 font-semibold">ප්‍රමාණය</td><td className="p-4">වෙළඳපොළ අනුව වෙනස්</td><td className="p-4">වෙළඳපොළ අනුව වෙනස්</td></tr><tr><td className="p-4 font-semibold">මුද්‍රණ ක්‍රමය</td><td className="p-4">අවශ්‍යතාව අනුව</td><td className="p-4">අවශ්‍යතාව අනුව</td></tr></tbody></table></div>}
    </section>)}
    <section id="faq" className="mt-12 scroll-mt-8"><h2 className="mb-6 text-2xl font-bold">10. නිතර අසන ප්‍රශ්න</h2><div className="space-y-5">{faqs.map(([question, answer]) => <div key={question} className="rounded-2xl border border-white/10 bg-white/[.025] p-5"><h3 className="font-semibold text-[#FFB27D]">{question}</h3><p className="mt-3 leading-8 text-white/80">{answer}</p></div>)}</div></section>
    <aside className="my-12 rounded-2xl border border-[#D88A4E]/30 bg-white/[.035] p-6 sm:p-8"><p className="text-xs font-bold uppercase tracking-widest text-[#FF9A62]">RAVZEN · Premium Creative Studio</p><h2 className="mt-3 text-xl font-bold">ඔබේ ව්‍යාපාරයට ගැළපෙන Business Card නිර්මාණයක් අවශ්‍යද?</h2><p className="mt-3 leading-8 text-white/75">ඔබේ brand identity එකට ගැළපෙන, මුද්‍රණයට සූදානම් වෘත්තීයමය කාඩ්පත් නිර්මාණයක් සඳහා RAVZEN සමඟ සම්බන්ධ වන්න.</p><a href={`https://wa.me/${SITE_CONFIG.whatsapp.replace(/\\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex rounded-full bg-[#FF9A62] px-6 py-3 font-semibold text-black hover:bg-[#FFB27D]">WhatsApp මගින් විමසන්න ↗</a></aside>
    <p className="mb-8 text-sm leading-7 text-white/60">මෙම ලිපිය සාමාන්‍ය දැනුම සහ මුද්‍රණ ක්ෂේත්‍රයේ පොදු භාවිතයන් පදනම් කරගෙන RAVZEN Tech Insights විසින් සකස් කර ඇත. ප්‍රමාණ, bleed සහ print-ready file specifications මුද්‍රණාලයෙන් තහවුරු කරගන්න.</p>
    <ArticleShare title="Business Card සහ Visiting Card අතර සැබෑ වෙනස කුමක්ද?" url={url} />
  </article>
}
