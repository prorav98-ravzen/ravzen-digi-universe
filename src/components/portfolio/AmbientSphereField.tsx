'use client'

import { useEffect } from 'react'

type Ball = { x:number; y:number; vx:number; vy:number; r:number; el:HTMLDivElement; cooldown:number }

export default function AmbientSphereField() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.studio-home')
    const field = root?.querySelector<HTMLElement>('.ravzen-sphere-field')
    if (!root || !field) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const elements = Array.from(field.querySelectorAll<HTMLDivElement>('[data-sphere]'))
    if (elements.length !== 3) return
    const width = () => root.clientWidth
    const height = () => root.scrollHeight
    const diameters = [Math.min(780, Math.max(360, width() * .54)), Math.min(520, Math.max(230, width() * .37)), Math.min(190, Math.max(118, width() * .16))]
    const balls: Ball[] = elements.map((el,i) => {
      const r = diameters[i] / 2
      const x = [width()*.16, width()*.68, width()*.48][i]
      const y = [150, 390, 680][i]
      return { x:Math.max(r,Math.min(width()-r,x)), y, vx:[42,-34,52][i], vy:[30,38,-32][i], r, el, cooldown:0 }
    })
    const place = (b:Ball) => { b.el.style.transform = `translate3d(${b.x-b.r}px,${b.y-b.r}px,0)` }
    balls.forEach(place)
    if (reduce) return
    let frame=0, previous=0, disposed=false
    const resize = () => {
      const w=width()
      balls.forEach(b=>{ b.x=Math.max(b.r,Math.min(w-b.r,b.x)); place(b) })
    }
    const observer = new ResizeObserver(resize)
    observer.observe(root)
    const tick=(now:number) => {
      if(disposed) return
      const dt=Math.min(.035, previous ? (now-previous)/1000 : .016)
      previous=now
      const w=width(), h=Math.max(height(),window.innerHeight)
      for(const b of balls){
        b.x+=b.vx*dt; b.y+=b.vy*dt; b.cooldown=Math.max(0,b.cooldown-dt)
        if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx)}
        if(b.x>w-b.r){b.x=w-b.r;b.vx=-Math.abs(b.vx)}
        if(b.y<b.r){b.y=b.r;b.vy=Math.abs(b.vy)}
        if(b.y>h-b.r){b.y=h-b.r;b.vy=-Math.abs(b.vy)}
      }
      for(let i=0;i<balls.length;i++) for(let j=i+1;j<balls.length;j++){
        const a=balls[i], b=balls[j], dx=b.x-a.x, dy=b.y-a.y, dist=Math.hypot(dx,dy), min=a.r+b.r
        if(dist>0 && dist<min){
          const nx=dx/dist, ny=dy/dist, overlap=min-dist
          a.x-=nx*overlap*.5; a.y-=ny*overlap*.5
          b.x+=nx*overlap*.5; b.y+=ny*overlap*.5
          const relative=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny
          if(relative<0){
            const impulse=relative*1.18
            a.vx+=impulse*nx; a.vy+=impulse*ny
            b.vx-=impulse*nx; b.vy-=impulse*ny
          }
          if(a.cooldown===0 && b.cooldown===0){
            const boost=1.38
            a.vx*=boost; a.vy*=boost; b.vx*=boost; b.vy*=boost
            for(const ball of [a,b]){
              const speed=Math.hypot(ball.vx,ball.vy), max=112
              if(speed>max){ball.vx=ball.vx/speed*max;ball.vy=ball.vy/speed*max}
              ball.cooldown=.45
              ball.el.classList.remove('is-impact')
              void ball.el.offsetWidth
              ball.el.classList.add('is-impact')
            }
          }
        }
      }
      balls.forEach(place)
      frame=window.requestAnimationFrame(tick)
    }
    frame=window.requestAnimationFrame(tick)
    return()=>{disposed=true;window.cancelAnimationFrame(frame);observer.disconnect()}
  },[])
  return (
    <div className="ravzen-sphere-field" aria-hidden="true">
      <div data-sphere="primary" className="ravzen-ambient-sphere ravzen-ambient-sphere--primary" />
      <div data-sphere="companion" className="ravzen-ambient-sphere ravzen-ambient-sphere--companion" />
      <div data-sphere="glass" className="ravzen-ambient-sphere ravzen-ambient-sphere--glass" />
    </div>
  )
}
