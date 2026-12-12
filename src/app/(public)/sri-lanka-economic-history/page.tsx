import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_CONFIG } from '@/config/site'

export const revalidate = 86400
export const metadata: Metadata = {
  title: { absolute: 'නිදහසින් පසු ශ්‍රී ලංකාව: රාජ්‍ය නායකයෝ සහ ආර්ථික ගමන්මඟ | RAVZEN' },
  description: '1948 සිට 2026 දක්වා ශ්‍රී ලංකාවේ රාජ්‍ය නායකත්වය, GDP වර්ධනය, උද්ධමනය, විදේශ ණය, විදේශ සංචිත සහ ආර්ථික ස්ථායිතාව පිළිබඳ මූලාශ්‍ර සහිත සිංහල විශ්ලේෂණයක්.',
  alternates: { canonical: '/sri-lanka-economic-history' },
  openGraph: { type: 'article', locale: 'si_LK', url: '/sri-lanka-economic-history', title: 'නිදහසින් පසු ශ්‍රී ලංකාව: රාජ්‍ය නායකයෝ සහ ආර්ථික ගමන්මඟ', description: '1948–2026 ශ්‍රී ලංකාවේ දේශපාලන හා ආර්ථික ඉතිහාසය දත්ත සමඟ.' },
}

type Point = { year: number; value: number }
function TrendChart({ title, unit, data, note }: { title: string; unit: string; data: Point[]; note: string }) {
  const width = 760, height = 250, pad = 34
  const min = Math.min(0, ...data.map(d => d.value))
  const max = Math.max(...data.map(d => d.value))
  const range = Math.max(1, max - min)
  const x = (i: number) => pad + (i / Math.max(1, data.length - 1)) * (width - pad * 2)
  const y = (v: number) => height - pad - ((v - min) / range) * (height - pad * 2)
  const points = data.map((d, i) => `${x(i)},${y(d.value)}`).join(' ')
  const zeroY = min < 0 ? y(0) : height - pad
  return <section className="rounded-2xl border border-white/10 bg-white/[.035] p-5 sm:p-7">
    <div className="flex flex-wrap items-end justify-between gap-2"><h3 className="text-lg font-bold sm:text-xl">{title}</h3><span className="text-xs text-white/55">{unit}</span></div>
    <div className="mt-5 overflow-x-auto"><svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={title} className="min-w-[620px] w-full">
      {[0, .25, .5, .75, 1].map(t => <line key={t} x1={pad} x2={width-pad} y1={pad+t*(height-pad*2)} y2={pad+t*(height-pad*2)} stroke="rgba(255,255,255,.10)" strokeDasharray="4 5" />)}
      {min < 0 && <line x1={pad} x2={width-pad} y1={zeroY} y2={zeroY} stroke="rgba(255,255,255,.38)" />}
      <polyline points={points} fill="none" stroke="#E9A46B" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
      {data.map((d,i) => <g key={d.year}><circle cx={x(i)} cy={y(d.value)} r="4.5" fill="#F5B77F" stroke="#111018" strokeWidth="2" /><text x={x(i)} y={height-7} fill="rgba(255,255,255,.58)" fontSize="11" textAnchor="middle">{d.year}</text><title>{d.year}: {d.value}{unit}</title></g>)}
    </svg></div>
    <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 sm:grid-cols-4 lg:grid-cols-6">{data.map(d => <div key={d.year} className="flex justify-between gap-2 border-b border-white/5 py-1 text-xs"><span className="text-white/55">{d.year}</span><strong className="tabular-nums text-white/85">{d.value.toLocaleString('en-US', { maximumFractionDigits: 1 })}</strong></div>)}</div>
    <p className="mt-4 text-xs leading-6 text-white/50">{note}</p>
  </section>
}

const gdp: Point[] = [
  {year:2015,value:5.0},{year:2016,value:4.5},{year:2017,value:3.6},{year:2018,value:3.3},{year:2019,value:-0.2},{year:2020,value:-4.6},{year:2021,value:4.2},{year:2022,value:-7.3},{year:2023,value:-2.0},{year:2024,value:5.0},{year:2025,value:5.0}
]
const inflation: Point[] = [
  {year:2015,value:0.9},{year:2016,value:3.8},{year:2017,value:6.6},{year:2018,value:4.3},{year:2019,value:4.3},{year:2020,value:4.6},{year:2021,value:7.0},{year:2022,value:50.4},{year:2023,value:16.5},{year:2024,value:1.6},{year:2025,value:0.2}
]
const reserves: Point[] = [
  {year:2017,value:7.96},{year:2018,value:6.92},{year:2019,value:7.64},{year:2020,value:5.66},{year:2021,value:3.14},{year:2022,value:1.90},{year:2023,value:4.39},{year:2024,value:6.12},{year:2025,value:6.84}
]
const debt: Point[] = [
  {year:2017,value:51.60},{year:2018,value:52.41},{year:2019,value:54.81},{year:2020,value:49.04},{year:2021,value:51.78},{year:2022,value:49.67},{year:2023,value:54.26},{year:2024,value:55.21},{year:2025,value:54.81}
]

