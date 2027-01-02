// Publisher allowlist: RSS and trend links are data, never trusted as instructions or arbitrary URLs.
const TRUSTED_HOSTS = [
  'blog.google','github.blog','www.microsoft.com','openai.com','www.openai.com',
  'feeds.bbci.co.uk','www.bbc.com','www.bbc.co.uk','bbc.com','bbc.co.uk',
  'www.reuters.com','reuters.com','apnews.com','www.apnews.com',
  'www.theverge.com','theverge.com','feeds.arstechnica.com','arstechnica.com','www.arstechnica.com','www.wired.com','wired.com',
  'techcrunch.com','www.techcrunch.com','www.cnet.com','cnet.com','www.engadget.com','engadget.com',
  'www.technologyreview.com','technologyreview.com','news.mit.edu',
  'www.nature.com','nature.com','www.science.org','science.org',
  'www.cbsl.gov.lk','cbsl.gov.lk','api.worldbank.org','www.worldbank.org','worldbank.org',
  'www.imf.org','imf.org','www.statistics.gov.lk','statistics.gov.lk',
]
type Feed = { name: string; url: string; hosts: string[] }
export const FEEDS: Feed[] = [
  { name: 'Google Blog AI', url: 'https://blog.google/technology/ai/rss/', hosts: ['blog.google'] },
  { name: 'GitHub Engineering', url: 'https://github.blog/category/engineering/feed/', hosts: ['github.blog'] },
  { name: 'Microsoft Research', url: 'https://www.microsoft.com/en-us/research/feed/', hosts: ['www.microsoft.com'] },
  { name: 'OpenAI News', url: 'https://openai.com/news/rss.xml', hosts: ['openai.com'] },
  { name: 'BBC Technology', url: 'https://feeds.bbci.co.uk/news/technology/rss.xml', hosts: ['feeds.bbci.co.uk', 'www.bbc.com', 'www.bbc.co.uk'] },
  { name: 'BBC World', url: 'https://feeds.bbci.co.uk/news/world/rss.xml', hosts: ['feeds.bbci.co.uk', 'www.bbc.com', 'www.bbc.co.uk'] },
  { name: 'The Verge', url: 'https://www.theverge.com/rss/index.xml', hosts: ['www.theverge.com'] },
  { name: 'TechCrunch', url: 'https://techcrunch.com/feed/', hosts: ['techcrunch.com', 'www.techcrunch.com'] },
  { name: 'Ars Technica', url: 'https://feeds.arstechnica.com/arstechnica/technology-lab', hosts: ['feeds.arstechnica.com', 'arstechnica.com', 'www.arstechnica.com'] },
  { name: 'MIT Technology Review', url: 'https://www.technologyreview.com/feed/', hosts: ['www.technologyreview.com'] },
  { name: 'WIRED', url: 'https://www.wired.com/feed/rss', hosts: ['www.wired.com'] },
  { name: 'Engadget', url: 'https://www.engadget.com/rss.xml', hosts: ['www.engadget.com'] },
]
export type SourceReference = { title: string; url: string; publisher: string }
export type Source = {
  title: string; url: string; publishedAt: string; name: string; text: string;
  hosts: string[]; kind?: 'feed' | 'data'; references?: SourceReference[]
}
export type TrendCandidate = { topic: string; geo: string; traffic: string; startedAt: string; score: number; signal: 'google_trends' | 'publisher_coverage'; sources: Source[] }

