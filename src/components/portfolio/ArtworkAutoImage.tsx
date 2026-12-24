'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

export default function ArtworkAutoImage({ images, title, onOpen }: { images: string[]; title: string; onOpen: () => void }) {
  const imageKey = images.join('|')
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [aspectRatio, setAspectRatio] = useState('4 / 3')

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener?.('change', update)
    return () => query.removeEventListener?.('change', update)
  }, [])

  useEffect(() => {
    if (images.length < 2 || paused || reducedMotion) return
    const timer = window.setInterval(() => setActive(current => (current + 1) % images.length), 3600)
    return () => window.clearInterval(timer)
  }, [imageKey, images.length, paused, reducedMotion])

  useEffect(() => { setActive(0) }, [imageKey])

  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-label={'View ' + title + ' gallery, ' + images.length + ' images'}
      aria-haspopup="dialog"
      style={{ aspectRatio }} className="relative block w-full cursor-zoom-in overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-fuchsia-400"
    >
      {images.map((src, index) => (
        <span key={src} className={'absolute inset-0 transition-opacity duration-700 ease-in-out ' + (index === active ? 'opacity-100' : 'opacity-0')} aria-hidden={index !== active}>
          <Image src={src} alt={index === active ? title : ''} fill unoptimized={!src.startsWith('/') && !/^https:\/\/[^/]+\.supabase\.co\/storage\/v1\/object\/public\//i.test(src)} loading={index === 0 ? 'eager' : 'lazy'} className="object-contain" onLoad={event => { if (index === active) { const image = event.currentTarget; if (image.naturalWidth && image.naturalHeight) setAspectRatio(image.naturalWidth + " / " + image.naturalHeight) } }} sizes="(max-width: 768px) 100vw, 33vw" />
        </span>
      ))}
      <span className="absolute bottom-3 right-3 rounded-full border border-white/20 bg-black/70 px-3 py-2 text-xs font-medium text-white backdrop-blur-md">View gallery · {images.length} {images.length === 1 ? 'image' : 'images'}</span>
      {images.length > 1 && <span className="absolute bottom-4 left-3 flex items-center gap-1.5" aria-hidden="true">
        {images.map((_, index) => <span key={index} className={'h-1.5 rounded-full transition-all duration-300 ' + (index === active ? 'w-5 bg-white' : 'w-1.5 bg-white/55')} />)}
      </span>}
    </button>
  )
}
