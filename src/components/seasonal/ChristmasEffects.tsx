'use client'

import { useEffect } from 'react'

const CHRISTMAS_END = Date.parse('2026-12-30T18:30:00.000Z') // 2026-12-31 00:00 in Sri Lanka

export default function ChristmasEffects() {
  useEffect(() => {
    if (Date.now() >= CHRISTMAS_END) return

    const style = document.createElement('style')
    style.dataset.ravzenChristmas = 'styles'
    style.textContent = `
      .ravzen-christmas-anchor { position: relative !important; }
      .ravzen-christmas-hat {
        position: absolute; z-index: 2; top: -10px; left: 14px;
        width: 17px; height: 14px; transform: rotate(17deg);
        pointer-events: none;
      }
      .ravzen-christmas-hat::before {
        content: ''; position: absolute; inset: 0 1px 3px 1px;
        background: linear-gradient(145deg,#ff5a52,#c91622);
        clip-path: polygon(5% 100%,78% 0,100% 100%);
        filter: drop-shadow(0 1px 1px rgba(0,0,0,.35));
      }
      .ravzen-christmas-hat::after {
        content: ''; position: absolute; left: 0; bottom: 1px;
        width: 17px; height: 4px; border-radius: 5px;
        background: linear-gradient(#fff,#e8e8e8);
        box-shadow: 0 1px 2px rgba(0,0,0,.25);
      }
      .ravzen-christmas-hat-pom {
        position: absolute; top: -2px; right: 0; width: 5px; height: 5px;
        border-radius: 50%; background: #fff;
        box-shadow: 0 1px 2px rgba(0,0,0,.25);
      }
      .ravzen-christmas-snow {
        position: fixed; inset: 0; overflow: hidden; pointer-events: none;
        z-index: 79; contain: strict;
      }
      .ravzen-christmas-flake {
        position: absolute; top: -8vh; color: rgba(255,255,255,.76);
        text-shadow: 0 0 5px rgba(255,255,255,.25);
        user-select: none; will-change: transform;
        animation: ravzen-christmas-fall linear infinite;
      }
      @keyframes ravzen-christmas-fall {
        0% { transform: translate3d(0,-8vh,0) rotate(0deg); }
        100% { transform: translate3d(var(--snow-drift),112vh,0) rotate(300deg); }
      }
      @media (prefers-reduced-motion: reduce) {
        .ravzen-christmas-snow { display: none !important; }
      }
    `
    document.head.appendChild(style)

    const logoLink = document.querySelector<HTMLAnchorElement>('a[aria-label="RAVZEN — Home"]')
    let hat: HTMLSpanElement | null = null
    if (logoLink) {
      logoLink.classList.add('ravzen-christmas-anchor')
      hat = document.createElement('span')
      hat.className = 'ravzen-christmas-hat'
      hat.setAttribute('aria-hidden', 'true')
      const pom = document.createElement('span')
      pom.className = 'ravzen-christmas-hat-pom'
      hat.appendChild(pom)
      logoLink.appendChild(hat)
    }

    const snowLayer = document.createElement('div')
    snowLayer.className = 'ravzen-christmas-snow'
    snowLayer.setAttribute('aria-hidden', 'true')
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (let i = 0; i < 34; i += 1) {
        const flake = document.createElement('span')
        flake.className = 'ravzen-christmas-flake'
        flake.textContent = i % 4 === 0 ? '✦' : '❄'
        flake.style.left = `${Math.random() * 100}%`
        flake.style.fontSize = `${5 + Math.random() * 8}px`
        flake.style.opacity = `${0.22 + Math.random() * 0.42}`
        flake.style.animationDuration = `${11 + Math.random() * 13}s`
        flake.style.animationDelay = `-${Math.random() * 22}s`
        flake.style.setProperty('--snow-drift', `${Math.round(Math.random() * 100 - 50)}px`)
        snowLayer.appendChild(flake)
      }
    }
    document.body.appendChild(snowLayer)

    const removeEffects = () => {
      snowLayer.remove()
      hat?.remove()
      logoLink?.classList.remove('ravzen-christmas-anchor')
      style.remove()
    }
    const expiryTimer = window.setTimeout(removeEffects, Math.max(0, CHRISTMAS_END - Date.now()))

    return () => {
      window.clearTimeout(expiryTimer)
      removeEffects()
    }
  }, [])

  return null
}