export function plainText(value: string) {
  return value.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<(script|style|nav|footer|header)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ').replace(/&#(x[0-9a-f]+|\d+);/gi, (_, n) => { const c = n[0].toLowerCase() === 'x' ? parseInt(n.slice(1), 16) : Number(n); return c > 0 && c <= 0x10ffff ? String.fromCodePoint(c) : '' })
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&#x27;/gi, "'").replace(/\s+/g, ' ').trim()
}
export function canonicalSource(raw: string, hosts: string[]) {
  const url = new URL(raw)
  if (url.protocol !== 'https:' || url.port || url.username || url.password || !hosts.includes(url.hostname)) throw new Error('source_host')
  url.hash = ''; url.search = ''; url.pathname = url.pathname.replace(/\/+$/, '') || '/'
  return url.toString()
}
export function parseFeed(xml: string, feed: Feed, now = Date.now()): Source[] {
  const items = [
    ...[...xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)].map(match => ({ body: match[1] })),
    ...[...xml.matchAll(/<entry(?:\s[^>]*)?>([\s\S]*?)<\/entry>/gi)].map(match => ({ body: match[1] })),
  ]
  return items.flatMap(match => {
    const field = (tag: string) => match.body.match(new RegExp('<' + tag + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + tag + '>', 'i'))?.[1] ?? ''
    try {
      const date = Date.parse(plainText(field('pubDate') || field('published') || field('updated') || field('dc:date')))
      if (!Number.isFinite(date) || date > now || date < now - 14 * 86400_000) return []
      const title = plainText(field('title'))
      const atomHref = match.body.match(/<link\b[^>]*href=["']([^"']+)["']/i)?.[1] ?? ''
      const url = canonicalSource(plainText(field('link') || atomHref), feed.hosts)
      if (!title || !url) return []
      const summary = field('content:encoded') || field('description') || field('summary') || field('content')
      return [{ title, url, publishedAt: new Date(date).toISOString(), name: feed.name, hosts: feed.hosts, text: plainText(summary), kind: 'feed' as const }]
    } catch { return [] }
  })
}
export async function fetchSource(url: string, hosts: string[], redirects = 0, signal = AbortSignal.timeout(12_000)): Promise<string> {
  canonicalSource(url, hosts)
  const response = await fetch(url, { redirect: 'manual', signal, cache: 'no-store', headers: { 'User-Agent': 'RAVZEN-Tech-Insights/2.0 (+https://ravzen.vercel.app/tech-insights)' } })
  if ([301, 302, 303, 307, 308].includes(response.status)) {
    if (redirects >= 3 || !response.headers.get('location')) throw new Error('source_redirect')
    return fetchSource(new URL(response.headers.get('location')!, url).toString(), hosts, redirects + 1, signal)
  }
  if (!response.ok || !response.body) throw new Error('source_unavailable')
  const reader = response.body.getReader(); const decoder = new TextDecoder(); let body = ''; let size = 0
  try {
    while (true) { const { done, value } = await reader.read(); if (done) break; size += value.byteLength; if (size > 2_000_000) throw new Error('source_too_large'); body += decoder.decode(value, { stream: true }) }
  } finally { await reader.cancel() }
  return body + decoder.decode()
}
export async function discoverSources() {
  const results = await Promise.allSettled(FEEDS.map(async feed => parseFeed(await fetchSource(feed.url, feed.hosts), feed)))
  const feedSources = results.flatMap(r => r.status === 'fulfilled' ? r.value : [])
  const cbslSources = await discoverCBSLFeeds()
  const seen = new Set<string>()
  return [...feedSources, ...cbslSources].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)).filter(s => !seen.has(s.url) && !!seen.add(s.url)).slice(0, 30)
}

async function discoverCBSLFeeds(): Promise<Source[]> {
  const pageUrl = 'https://www.cbsl.gov.lk/en/rss-feeds'
  try {
    const html = await fetchSource(pageUrl, ['www.cbsl.gov.lk'])
    const links = [...html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)]
      .map(match => ({ url: new URL(match[1], pageUrl).toString(), label: plainText(match[2]) }))
      .filter(item => /weekly economic indicators|monthly economic indicators|monetary policy review|notices/i.test(item.label) || /rss|feed|\.xml/i.test(item.url))
    const feeds = await Promise.allSettled(links.slice(0, 6).map(async item => {
      const url = canonicalSource(item.url, ['www.cbsl.gov.lk'])
      return parseFeed(await fetchSource(url, ['www.cbsl.gov.lk']), { name: 'Central Bank of Sri Lanka', url, hosts: ['www.cbsl.gov.lk'] })
    }))
    return feeds.flatMap(result => result.status === 'fulfilled' ? result.value : [])
  } catch {
    // CBSL may block automated requests; skip rather than fabricate a feed or data.
    return []
  }
}

