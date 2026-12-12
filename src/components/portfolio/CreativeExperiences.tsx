'use client'

import { useState } from 'react'

const palettes = [
  { name: 'Warm studio', colors: ['#D88A4E', '#F4D6B8', '#25202B', '#F8F4EF'] },
  { name: 'Ocean clarity', colors: ['#174A5B', '#62A9B2', '#E7F1EF', '#14232C'] },
  { name: 'Modern minimal', colors: ['#171717', '#777777', '#D8D3CA', '#F4F1EA'] },
  { name: 'Creative energy', colors: ['#F05A35', '#F5B83D', '#412B67', '#F7E9D7'] },
]

export default function CreativeExperiences() {
  const [palette, setPalette] = useState(0)
  const [sample, setSample] = useState('RAVZEN')
  const [fontStyle, setFontStyle] = useState('sans')
  const [boxColor, setBoxColor] = useState('#D88A4E')
  const [boxLabel, setBoxLabel] = useState('YOUR BRAND')
  const [rotation, setRotation] = useState(0)
  const colors = palettes[palette].colors

  return <section id="creative-lab" data-studio-reveal className="mx-auto max-w-7xl space-y-16 px-5 py-20 md:px-10">
    <div className="max-w-3xl">
      <p className="text-xs font-bold uppercase tracking-[.3em] text-[#E9A46B]">Interactive experiences</p>
      <h2 className="mt-3 text-3xl font-black md:text-5xl">Explore. Experiment. Create<span className="text-[#E9A46B]">.</span></h2>
      <p className="mt-4 text-sm leading-7 text-white/60">Try creative ideas and explore how design can transform a simple concept into a visual experience.</p>
    </div>

    <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
      <div className="rounded-3xl border border-[#D88A4E]/25 bg-[#111119] p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#E9A46B]">01 / Design laboratory</p>
        <h3 className="mt-3 text-2xl font-bold">Build a visual direction</h3>
        <p className="mt-2 text-sm leading-6 text-white/55">Choose a palette, try a type style and preview your own text.</p>
        <label className="mt-6 block text-xs font-semibold text-white/65">Colour palette</label>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {palettes.map((item, index) => <button key={item.name} type="button" onClick={() => setPalette(index)} aria-pressed={palette === index} className={'rounded-xl border p-3 text-left text-xs transition '+(palette === index?'border-[#E9A46B] bg-white/[.08]':'border-white/10 hover:border-white/30')}>
            <span className="mb-2 flex gap-1">{item.colors.map(color => <span key={color} className="h-5 flex-1 rounded" style={{backgroundColor:color}} />)}</span>
            {item.name}
          </button>)}
        </div>
        <label className="mt-6 block text-xs font-semibold text-white/65" htmlFor="ravzen-lab-text">Your preview text</label>
        <input id="ravzen-lab-text" value={sample} maxLength={24} onChange={event=>setSample(event.target.value)} className="mt-2 w-full rounded-xl border border-white/15 bg-black/25 px-4 py-3 text-sm text-white outline-none focus:border-[#E9A46B]" />
        <label className="mt-5 block text-xs font-semibold text-white/65" htmlFor="ravzen-lab-font">Typography style</label>
        <select id="ravzen-lab-font" value={fontStyle} onChange={event=>setFontStyle(event.target.value)} className="mt-2 w-full rounded-xl border border-white/15 bg-[#171720] px-4 py-3 text-sm text-white">
          <option value="sans">Modern sans</option><option value="serif">Editorial serif</option><option value="mono">Technical mono</option>
        </select>
        <div className="mt-6 flex flex-wrap gap-2">{colors.map(color=><span key={color} className="rounded-md border border-white/15 px-2 py-1 font-mono text-[10px] text-white/65">{color}</span>)}</div>
      </div>
      <div className="flex min-h-[340px] items-center justify-center overflow-hidden rounded-3xl border border-white/10 p-8" style={{backgroundColor:colors[3]}}>
        <div className="w-full max-w-lg text-center" style={{color:colors[0]}}>
          <p className="text-xs font-bold uppercase tracking-[.35em]" style={{color:colors[1]===colors[3]?colors[2]:colors[1]}}>Creative preview</p>
          <p className={'mt-8 break-words text-5xl font-black leading-tight sm:text-7xl '+(fontStyle==='serif'?'font-serif italic':fontStyle==='mono'?'font-mono':'font-sans')}>{sample || 'Your idea'}</p>
          <div className="mx-auto mt-7 h-1 w-20 rounded-full" style={{backgroundColor:colors[1]}} />
          <p className="mt-6 text-sm opacity-70">A simple idea. A distinct visual identity.</p>
        </div>
      </div>
    </div>

    <div className="rounded-3xl border border-[#D88A4E]/25 bg-[#111119] p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#E9A46B]">02 / Packaging viewer</p>
          <h3 className="mt-3 text-2xl font-bold">See the form from every side</h3>
          <p className="mt-2 text-sm leading-6 text-white/55">Change the box colour, add a brand label and rotate the 3D mock-up to inspect its faces.</p>
          <label className="mt-6 block text-xs font-semibold text-white/65" htmlFor="ravzen-box-label">Box label</label>
          <input id="ravzen-box-label" value={boxLabel} maxLength={22} onChange={event=>setBoxLabel(event.target.value)} className="mt-2 w-full rounded-xl border border-white/15 bg-black/25 px-4 py-3 text-sm text-white outline-none focus:border-[#E9A46B]" />
          <label className="mt-5 block text-xs font-semibold text-white/65" htmlFor="ravzen-box-color">Packaging colour</label>
          <div className="mt-2 flex items-center gap-3"><input id="ravzen-box-color" type="color" value={boxColor} onChange={event=>setBoxColor(event.target.value)} className="h-11 w-14 cursor-pointer rounded-lg border-0 bg-transparent" /><span className="font-mono text-xs text-white/60">{boxColor.toUpperCase()}</span></div>
          <label className="mt-5 block text-xs font-semibold text-white/65" htmlFor="ravzen-box-rotation">Rotate packaging</label>
          <input id="ravzen-box-rotation" type="range" min="-45" max="45" value={rotation} onChange={event=>setRotation(Number(event.target.value))} className="mt-3 w-full accent-[#E9A46B]" />
          <div className="mt-1 flex justify-between text-[11px] text-white/40"><span>Left</span><span>Front</span><span>Right</span></div>
          <button type="button" onClick={()=>{setRotation(0);setBoxColor('#D88A4E');setBoxLabel('YOUR BRAND')}} className="mt-5 rounded-full border border-white/20 px-4 py-2 text-xs text-white/70 hover:border-[#E9A46B]">Reset preview</button>
        </div>
        <div className="flex min-h-[360px] items-center justify-center overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(216,138,78,.16),transparent_65%)] [perspective:900px]">
          <div className="relative h-52 w-52 transition-transform duration-300 [transform-style:preserve-3d]" style={{transform:'rotateX(-12deg) rotateY('+ (35+rotation*1.6) +'deg)'}}>
            <div className="absolute inset-0 flex items-center justify-center border border-white/25 shadow-xl" style={{backgroundColor:boxColor,transform:'translateZ(42px)'}}><span className="max-w-[80%] break-words text-center text-lg font-black tracking-widest text-white drop-shadow">{boxLabel||'YOUR BRAND'}</span></div>
            <div className="absolute inset-0 flex items-center justify-center border border-white/20 brightness-75" style={{backgroundColor:boxColor,transform:'rotateY(90deg) translateZ(42px)'}}><span className="text-xs font-bold tracking-widest text-white/90">PACKAGING</span></div>
            <div className="absolute inset-0 border border-white/20 brightness-90" style={{backgroundColor:boxColor,transform:'rotateY(180deg) translateZ(42px)'}} />
            <div className="absolute inset-0 border border-white/20 brightness-75" style={{backgroundColor:boxColor,transform:'rotateY(-90deg) translateZ(42px)'}} />
            <div className="absolute inset-0 border border-white/20 brightness-110" style={{backgroundColor:boxColor,transform:'rotateX(90deg) translateZ(42px)'}} />
            <div className="absolute inset-0 border border-white/20 brightness-50" style={{backgroundColor:boxColor,transform:'rotateX(-90deg) translateZ(42px)'}} />
          </div>
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-white/40">Interactive concept preview · Not a production-ready dieline or print proof.</p>
    </div>
  </section>
}