const presidents = [
  ['විලියම් ගොපල්ලව','1972–1978','ජනරජයේ පළමු ජනාධිපති; විධායක නොවන ජනාධිපති ක්‍රමය.'],
  ['ජේ. ආර්. ජයවර්ධන','1978–1989','විධායක ජනාධිපති ක්‍රමය; විවෘත ආර්ථික ප්‍රතිපත්තිය ක්‍රියාත්මක කිරීම.'],
  ['රණසිංහ ප්‍රේමදාස','1989–1993','නිවාස, ග්‍රාමීය සංවර්ධන හා ඇඟලුම් කර්මාන්ත වැඩසටහන්.'],
  ['ඩී. බී. විජේතුංග','1993–1994','කෙටි අන්තර්කාලීන පාලනය; පෙර ආර්ථික ප්‍රතිපත්ති අඛණ්ඩව පවත්වාගෙන යාම.'],
  ['චන්ද්‍රිකා බණ්ඩාරනායක කුමාරතුංග','1994–2005','සාම ප්‍රයත්න, රාජ්‍ය ප්‍රතිසංස්කරණ හා 2001 ආර්ථික සංකෝචනය.'],
  ['මහින්ද රාජපක්ෂ','2005–2015','2009 යුද්ධය අවසන් වීම; විශාල යටිතල පහසුකම් ආයෝජන.'],
  ['මෛත්‍රීපාල සිරිසේන','2015–2019','රාජ්‍ය පාලන ප්‍රතිසංස්කරණ; 2019 පාස්කු ප්‍රහාරයෙන් සංචාරක ක්ෂේත්‍රයට බලපෑම්.'],
  ['ගෝඨාභය රාජපක්ෂ','2019–2022','බදු වෙනස්කම්, කොවිඩ්, විදේශ විනිමය අර්බුදය සහ 2022 ණය ගෙවීම් අත්හිටුවීම.'],
  ['රනිල් වික්‍රමසිංහ','2022–2024','IMF වැඩසටහන, ණය ප්‍රතිව්‍යුහගත කිරීම සහ ස්ථායීකරණ ප්‍රතිපත්ති.'],
  ['අනුර කුමාර දිසානායක','2024–වර්තමානය','ප්‍රතිසාධනය තිරසාර වර්ධනයක් බවට පත් කිරීමේ අභියෝගය.'],
] as const

const milestones = [
  ['1970','4.3%','$0.42B','$0.04B','2.1 මාස','පෙර-විවෘත ආර්ථික පසුබිම'],
  ['1977','4.2%','$0.86B','$0.28B','5.9 මාස','වෙළෙඳපොළ විවෘත කිරීමේ ආරම්භය'],
  ['1978','8.2%','$1.11B','$0.40B','5.6 මාස','විවෘත ආර්ථිකයේ මුල් වර්ධන උච්චය'],
  ['1989','2.3%','$5.15B','$0.29B','3.2 මාස','යුද්ධය සහ අභ්‍යන්තර අස්ථාවරත්වය'],
  ['1994','5.6%','$8.30B','$2.02B','7.2 මාස','පාලන මාරුව හා සාම ප්‍රයත්න'],
  ['2001','−1.5%','$8.37B','$1.34B','4.5 මාස','නිදහසින් පසු පළමු වාර්ෂික ආර්ථික සංකෝචනය'],
  ['2005','6.2%','—','—','—','සුනාමි පසුබිම සහ නව පාලනය'],
  ['2015','5.0%','—','—','—','ණය හා රාජ්‍ය මූල්‍ය පීඩන'],
  ['2019','−0.2%','$54.81B','$7.64B','6.3 මාස','පාස්කු ප්‍රහාරය සහ සංචාරක කම්පනය'],
  ['2020','−4.6%','$49.04B','$5.66B','6.4 මාස','කොවිඩ් සහ ආදායම් කඩා වැටීම'],
  ['2021','4.2%','$51.78B','$3.14B','3.6 මාස','විදේශ විනිමය හිඟය තීව්‍ර වීම'],
  ['2022','−7.3%','$49.67B','$1.90B','3.9 මාස','ආර්ථික අර්බුදය සහ ණය ගෙවීම් අත්හිටුවීම'],
  ['2023','−2.0%','$54.26B','$4.39B','6.7 මාස','ස්ථායීකරණය; ආර්ථිකය තවම සංකෝචනය වීම'],
  ['2024','5.0%','$55.21B','$6.12B','7.2 මාස','ප්‍රතිසාධනය'],
  ['2025','5.0%','$54.81B','$6.84B','6.9 මාස','වර්ධනය සහ සංචිත නැවත ගොඩනැගීම'],
] as const

