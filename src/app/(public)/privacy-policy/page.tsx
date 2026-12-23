import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_CONFIG } from '@/config/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How RAVZEN Graphic collects, uses, stores and protects personal information when you use our website and services.',
  alternates: { canonical: '/privacy-policy' },
  robots: { index: true, follow: true },
}

const sections = [
  {
    title: '1. Who we are',
    si: '1. අප කවුද?',
    body: 'RAVZEN Graphic is an independent creative studio operated from Bibile, Uva Province, Sri Lanka. In this notice, “RAVZEN”, “we”, “us” and “our” refer to the operator of ravzen.vercel.app and the services presented on it. For privacy questions or requests, contact us using the details at the end of this policy.',
    sinhala: 'RAVZEN Graphic යනු ශ්‍රී ලංකාවේ ඌව පළාතේ බිබිල පදනම් කරගත් ස්වාධීන නිර්මාණ සේවා ස්ථානයකි. මෙම ප්‍රතිපත්තියේ “RAVZEN”, “අපි” යනුවෙන් අදහස් කරන්නේ ravzen.vercel.app වෙබ් අඩවිය සහ එහි සේවා පවත්වාගෙන යන පාර්ශ්වයයි. පෞද්ගලිකත්වය පිළිබඳ විමසීම් සඳහා අවසානයේ ඇති සම්බන්ධතා භාවිත කරන්න.',
  },
  {
    title: '2. Information we collect',
    si: '2. අප රැස් කරන තොරතුරු',
    body: 'Depending on how you use the site, we may process: (a) review details you submit—your name, phone number, star rating and review text; (b) anonymous or pseudonymous website identifiers, including a random visitor ID stored in your browser and a temporary session ID; (c) basic usage events such as pages or portfolio items viewed, buttons clicked and a referring page address where supplied by your browser; and (d) technical information that hosting, security and database providers may process when your browser connects to the site, such as IP address, browser type, device information and request timestamps. We do not ask you to provide an NIC number, payment-card details or other sensitive identity data through this website.',
    sinhala: 'ඔබ වෙබ් අඩවිය භාවිත කරන ආකාරය අනුව අපට පහත තොරතුරු සැකසීමට සිදුවිය හැකියි: (අ) ඔබ යවන Review එකේ නම, දුරකථන අංකය, තරු ඇගයීම සහ අදහස; (ආ) Browser එකේ සුරැකෙන අහඹු Visitor ID සහ තාවකාලික Session ID; (ඇ) නැරඹූ පිටු/Portfolio නිර්මාණ, ක්ලික් කළ බොත්තම් සහ Browser එක ලබාදෙන පෙර පැමිණි පිටුව වැනි භාවිත තොරතුරු; (ඈ) වෙබ් අඩවියට සම්බන්ධ වන විට Hosting, ආරක්ෂක සහ Database සේවා සපයන්නන් විසින් සැකසිය හැකි IP ලිපිනය, Browser වර්ගය, උපාංග තොරතුරු සහ වේලාව වැනි තාක්ෂණික තොරතුරු. මෙම වෙබ් අඩවියෙන් NIC අංක හෝ බැංකු කාඩ්පත් තොරතුරු ඉල්ලා නොසිටිමු.',
  },
  {
    title: '3. How we use information',
    si: '3. තොරතුරු භාවිත කරන ආකාරය',
    body: 'We use information to operate and secure the website, understand approximate visitor numbers and site activity, display and moderate customer reviews, respond to requests you choose to send, prevent abuse and maintain the reliability of our services. We do not sell your personal information. We do not use review phone numbers as public profile information or display them with published reviews.',
    sinhala: 'වෙබ් අඩවිය පවත්වාගෙන යාම හා ආරක්ෂා කිරීම, ආසන්න Visitor සංඛ්‍යාව සහ භාවිත රටා දැනගැනීම, පාරිභෝගික අදහස් පරීක්ෂා කර පළ කිරීම, ඔබ විසින් එවන විමසීම්වලට පිළිතුරු දීම, අනිසි භාවිත වැළැක්වීම සහ සේවාවේ විශ්වාසනීයත්වය පවත්වා ගැනීම සඳහා තොරතුරු භාවිත කරමු. ඔබේ පුද්ගලික තොරතුරු විකුණන්නේ නැත. Review එකක් සමඟ දුරකථන අංකය ප්‍රසිද්ධ නොකරමු.',
  },
  {
    title: '4. Reviews and public content',
    si: '4. Reviews සහ ප්‍රසිද්ධ කරන අන්තර්ගතය',
    body: 'When you submit a portfolio review, your name, phone number, rating and review text are sent to our database. Reviews are subject to moderation. If approved, your name, rating and review text may appear publicly on the relevant portfolio page. Your phone number is used for review administration and is not shown publicly. Please do not include private or sensitive information in a review. You can ask us to correct or remove a review using the contact details below.',
    sinhala: 'Portfolio Review එකක් යවන විට ඔබේ නම, දුරකථන අංකය, ඇගයීම සහ අදහස අපගේ Database එකට යැවේ. ඒවා පරීක්ෂා කිරීමෙන් පසු අනුමත කළහොත් ඔබේ නම, ඇගයීම සහ අදහස අදාළ Portfolio පිටුවේ ප්‍රසිද්ධ විය හැකියි. දුරකථන අංකය Review පරිපාලනය සඳහා පමණක් භාවිත කර ප්‍රසිද්ධ නොකරමු. Review තුළ රහස්‍ය හෝ සංවේදී තොරතුරු ඇතුළත් නොකරන්න. පළ කළ අදහසක් නිවැරදි කිරීමට හෝ ඉවත් කිරීමට පහත සම්බන්ධතාවයෙන් ඉල්ලීමක් කළ හැකියි.',
  },
  {
    title: '5. Project enquiries and external services',
    si: '5. Project විමසීම් සහ බාහිර සේවා',
    body: 'The project enquiry form is prepared in your browser. It does not submit or save the brief on our website database. If you choose “Send via WhatsApp” or “Send via Email”, the details are handed to the relevant app or service and are then handled under that provider’s privacy terms. The site also links to third-party services and platforms, which may include WhatsApp, Instagram, Facebook, Google Maps/Reviews, Google Drive and MEGA. Those services operate independently; review their own privacy policies before sharing information with them.',
    sinhala: 'Project Inquiry පෝරමයේ විස්තර මුලින්ම ඔබේ Browser එක තුළ සකස් වේ. ඒවා අපගේ වෙබ් අඩවියේ Database එකට ස්වයංක්‍රීයව යවන්නේ හෝ සුරකින්නේ නැත. “Send via WhatsApp” හෝ “Send via Email” තෝරාගත් විට පමණක් අදාළ App/සේවාවට යොමු වේ. වෙබ් අඩවියේ WhatsApp, Instagram, Facebook, Google Maps/Reviews, Google Drive සහ MEGA වැනි බාහිර සේවා සබැඳි තිබිය හැකියි. එම සේවාවන් ස්වාධීනව ක්‍රියාත්මක වන බැවින් ඒවාට තොරතුරු ලබාදීමට පෙර ඒවායේ Privacy Policy කියවන්න.',
  },
  {
    title: '6. Cookies and browser storage',
    si: '6. Cookies සහ Browser Storage',
    body: 'The public website currently uses browser storage rather than advertising cookies for its own visitor counting: a random visitor identifier is kept in localStorage, and a temporary session identifier is kept in sessionStorage. These identifiers help distinguish browsers and active visits; they are not intended to identify you by name. Authentication features, where used (for example, authorised administration), may use essential Supabase session cookies. We do not currently use the visitor identifiers to build advertising profiles. You can clear local and session storage through your browser settings, but visitor counts or session continuity may then reset.',
    sinhala: 'Public වෙබ් අඩවියේ Visitor ගණනය සඳහා දැනට Advertising Cookies වෙනුවට Browser Storage භාවිත කරයි. අහඹු Visitor ID එකක් localStorage තුළත් තාවකාලික Session ID එකක් sessionStorage තුළත් තබයි. මේවා Browser/Visit හඳුනාගැනීමට පමණක් වන අතර නමින් ඔබව හඳුනාගැනීමට අදහස් කර නැත. අවසරලත් Administration වැනි Authentication පහසුකම් භාවිත කරන විට අවශ්‍ය Supabase Session Cookies යෙදිය හැකියි. මෙම Visitor ID මත පදනම්ව දැන්වීම් Profile සකස් නොකරමු. Browser Settings හරහා Storage මකා දැමිය හැකි නමුත් Visitor ගණනය හෝ Session අඛණ්ඩතාව නැවත ආරම්භ විය හැකියි.',
  },
  {
    title: '7. Who may process information',
    si: '7. තොරතුරු සැකසීමට සම්බන්ධ සේවා සපයන්නන්',
    body: 'We use service providers to operate the website, including Vercel for website hosting and Supabase for database and related backend/storage services. These providers process information as needed to provide their services and under their own contractual and privacy terms. Depending on their infrastructure and your use of external links, information may be processed in countries outside Sri Lanka. We do not control the privacy practices of independent third-party platforms.',
    sinhala: 'වෙබ් අඩවිය Hosting කිරීම සඳහා Vercel ද, Database සහ අදාළ Backend/Storage සේවා සඳහා Supabase ද භාවිත කරමු. සේවා සැපයීමට අවශ්‍ය පරිදි එම සපයන්නන් ඔවුන්ගේ ගිවිසුම් හා Privacy Terms අනුව තොරතුරු සැකසිය හැකියි. ඔවුන්ගේ Infrastructure සහ ඔබ භාවිත කරන බාහිර සබැඳි අනුව තොරතුරු ශ්‍රී ලංකාවෙන් පිටත රටවලද සැකසිය හැකියි. ස්වාධීන තෙවන පාර්ශ්ව සේවාවන්ගේ රහස්‍යතා ක්‍රියාමාර්ග අප පාලනය නොකරමු.',
  },
  {
    title: '8. Retention and security',
    si: '8. තොරතුරු රඳවා තබාගැනීම සහ ආරක්ෂාව',
    body: 'We keep information only for as long as it is reasonably needed for the purposes described in this policy, to handle review moderation, maintain records and protect the website, or where a longer period is required by law. The public site does not currently publish a fixed deletion timetable for analytics records. We use access controls and service-provider security features, but no internet transmission or storage system can be guaranteed to be completely secure.',
    sinhala: 'මෙහි සඳහන් අරමුණු සඳහා අවශ්‍ය කාලය පමණක්, Review පරීක්ෂා කිරීම, වාර්තා පවත්වා ගැනීම, වෙබ් අඩවිය ආරක්ෂා කිරීම හෝ නීතියෙන් අවශ්‍ය වන කාලය තුළ පමණක් තොරතුරු රඳවා ගනිමු. Analytics වාර්තා මකාදමන නිශ්චිත කාලසටහනක් දැනට Public වෙබ් අඩවියේ ප්‍රකාශ කර නැත. ප්‍රවේශ පාලන සහ සේවා සපයන්නන්ගේ ආරක්ෂක පහසුකම් භාවිත කළත් අන්තර්ජාලය හරහා යැවීම හෝ ගබඩා කිරීම සියයට සියයක් ආරක්ෂිත බව සහතික කළ නොහැකියි.',
  },
  {
    title: '9. Your choices and privacy requests',
    si: '9. ඔබේ තේරීම් සහ පෞද්ගලිකත්ව ඉල්ලීම්',
    body: 'You may contact us to ask what review information you have provided, request a correction or deletion, or raise a concern about how information is handled. We may need to verify that the request relates to you before acting. Some records may need to be retained where required for legitimate operational, security or legal reasons. You can also clear browser storage or choose not to submit a review or enquiry. Rights and remedies under the Sri Lankan Personal Data Protection Act apply according to the provisions and commencement dates in force at the relevant time.',
    sinhala: 'ඔබ ලබාදුන් Review තොරතුරු පිළිබඳ විමසීමට, නිවැරදි කිරීමක් හෝ මකා දැමීමක් ඉල්ලීමට, නැතහොත් තොරතුරු භාවිතය පිළිබඳ ගැටලුවක් දැනුම් දීමට අප අමතන්න. ඉල්ලීම ක්‍රියාත්මක කිරීමට පෙර එය ඔබට අදාළ බව තහවුරු කිරීමට සිදුවිය හැකියි. නීතිමය, ආරක්ෂක හෝ සාධාරණ මෙහෙයුම් හේතු මත ඇතැම් වාර්තා තබාගැනීමට සිදුවිය හැකියි. Review හෝ Inquiry නොයැවීමටත් Browser Storage මකා දැමීමටත් ඔබට හැකියි. ශ්‍රී ලංකාවේ පුද්ගලික දත්ත ආරක්ෂණ පනත යටතේ හිමිවන අයිතිවාසිකම් අදාළ අවස්ථාවේ ක්‍රියාත්මක නීති විධිවිධාන අනුව බලපැවැත්වේ.',
  },
  {
    title: '10. Sri Lankan legal framework and updates',
    si: '10. ශ්‍රී ලංකාවේ නීතිමය රාමුව සහ යාවත්කාලීන කිරීම්',
    body: 'This policy is intended to explain our current website practices and our approach to the Personal Data Protection Act, No. 9 of 2022, as amended by the Personal Data Protection (Amendment) Act, No. 22 of 2025. Under the Gazette Order published on 22 July 2026, sections 2 and 3 and Parts I and III of the Act are scheduled to commence on 1 January 2027. Other provisions may commence on dates appointed by further Gazette Orders. We will review and update this notice as the law and our website practices change. This notice is not a legal opinion or a guarantee of compliance; independent legal advice may be appropriate for a formal compliance assessment.',
    sinhala: 'මෙම ප්‍රතිපත්තියෙන් අපගේ වර්තමාන වෙබ් අඩවි ක්‍රියාකාරකම් සහ 2025 අංක 22 දරන සංශෝධන පනත මඟින් සංශෝධිත 2022 අංක 9 දරන පුද්ගලික දත්ත ආරක්ෂණ පනත පිළිබඳ අපගේ ප්‍රවේශය පැහැදිලි කරයි. 2026 ජූලි 22 දින පළ කළ ගැසට් නියෝගය අනුව පනතේ 2 සහ 3 වගන්ති සහ I හා III කොටස් 2027 ජනවාරි 1 සිට ක්‍රියාත්මක වීමට නියමිතයි. අනෙකුත් කොටස් ඉදිරි ගැසට් නියෝග මඟින් නියම කරන දිනවල ක්‍රියාත්මක විය හැකියි. නීතිය හෝ වෙබ් අඩවියේ ක්‍රියාකාරකම් වෙනස් වන විට මෙම ප්‍රතිපත්තිය යාවත්කාලීන කරමු. මෙය නීතිමය උපදේශයක් හෝ පූර්ණ නීති අනුකූලතාව පිළිබඳ සහතිකයක් නොවේ.',
  },
]

