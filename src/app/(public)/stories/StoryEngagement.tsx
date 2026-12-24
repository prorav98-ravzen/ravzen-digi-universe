"use client"

import { useCallback, useEffect, useMemo, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

type Summary = { likes?: number }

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
  const [liked, setLiked] = useState(false)
  const [loading, setLoading] = useState(true)
  const [liking, setLiking] = useState(false)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    const { data, error: rpcError } = await supabase.rpc('story_engagement_summary', {
      p_story_slug: STORY_SLUG,
    })
    if (!rpcError && data) {
      const summary = data as Summary
      setLikes(Number(summary.likes ?? 0))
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

  return (
    <section className="mt-7 rounded-2xl border border-[#E9A46B]/20 bg-black/25 p-5 sm:p-6" aria-labelledby="story-engagement-title">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#E9A46B]">Readers' corner</p>
          <h4 id="story-engagement-title" className="mt-1 text-lg font-semibold text-white">පාඨක කැමැත්ත</h4>
        </div>
        <button type="button" onClick={handleLike} disabled={!visitorKey || liking || loading} aria-pressed={liked}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A46B] ${liked ? 'border-rose-400/40 bg-rose-500/15 text-rose-300' : 'border-white/15 bg-white/[.04] text-white/80 hover:border-rose-300/40 hover:text-rose-300'}`}>
          <span aria-hidden="true">{liked ? '♥' : '♡'}</span>
          කැමතියි <span className="tabular-nums">{likes}</span>
        </button>
      </div>
      <p className="mt-2 text-xs leading-6 text-white/45">ගිණුමක් අවශ්‍ය නැහැ. එක් browser එකකින් මෙම කතාවට එක් කැමැත්තක් පළ කළ හැකියි.</p>
      {error && <p role="alert" className="mt-3 rounded-lg border border-rose-400/20 bg-rose-400/[.07] px-3 py-2 text-sm text-rose-200">{error}</p>}
    </section>
  )
}