export default function SriLankaEconomicHistoryPage() {
  const articleUrl = new URL('/sri-lanka-economic-history', SITE_CONFIG.url).toString()
  const schema = { '@context':'https://schema.org', '@type':'Article', headline:'නිදහසින් පසු ශ්‍රී ලංකාව: රාජ්‍ය නායකයෝ සහ ආර්ථික ගමන්මඟ', description:'1948–2026 ශ්‍රී ලංකාවේ දේශපාලන හා ආර්ථික ඉතිහාසය.', inLanguage:'si-LK', datePublished:'2026-12-13', dateModified:'2026-12-13', mainEntityOfPage:articleUrl, author:{'@type':'Organization',name:'RAVZEN DiGi Universe'}, publisher:{'@type':'Organization',name:'RAVZEN'} }
  return <main className="min-h-screen bg-[#090910] px-5 pb-24 pt-10 text-white md:px-10">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}} />
    <div className="mx-auto max-w-5xl">
      <Link href="/" className="text-sm text-[#E9A46B] hover:underline">← RAVZEN වෙත ආපසු</Link>
      <header className="border-b border-white/10 pb-10 pt-12">
        <p className="text-xs font-bold uppercase tracking-[.28em] text-[#E9A46B]">RAVZEN • HISTORY / ECONOMY / SRI LANKA</p>
        <h1 className="mt-6 text-3xl font-black leading-[1.55] sm:text-5xl">නිදහසින් පසු ශ්‍රී ලංකාව: රාජ්‍ය නායකයෝ සහ ආර්ථිකයේ නැඟීම්, වැටීම් හා අර්බුද</h1>
        <p className="mt-6 max-w-3xl text-lg leading-9 text-white/70">1948 සිට 2026 දක්වා ශ්‍රී ලංකාවේ දේශපාලන නායකත්වය, දළ දේශීය නිෂ්පාදිතය, උද්ධමනය, විදේශ ණය, විදේශ සංචිත සහ ආර්ථික ස්ථායිතාව පිළිබඳ මූලාශ්‍ර සහිත විමර්ශනයක්.</p>
        <div className="mt-6 flex flex-wrap gap-3 text-xs text-white/50"><span>2026 දෙසැම්බර් 13 යාවත්කාලීන කළේ</span><span>•</span><span>විනාඩි 18ක කියවීමක්</span><span>•</span><span>දත්ත අවසන් වසර: 2025</span></div>
      </header>

      <nav aria-label="ලිපියේ අන්තර්ගතය" className="my-10 rounded-2xl border border-white/10 bg-white/[.03] p-6">
        <h2 className="font-bold">ලිපියේ අන්තර්ගතය</h2>
        <ol className="mt-4 grid gap-2 text-sm leading-7 text-[#E9A46B] sm:grid-cols-2">
          {['නිදහස සහ ජනරජය','1948–1972 රාජ්‍ය නායකත්වය','ජනාධිපතිවරුන්ගේ පාලන කාලය','ආර්ථික දත්ත සහ වගු','වාර්ෂික ආර්ථික ප්‍රස්ථාර','2022 අර්බුදය','ආර්ථික ස්ථායිතාව මැනීම','නිගමනය සහ මූලාශ්‍ර'].map((t,i)=><li key={t}><a href={`#part-${i+1}`} className="hover:underline">{i+1}. {t}</a></li>)}
        </ol>
      </nav>

      <section id="part-1" className="mt-12 scroll-mt-8">
        <h2 className="text-2xl font-bold sm:text-3xl">1. නිදහස ලැබූ රටක සිට ජනරජයක් දක්වා</h2>
        <p className="mt-5 leading-9 text-white/80">ශ්‍රී ලංකාව 1948 පෙබරවාරි 4 දින බ්‍රිතාන්‍යයෙන් නිදහස ලැබීය. එහෙත් 1948 සිටම ජනාධිපතිවරයකු විසින් පාලනය කළ රටක් නොවීය. 1948 සිට 1972 දක්වා ලංකාව පොදු රාජ්‍ය මණ්ඩලය තුළ රාජාණ්ඩුමය ව්‍යවස්ථාමය පාලනයක් යටතේ පැවති අතර, රාජ්‍ය නායකයා බ්‍රිතාන්‍ය රජු හෝ රැජින වූ අතර දිවයිනේ නියෝජිතයා වූයේ ආණ්ඩුකාර ජනරාල්වරයාය. 1972 මැයි 22 දින ජනරජයක් බවට පත්වීමෙන් පසු විලියම් ගොපල්ලව මහතා ජනාධිපති ධුරයට පත්විය. 1978 පෙබරවාරි 4 දින විධායක ජනාධිපති ක්‍රමය ක්‍රියාත්මක විය.</p>
        <p className="mt-4 leading-9 text-white/80">ඒ නිසා මෙම ලිපිය 1948–1972 කාලය රාජ්‍ය නායකත්වය හා අගමැති පාලන ඉතිහාසය ලෙසත්, 1972 සිට ජනාධිපතිවරුන්ගේ ධුර කාලය ලෙසත් වෙන් කරයි. ජනාධිපති ධුරය සහ විධායක ජනාධිපති ධුරය එකම දෙයක් ලෙස නොසැලකීම ඉතිහාසය නිවැරදිව තේරුම් ගැනීමට වැදගත්ය.</p>
      </section>

      <section id="part-2" className="mt-12 scroll-mt-8">
        <h2 className="text-2xl font-bold sm:text-3xl">2. 1948–1972: ජනාධිපති ක්‍රමයට පෙර රාජ්‍ය නායකත්වය</h2>
        <p className="mt-5 leading-9 text-white/80">නිදහසෙන් පසු පළමු අගමැතිවරයා ඩී. එස්. සේනානායක මහතාය. ඉන්පසු ඩඩ්ලි සේනානායක, සර් ජෝන් කොතලාවල, එස්. ඩබ්ලිව්. ආර්. ඩී. බණ්ඩාරනායක, සිරිමාවෝ බණ්ඩාරනායක සහ නැවත ඩඩ්ලි සේනානායක ඇතුළු අගමැතිවරු රට පාලනය කළහ. 1970දී සිරිමාවෝ බණ්ඩාරනායක මහත්මිය අගමැති ධුරයට පත්වූ අතර, ඇගේ පාලන කාලය තුළ 1972 ජනරජ ව්‍යවස්ථාව හඳුන්වා දෙන ලදී.</p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10"><table className="w-full min-w-[560px] text-left text-sm"><thead className="bg-white/[.06] text-white/70"><tr><th className="p-3">කාලය</th><th className="p-3">රාජ්‍ය නායකත්වය</th><th className="p-3">අගමැති / ප්‍රධාන පාලකයා</th></tr></thead><tbody className="divide-y divide-white/10">{[['1948–1952','ජෝර්ජ් VI රජු','ඩී. එස්. සේනානායක / ඩඩ්ලි සේනානායක'],['1952–1954','දෙවන එලිසබෙත් රැජින','ඩඩ්ලි සේනානායක / සර් ජෝන් කොතලාවල'],['1954–1962','ආණ්ඩුකාර ජනරාල් සර් ඔලිවර් ගුණතිලක','සර් ජෝන් කොතලාවල / එස්. ඩබ්ලිව්. ආර්. ඩී. බණ්ඩාරනායක / ඩබ්ලිව්. දහනායක'],['1962–1972','ආණ්ඩුකාර ජනරාල් විලියම් ගොපල්ලව','සිරිමාවෝ බණ්ඩාරනායක / ඩඩ්ලි සේනානායක / සිරිමාවෝ බණ්ඩාරනායක']].map(r=><tr key={r[0]}><td className="p-3">{r[0]}</td><td className="p-3">{r[1]}</td><td className="p-3">{r[2]}</td></tr>)}</tbody></table></div>
        <p className="mt-4 text-sm leading-7 text-white/55">සටහන: මෙය එක් එක් ආණ්ඩුකාර ජනරාල්වරයාගේ සම්පූර්ණ නිල පත්කිරීම් දිනයන් වෙනුවට ඓතිහාසික කාල පරාස සාරාංශ කරන වගුවකි. 1948–1972 කාලයේ GDP සහ විදේශ ණය දත්ත සමාන අර්ථ දැක්වීම් යටතේ සෑම වසරකටම නොමැති බැවින්, ඒවා පසුව ඇති වගුවලට අනුමාන කර ඇතුළත් කර නැත.</p>
      </section>

      <section id="part-3" className="mt-12 scroll-mt-8">
        <h2 className="text-2xl font-bold sm:text-3xl">3. ශ්‍රී ලංකාවේ ජනාධිපතිවරු සහ පාලන කාලය</h2>
        <p className="mt-5 leading-9 text-white/80">පහත ලැයිස්තුව ශ්‍රී ලංකා පාර්ලිමේන්තුවේ නිල “Heads of State” වාර්තාවට අනුකූලව සකස් කර ඇත. ජනාධිපති ධුරයේ නිල ආරම්භ/අවසාන දිනයන් කිහිපයක් වගුවේ වසර පරාස ලෙස සරල කර දක්වා ඇත.</p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10"><table className="w-full min-w-[620px] text-left text-sm"><thead className="bg-white/[.06] text-white/70"><tr><th className="p-3">ජනාධිපතිවරයා</th><th className="p-3">ධුර කාලය</th><th className="p-3">කාලයේ ප්‍රධාන පසුබිම</th></tr></thead><tbody className="divide-y divide-white/10">{presidents.map(p=><tr key={p[0]}><td className="p-3 font-semibold">{p[0]}</td><td className="p-3 whitespace-nowrap">{p[1]}</td><td className="p-3 leading-7 text-white/70">{p[2]}</td></tr>)}</tbody></table></div>
        <p className="mt-4 leading-8 text-white/75">විලියම් ගොපල්ලව මහතාගේ කාලය තුළ විධායක බලය අගමැතිවරයා සහ කැබිනට් මණ්ඩලය සතුව පැවතිණි. ජේ. ආර්. ජයවර්ධන මහතා 1978දී විධායක ජනාධිපති ක්‍රමයේ පළමු ජනාධිපතිවරයා විය. 2022දී ගෝඨාභය රාජපක්ෂ මහතා ඉල්ලා අස්වීමෙන් පසු රනිල් වික්‍රමසිංහ මහතා පාර්ලිමේන්තුව විසින් ජනාධිපති ලෙස තෝරා පත්කර ගන්නා ලදී.</p>
      </section>

      <section id="part-4" className="mt-12 scroll-mt-8">
        <h2 className="text-2xl font-bold sm:text-3xl">4. ජනාධිපතිවරුන්ගේ කාලය තුළ ආර්ථිකයේ වෙනස්වීම්</h2>
        <h3 className="mt-7 text-xl font-bold text-[#E9A46B]">විලියම් ගොපල්ලව (1972–1978)</h3><p className="mt-3 leading-9 text-white/80">1970 දශකයේ මුල් භාගයේදී ආනයන පාලනය, විදේශ විනිමය හිඟය, රාජ්‍ය මැදිහත්වීම සහ 1973–74 ලෝක තෙල් හා භාණ්ඩ මිල කම්පන ආර්ථිකයට බලපෑවේය. 1973දී වාර්ෂික උද්ධමනය ඉහළ ගිය අතර, 1975දී නිල සංචිත ආනයන මාස 1.7කට පමණක් ප්‍රමාණවත් විය. මේවා ආර්ථිකය බාහිර කම්පනවලට කොතරම් සංවේදීද යන්න පෙන්වයි.</p>
        <h3 className="mt-7 text-xl font-bold text-[#E9A46B]">ජේ. ආර්. ජයවර්ධන (1978–1989)</h3><p className="mt-3 leading-9 text-white/80">1977දී ආරම්භ කළ විවෘත ආර්ථික ප්‍රතිපත්තිය, අපනයන සැකසුම් කලාප, විදේශ ආයෝජන සහ මහවැලි සංවර්ධන ව්‍යාපෘතිය මඟින් ආර්ථික ව්‍යුහය වෙනස් කළේය. 1978දී GDP වර්ධනය 8.2%ක් විය. එහෙත් ආනයන ඉල්ලුම, විදේශ ණය අවශ්‍යතාව සහ 1983න් පසු දිගුකාලීන යුද්ධය රාජ්‍ය වියදම් හා ආයෝජන පරිසරයට පීඩනයක් ඇති කළේය.</p>
        <h3 className="mt-7 text-xl font-bold text-[#E9A46B]">රණසිංහ ප්‍රේමදාස (1989–1993) සහ ඩී. බී. විජේතුංග (1993–1994)</h3><p className="mt-3 leading-9 text-white/80">ප්‍රේමදාස පාලනය යටතේ නිවාස, ග්‍රාමීය සංවර්ධන සහ ඇඟලුම් කර්මාන්ත වැඩසටහන් ඉදිරියට ගියේය. එහෙත් උතුරු-නැගෙනහිර යුද්ධය හා දකුණේ අභ්‍යන්තර ගැටුම් ආරක්ෂක වියදම් සහ ව්‍යාපාරික අවිනිශ්චිතතාව වැඩි කළේය. 1993දී ජනාධිපති ප්‍රේමදාස ඝාතනය වීමෙන් පසු ඩී. බී. විජේතුංග මහතා ජනාධිපති විය. ඔහුගේ ධුර කාලය කෙටි වූ බැවින් දිගුකාලීන ප්‍රතිපත්ති ප්‍රතිඵල තනිව වෙන්කර මැනීම අපහසුය.</p>
        <h3 className="mt-7 text-xl font-bold text-[#E9A46B]">චන්ද්‍රිකා බණ්ඩාරනායක කුමාරතුංග (1994–2005)</h3><p className="mt-3 leading-9 text-white/80">සාම සාකච්ඡා, ආර්ථික විවෘතභාවය සහ සමාජ සුබසාධනය මෙම කාලයේ ප්‍රධාන සාකච්ඡා මාතෘකා විය. 2001දී ශ්‍රී ලංකාවේ සැබෑ GDP වර්ධනය −1.5%ක් ලෙස සටහන් විය. එය ගෝලීය මන්දගාමීත්වය, දේශීය ආරක්ෂක හා බලශක්ති ගැටලු සහ ආයෝජන අඩාල වීම ඇතුළු සාධක කිහිපයක එකතුවකි.</p>
        <h3 className="mt-7 text-xl font-bold text-[#E9A46B]">මහින්ද රාජපක්ෂ (2005–2015)</h3><p className="mt-3 leading-9 text-white/80">2009දී යුද්ධය අවසන් වීමෙන් පසු සංචාරක කර්මාන්තය, ඉදිකිරීම් සහ යටිතල පහසුකම් ආයෝජන වර්ධනය විය. අධිවේගී මාර්ග, වරාය, ගුවන් තොටුපළ සහ විදුලිබල ව්‍යාපෘති රටේ ප්‍රාග්ධන වියදම් ඉහළ නැංවීය. ඒ සමඟම විදේශ ණය ව්‍යුහය, ව්‍යාපෘතිවල ප්‍රතිලාභ, වාණිජ ණය පිරිවැය සහ රාජ්‍ය ව්‍යවසායවල මූල්‍ය තත්ත්වය පිළිබඳ ප්‍රශ්න මතු විය. යුද්ධය අවසන් වීම ආර්ථික අවදානම් සියල්ල අවසන් කළේ නැත.</p>
        <h3 className="mt-7 text-xl font-bold text-[#E9A46B]">මෛත්‍රීපාල සිරිසේන (2015–2019)</h3><p className="mt-3 leading-9 text-white/80">මෙම පාලන කාලයේදී රාජ්‍ය පාලන ප්‍රතිසංස්කරණ සහ ජාත්‍යන්තර සබඳතා ප්‍රමුඛ විය. එහෙත් රාජ්‍ය ණය ගෙවීම්, අයවැය හිඟය සහ විදේශ විනිමය අවශ්‍යතා අඛණ්ඩ අභියෝග විය. 2019 පාස්කු ඉරිදා ප්‍රහාර මාලාව සංචාරක කර්මාන්තයට දැඩි බලපෑමක් කළ අතර, එම වසරේ ආර්ථික වර්ධනය −0.2%ක් විය.</p>
        <h3 className="mt-7 text-xl font-bold text-[#E9A46B]">ගෝඨාභය රාජපක්ෂ (2019–2022)</h3><p className="mt-3 leading-9 text-white/80">2019 අග භාගයේ බදු අඩුකිරීම් රාජ්‍ය ආදායමට බලපෑ අතර, කොවිඩ්-19 වසංගතය සංචාරක, විදේශ රැකියා සහ වෙළෙඳ ආදායම් මාර්ගවලට පහර දුන්නේය. 2021දී රසායනික පොහොර ආනයනය සම්බන්ධ හදිසි ප්‍රතිපත්ති වෙනස කෘෂිකර්මාන්තයේ නිෂ්පාදන අවදානම් වැඩි කළේය. විදේශ විනිමය හිඟය, ඉන්ධන හා අත්‍යවශ්‍ය භාණ්ඩ හිඟය සහ ඉහළ උද්ධමනය 2022දී දැවැන්ත අර්බුදයකට පරිවර්තනය විය. 2022 අප්‍රේල් මාසයේදී රජය විදේශ ණය සේවාකරණය තාවකාලිකව අත්හිටුවන බව නිවේදනය කළේය.</p>
        <h3 className="mt-7 text-xl font-bold text-[#E9A46B]">රනිල් වික්‍රමසිංහ (2022–2024)</h3><p className="mt-3 leading-9 text-white/80">IMF Extended Fund Facility වැඩසටහන, බදු සහ බලශක්ති මිල ප්‍රතිසංස්කරණ, ණය ප්‍රතිව්‍යුහගත කිරීම සහ සංචිත නැවත ගොඩනැගීම මෙම කාලයේ ප්‍රධාන ක්‍රියාමාර්ග විය. 2023දී ආර්ථිකය තවදුරටත් සංකෝචනය වූ නමුත් 2024දී 5%ක පමණ වර්ධනයක් වාර්තා විය. ස්ථායීකරණය හා ජනතාවගේ ජීවන වියදම අඩු කිරීම අතර ඇති ආතතිය මෙම කාලයේ ප්‍රධාන අභියෝගයක් විය.</p>
        <h3 className="mt-7 text-xl font-bold text-[#E9A46B]">අනුර කුමාර දිසානායක (2024–වර්තමානය)</h3><p className="mt-3 leading-9 text-white/80">2024 සැප්තැම්බර් 22 දින ජනාධිපති ධුරයට පත්වූ අනුර කුමාර දිසානායක මහතාගේ පාලන කාලය තුළ ප්‍රධාන ප්‍රශ්නය වන්නේ ආර්ථික ස්ථායීකරණය නිෂ්පාදන, අපනයන සහ රැකියා වර්ධනය මත පදනම් වූ තිරසාර සංවර්ධනයක් බවට පත් කිරීමයි. මෙම ලිපියේ නවතම සම්පූර්ණ වාර්ෂික සංඛ්‍යාලේඛන 2025 වසරට අදාළ වන අතර, 2026 වසරේ සම්පූර්ණ වාර්ෂික ප්‍රතිඵල තවමත් මෙහි ඇතුළත් කර නැත.</p>
      </section>

      <section id="part-5" className="mt-12 scroll-mt-8">
        <h2 className="text-2xl font-bold sm:text-3xl">5. ආර්ථික දර්ශක: සංඛ්‍යාත්මක වගු සහ වාර්ෂික ප්‍රස්ථාර</h2>
        <p className="mt-5 leading-9 text-white/80">GDP වර්ධනයෙන් ආර්ථික නිෂ්පාදනයේ සැබෑ වෙනස මනිනු ලබයි. උද්ධමනයෙන් මිල මට්ටමේ වෙනස්වීම පෙන්වයි. විදේශ සංචිත රටකට ආනයන ගෙවීම් සහ බාහිර ණය ගෙවීම් සඳහා තිබෙන කෙටි කාලීන විදේශ විනිමය ආරක්ෂාව පිළිබිඹු කරයි. සමස්ත විදේශ ණය යනු රජයේ විදේශ ණයට පමණක් සීමා නොවන අතර, බැංකු සහ පෞද්ගලික අංශයේ විදේශ වගකීම්ද ඇතුළත් විය හැකිය.</p>
        <div className="my-7 rounded-2xl border border-[#E9A46B]/25 bg-[#E9A46B]/[.06] p-5 text-sm leading-7 text-white/75"><strong className="text-[#E9A46B]">දත්ත කියවීමේ වැදගත් සීමාව:</strong> ශ්‍රී ලංකාවේ ජාතික ගිණුම් පදනම් වසර 1970, 1982, 1996, 2002, 2010 සහ 2015දී සංශෝධනය කර ඇත. එබැවින් දශක ගණනාවක GDP මට්ටම් සෘජුව එකම පදනමකින් සැසඳිය නොහැක. පහත වර්ධන අනුපාත CBSL විසින් ප්‍රකාශිත අදාළ වසරේ පදනම අනුව දක්වා ඇත. උද්ධමන වගුවේ 2015–2025 සඳහා NCPI වාර්ෂික සාමාන්‍ය අගය භාවිත කර ඇත.</div>
        <div className="mt-7 overflow-x-auto rounded-2xl border border-white/10"><table className="w-full min-w-[760px] text-left text-sm"><caption className="p-4 text-left font-semibold text-white">තෝරාගත් වසරවල ප්‍රධාන ආර්ථික දර්ශක</caption><thead className="bg-white/[.06] text-white/70"><tr><th className="p-3">වසර</th><th className="p-3">සැබෑ GDP වර්ධනය</th><th className="p-3">සමස්ත විදේශ ණය (USD)</th><th className="p-3">දළ නිල සංචිත (USD)</th><th className="p-3">සංචිතවලින් ආනයන මාස</th><th className="p-3">ආර්ථික පසුබිම</th></tr></thead><tbody className="divide-y divide-white/10">{milestones.map(r=><tr key={r[0]}><td className="p-3 font-semibold">{r[0]}</td><td className="p-3 tabular-nums">{r[1]}</td><td className="p-3 tabular-nums">{r[2]}</td><td className="p-3 tabular-nums">{r[3]}</td><td className="p-3 tabular-nums">{r[4]}</td><td className="p-3 text-white/65">{r[5]}</td></tr>)}</tbody></table></div>
        <p className="mt-3 text-xs leading-6 text-white/50">සටහන: ණය හා සංචිත අගයන් බිලියන USD වලින් වටකුරු කර ඇත. 1970–1994 සඳහා CBSL ඓතිහාසික වගුවේ වාර්ෂික අගයන් භාවිත කර ඇත. 2005 සහ 2015 වැනි පේළිවල අගයන් “—” ලෙස දක්වා ඇත්තේ මෙම සංක්ෂිප්ත වගුවේ එකම දත්ත පදනමකින් තහවුරු කළ අගයක් ඇතුළත් නොකළ නිසාය; එය ශූන්‍යයක් නොවේ. 2012 සිට සමස්ත විදේශ ණය වෙළෙඳපොළ වටිනාකම මත ගණනය කර ඇති බව CBSL සඳහන් කරයි.</p>
        <div className="mt-8 grid gap-5">
          <TrendChart title="වාර්ෂික සැබෑ GDP වර්ධන වේගය" unit="%" data={gdp} note="මූලාශ්‍රය: CBSL Annual Economic Review 2025, Special Statistical Appendix, National Output. 2015–2025 වාර්ෂික ප්‍රකාශිත අගයන්; 2025 අගය තාවකාලිකය." />
          <TrendChart title="උද්ධමනය – NCPI වාර්ෂික සාමාන්‍ය වෙනස" unit="%" data={inflation} note="මූලාශ්‍රය: CBSL Annual Economic Review 2025, Key Economic Indicators. වාර්ෂික සාමාන්‍ය උද්ධමනයයි; වසර අවසාන මාසික/වසරින් වසර අගය නොවේ. 2025 අගය තාවකාලිකය." />
          <TrendChart title="දළ නිල විදේශ සංචිත" unit="USD බිලියන" data={reserves} note="මූලාශ්‍රය: CBSL Special Statistical Appendix, External Sector Table 5. වසර අවසාන දළ නිල සංචිත; 2025 අගය තාවකාලිකය. සංචිතයේ සංයුතිය සහ swap/වෙනත් වගකීම් නිසා දළ සංචිතය භාවිත කළ හැකි ශුද්ධ සංචිතයට සමාන නොවේ." />
          <TrendChart title="සමස්ත විදේශ ණය" unit="USD බිලියන" data={debt} note="මූලාශ්‍රය: CBSL Special Statistical Appendix, External Sector Table 5. 2012 සිට වෙළෙඳපොළ වටිනාකම මත පදනම් වූ අගයන්. මෙය රජයේ විදේශ ණය පමණක් නොව සමස්ත ආර්ථිකයේ විදේශ ණය වේ." />
        </div>
      </section>

      <section id="part-6" className="mt-12 scroll-mt-8">
        <h2 className="text-2xl font-bold sm:text-3xl">6. 2022 ආර්ථික අර්බුදය: එකම හේතුවක් නොව හේතු එකතුවක්</h2>
        <p className="mt-5 leading-9 text-white/80">2022 අර්බුදය හදිසියේ එක් දිනක ඇති වූවක් නොවේ. දිගුකාලීන රාජ්‍ය මූල්‍ය හිඟය, බදු ආදායම් පහත වැටීම, විදේශ ණය ගෙවීම් කාලසටහන්, ප්‍රමාණවත් අපනයන සහ විදේශ ආදායම් නොමැති වීම, සංචාරක ආදායමට ඇති වූ කම්පන, විදේශ ප්‍රේෂණවල වෙනස්වීම්, විනිමය අනුපාතය පාලනය කිරීමේ ප්‍රතිපත්ති සහ 2022 ලෝක බලශක්ති හා ආහාර මිල ඉහළ යාම යන කරුණු එකිනෙකට බලපා තිබේ.</p>
        <p className="mt-4 leading-9 text-white/80">2022දී රුපියලේ දැඩි අවප්‍රමාණය, ඉන්ධන හා ඖෂධ හිඟය, විදුලි කප්පාදු සහ ඉහළ උද්ධමනය ජනතාවගේ සැබෑ ආදායම අඩු කළේය. විදේශ ණය ගෙවීම් අත්හිටුවීම රටේ ණය තිරසාරභාවය පිළිබඳ ගැටලුව ජාත්‍යන්තරව තහවුරු කළේය. 2023දී ආර්ථිකය තවදුරටත් සංකෝචනය වුවද, පසුව විදේශ සංචිත සහ ආර්ථික ක්‍රියාකාරකම් යළි ඉහළ යාම ආරම්භ විය.</p>
      </section>

      <section id="part-7" className="mt-12 scroll-mt-8">
        <h2 className="text-2xl font-bold sm:text-3xl">7. ආර්ථික ස්ථායිතාව මැනිය යුත්තේ කෙසේද?</h2>
        <ul className="mt-5 list-disc space-y-4 pl-6 leading-8 text-white/80">
          <li><strong>වර්ධනය:</strong> GDP වර්ධනය ධනාත්මකද යන්න පමණක් නොව, එය රැකියා, ඵලදායිතාව සහ සැබෑ වැටුප් වැඩි කරන්නේද යන්න සොයා බැලිය යුතුය.</li>
          <li><strong>උද්ධමනය:</strong> උද්ධමනය පහත වැටීමෙන් මිල මට්ටම පෙර තත්ත්වයට පැමිණෙන්නේ නැත. එයින් අදහස් වන්නේ මිල ඉහළ යන වේගය අඩුවීම පමණි.</li>
          <li><strong>විදේශ සංචිත:</strong> සංචිත ප්‍රමාණය සමඟ ආනයන ආවරණ මාස, ශුද්ධ සංචිත, swap සහ වෙනත් කෙටි කාලීන වගකීම්ද සලකා බැලිය යුතුය.</li>
          <li><strong>ණය:</strong> ණය ප්‍රමාණය පමණක් නොව, ණය/GDP අනුපාතය, විදේශ විනිමය ආදායමට සාපේක්ෂ ණය සේවාකරණය, පොලී පිරිවැය සහ කල්පිරීම් ව්‍යුහය වැදගත්ය.</li>
          <li><strong>රාජ්‍ය මූල්‍යය:</strong> බදු ආදායම, ප්‍රාථමික අයවැය ශේෂය, රාජ්‍ය වියදම්වල ගුණාත්මකභාවය සහ රාජ්‍ය ව්‍යවසායවල අවදානම් අත්‍යවශ්‍යය.</li>
          <li><strong>සමාජ ප්‍රතිඵල:</strong> දරිද්‍රතාව, පෝෂණය, අධ්‍යාපනය, සෞඛ්‍යය සහ ජනතාවගේ මිලදී ගැනීමේ හැකියාව නොසලකා GDP පමණක් මත ආර්ථික සාර්ථකත්වය තීරණය කළ නොහැක.</li>
        </ul>
        <p className="mt-5 leading-9 text-white/80">එබැවින් එක් ජනාධිපතිවරයකුගේ පාලන කාලය තුළ GDP ඉහළ ගිය බව පමණක් ඔහුගේ ආර්ථික කළමනාකරණය සාර්ථක බවට සාක්ෂියක් නොවේ. එසේම GDP පහත වැටීමක් පමණක් එම පාලකයාගේ තීරණවල ප්‍රතිඵලයක් බවද තහවුරු නොකරයි. පෙර පාලනවලින් උරුම වූ ණය, ප්‍රතිපත්ති ප්‍රමාද, යුද්ධය, ස්වාභාවික විපත් සහ ලෝක ආර්ථික කම්පන ද විශ්ලේෂණයට ඇතුළත් කළ යුතුය.</p>
      </section>

      <section id="part-8" className="mt-12 scroll-mt-8">
        <h2 className="text-2xl font-bold sm:text-3xl">8. නිගමනය: ශ්‍රී ලංකාව ඉගෙන ගත යුතු පාඩම</h2>
        <p className="mt-5 leading-9 text-white/80">1948 සිට 2026 දක්වා ශ්‍රී ලංකාවේ ආර්ථික ගමන එකම රේඛාවක ගමන් කළේ නැත. විවෘත ආර්ථිකය නව වෙළෙඳ සහ ආයෝජන අවස්ථා විවෘත කළේය. යටිතල පහසුකම් සංවර්ධනය රටේ භෞතික පරිසරය වෙනස් කළේය. යුද්ධය සහ අභ්‍යන්තර ගැටුම් විශාල මානව හා ආර්ථික පිරිවැයක් ඇති කළේය. ණය මත වර්ධනය පවත්වාගෙන යාමේ සීමා 2022 අර්බුදය තුළ පැහැදිලි විය.</p>
        <p className="mt-4 leading-9 text-white/80">අනාගතයේදී ශ්‍රී ලංකාවට අවශ්‍ය වන්නේ විදේශ ණය මත පමණක් රඳා නොසිටින, අපනයන ආදායම් පුළුල් කරන, කෘෂිකර්මාන්තය හා කර්මාන්ත ඵලදායිතාව ඉහළ නංවන, නව තාක්ෂණය හා සේවා අපනයනය වර්ධනය කරන, රාජ්‍ය මූල්‍ය විනය පවත්වාගෙන යන සහ සමාජ ආරක්ෂාව සුරක්ෂිත කරන ආර්ථිකයකි.</p>
        <p className="mt-4 leading-9 font-semibold text-[#E9A46B]">ඉතිහාසය කියවීමේ අරමුණ අතීතයට දේශපාලන ලකුණු ලබාදීම නොව, අනාගතයේදී එම වැරදි නැවත සිදු නොවීමට දත්තවලින් පාඩම් ඉගෙන ගැනීමයි.</p>
      </section>

      <section className="mt-14 rounded-2xl border border-white/10 bg-white/[.035] p-6 sm:p-8">
        <h2 className="text-xl font-bold">දත්ත ක්‍රමවේදය සහ සීමාවන්</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-white/65">
          <li>GDP වර්ධනය: සැබෑ (constant-price) වාර්ෂික වර්ධන අනුපාතය. පදනම් වසර වෙනස්වීම් නිසා දිගුකාලීන ශ්‍රේණිවල break points ඇත.</li>
          <li>උද්ධමනය: 2015–2025 ප්‍රස්ථාරයට NCPI වාර්ෂික සාමාන්‍ය වෙනස භාවිත කර ඇත. 2022 වසර අවසාන උද්ධමනය සමඟ එය පටලවා නොගත යුතුය.</li>
          <li>විදේශ ණය: සමස්ත බාහිර ණය (Total External Debt) මිස මධ්‍යම රජයේ විදේශ ණය පමණක් නොවේ. 2012 සිට වෙළෙඳපොළ වටිනාකම අනුව වාර්තා කිරීමේ වෙනස සැලකිල්ලට ගත යුතුය.</li>
          <li>විදේශ සංචිත: වසර අවසාන Gross Official Reserves. දළ සංචිතය භාවිත කළ හැකි ශුද්ධ සංචිතයට සමාන නොවේ.</li>
          <li>2025 වාර්ෂික ආර්ථික දත්ත කිහිපයක් CBSL විසින් provisional ලෙස සලකුණු කර ඇත; ඉදිරි සංශෝධනවලදී වෙනස් විය හැක.</li>
          <li>1948–1958 GDP වර්ධන ඇස්තමේන්තු වෙනම ඓතිහාසික අධ්‍යයනයකින් ගණනය කර ඇති අතර, 1959 සිට CBSL ජාතික ගිණුම් ඇස්තමේන්තු ආරම්භ වේ. ඒ නිසා පැරණි වසරවලට පසුව ඇති එකම දත්ත පද්ධතිය බලෙන් යොදා නැත.</li>
        </ul>
      </section>

      <section className="mt-12 border-t border-white/10 pt-8">
        <h2 className="text-xl font-bold">ප්‍රධාන මූලාශ්‍ර සහ වැඩිදුර කියවීම</h2>
        <ol className="mt-5 list-decimal space-y-4 pl-5 text-sm leading-7 text-white/70">
          <li><a className="text-[#E9A46B] underline" href="https://www.parliament.lk/en/learn/handbook-of-parliament/heads-of-state" target="_blank" rel="noopener noreferrer">ශ්‍රී ලංකා පාර්ලිමේන්තුව – Heads of State</a> (ජනාධිපතිවරුන් සහ රාජ්‍ය නායකයන්ගේ නිල කාලසටහන).</li>
          <li><a className="text-[#E9A46B] underline" href="https://www.cbsl.gov.lk/en/publications/economic-and-financial-reports/annual-economic-review/annual-economic-review-2025" target="_blank" rel="noopener noreferrer">ශ්‍රී ලංකා මහ බැංකුව – Annual Economic Review 2025</a> (ජාතික ගිණුම්, උද්ධමනය, සංචිත, විදේශ ණය සහ රාජ්‍ය මූල්‍ය දත්ත).</li>
          <li><a className="text-[#E9A46B] underline" href="https://www.cbsl.gov.lk/sites/default/files/cbslweb_documents/publications/aer/2025/en/Full_Text.pdf" target="_blank" rel="noopener noreferrer">CBSL Annual Economic Review 2025 – Full Report PDF</a> (විශේෂ සංඛ්‍යාන උපග්‍රන්ථය, National Output, Prices සහ External Sector වගු).</li>
          <li><a className="text-[#E9A46B] underline" href="https://www.cbsl.gov.lk/en/publications/economic-and-financial-reports/annual-economic-review/annual-economic-review-2025/special-statistical-appendix" target="_blank" rel="noopener noreferrer">CBSL – Special Statistical Appendix 2025</a> (දිගුකාලීන වාර්ෂික දත්ත වගු).</li>
          <li><a className="text-[#E9A46B] underline" href="https://www.statistics.gov.lk/Publication/Economic-Statistics-2025" target="_blank" rel="noopener noreferrer">ජන හා සංඛ්‍යාලේඛන දෙපාර්තමේන්තුව – Economic Statistics of Sri Lanka 2025</a>.</li>
          <li><a className="text-[#E9A46B] underline" href="https://www.imf.org/en/Countries/LKA" target="_blank" rel="noopener noreferrer">ජාත්‍යන්තර මූල්‍ය අරමුදල – Sri Lanka Country Page</a> (IMF වැඩසටහන සහ ආර්ථික සමාලෝචන).</li>
          <li><a className="text-[#E9A46B] underline" href="https://data.worldbank.org/country/sri-lanka" target="_blank" rel="noopener noreferrer">ලෝක බැංකුව – Sri Lanka Data</a> (ජාත්‍යන්තරව සැසඳිය හැකි සංවර්ධන දර්ශක).</li>
          <li><a className="text-[#E9A46B] underline" href="https://research.dulajmendis.com/data/gdp-long-run/" target="_blank" rel="noopener noreferrer">Dulaj Mendis Research – GDP Long-run Dataset</a> (CBSL ප්‍රකාශිත දිගුකාලීන GDP ශ්‍රේණි සහ පදනම් වසර පිළිබඳ පැහැදිලි කිරීම).</li>
        </ol>
        <p className="mt-7 text-xs leading-6 text-white/45">මෙම ලිපිය RAVZEN DiGi Universe සඳහා පොදු නිල මූලාශ්‍ර ඇසුරින් සකස් කළ ස්වාධීන අධ්‍යාපනික විශ්ලේෂණයකි. දේශපාලන පක්ෂයකට හෝ පුද්ගලයකුට පක්ෂපාතී නිර්දේශයක් නොවේ. සංඛ්‍යාලේඛන ප්‍රකාශිත මූලාශ්‍රවල සංශෝධන අනුව වෙනස් විය හැක.</p>
      </section>
      <footer className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/40">RAVZEN DiGi Universe · Imagine. Create. Evolve.</footer>
    </div>
  </main>
}
