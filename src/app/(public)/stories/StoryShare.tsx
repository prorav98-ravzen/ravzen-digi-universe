"use client"

import { useState } from 'react'

type StoryShareProps = { title: string; url: string }

export default function StoryShare({ title, url }: StoryShareProps) {
  const [copied, setCopied] = useState(false)
  const encodedUrl = encodeURIComponent(url)
  const encodedText = encodeURIComponent(`මේ ලස්සන සිංහල කෙටිකතාව කියවන්න: ${title}`)

  async function shareStory() {
    try {
      if (navigator.share) {
        await navigator.share({ title, text: `RAVZEN Stories — ${title}`, url })
        return
      }
      await copyLink()
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return
      await copyLink()
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.prompt('මෙම සබැඳිය පිටපත් කරගන්න:', url)
    }
  }

  return (
    <div className="mt-5 border-t border-white/10 pt-4">
      <p className="mb-3 text-xs font-semibold text-white/55">කතාව මිතුරන් සමඟ බෙදාගන්න · Share this story</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={shareStory} className="inline-flex items-center gap-2 rounded-full border border-[#E9A46B]/35 bg-[#D88A4E]/10 px-4 py-2 text-xs font-semibold text-[#F0B17C] transition hover:bg-[#D88A4E]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A46B]">↗ Share</button>
        <a href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/75 transition hover:border-white/35 hover:text-white">WhatsApp</a>
        <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/75 transition hover:border-white/35 hover:text-white">Facebook</a>
        <a href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/75 transition hover:border-white/35 hover:text-white">X</a>
        <button type="button" onClick={copyLink} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/75 transition hover:border-white/35 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A46B]">{copied ? '✓ සබැඳිය පිටපත් කළා' : '⧉ සබැඳිය පිටපත් කරන්න'}</button>
      </div>
    </div>
  )
}
