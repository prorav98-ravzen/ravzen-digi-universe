'use client'

import { useEffect, useMemo, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { FormEvent, PointerEvent } from 'react'

type GameId = 'uses' | 'color' | 'picture' | 'connect'
type Point = { x: number; y: number }
type Stroke = { color: string; points: Point[] }
type ConnectPath = { color: string; start: number; end: number; cells: number[]; complete: boolean }\ntype LeaderboardEntry = { game_key: GameId; player_id: string; player_name: string; score: number; created_at: string }

const objects = [
  { name: 'A spoon', hint: 'Think beyond eating: sound, shape, balance, tools, or play.' },
  { name: 'A cardboard box', hint: 'Imagine new spaces, games, storage, inventions, or surprises.' },
  { name: 'A rubber band', hint: 'Think about movement, tension, connection, and everyday problems.' },
  { name: 'A paper clip', hint: 'Look at its shape. What else could it hold, build, or become?' },
  { name: 'An old newspaper', hint: 'Consider texture, folding, protection, art, and storytelling.' },
  { name: 'A plastic bottle', hint: 'Think about light, water, gardening, sound, and reuse.' },
]

const briefs = [
  { title: 'A quiet forest after rain', mood: 'Calm, fresh and natural', target: 'calm' },
  { title: 'A festival in a neon city', mood: 'Energetic, bold and electric', target: 'energy' },
  { title: 'A secret garden at midnight', mood: 'Mysterious, deep and magical', target: 'mystery' },
  { title: 'A sunny seaside morning', mood: 'Warm, open and optimistic', target: 'warm' },
  { title: 'A futuristic eco city', mood: 'Clean, hopeful and innovative', target: 'fresh' },
]

const connectLevels = [\n  [{ color: '#F06A55', a: 0, b: 24 }, { color: '#59B9E8', a: 4, b: 20 }, { color: '#E9B94E', a: 2, b: 22 }],\n  [{ color: '#A78BFA', a: 1, b: 23 }, { color: '#4ADE80', a: 5, b: 19 }, { color: '#FB923C', a: 3, b: 21 }],\n  [{ color: '#F472B6', a: 0, b: 20 }, { color: '#60A5FA', a: 4, b: 24 }, { color: '#FACC15', a: 2, b: 22 }],\n  [{ color: '#34D399', a: 1, b: 21 }, { color: '#C084FC', a: 3, b: 23 }, { color: '#F87171', a: 5, b: 19 }],\n]\n\nconst swatches = ['#153B32', '#4F8066', '#B7CFA7', '#E6D9B8', '#F2A65A', '#D65A42', '#7A2E59', '#392B66', '#4267A9', '#8BC6D8', '#20242C', '#F2EDE4']

function hue(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16) / 255
  const g = parseInt(hex.slice(3, 5), 16) / 255
  const b = parseInt(hex.slice(5, 7), 16) / 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  let h = 0
  if (max !== min) {
    const d = max - min
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6
    else if (max === g) h = ((b - r) / d + 2) / 6
    else h = ((r - g) / d + 4) / 6
  }
  return h * 360
}

