"use client"

import { useCallback, useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { createClient } from '@/lib/supabase/client'

type StoryComment = {
  id: string
  display_name: string
  body: string
  created_at: string
}

type Summary = { likes?: number; comments?: number }

const VISITOR_KEY = 'ravzen-story-visitor-v1'
const STORY_SLUG = 'valga-ayeth-ennakam'

function getVisitorKey(): string | null {
  try {
    let key = window.localStorage.getItem(VISITOR_KEY)
    if (!key) {
      key = window.crypto.randomUUID()
      window.localStorage.setItem(VISITOR_KEY, key)
    }
    return key
  } catch {
    return null
  }
}

export default function StoryEngagement() {
  const supabase = useMemo(() => createClient(), [])
  const [visitorKey, setVisitorKey] = useState<string | null>(null)
  const [likes, setLikes] = useState(0)
  const [commentCount, setCommentCount] = useState(0)
  const [liked, setLiked] = useState(false)
  const [comments, setComments] = useState<StoryComment[]>([])
  const [name, setName] = useState('')
  const [anonymous, setAnonymous] = useState(true)
  const [body, setBody] = useState('')
  const [loading, setLoading] = useState(true)
  const [liking, setLiking] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    const [summaryResult, commentsResult] = await Promise.all([
      supabase.rpc('story_engagement_summary', { p_story_slug: STORY_SLUG }),
      supabase.rpc('story_public_comments', { p_story_slug: STORY_SLUG }),
    ])
    if (!summaryResult.error && summaryResult.data) {
      const summary = summaryResult.data as Summary
      setLikes(Number(summary.likes ?? 0))
      setCommentCount(Number(summary.comments ?? 0))
    }
    if (!commentsResult.error && commentsResult.data) {
      setComments(commentsResult.data as StoryComment[])
    }
    setLoading(false)
  }, [supabase])

  useEffect(() => {
    const key = getVisitorKey()
    setVisitorKey(key)
    if (key) {
      setLiked(window.localStorage.getItem(`ravzen-liked-${STORY_SLUG}`) === '1')
    }
    void refresh()
  }, [refresh])

  async function handleLike() {
    if (!visitorKey || liking) return
    setLiking(true)
    setError('')
    const { data, error: rpcError } = await supabase.rpc('story_toggle_like', {
      p_story_slug: STORY_SLUG,
      p_visitor_key: visitorKey,
    })
    if (rpcError) {
      setError('කැමැත්ත පළ කිරීමට නොහැකි වුණා. නැවත උත්සාහ කරන්න.')
    } else {
      const result = data as { liked: boolean; likes: number }
      setLiked(result.liked)
      setLikes(Number(result.likes ?? 0))
      window.localStorage.setItem(`ravzen-liked-${STORY_SLUG}`, result.liked ? '1' : '0')
    }
    setLiking(false)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!visitorKey || submitting) return
    setSubmitting(true)
    setError('')
    setNotice('')
    const displayName = anonymous ? 'නිර්නාමික පාඨකයෙක්' : name.trim()
    const { error: rpcError } = await supabase.rpc('story_submit_comment', {
      p_story_slug: STORY_SLUG,
      p_visitor_key: visitorKey,
      p_display_name: displayName || 'නිර්නාමික පාඨකයෙක්',
      p_body: body.trim(),
    })
    if (rpcError) {
      setError(rpcError.message.includes('තවත් අදහසක්') ? rpcError.message : 'අදහස යැවීමට නොහැකි වුණා. නැවත උත්සාහ කරන්න.')
    } else {
      setBody('')
      setName('')
      setNotice('ඔබේ අදහස ලැබුණා! පරීක්ෂා කිරීමෙන් පසු මෙහි පළ වේ. ස්තුතියි. ❤️')
    }
    setSubmitting(false)
  }

  return (
    <section className="mt-7 rounded-2xl border border-[#E9A46B]/20 bg-black/25 p-5 sm:p-6" aria-labelledby="story-engagement-title">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#E9A46B]">Readers' corner</p>
          <h4 id="story-engagement-title" className="mt-1 text-lg font-semibold text-white">පාඨක අදහස් සහ කැමැත්ත</h4>
        </div>
        <button type="button" onClick={handleLike} disabled={!visitorKey || liking || loading} aria-pressed={liked}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A46B] ${liked ? 'border-rose-400/40 bg-rose-500/15 text-rose-300' : 'border-white/15 bg-white/[.04] text-white/80 hover:border-rose-300/40 hover:text-rose-300'}`}>
          <span aria-hidden="true">{liked ? '♥' : '♡'}</span>
          {liked ? 'කැමතියි' : 'කැමතියි'} <span className="tabular-nums">{likes}</span>
        </button>
      </div>
      <p className="mt-2 text-xs leading-6 text-white/45">ගිණුමක් අවශ්‍ය නැහැ. එක් browser එකකින් මෙම කතාවට එක් කැමැත්තක් පළ කළ හැකියි.</p>

      <div className="mt-6 border-t border-white/10 pt-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h5 className="font-semibold text-white">පාඨක අදහස් <span className="ml-1 text-sm font-normal text-white/45">({commentCount})</span></h5>
          <span className="text-xs text-white/40">Comments</span>
        </div>
        {loading ? (
          <p className="text-sm text-white/45">අදහස් ලබාගනිමින්...</p>
        ) : comments.length ? (
          <div className="space-y-3">
            {comments.map((comment) => (
              <article key={comment.id} className="rounded-xl border border-white/[.08] bg-white/[.035] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#F0B17C]">{comment.display_name}</p>
                  <time className="text-[11px] text-white/35" dateTime={comment.created_at}>{new Date(comment.created_at).toLocaleDateString('si-LK')}</time>
                </div>
                <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-7 text-white/75">{comment.body}</p>
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-white/10 px-4 py-5 text-center text-sm text-white/45">තවම පාඨක අදහස් නැහැ. ඔබේ අදහස පළමු අදහස විය හැකියි. ❤️</p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-6 border-t border-white/10 pt-5">
        <h5 className="font-semibold text-white">ඔබේ අදහස ලියන්න</h5>
        <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm text-white/70">
          <input type="checkbox" checked={anonymous} onChange={(event) => setAnonymous(event.target.checked)} className="h-4 w-4 accent-[#D88A4E]" />
          නිර්නාමිකව අදහස පළ කරන්න
        </label>
        {!anonymous && (
          <input value={name} onChange={(event) => setName(event.target.value)} maxLength={60} placeholder="ඔබ කැමති නම (අත්‍යවශ්‍ය නැහැ)"
            className="mt-3 w-full rounded-xl border border-white/15 bg-white/[.04] px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#E9A46B]/60" />
        )}
        <textarea value={body} onChange={(event) => setBody(event.target.value)} required minLength={3} maxLength={1200} rows={4}
          placeholder="කතාව ගැන ඔබට දැනුණු දේ අප සමඟ බෙදාගන්න..."
          className="mt-3 w-full resize-y rounded-xl border border-white/15 bg-white/[.04] px-4 py-3 text-sm leading-7 text-white outline-none placeholder:text-white/30 focus:border-[#E9A46B]/60" />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[11px] text-white/35">{body.length}/1200 · අදහස් පරීක්ෂා කිරීමෙන් පසු පළ වේ.</p>
          <button type="submit" disabled={!visitorKey || submitting || body.trim().length < 3}
            className="rounded-full bg-[#D88A4E] px-5 py-2.5 text-sm font-bold text-[#090910] transition hover:bg-[#F0B17C] disabled:cursor-not-allowed disabled:opacity-50">
            {submitting ? 'යවමින්...' : 'අදහස යවන්න ↗'}
          </button>
        </div>
        {notice && <p role="status" className="mt-3 rounded-lg border border-emerald-400/20 bg-emerald-400/[.07] px-3 py-2 text-sm text-emerald-200">{notice}</p>}
        {error && <p role="alert" className="mt-3 rounded-lg border border-rose-400/20 bg-rose-400/[.07] px-3 py-2 text-sm text-rose-200">{error}</p>}
      </form>
    </section>
  )
}
