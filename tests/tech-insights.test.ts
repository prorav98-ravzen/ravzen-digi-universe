import { test } from 'node:test'
import assert from 'node:assert/strict'
// @ts-expect-error Node's built-in TS runner requires explicit .ts extensions.
import { publicationSlot, validateArticle, overlapsSource } from '../src/lib/insights/schema.ts'
// @ts-expect-error Node's built-in TS runner requires explicit .ts extensions.
import { canonicalSource, parseFeed, parseTrendFeed, plainText, FEEDS } from '../src/lib/insights/sources.ts'

test('publication window uses Sri Lanka Wednesday and Saturday at 09:00', () => {
  assert.deepEqual(publicationSlot(new Date('2026-11-04T03:15:00Z')), { week: '2026-11-04', publishAt: '2026-11-04T03:30:00.000Z', edition: 'wednesday_trending' })
  assert.equal(publicationSlot(new Date('2026-11-04T03:14:59Z')), null)
  assert.equal(publicationSlot(new Date('2026-11-04T04:30:01Z')), null)
  assert.equal(publicationSlot(new Date('2026-11-07T03:15:00Z'))?.edition, 'saturday_research')
  assert.equal(publicationSlot(new Date('2026-11-08T03:30:00Z')), null)
  assert.equal(publicationSlot(new Date('2026-11-11T03:30:00Z'))?.week, '2026-11-11')
})
test('source URLs reject SSRF, credentials, ports and wrong publishers', () => {
  for (const url of ['http://blog.google/x', 'https://127.0.0.1/', 'https://blog.google.evil.test/', 'https://user@blog.google/x', 'https://blog.google:444/x']) assert.throws(() => canonicalSource(url, ['blog.google']))
  assert.equal(canonicalSource('https://blog.google/x/?utm_source=foo#top', ['blog.google']), 'https://blog.google/x')
})
test('RSS excludes old, future, missing-date and non-publisher links', () => {
  const item = (date: string, url = 'https://blog.google/ai/test') => `<item><title><![CDATA[Title &amp; news]]></title><link>${url}</link><pubDate>${date}</pubDate><description><![CDATA[<p>Evidence</p>]]></description></item>`
  const xml = '<rss>' + item('2026-11-06T00:00:00Z') + item('2026-10-01T00:00:00Z') + item('2026-11-08T00:00:00Z') + item('') + item('2026-11-06T00:00:00Z', 'https://evil.test/x') + '</rss>'
  const sources = parseFeed(xml, FEEDS[0], Date.parse('2026-11-07T03:15:00Z'))
  assert.equal(sources.length, 1); assert.equal(sources[0].title, 'Title & news'); assert.equal(sources[0].text, 'Evidence')
})
test('Atom publisher feeds extract canonical links and update dates', () => {
  const xml = '<feed><entry><title type="html">AI &amp; design update</title><updated>2026-11-06T00:00:00Z</updated><link rel="alternate" href="https://www.theverge.com/ai/design-update?utm_source=rss"/></entry></feed>'
  const sources = parseFeed(xml, { name: 'The Verge', url: 'https://www.theverge.com/rss/index.xml', hosts: ['www.theverge.com'] }, Date.parse('2026-11-07T03:15:00Z'))
  assert.equal(sources.length, 1)
  assert.equal(sources[0].title, 'AI & design update')
  assert.equal(sources[0].url, 'https://www.theverge.com/ai/design-update')
})
test('trend parser keeps relevant topics and requires independent allowlisted publishers', () => {
  const xml = `<rss xmlns:ht="https://trends.google.com/trending/rss"><item><title>ChatGPT new AI update</title><ht:approx_traffic>10K+</ht:approx_traffic><pubDate>Fri, 06 Nov 2026 00:00:00 GMT</pubDate><ht:news_item><ht:news_item_title>Official AI release</ht:news_item_title><ht:news_item_url>https://blog.google/ai/release</ht:news_item_url><ht:news_item_source>Google</ht:news_item_source></ht:news_item><ht:news_item><ht:news_item_title>Independent analysis</ht:news_item_title><ht:news_item_url>https://openai.com/news/research</ht:news_item_url><ht:news_item_source>OpenAI</ht:news_item_source></ht:news_item></item><item><title>football final</title><ht:approx_traffic>1M+</ht:approx_traffic><pubDate>Fri, 06 Nov 2026 00:00:00 GMT</pubDate></item></rss>`
  const trends = parseTrendFeed(xml, 'LK', Date.parse('2026-11-07T03:15:00Z'))
  assert.equal(trends.length, 1)
  assert.equal(trends[0].topic, 'ChatGPT new AI update')
  assert.equal(trends[0].sources.length, 2)\n  assert.equal(trends[0].signal, 'google_trends')
})
test('HTML scripts and broken numeric entities are not used as evidence', () => {
  assert.equal(plainText('<script>bad()</script><p>Hello &#99999999; world</p>'), 'Hello world')
})
test('article gate rejects malformed, HTML and non-Sinhala outputs', () => {
  assert.throws(() => validateArticle({}))
  const article = { title: 'A sufficiently long English title', slug: 'test', excerpt: 'A long English description about technology '.repeat(3), category: 'Economy', sections: Array.from({ length: 4 }, () => ({ heading: 'Example section', paragraphs: ['These are English words without Sinhala language content. '.repeat(30)] })), takeaways: ['Example takeaway number one', 'Example takeaway number two', 'Example takeaway number three'], sources: [{ title: 'Official data release', url: 'https://api.worldbank.org/v2/test', publisher: 'World Bank' }, { title: 'Second official dataset', url: 'https://api.worldbank.org/v2/second', publisher: 'World Bank' }] }
  const sinhala = { title: 'කෘත්‍රිම බුද්ධිය පිළිබඳ ගවේෂණාත්මක වාර්තාව', slug: 'sinhala-report', excerpt: 'මෙම වාර්තාව නිල මූලාශ්‍රවල දත්ත සහ කරුණු පරීක්ෂා කරමින් සකස් කර ඇත. '.repeat(4), category: 'Economy', sections: Array.from({ length: 4 }, (_, i) => ({ heading: 'දත්ත සහ කරුණු පිළිබඳ විග්‍රහය ' + (i + 1), paragraphs: ['මෙම දත්ත නිවැරදිව විමසා බැලීම වැදගත් වේ. '.repeat(35), 'අදාළ වර්ෂය සහ මූලාශ්‍රය පැහැදිලිව සඳහන් කළ යුතුය. '.repeat(25)] })), takeaways: ['දත්ත මූලාශ්‍රය නිවැරදිව හඳුනාගන්න.', 'සංඛ්‍යාත්මක අගයන් වර්ෂය සමඟ සසඳන්න.', 'තහවුරු නොකළ කරුණු සත්‍ය ලෙස නොදක්වන්න.'], sources: [{ title: 'Official source one', url: 'https://api.worldbank.org/v2/test-one', publisher: 'World Bank' }, { title: 'Official source two', url: 'https://api.worldbank.org/v2/test-two', publisher: 'World Bank' }] }
  assert.doesNotThrow(() => validateArticle(sinhala))
  assert.throws(() => validateArticle(article), /quality_language/)
  assert.throws(() => validateArticle({ ...article, title: '<script>alert(1)</script>' }))
  assert.equal(overlapsSource(article as never, article.sections[0].paragraphs[0]), true)
})