export default function CreativePlaylab() {
  const [game, setGame] = useState<GameId>('uses')
  const [objectIndex, setObjectIndex] = useState(0)
  const [draft, setDraft] = useState('')
  const [ideas, setIdeas] = useState<string[]>([])
  const [usesDone, setUsesDone] = useState(false)
  const [briefIndex, setBriefIndex] = useState(0)
  const [chosenColors, setChosenColors] = useState<string[]>([])
  const [paletteResult, setPaletteResult] = useState<number | null>(null)
  const [strokes, setStrokes] = useState<Stroke[]>([])
  const [pictureDone, setPictureDone] = useState(false)
  const [brush, setBrush] = useState('#E9A46B')\n  const [connectLevel, setConnectLevel] = useState(0)\n  const [connectPaths, setConnectPaths] = useState<ConnectPath[]>([])\n  const [activeConnectColor, setActiveConnectColor] = useState<string | null>(null)\n  const [connectDone, setConnectDone] = useState(false)
  const [playerId, setPlayerId] = useState('')
  const [playerName, setPlayerName] = useState('')
  const [topScores, setTopScores] = useState<LeaderboardEntry[]>([])
  const [leaderboardLoading, setLeaderboardLoading] = useState(true)
  const [scoreMessage, setScoreMessage] = useState('')
  const supabase = useMemo(() => createClient(), [])

  useEffect(() => {
    let id = window.localStorage.getItem('ravzen-playlab-player-id')
    if (!id) {
      id = window.crypto.randomUUID()
      window.localStorage.setItem('ravzen-playlab-player-id', id)
    }
    setPlayerId(id)
    setPlayerName(window.localStorage.getItem('ravzen-playlab-player-name') || '')
  }, [])

  useEffect(() => {
    window.localStorage.setItem('ravzen-playlab-player-name', playerName.trim())
  }, [playerName])

  useEffect(() => {
    let active = true
    setLeaderboardLoading(true)
    supabase
      .from('playlab_leaderboard')
      .select('game_key, player_id, player_name, score, created_at')
      .eq('game_key', game)
      .order('score', { ascending: false })
      .order('created_at', { ascending: true })
      .limit(10)
      .then(({ data, error }) => {
        if (!active) return
        if (error) setScoreMessage('Leaderboard එක දැන් ලබාගත නොහැක. නැවත උත්සාහ කරන්න.')
        else setTopScores((data || []) as LeaderboardEntry[])
        setLeaderboardLoading(false)
      })
    return () => { active = false }
  }, [game, supabase])

  async function submitScore(gameKey: GameId, score: number) {
    const cleanName = playerName.trim().slice(0, 24)
    if (!playerId || cleanName.length < 2) {
      setScoreMessage('Top Scores සඳහා පෙන්වීමට නමක් (අවම අකුරු 2ක්) ඇතුළත් කරන්න.')
      return
    }
    const { error } = await supabase.from('playlab_scores').insert({
      game_key: gameKey,
      player_id: playerId,
      player_name: cleanName,
      score,
    })
    if (error) {
      setScoreMessage('Score එක සුරැකීමට නොහැකි වුණා. නැවත උත්සාහ කරන්න.')
      return
    }
    setScoreMessage(`ඔබගේ ${score} points ලකුණු Top Scores වෙත එක් කළා!`)
    const { data } = await supabase
      .from('playlab_leaderboard')
      .select('game_key, player_id, player_name, score, created_at')
      .eq('game_key', gameKey)
      .order('score', { ascending: false })
      .order('created_at', { ascending: true })
      .limit(10)
    if (gameKey === game) setTopScores((data || []) as LeaderboardEntry[])
  }

  const currentObject = objects[objectIndex]
  const currentBrief = briefs[briefIndex]
  const paletteScore = useMemo(() => {
    if (chosenColors.length !== 3) return 0
    const hues = chosenColors.map(hue).sort((a, b) => a - b)
    const gaps = [hues[1] - hues[0], hues[2] - hues[1], 360 - hues[2] + hues[0]]
    const balanced = Math.max(...gaps) - Math.min(...gaps)
    const variety = new Set(chosenColors).size === 3 ? 25 : 0
    const harmony = Math.max(0, 75 - Math.min(75, balanced / 2))
    return Math.round(variety + harmony)
  }, [chosenColors])

  function addIdea(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = draft.trim()
    if (!value || ideas.length >= 5 || ideas.some(idea => idea.toLowerCase() === value.toLowerCase())) return
    setIdeas(previous => [...previous, value])
    setDraft('')
    setUsesDone(false)
  }

  function nextObject() {
    setObjectIndex(index => (index + 1) % objects.length)
    setIdeas([])
    setDraft('')
    setUsesDone(false)
  }

  function nextBrief() {
    setBriefIndex(index => (index + 1) % briefs.length)
    setChosenColors([])
    setPaletteResult(null)
  }

  const currentConnectPairs = connectLevels[connectLevel]\n  const connectCellOwners = useMemo(() => {\n    const owners = new Map<number, string>()\n    connectPaths.forEach(path => path.cells.forEach(cell => owners.set(cell, path.color)))\n    return owners\n  }, [connectPaths])\n\n  function tapConnectCell(cell: number) {\n    if (connectDone) return\n    const pair = currentConnectPairs.find(item => item.a === cell || item.b === cell)\n    const existingPath = connectPaths.find(path => path.color === activeConnectColor && !path.complete)\n    if (!activeConnectColor) {\n      if (pair) {\n        const already = connectPaths.find(path => path.color === pair.color)\n        if (!already) { setActiveConnectColor(pair.color); setConnectPaths(previous => [...previous, { color: pair.color, start: cell, end: pair.a === cell ? pair.b : pair.a, cells: [cell], complete: false }]) }\n      }\n      return\n    }\n    if (!existingPath) { setActiveConnectColor(null); return }\n    if (cell === existingPath.cells[existingPath.cells.length - 1]) return\n    if (existingPath.cells.length > 1 && cell === existingPath.cells[existingPath.cells.length - 2]) {\n      setConnectPaths(previous => previous.map(path => path.color === activeConnectColor ? { ...path, cells: path.cells.slice(0, -1) } : path)); return\n    }\n    const target = currentConnectPairs.find(item => item.color === activeConnectColor)\n    if (cell === existingPath.end) {\n      const completed = { ...existingPath, cells: [...existingPath.cells, cell], complete: true }\n      const next = connectPaths.map(path => path.color === activeConnectColor ? completed : path)\n      setConnectPaths(next); setActiveConnectColor(null)\n      if (next.length === currentConnectPairs.length && next.every(path => path.complete)) {\n        const nextScore = Math.min(100, (connectLevel + 1) * 25)\n        setConnectDone(true); void submitScore('connect', nextScore)\n      }\n      return\n    }\n    if (pair || connectCellOwners.has(cell)) return\n    const last = existingPath.cells[existingPath.cells.length - 1]\n    if (Math.abs(Math.floor(last / 5) - Math.floor(cell / 5)) + Math.abs(last % 5 - cell % 5) !== 1) return\n    setConnectPaths(previous => previous.map(path => path.color === activeConnectColor ? { ...path, cells: [...path.cells, cell] } : path))\n  }\n\n  function resetConnect() { setConnectPaths([]); setActiveConnectColor(null); setConnectDone(false) }\n  function nextConnectLevel() { setConnectLevel(level => (level + 1) % connectLevels.length); resetConnect() }\n\n  function pointFromEvent(event: PointerEvent<SVGSVGElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    return { x: Math.max(0, Math.min(600, (event.clientX - rect.left) / rect.width * 600)), y: Math.max(0, Math.min(360, (event.clientY - rect.top) / rect.height * 360)) }
  }

  function startDrawing(event: PointerEvent<SVGSVGElement>) {
    if (pictureDone) return
    event.currentTarget.setPointerCapture(event.pointerId)
    const point = pointFromEvent(event)
    setStrokes(previous => [...previous, { color: brush, points: [point] }])
  }

  function draw(event: PointerEvent<SVGSVGElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId) || pictureDone) return
    const point = pointFromEvent(event)
    setStrokes(previous => {
      if (!previous.length) return previous
      const next = [...previous]
      const last = next[next.length - 1]
      next[next.length - 1] = { ...last, points: [...last.points, point] }
      return next
    })
  }

  const tabs: { id: GameId; number: string; title: string; subtitle: string }[] = [
    { id: 'uses', number: '01', title: 'Impossible Uses', subtitle: 'Reimagine the ordinary' },
    { id: 'color', number: '02', title: 'Color Mystery', subtitle: 'Create a mood with color' },
    { id: 'picture', number: '03', title: 'Finish the Picture', subtitle: 'Complete the unfinished' },
  ]

  return (
    <div className="min-h-screen bg-[#090910] text-white">
      <header className="border-b border-white/10 bg-[#090910]/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <a href="/" className="text-sm font-black tracking-[.2em]">RAVZEN<span className="text-[#E9A46B]">.</span></a>
          <a href="/" className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/70 transition hover:border-[#E9A46B] hover:text-white">← Back to studio</a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-24 pt-14 md:pt-20">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[.32em] text-[#E9A46B]">A little space for big ideas</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">RAVZEN <span className="text-[#E9A46B]">PLAYLAB</span></h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/60">Four small creative challenges. No right or wrong answers — just a chance to look at familiar things in a different way.</p>
          <div className="mt-7 max-w-md">
            <label htmlFor="playlab-player-name" className="mb-2 block text-xs font-semibold text-white/70">Player nickname · for the leaderboard</label>
            <input id="playlab-player-name" value={playerName} onChange={event => setPlayerName(event.target.value.slice(0, 24))} maxLength={24} placeholder="Choose a nickname (2–24 characters)" className="min-h-12 w-full rounded-xl border border-white/15 bg-black/30 px-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#E9A46B]" />
            <p className="mt-2 text-[11px] leading-5 text-white/35">මෙම nickname එක සහ ඔබගේ වැඩිම ලකුණ පොදු Leaderboard එකේ පෙන්වනු ඇත. සැබෑ නම වෙනුවට කැමති නමක් භාවිත කරන්න.</p>
          </div>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {tabs.map(item => (
            <button key={item.id} type="button" onClick={() => setGame(item.id)} aria-pressed={game === item.id} className={'rounded-2xl border p-5 text-left transition ' + (game === item.id ? 'border-[#D88A4E]/70 bg-[#D88A4E]/10' : 'border-white/10 bg-white/[.025] hover:border-white/25')}>
              <span className="text-xs font-bold tracking-widest text-[#E9A46B]">{item.number}</span>
              <span className="mt-3 block text-lg font-semibold">{item.title}</span>
              <span className="mt-1 block text-sm text-white/45">{item.subtitle}</span>
            </button>
          ))}
        </div>

        <section className="mt-6 rounded-3xl border border-white/10 bg-[#101016] p-5 shadow-[0_24px_80px_rgba(0,0,0,.25)] sm:p-8">
          {game === 'uses' && <div>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div><p className="text-xs font-bold uppercase tracking-[.25em] text-[#E9A46B]">Challenge 01 · Divergent thinking</p><h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Impossible Uses</h2><p className="mt-2 text-sm text-white/55">Find five unusual uses for one everyday object and earn 50 points.</p></div>
              <button type="button" onClick={nextObject} className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/75 hover:border-[#E9A46B]">New object ↻</button>
            </div>
            <div className="mt-7 rounded-2xl border border-[#D88A4E]/25 bg-[#D88A4E]/[.06] p-6">
              <p className="text-xs uppercase tracking-widest text-white/45">Your everyday object</p>
              <p className="mt-2 text-3xl font-semibold">{currentObject.name}</p>
              <p className="mt-2 text-sm text-white/55">{currentObject.hint}</p>
            </div>
            <form onSubmit={addIdea} className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input value={draft} onChange={event => setDraft(event.target.value)} maxLength={90} placeholder="Your unusual idea..." disabled={ideas.length >= 5 || usesDone} className="min-h-12 min-w-0 flex-1 rounded-xl border border-white/15 bg-black/30 px-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#E9A46B] disabled:opacity-40" />
              <button type="submit" disabled={!draft.trim() || ideas.length >= 5 || usesDone} className="rounded-xl bg-[#D88A4E] px-6 py-3 text-sm font-bold text-[#090910] transition hover:bg-[#E9A46B] disabled:cursor-not-allowed disabled:opacity-40">Add idea +</button>
            </form>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {[0, 1, 2, 3, 4].map(index => <div key={index} className="flex min-h-14 items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4"><span className="text-xs font-bold text-[#E9A46B]">0{index + 1}</span><span className="text-sm text-white/75">{ideas[index] || <span className="text-white/25">Your next idea...</span>}</span></div>)}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-white/40">{ideas.length}/5 ideas · Your progress is kept while this page stays open.</p>
              {ideas.length === 5 && <button type="button" onClick={() => { setUsesDone(true); void submitScore('uses', 50) }} className="rounded-full bg-white px-5 py-2.5 text-xs font-bold text-black">Complete challenge</button>}
            </div>
            {usesDone && <div className="mt-5 rounded-xl border border-emerald-400/25 bg-emerald-400/[.06] p-4"><p className="font-semibold text-emerald-200">Challenge complete — 50 creativity points!</p><p className="mt-1 text-xs text-white/55">You found five different ways to rethink {currentObject.name.toLowerCase()}. Try another object to keep exploring.</p><button type="button" onClick={nextObject} className="mt-3 text-xs font-semibold text-[#E9A46B] underline underline-offset-4">Try another object ↗</button></div>}
          </div>}

          {game === 'color' && <div>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div><p className="text-xs font-bold uppercase tracking-[.25em] text-[#E9A46B]">Challenge 02 · Color association</p><h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Color Mystery</h2><p className="mt-2 text-sm text-white/55">Choose three colors to express the brief — trust your creative instinct.</p></div>
              <button type="button" onClick={nextBrief} className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/75 hover:border-[#E9A46B]">New brief ↻</button>
            </div>
            <div className="mt-7 rounded-2xl border border-[#D88A4E]/25 bg-[#D88A4E]/[.06] p-6">
              <p className="text-xs uppercase tracking-widest text-white/45">Your mystery brief</p>
              <p className="mt-2 text-2xl font-semibold">{currentBrief.title}</p>
              <p className="mt-2 text-sm text-white/55">{currentBrief.mood}</p>
            </div>
            <p className="mt-7 text-sm font-semibold text-white/80">Pick exactly three colors</p>
            <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-6">
              {swatches.map(color => <button key={color} type="button" onClick={() => { setChosenColors(previous => previous.includes(color) ? previous.filter(item => item !== color) : previous.length < 3 ? [...previous, color] : previous); setPaletteResult(null) }} aria-label={'Choose color '+color} aria-pressed={chosenColors.includes(color)} className={'relative aspect-square rounded-xl border-2 transition ' + (chosenColors.includes(color) ? 'scale-95 border-white ring-2 ring-[#E9A46B]' : 'border-white/10 hover:scale-105')} style={{ backgroundColor: color }}><span className="absolute bottom-1 right-1 text-[9px] font-bold text-white drop-shadow">{chosenColors.includes(color) ? '✓' : ''}</span></button>)}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">{[0, 1, 2].map(index => <div key={index} className="h-10 w-14 rounded-lg border border-white/15" style={{ backgroundColor: chosenColors[index] || '#25252d' }} />)}<span className="ml-2 text-xs text-white/45">{chosenColors.length}/3 selected</span></div>
              <button type="button" disabled={chosenColors.length !== 3 || paletteResult !== null} onClick={() => { setPaletteResult(paletteScore); void submitScore('color', paletteScore) }} className="rounded-full bg-[#D88A4E] px-5 py-2.5 text-xs font-bold text-[#090910] disabled:opacity-40">Reveal my palette</button>
            </div>
            {paletteResult !== null && <div className="mt-5 rounded-xl border border-[#D88A4E]/25 bg-black/20 p-5"><p className="text-lg font-semibold text-[#E9A46B]">{paletteResult}/100 palette harmony</p><p className="mt-1 text-sm text-white/60">Your three-color combination is ready. This score reflects color spacing and variety — the meaning and mood you see in it are yours to define.</p><button type="button" onClick={nextBrief} className="mt-3 text-xs font-semibold text-white underline underline-offset-4">Try another brief ↗</button></div>}
          </div>}

          {game === 'connect' && <div>\n            <div className="flex flex-wrap items-start justify-between gap-4">\n              <div><p className="text-xs font-bold uppercase tracking-[.25em] text-[#E9A46B]">Challenge 04 · Logic &amp; color</p><h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Color Connect</h2><p className="mt-2 text-sm text-white/55">Connect each matching pair of dots. Lines may not cross, overlap or pass through another dot.</p></div>\n              <span className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/70">Level {connectLevel + 1} / 4</span>\n            </div>\n            <div className="mt-6 flex flex-wrap items-center gap-3"><p className="text-xs text-white/45">Tap a colored dot, then tap adjacent squares to draw its path. Tap the previous square to undo one step.</p><button type="button" onClick={resetConnect} className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/75 hover:border-[#E9A46B]">Reset ↻</button></div>\n            <div className="relative mx-auto mt-6 grid max-w-[430px] grid-cols-5 gap-0 overflow-hidden rounded-2xl border border-white/10 bg-black/25 p-3 sm:p-5">\n              {connectPaths.length > 0 && <svg viewBox="0 0 500 500" preserveAspectRatio="none" className="pointer-events-none absolute inset-3 z-0 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] sm:inset-5 sm:h-[calc(100%-2.5rem)] sm:w-[calc(100%-2.5rem)]" aria-hidden="true">{connectPaths.map(path => <polyline key={path.color} points={path.cells.map(cell => `${(cell % 5) * 100 + 50},${Math.floor(cell / 5) * 100 + 50}`).join(' ')} fill="none" stroke={path.color} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" opacity=".9" />)}</svg>}
              {Array.from({ length: 25 }, (_, cell) => {\n                const endpoint = currentConnectPairs.find(item => item.a === cell || item.b === cell)\n                const owner = connectCellOwners.get(cell)\n                const path = connectPaths.find(item => item.color === owner)\n                const isEndpoint = !!endpoint\n                const isStart = path?.start === cell\n                const isEnd = path?.end === cell\n                return <button key={cell} type="button" onClick={() => tapConnectCell(cell)} aria-label={isEndpoint ? 'Matching color dot' : 'Path cell'} className="relative z-10 aspect-square border border-white/10 bg-transparent transition hover:bg-white/[.04]">\n                  {owner && path?.cells.includes(cell) && <span className="absolute inset-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ backgroundColor: owner }} />}\n                  {isEndpoint && <span className="absolute inset-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white shadow-lg sm:h-6 sm:w-6" style={{ backgroundColor: endpoint.color }} />}\n                  {isStart && <span className="absolute inset-0 rounded-lg ring-2 ring-white/70" />}\n                </button>\n              })}\n            </div>\n            <div className="mt-5 flex flex-wrap justify-center gap-4">{currentConnectPairs.map(pair => <span key={pair.color} className="flex items-center gap-2 text-xs text-white/65"><span className="h-3 w-3 rounded-full" style={{ backgroundColor: pair.color }} />{connectPaths.find(path => path.color === pair.color)?.complete ? 'Connected' : 'Connect pair'}</span>)}</div>\n            {connectDone ? <div className="mt-6 rounded-xl border border-emerald-400/25 bg-emerald-400/[.06] p-4"><p className="font-semibold text-emerald-200">Level complete! · {(connectLevel + 1) * 25} points</p><p className="mt-1 text-xs text-white/55">All matching dots are connected without crossing.</p><button type="button" onClick={nextConnectLevel} className="mt-3 text-xs font-semibold text-[#E9A46B] underline underline-offset-4">Next level ↗</button></div> : <p className="mt-5 text-center text-xs text-white/40">{connectPaths.filter(path => path.complete).length}/{currentConnectPairs.length} color pairs connected</p>}\n          </div>}\n\n          {game === 'picture' && <div>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div><p className="text-xs font-bold uppercase tracking-[.25em] text-[#E9A46B]">Challenge 03 · Visual imagination</p><h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Finish the Picture</h2><p className="mt-2 text-sm text-white/55">Turn this simple unfinished sketch into something only you can imagine. Score: 20 completion points + 8 per stroke, up to 100.</p></div>
              <div className="flex gap-2"><button type="button" onClick={() => { setStrokes(previous => previous.slice(0, -1)); setPictureDone(false) }} disabled={!strokes.length || pictureDone} className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/75 disabled:opacity-35">Undo</button><button type="button" onClick={() => { setStrokes([]); setPictureDone(false) }} className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/75">Clear</button></div>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3"><span className="text-xs text-white/50">Choose your drawing color:</span>{['#E9A46B', '#F4D35E', '#75C9A5', '#78A9E8', '#D58AE8', '#F2EDE4'].map(color => <button key={color} type="button" onClick={() => setBrush(color)} aria-label={'Drawing color '+color} aria-pressed={brush === color} className={'h-7 w-7 rounded-full border-2 ' + (brush === color ? 'scale-110 border-white ring-2 ring-[#E9A46B]' : 'border-white/20')} style={{ backgroundColor: color }} />)}</div>
            <div className="mt-4 overflow-hidden rounded-2xl border border-white/15 bg-[#17171E]">
              <svg viewBox="0 0 600 360" role="img" aria-label="Drawing canvas with an unfinished curved line. Draw to complete the picture." className="block h-auto w-full touch-none" onPointerDown={startDrawing} onPointerMove={draw} onPointerUp={() => {}} onPointerCancel={() => {}}>
                <defs><pattern id="playlab-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M 30 0 L 0 0 0 30" fill="none" stroke="#FFFFFF" strokeOpacity=".045" strokeWidth="1" /></pattern></defs>
                <rect width="600" height="360" fill="url(#playlab-grid)" />
                <path d="M 115 220 C 150 95, 260 80, 305 170" fill="none" stroke="#E9A46B" strokeWidth="7" strokeLinecap="round" strokeDasharray="12 11" opacity=".85" />
                {strokes.map((stroke, index) => <polyline key={index} points={stroke.points.map(point => point.x+','+point.y).join(' ')} fill="none" stroke={stroke.color} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />)}
                {!strokes.length && <text x="330" y="205" fill="#FFFFFF" fillOpacity=".32" fontSize="16">Continue the line...</text>}
              </svg>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><p className="text-xs text-white/40">{pictureDone ? 'Your sketch is complete.' : 'Draw with your finger, mouse or stylus.'}</p><button type="button" disabled={!strokes.length || pictureDone} onClick={() => { setPictureDone(true); void submitScore('picture', Math.min(100, 20 + Math.min(strokes.length, 10) * 8)) }} className="rounded-full bg-[#D88A4E] px-5 py-2.5 text-xs font-bold text-[#090910] disabled:opacity-40">Finish my picture</button></div>
            {pictureDone && <div className="mt-4 rounded-xl border border-emerald-400/25 bg-emerald-400/[.06] p-4"><p className="font-semibold text-emerald-200">You made it your own! · {Math.min(100, 20 + Math.min(strokes.length, 10) * 8)} points</p><p className="mt-1 text-xs text-white/55">There is no single correct way to complete a picture. Your imagination is the result.</p><button type="button" onClick={() => { setStrokes([]); setPictureDone(false) }} className="mt-3 text-xs font-semibold text-[#E9A46B] underline underline-offset-4">Start a fresh picture ↗</button></div>}
          </div>}
        </section>

        <section className="mt-6 rounded-3xl border border-[#E9A46B]/20 bg-[#101016] p-5 shadow-[0_24px_80px_rgba(0,0,0,.2)] sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div><p className="text-xs font-bold uppercase tracking-[.25em] text-[#E9A46B]">PLAYLAB · Hall of Fame</p><h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Top Scores</h2><p className="mt-2 text-sm text-white/50">{tabs.find(item => item.id === game)?.title} · Best score per player</p></div>
            <span className="rounded-full border border-[#E9A46B]/30 bg-[#E9A46B]/10 px-4 py-2 text-xs font-bold text-[#E9A46B]">TOP 10</span>
          </div>
          {scoreMessage && <p role="status" className="mt-4 text-xs text-[#E9A46B]">{scoreMessage}</p>}
          <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
            <div className="grid grid-cols-[52px_1fr_90px] gap-3 bg-white/[.04] px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-white/40"><span>Rank</span><span>Player</span><span className="text-right">Score</span></div>
            {leaderboardLoading ? <p className="px-4 py-8 text-center text-sm text-white/40">Loading top scores...</p> : topScores.length ? topScores.map((entry, index) => <div key={entry.player_id} className="grid grid-cols-[52px_1fr_90px] items-center gap-3 border-t border-white/[.06] px-4 py-3"><span className={'text-sm font-bold ' + (index === 0 ? 'text-[#F2C66D]' : index === 1 ? 'text-white/70' : index === 2 ? 'text-[#D88A4E]' : 'text-white/35')}>{index + 1 === 1 ? '🥇' : index + 1 === 2 ? '🥈' : index + 1 === 3 ? '🥉' : `#${index + 1}`}</span><span className="truncate text-sm font-medium text-white/80">{entry.player_name}{entry.player_id === playerId ? <span className="ml-2 text-[10px] text-[#E9A46B]">YOU</span> : null}</span><span className="text-right text-sm font-bold tabular-nums text-[#E9A46B]">{entry.score} pts</span></div>) : <p className="px-4 py-8 text-center text-sm text-white/40">තාම ලකුණු නැහැ. පළමු Top Score එක ඔබට ලබාගන්න පුළුවන්!</p>}
          </div>
          <p className="mt-4 text-[11px] text-white/35">ලකුණු ගේම් තුනට වෙන වෙනම ගණනය කරයි. එක් ක්‍රීඩකයෙකුගේ වැඩිම score එක පමණක් පෙන්වයි.</p>
        </section>

        <p className="mt-6 text-center text-xs leading-6 text-white/35">RAVZEN PLAYLAB · Your scores and chosen player name are saved for the public leaderboard. Drawings and ideas remain in this browser session.</p>
      </main>
    </div>
  )
}