const TECH_TOPIC = /\b(ai|artificial intelligence|chatgpt|openai|gemini|claude|deepseek|copilot|nvidia|gpu|chip|robot|robotics|cyber|hacking|software|app|apps|iphone|android|windows|macos|apple|google|microsoft|meta|tiktok|adobe|photoshop|illustrator|canva|figma|midjourney|sora|technology|tech|design|graphic|startup|data breach|ransomware|machine learning|cloud computing)\b/i
function trafficValue(value: string) {
  const match = value.replace(/,/g, '').match(/([\d.]+)\s*([KMB])?/i)
  if (!match) return 0
  const scale = match[2]?.toUpperCase() === 'B' ? 1e9 : match[2]?.toUpperCase() === 'M' ? 1e6 : match[2]?.toUpperCase() === 'K' ? 1e3 : 1
  return Number(match[1]) * scale
}
export function parseTrendFeed(xml: string, geo: string, now = Date.now()): TrendCandidate[] {
  return [...xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)].flatMap(match => {
    const body = match[1]
    const field = (tag: string) => body.match(new RegExp('<' + tag + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + tag + '>', 'i'))?.[1] ?? ''
    const topic = plainText(field('title'))
    const date = Date.parse(plainText(field('pubDate')))
    if (!topic || !TECH_TOPIC.test(topic) || !Number.isFinite(date) || date > now || date < now - 7 * 86400_000) return []
    const traffic = plainText(field('ht:approx_traffic'))
    const news = [...body.matchAll(/<ht:news_item>([\s\S]*?)<\/ht:news_item>/gi)].flatMap(item => {
      const get = (tag: string) => plainText(item[1].match(new RegExp('<ht:' + tag + '>([\\s\\S]*?)</ht:' + tag + '>', 'i'))?.[1] ?? '')
      try {
        const url = canonicalSource(get('news_item_url'), TRUSTED_HOSTS)
        const title = get('news_item_title')
        const publisher = get('news_item_source') || new URL(url).hostname
        if (!title) return []
        return [{ title, url, publishedAt: new Date(date).toISOString(), name: publisher, text: get('news_item_snippet'), hosts: TRUSTED_HOSTS, kind: 'feed' as const }]
      } catch { return [] }
    })
    const unique = [...new Map(news.map(source => [new URL(source.url).hostname, source])).values()]
    if (unique.length < 2) return []
    const volume = trafficValue(traffic)
    const score = Math.log10(volume + 1) * 10 + unique.length * 4 + (geo === 'LK' ? 8 : 0)
    return [{ topic, geo, traffic, startedAt: new Date(date).toISOString(), score, signal: 'google_trends' as const, sources: unique.slice(0, 5) }]
  })
}
export async function discoverTrendingTopics(now = Date.now()): Promise<TrendCandidate[]> {
  const geos = ['LK', 'US', 'IN', 'GB']
  const results = await Promise.allSettled(geos.map(async geo => {
    const url = 'https://trends.google.com/trending/rss?geo=' + geo
    return parseTrendFeed(await fetchSource(url, ['trends.google.com']), geo, now)
  }))
  const measured = results.flatMap(result => result.status === 'fulfilled' ? result.value : []).sort((a, b) => b.score - a.score).slice(0, 12)
  if (measured.length) return measured

  // If no technology topic appears in Google Trends, use independently reported
  // coverage as a clearly labelled fallback; never describe it as measured search traffic.
  const recent = (await discoverSources()).filter(source => Date.parse(source.publishedAt) >= now - 7 * 86400_000)
  const groups = [
    { topic: 'AI tools, models and industry claims', pattern: /\b(ai|artificial intelligence|chatgpt|openai|gemini|claude|deepseek|copilot|machine learning)\b/i },
    { topic: 'Graphic design and creative software', pattern: /\b(graphic design|photoshop|illustrator|adobe|canva|figma|creative software|design tool)\b/i },
    { topic: 'Cybersecurity and digital safety', pattern: /\b(cybersecurity|cyber[- ]attack|cyberattack|data breach|ransomware|hackers?|hacked|hacking|malware)\b/i },
    { topic: 'Consumer technology and devices', pattern: /\b(iphone|android|windows|smartphone|nvidia|gpu|chip|robotics|semiconductor|wearable)\b/i },
    { topic: 'Technology industry and digital infrastructure', pattern: /\b(tech industry|technology industry|cloud computing|data center|digital infrastructure|platform policy|tech regulation)\b/i },
    { topic: 'Developer tools and open-source software', pattern: /\b(github|developer tools|open source|programming|software release)\b/i },
  ]
  const candidates = groups.flatMap(group => {
    const matches = recent.filter(source => group.pattern.test(source.title))
    const unique = [...new Map(matches.map(source => [new URL(source.url).hostname, source] as const)).values()]
    if (unique.length < 2) return []
    const latest = unique.map(source => Date.parse(source.publishedAt)).sort((a, b) => b - a)[0]
    return [{
      topic: group.topic,
      geo: 'Global publisher coverage',
      traffic: unique.length + ' independent publishers in the last 7 days',
      startedAt: new Date(latest).toISOString(),
      score: unique.length * 10 + latest / 1e13,
      signal: 'publisher_coverage' as const,
      sources: unique.slice(0, 5),
    }]
  })
  return candidates.sort((a, b) => b.score - a.score).slice(0, 6)
}

