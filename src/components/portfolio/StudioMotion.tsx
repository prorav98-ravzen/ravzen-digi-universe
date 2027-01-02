'use client'

import { useEffect } from 'react'

/** Progressive enhancement: never hides content when JavaScript is unavailable. */
export default function StudioMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.studio-home')
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Optional amber lightning bursts: short-lived and randomly positioned.
    const sparkLayer = document.createElement('div')
    sparkLayer.className = 'ravzen-sphere-sparks'
    sparkLayer.setAttribute('aria-hidden', 'true')
    root.appendChild(sparkLayer)
    let sparkTimer = 0
    let sparkTimeout = 0
    const spawnSpark = () => {
      if (!root.isConnected) return
      const spark = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      spark.setAttribute('viewBox', '0 0 100 100')
      spark.setAttribute('class', 'ravzen-sphere-spark')
      spark.setAttribute('aria-hidden', 'true')
      for (let i = 0; i < 7; i++) {
        const angle = (Math.PI * 2 * i / 7) + (Math.random() - .5) * .55
        const length = 25 + Math.random() * 22
        const bend = 8 + Math.random() * 10
        const sx = 50 + Math.cos(angle) * 8
        const sy = 50 + Math.sin(angle) * 8
        const mx = 50 + Math.cos(angle) * (length * .58) + (Math.random() - .5) * bend
        const my = 50 + Math.sin(angle) * (length * .58) + (Math.random() - .5) * bend
        const ex = 50 + Math.cos(angle) * length
        const ey = 50 + Math.sin(angle) * length
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        path.setAttribute('d', `M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${mx.toFixed(1)} ${my.toFixed(1)} L ${ex.toFixed(1)} ${ey.toFixed(1)}`)
        spark.appendChild(path)
      }
      spark.style.left = (7 + Math.random() * 86) + 'vw'
      spark.style.top = (10 + Math.random() * 78) + 'vh'
      sparkLayer.appendChild(spark)
      window.setTimeout(() => spark.remove(), 850)
      sparkTimeout = window.setTimeout(spawnSpark, 1900 + Math.random() * 3100)
    }
    sparkTimer = window.setTimeout(spawnSpark, 900 + Math.random() * 1800)

    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-studio-reveal]'))
    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('studio-revealed')
              observer?.unobserve(entry.target)
            }
          })
        }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' })
      : null

    items.forEach(item => {
      if (observer) observer.observe(item)
      else item.classList.add('studio-revealed')
    })

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const cards = finePointer ? Array.from(root.querySelectorAll<HTMLElement>('.studio-glow-card')) : []
    const cleanups = cards.map(card => {
      let pointerFrame = 0
      let x = 50
      let y = 50
      const render = () => {
        pointerFrame = 0
        card.style.setProperty('--glow-x', x + '%')
        card.style.setProperty('--glow-y', y + '%')
        card.style.setProperty('--magnet-x', ((x - 50) / 50 * 4).toFixed(2) + 'px')
        card.style.setProperty('--magnet-y', ((y - 50) / 50 * 4).toFixed(2) + 'px')
      }
      const move = (event: PointerEvent) => {
        const rect = card.getBoundingClientRect()
        x = Math.max(0, Math.min(100, (event.clientX - rect.left) / rect.width * 100))
        y = Math.max(0, Math.min(100, (event.clientY - rect.top) / rect.height * 100))
        if (!pointerFrame) pointerFrame = window.requestAnimationFrame(render)
      }
      const enter = () => card.classList.add('studio-glow-active')
      const leave = () => {
        card.classList.remove('studio-glow-active')
        card.style.removeProperty('--magnet-x')
        card.style.removeProperty('--magnet-y')
      }
      card.addEventListener('pointerenter', enter)
      card.addEventListener('pointermove', move, { passive: true })
      card.addEventListener('pointerleave', leave)
      return () => {
        window.cancelAnimationFrame(pointerFrame)
        card.removeEventListener('pointerenter', enter)
        card.removeEventListener('pointermove', move)
        card.removeEventListener('pointerleave', leave)
      }
    })


    // Premium interactions, desktop pointer only; no motion on reduced-motion devices.
    const buttons = finePointer ? Array.from(root.querySelectorAll<HTMLElement>('a[href="#work"], a[href="#inquiry"], .studio-contact-options a')) : []
    const buttonCleanup = buttons.map(button => {
      button.classList.add('ravzen-magnetic')
      const move = (event: PointerEvent) => {
        const rect = button.getBoundingClientRect()
        const dx = (event.clientX - rect.left - rect.width / 2) * .10
        const dy = (event.clientY - rect.top - rect.height / 2) * .13
        button.style.setProperty('--button-x', dx.toFixed(1) + 'px')
        button.style.setProperty('--button-y', dy.toFixed(1) + 'px')
      }
      const leave = () => {button.style.removeProperty('--button-x');button.style.removeProperty('--button-y')}
      button.addEventListener('pointermove', move, {passive:true})
      button.addEventListener('pointerleave', leave)
      return () => {button.removeEventListener('pointermove',move);button.removeEventListener('pointerleave',leave);leave()}
    })
    const headings = Array.from(root.querySelectorAll<HTMLElement>('#work h2, #services h2, #inquiry h2'))
    headings.forEach(h => h.classList.add('ravzen-kinetic-heading'))
    const artworkCards = Array.from(root.querySelectorAll<HTMLElement>('#work article.studio-glow-card'))
    artworkCards.forEach(card => card.classList.add('ravzen-artwork-reveal'))
    const viewed = new Set<HTMLElement>()
    const artworkObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('ravzen-artwork-visible')
        artworkObserver.unobserve(entry.target)
      }
    }), {threshold:.12})
    artworkCards.forEach(card => artworkObserver.observe(card))

    // Reveal contact option only after meaningful artwork exploration.
    let seen = 0
    const contact = root.querySelector<HTMLElement>('.studio-contact-dock')
    const onArtworkClick = (event: Event) => {
      const target = event.target as Element
      const card = target.closest('#work article.studio-glow-card') as HTMLElement | null
      if (!card || viewed.has(card)) return
      viewed.add(card)
      seen++
      if (seen >= 3 && contact) contact.classList.add('ravzen-contact-attention')
    }
    root.addEventListener('click', onArtworkClick)
    const spotlight = document.createElement('div')
    spotlight.className = 'ravzen-ambient-spotlight'
    spotlight.setAttribute('aria-hidden','true')
    if (finePointer) root.appendChild(spotlight)
    let spotFrame = 0
    const onPointer = (event: PointerEvent) => {
      if (spotFrame) return
      spotFrame = requestAnimationFrame(() => {
        spotFrame = 0
        const rect = root.getBoundingClientRect()
        spotlight.style.left = event.clientX - rect.left + 'px'
        spotlight.style.top = event.clientY - rect.top + 'px'
      })
    }
    if (finePointer) root.addEventListener('pointermove',onPointer,{passive:true})

    const cursorLabel = document.createElement('div')
    cursorLabel.className = 'ravzen-cursor-label'
    cursorLabel.textContent = 'View project'
    cursorLabel.setAttribute('aria-hidden','true')
    if (finePointer) document.body.appendChild(cursorLabel)
    const onCursorMove = (event: PointerEvent) => {
      const target = event.target as Element
      const artwork = target.closest('#work article.studio-glow-card')
      const interactive = target.closest('button, a')
      cursorLabel.classList.toggle('is-visible',Boolean(artwork && interactive))
      if (artwork && interactive) {
        cursorLabel.textContent = target.closest('a') ? 'Explore project' : 'View artwork'
        cursorLabel.style.left = event.clientX + 'px'
        cursorLabel.style.top = event.clientY + 'px'
      }
    }
    if (finePointer) root.addEventListener('pointermove',onCursorMove,{passive:true})
    return () => { window.clearTimeout(sparkTimer); window.clearTimeout(sparkTimeout); sparkLayer.remove(); root.removeEventListener('pointermove',onCursorMove); cursorLabel.remove(); artworkObserver.disconnect(); buttonCleanup.forEach(fn=>fn()); root.removeEventListener('click',onArtworkClick); root.removeEventListener('pointermove',onPointer); cancelAnimationFrame(spotFrame); spotlight.remove(); observer?.disconnect(); cleanups.forEach(cleanup => cleanup());  }
  }, [])
  return null
}
