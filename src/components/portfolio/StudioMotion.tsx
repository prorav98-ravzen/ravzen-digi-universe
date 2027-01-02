'use client'

import { useEffect } from 'react'

/** Progressive enhancement: never hides content when JavaScript is unavailable. */
export default function StudioMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.studio-home')
    if (!root) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Optional electric arcs originate from the two animated sphere surfaces.
    // The pseudo-element transforms are sampled each burst so sparks travel with the spheres.
    const sparkLayer = document.createElement('div')
    sparkLayer.className = 'ravzen-sphere-sparks'
    sparkLayer.setAttribute('aria-hidden', 'true')
    root.appendChild(sparkLayer)
    let sparkTimer = 0
    let sparkTimeout = 0
    let sparkAlive = true

    const sphereGeometry = (pseudo: '::before' | '::after') => {
      const style = window.getComputedStyle(root, pseudo)
      const rootRect = root.getBoundingClientRect()
      const width = Number.parseFloat(style.width) || 0
      const height = Number.parseFloat(style.height) || width
      const top = Number.parseFloat(style.top) || 0
      const leftValue = Number.parseFloat(style.left)
      const rightValue = Number.parseFloat(style.right)
      let translateX = 0
      let translateY = 0
      try {
        if (style.transform && style.transform !== 'none' && typeof DOMMatrixReadOnly !== 'undefined') {
          const matrix = new DOMMatrixReadOnly(style.transform)
          translateX = matrix.m41 || 0
          translateY = matrix.m42 || 0
        }
      } catch {
        // Keep the static sphere position if a browser cannot parse its animated transform.
      }
      const left = Number.isFinite(leftValue) ? leftValue : rootRect.width - (Number.isFinite(rightValue) ? rightValue : 0) - width
      return {
        x: left + translateX + width / 2,
        y: top + translateY + height / 2,
        radius: Math.min(width, height) * .5,
        visible: style.display !== 'none' && Number.parseFloat(style.opacity || '1') > .05 && width > 0
      }
    }

    const makeArc = (svg: SVGSVGElement, angle: number, length: number, spread: number, stroke: string, thickness: number) => {
      const ns = 'http://www.w3.org/2000/svg'
      const path = document.createElementNS(ns, 'path')
      const points = 5 + Math.floor(Math.random() * 3)
      let d = ''
      for (let i = 0; i <= points; i++) {
        const progress = i / points
        const jitter = i === 0 || i === points ? 0 : (Math.random() - .5) * spread * (1 - progress * .25)
        const distance = length * progress
        const x = 50 + Math.cos(angle) * distance + Math.cos(angle + Math.PI / 2) * jitter
        const y = 50 + Math.sin(angle) * distance + Math.sin(angle + Math.PI / 2) * jitter
        d += (i === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1) + ' '
      }
      path.setAttribute('d', d)
      path.setAttribute('stroke', stroke)
      path.setAttribute('stroke-width', String(thickness))
      svg.appendChild(path)
    }

    const spawnSpark = () => {
      if (!sparkAlive || !root.isConnected) return
      const spheres = [sphereGeometry('::after'), sphereGeometry('::before')].filter(sphere => sphere.visible)
      try {
      if (spheres.length) {
        const sphere = spheres[Math.floor(Math.random() * spheres.length)]
        const angle = Math.random() * Math.PI * 2
        const originX = sphere.x + Math.cos(angle) * sphere.radius * .82
        const originY = sphere.y + Math.sin(angle) * sphere.radius * .82
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        svg.setAttribute('viewBox', '0 0 100 100')
        svg.setAttribute('class', 'ravzen-sphere-spark')
        svg.setAttribute('aria-hidden', 'true')
        const scale = Math.max(.72, Math.min(1.35, sphere.radius / 260))
        svg.style.left = originX + 'px'
        svg.style.top = originY + 'px'
        svg.style.setProperty('--spark-scale', String(scale))
        makeArc(svg, angle, 38 + Math.random() * 28, 17, '#F6B66D', 2.1)
        makeArc(svg, angle + (Math.random() - .5) * .55, 20 + Math.random() * 19, 11, '#FFE0A8', 1.35)
        if (Math.random() > .25) makeArc(svg, angle + (Math.random() - .5) * .8, 16 + Math.random() * 17, 9, '#FFF3D6', 1)
        sparkLayer.appendChild(svg)
        window.setTimeout(() => svg.remove(), reducedMotion ? 420 : 760)
      }
      } catch (error) {
        console.warn('[RAVZEN] Sphere spark effect recovered from a rendering error.', error)
      }
      sparkTimeout = window.setTimeout(spawnSpark, reducedMotion ? 1800 + Math.random() * 900 : 420 + Math.random() * 760)
    }
    sparkTimer = window.setTimeout(spawnSpark, reducedMotion ? 900 : 350)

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
    return () => { sparkAlive = false; window.clearTimeout(sparkTimer); window.clearTimeout(sparkTimeout); sparkLayer.remove(); root.removeEventListener('pointermove',onCursorMove); cursorLabel.remove(); artworkObserver.disconnect(); buttonCleanup.forEach(fn=>fn()); root.removeEventListener('click',onArtworkClick); root.removeEventListener('pointermove',onPointer); cancelAnimationFrame(spotFrame); spotlight.remove(); observer?.disconnect(); cleanups.forEach(cleanup => cleanup());  }
  }, [])
  return null
}