export default function PrivacyPolicyPage() {
  const whatsapp = (SITE_CONFIG.whatsapp || '94781556575').replace(/\D/g, '')
  const email = SITE_CONFIG.email
  return (
    <main className="min-h-screen bg-[#090910] px-5 pb-24 pt-28 text-white md:px-10 md:pt-36">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#E9A46B] transition hover:text-white">← Back to RAVZEN</Link>
        <header className="mt-8 border-b border-[#D88A4E]/25 pb-8">
          <p className="text-xs font-bold uppercase tracking-[.28em] text-[#E9A46B]">RAVZEN GRAPHIC · LEGAL</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">Privacy Policy<span className="text-[#E9A46B]">.</span></h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/65">How we collect, use, store and protect information when you visit our website or interact with our services.</p>
          <p className="mt-5 text-xs text-white/45">Effective date: 23 December 2026 · Last updated: 23 December 2026</p>
          <p className="mt-5 rounded-xl border border-[#D88A4E]/20 bg-[#D88A4E]/[.06] p-4 text-sm leading-6 text-white/75">Please read this notice before submitting a review or contacting us. A Sinhala explanation follows each section. If the two versions differ, the English text is intended to be the controlling version.</p>
        </header>

        <div className="divide-y divide-white/10">
          {sections.map(section => (
            <section key={section.title} className="py-7">
              <h2 className="text-xl font-semibold text-white md:text-2xl">{section.title}</h2>
              <p className="mt-3 text-sm leading-7 text-white/75">{section.body}</p>
              <h3 className="mt-5 text-sm font-semibold text-[#E9A46B]">{section.si}</h3>
              <p className="mt-2 text-sm leading-7 text-white/65">{section.sinhala}</p>
            </section>
          ))}
        </div>

        <section className="mt-8 rounded-2xl border border-[#D88A4E]/25 bg-white/[.035] p-6 md:p-8">
          <p className="text-xs font-bold uppercase tracking-[.25em] text-[#E9A46B]">Privacy contact</p>
          <h2 className="mt-3 text-2xl font-semibold">Questions or a data request?</h2>
          <p className="mt-3 text-sm leading-7 text-white/70">Contact RAVZEN Graphic, Bibile, Uva Province, Sri Lanka. Please describe your request and include enough information for us to locate the relevant review or interaction. Do not send passwords or unnecessary identity documents.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent('Hello RAVZEN, I have a privacy-related request.')}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-[#D88A4E] px-5 py-3 text-sm font-semibold text-[#090910] transition hover:bg-[#E9A46B]">WhatsApp: +94 78 155 6575 ↗</a>
            {email && <a href={`mailto:${email}?subject=${encodeURIComponent('Privacy request — RAVZEN Graphic')}`} className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#E9A46B]">Email us ↗</a>}
          </div>
        </section>

        <p className="mt-8 text-xs leading-6 text-white/40">We may revise this policy when our services, technology or legal obligations change. The current version will always be published on this page.</p>
        <div className="mt-8 border-t border-white/10 pt-6 text-center">
          <Link href="/" className="text-sm font-medium text-[#E9A46B] hover:text-white">RAVZEN · Imagine. Create. Evolve.</Link>
        </div>
      </div>
    </main>
  )
}
