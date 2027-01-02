import { timingSafeEqual, randomUUID, createHash, createHmac } from 'node:crypto'
import { NextResponse } from 'next/server'
import { insightsClient } from '@/lib/insights/data'
import { publicationSlot, type Edition } from '@/lib/insights/schema'
import { discoverSources, discoverTrendingTopics, discoverEconomicData, sourceEvidence, type Source } from '@/lib/insights/sources'
import { generateArticle } from '@/lib/insights/generate'
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 300

async function buildEdition(edition: Edition, used = new Set<string>()) {
  const selected: Source[] = []
  const evidence: string[] = []
  if (edition === 'wednesday_trending') {
    const trends = await discoverTrendingTopics()
    for (const trend of trends) {
      const trendSources = trend.sources.filter(source => !used.has(source.url))
      const collected: Source[] = []
      const notes: string[] = []
      const publishers = new Set<string>()
      const evidenceResults = await Promise.allSettled(trendSources.slice(0, 5).map(async source => ({ source, text: await sourceEvidence(source) })))
      for (const result of evidenceResults) {
        if (result.status !== 'fulfilled') continue
        const source = result.value.source
        const host = new URL(source.url).hostname
        if (publishers.has(host)) continue
        publishers.add(host)
        collected.push(source)
        notes.push(`SOURCE: ${source.name}\nTITLE: ${source.title}\nURL: ${source.url}\nPUBLISHED: ${source.publishedAt}\n${result.value.text}`)
        if (collected.length >= 4) break
      }
      if (collected.length < 2) continue
      const context = trend.signal === 'google_trends' ? `Google Trends topic: "${trend.topic}". Regions: ${trend.geo}. Approximate search traffic: ${trend.traffic}. Trend began: ${trend.startedAt}. This is a discovery signal only, not proof of the claims.` : `Fallback trend signal: "${trend.topic}". Region: ${trend.geo}. Evidence: ${trend.traffic}. This is cross-publisher coverage, not measured search volume or proof of any claim.`
      return { article: await generateArticle(collected, notes.join('\n\n---\n\n'), edition, context), sources: collected }
    }
    throw new Error('no_trending_topic')
  }

  const discovered = await discoverSources()
  const candidates = discovered.filter(source => !used.has(source.url)).slice(0, 8)
  const evidenceResults = await Promise.allSettled(candidates.map(async source => ({ source, text: await sourceEvidence(source) })))
  for (const result of evidenceResults) {
    if (result.status !== 'fulfilled') continue
    selected.push(result.value.source)
    evidence.push(`SOURCE: ${result.value.source.name}\nTITLE: ${result.value.source.title}\nURL: ${result.value.source.url}\nPUBLISHED: ${result.value.source.publishedAt}\n${result.value.text}`)
    if (selected.length >= 4) break
  }

  const economy = await discoverEconomicData()
  if (economy) {
    const unusedReferences = (economy.references ?? []).filter(reference => !used.has(reference.url))
    if (unusedReferences.length >= 2) {
      selected.push({ ...economy, references: unusedReferences })
      evidence.push(`SOURCE: ${economy.name}\nTITLE: ${economy.title}\nPUBLISHED/UPDATED: ${economy.publishedAt}\n${economy.text}`)
    }
  }
  const availableRefs = selected.flatMap(source => source.references?.length ? source.references : [{ title: source.title, url: source.url, publisher: source.name }])
  if (new Set(availableRefs.map(source => source.url)).size < 2) throw new Error('no_fresh_source')
  return { article: await generateArticle(selected, evidence.join('\n\n---\n\n'), edition), sources: selected }
}