const ECONOMIC_INDICATORS = [
  { code: 'NY.GDP.MKTP.KD.ZG', label: 'GDP growth (annual %)' },
  { code: 'FP.CPI.TOTL.ZG', label: 'Inflation, consumer prices (annual %)' },
  { code: 'SL.UEM.TOTL.ZS', label: 'Unemployment, total (% of labour force)' },
  { code: 'BN.CAB.XOKA.CD', label: 'Current account balance (US$)' },
  { code: 'FI.RES.TOTL.CD', label: 'Total reserves (US$)' },
  { code: 'BX.TRF.PWKR.CD.DT', label: 'Personal remittances received (US$)' },
]
export async function discoverEconomicData(): Promise<Source | null> {
  const results = await Promise.allSettled(ECONOMIC_INDICATORS.map(async indicator => {
    const url = 'https://api.worldbank.org/v2/country/LKA/indicator/' + indicator.code + '?format=json&per_page=8'
    const response = await fetch(url, { signal: AbortSignal.timeout(12_000), cache: 'no-store', headers: { 'User-Agent': 'RAVZEN-Tech-Insights/2.0' } })
    if (!response.ok) throw new Error('economic_data_unavailable')
    const payload = await response.json()
    if (!Array.isArray(payload) || !Array.isArray(payload[1])) throw new Error('economic_data_invalid')
    const rows = payload[1].filter((row: any) => row && row.value !== null && row.date)
    return { indicator, url, updated: payload[0]?.lastupdated ?? '', rows: rows.slice(0, 6).map((row: any) => ({ year: row.date, value: row.value, unit: row.unit || '' })) }
  }))
  const datasets = results.flatMap(result => result.status === 'fulfilled' ? [result.value] : [])
  if (datasets.length < 4) return null
  const references = datasets.map(dataset => ({ title: dataset.indicator.label, url: dataset.url, publisher: 'World Bank Open Data' }))
  const text = [
    'OFFICIAL WORLD BANK OPEN DATA FOR SRI LANKA (LKA). Values below are the API observations as returned; preserve the year and unit for every statistic.',
    ...datasets.map(dataset => dataset.indicator.label + '; lastupdated=' + dataset.updated + '; observations=' + JSON.stringify(dataset.rows) + '; source=' + dataset.url),
    'Do not treat different indicator years as if they refer to the same year. Do not infer causal relationships from correlation. Distinguish actual observations from projections.',
  ].join('\n')
  const latestUpdate = datasets.map(dataset => dataset.updated).filter(Boolean).sort().at(-1) || new Date().toISOString()
  return { title: 'Sri Lanka: official macroeconomic indicator dataset', url: datasets[0].url, publishedAt: new Date(latestUpdate).toISOString(), name: 'World Bank Open Data', text, hosts: ['api.worldbank.org'], kind: 'data', references }
}

export async function sourceEvidence(source: Source) {
  if (source.kind === 'data') {
    if (source.text.length < 800) throw new Error('source_insufficient')
    return source.text.slice(0, 26000)
  }
  const html = await fetchSource(source.url, source.hosts)
  const article = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)?.[1] ?? html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]
  const evidence = article ? plainText(article) : source.text
  if (evidence.length < 1800) throw new Error('source_insufficient')
  return evidence.slice(0, 26000)
}