export async function POST(request: Request) {
  const secret = process.env.TECH_INSIGHTS_SECRET
  if (!secret) return NextResponse.json({ error: 'not_configured' }, { status: 503 })
  const supplied = request.headers.get('authorization') ?? ''
  const expected = `Bearer ${secret}`
  const bearerValid = Buffer.byteLength(supplied) === Buffer.byteLength(expected) && timingSafeEqual(Buffer.from(supplied), Buffer.from(expected))
  const timestamp = request.headers.get('x-ravzen-timestamp') ?? ''
  const signature = request.headers.get('x-ravzen-signature') ?? ''
  const expectedSignature = createHmac('sha256', secret).update(`${timestamp}:tech-insights`).digest('hex')
  const signatureValid = /^\d{10}$/.test(timestamp) && Math.abs(Date.now() / 1000 - Number(timestamp)) <= 60 && /^[a-f0-9]{64}$/.test(signature) && timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature))
  const params = new URL(request.url).searchParams
  const dryRun = params.get('dryRun') === '1'
  const requestedEdition = params.get('edition')
  if (!bearerValid && (!signatureValid || dryRun)) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  if (dryRun) {
    const edition: Edition = requestedEdition === 'saturday_research' ? 'saturday_research' : 'wednesday_trending'
    try {
      if (!process.env.GEMINI_API_KEY) return NextResponse.json({ error: 'configuration_missing' }, { status: 503 })
      const result = await buildEdition(edition)
      return NextResponse.json({ status: 'validated_not_published', edition, title: result.article.title, sources: result.article.sources.length })
    } catch (error) {
      const message = error instanceof Error ? error.message : ''
      const code = /^(configuration_[a-z_]+|quality_[a-z_]+|gemini_(http_\d+|incomplete|unavailable|timeout|network|invalid_json|invalid_response)|source_[a-z_]+|no_trending_topic|no_fresh_source)$/.test(message)
        ? message
        : error instanceof Error && error.name === 'ZodError' ? 'quality_schema'
        : error instanceof Error && error.name === 'TimeoutError' ? 'generation_timeout' : 'validation_failed'
      console.error('tech_insights_dry_run_failed', { edition, code })
      return NextResponse.json({ error: code, edition }, { status: 503 })
    }
  }

  const slot = publicationSlot()
  if (!slot) return NextResponse.json({ status: 'outside_publication_window' })
  const run = randomUUID()
  const db = insightsClient()
  const rpc = async (action: string, payload: object = {}) => {
    const { data, error } = await db.rpc('tech_insights_publish', { p_token: secret, p_action: action, p_week: slot.week, p_run: run, p_payload: payload })
    if (error) throw new Error('database_operation')
    return data
  }
  let claimed = false
  try {
    const claim = await rpc('claim')
    if (!claim?.claimed) return NextResponse.json({ status: claim?.status ?? 'already_running' })
    claimed = true
    if (!process.env.GEMINI_API_KEY) throw new Error('configuration_missing')
    const used = new Set<string>(claim.used_sources ?? [])
    const result = await buildEdition(slot.edition, used)
    const article = result.article
    const primary = article.sources[0]
    const sourceRecord = result.sources.find(source => source.url === primary.url || source.references?.some(reference => reference.url === primary.url))
    if (!sourceRecord) throw new Error('quality_source_mismatch')
    const content = article.sections.flatMap(section => section.paragraphs).join(' ')
    const published = await rpc('publish', {
      ...article,
      edition: slot.edition,
      slug: `${article.slug}-${slot.week}`,
      published_at: slot.publishAt,
      source_url: primary.url,
      source_title: primary.title,
      source_name: primary.publisher,
      source_published_at: sourceRecord.publishedAt,
      sources: article.sources,
      content_hash: createHash('sha256').update(content.normalize('NFKC')).digest('hex'),
      reading_minutes: Math.max(1, Math.ceil(content.split(/\s+/).length / 180)),
    })
    return NextResponse.json({ status: 'published', edition: slot.edition, slug: published.slug, publishedAt: slot.publishAt })
  } catch (error) {
    const message = error instanceof Error ? error.message : ''
    const code = /^(configuration_[a-z_]+|quality_[a-z_]+|gemini_(http_\d+|incomplete|unavailable|timeout|network|invalid_json|invalid_response)|source_[a-z_]+|no_trending_topic|no_fresh_source|database_operation)$/.test(message) ? message : 'generation_failed'
    console.error('tech_insights_run_failed', { run, edition: slot.edition, code })
    if (claimed) { try { await rpc('fail', { code }) } catch { console.error('tech_insights_status_write_failed', { run }) } }
    return NextResponse.json({ error: code, run, edition: slot.edition }, { status: 503 })
  }
}
