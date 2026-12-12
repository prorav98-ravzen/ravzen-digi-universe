'use client'

import { useEffect, useMemo, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

type GameId = 'connect' | 'pilot'
type ConnectPair = { color: string; a: number; b: number }
type ConnectPath = { color: string; start: number; end: number; cells: number[]; complete: boolean }
type LeaderboardEntry = { game_key: GameId; player_id: string; player_name: string; score: number; created_at: string }

const levels: ConnectPair[][] = [
  [{ color: '#F06A55', a: 0, b: 24 }, { color: '#59B9E8', a: 4, b: 20 }, { color: '#E9B94E', a: 2, b: 22 }],
  [{ color: '#A78BFA', a: 1, b: 23 }, { color: '#4ADE80', a: 5, b: 19 }, { color: '#FB923C', a: 3, b: 21 }],
  [{ color: '#F472B6', a: 0, b: 20 }, { color: '#60A5FA', a: 4, b: 24 }, { color: '#FACC15', a: 2, b: 22 }],
  [{ color: '#34D399', a: 1, b: 21 }, { color: '#C084FC', a: 3, b: 23 }, { color: '#F87171', a: 5, b: 19 }],
]

export default function CreativePlaylab() {
  const [activeGame, setActiveGame] = useState<GameId>('connect')
  const [level, setLevel] = useState(0)
  const [paths, setPaths] = useState<ConnectPath[]>([])
  const [activeColor, setActiveColor] = useState<string | null>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [levelDone, setLevelDone] = useState(false)
  const [playerId, setPlayerId] = useState('')
  const [playerName, setPlayerName] = useState('')
  const [topScores, setTopScores] = useState<LeaderboardEntry[]>([])
  const [leaderboardLoading, setLeaderboardLoading] = useState(true)
  const [scoreMessage, setScoreMessage] = useState('')
  const [pilotStatus, setPilotStatus] = useState<'ready' | 'flying' | 'saved' | 'crashed'>('ready')
  const [flightStartedAt, setFlightStartedAt] = useState<number | null>(null)
  const [crashAtMs, setCrashAtMs] = useState(0)
  const [flightElapsedMs, setFlightElapsedMs] = useState(0)
  const [pilotsSaved, setPilotsSaved] = useState(0)
  const [totalFlightMs, setTotalFlightMs] = useState(0)
  const supabase = useMemo(() => createClient(), [])
  const pairs = levels[level]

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
      .eq('game_key', activeGame)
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
  }, [supabase, activeGame])

  async function submitScore(score: number, game: GameId = activeGame) {
    const cleanName = playerName.trim().slice(0, 24)
    if (!playerId || cleanName.length < 2) {
      setScoreMessage('Top Scores සඳහා පෙන්වීමට nickname එකක් (අවම අකුරු 2ක්) ඇතුළත් කරන්න.')
      return
    }
    const { error } = await supabase.from('playlab_scores').insert({
      game_key: game,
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
      .eq('game_key', game)
      .order('score', { ascending: false })
      .order('created_at', { ascending: true })
      .limit(10)
    setTopScores((data || []) as LeaderboardEntry[])
  }

  useEffect(() => {
    if (pilotStatus !== 'flying' || flightStartedAt === null) return
    const timer = window.setInterval(() => {
      const elapsed = Date.now() - flightStartedAt
      setFlightElapsedMs(elapsed)
      if (elapsed >= crashAtMs) {
        setPilotStatus('crashed')
        setFlightStartedAt(null)
      }
    }, 50)
    return () => window.clearInterval(timer)
  }, [pilotStatus, flightStartedAt, crashAtMs])

  function startPilotFlight() {
    setFlightElapsedMs(0)
    setCrashAtMs(5000 + Math.random() * 15000)
    setFlightStartedAt(Date.now())
    setPilotStatus('flying')
  }

  function savePilot() {
    if (pilotStatus !== 'flying' || flightStartedAt === null) return
    const elapsed = Date.now() - flightStartedAt
    if (elapsed >= crashAtMs) {
      setFlightElapsedMs(crashAtMs)
      setFlightStartedAt(null)
      setPilotStatus('crashed')
      return
    }
    if (elapsed <= 0) return
    const nextSaved = pilotsSaved + 1
    const nextTotal = totalFlightMs + elapsed
    setPilotsSaved(nextSaved)
    setTotalFlightMs(nextTotal)
    setFlightElapsedMs(elapsed)
    setFlightStartedAt(null)
    setPilotStatus('saved')
    const score = nextSaved * 100 + Math.floor((nextTotal / 1000) * 10)
    void submitScore(score, 'pilot')
  }

  const cellOwners = useMemo(() => {
    const owners = new Map<number, string>()
    paths.forEach(path => path.cells.forEach(cell => owners.set(cell, path.color)))
    return owners
  }, [paths])

  function startDrawing(cell: number) {
    if (levelDone) return
    const endpoint = pairs.find(pair => pair.a === cell || pair.b === cell)
    if (!endpoint) return
    setActiveColor(endpoint.color)
    setIsDrawing(true)
    setPaths(previous => [...previous.filter(path => path.color !== endpoint.color), {
      color: endpoint.color, start: cell, end: endpoint.a === cell ? endpoint.b : endpoint.a,
      cells: [cell], complete: false,
    }])
  }

  function extendDrawing(cell: number) {
    if (!isDrawing || !activeColor || levelDone) return
    const activePath = paths.find(path => path.color === activeColor && !path.complete)
    if (!activePath) return
    const last = activePath.cells[activePath.cells.length - 1]
    if (cell === last) return
    if (activePath.cells.length > 1 && cell === activePath.cells[activePath.cells.length - 2]) {
      setPaths(previous => previous.map(path => path.color === activeColor ? { ...path, cells: path.cells.slice(0, -1) } : path))
      return
    }
    if (cell === activePath.end) {
      const updated = paths.map(path => path.color === activeColor ? { ...path, cells: [...path.cells, cell], complete: true } : path)
      setPaths(updated)
      setActiveColor(null)
      setIsDrawing(false)
      if (updated.length === pairs.length && updated.every(path => path.complete)) {
        setLevelDone(true)
        void submitScore((level + 1) * 25)
      }
      return
    }
    const endpoint = pairs.some(pair => pair.a === cell || pair.b === cell)
    if (endpoint || cellOwners.has(cell)) return
    const distance = Math.abs(Math.floor(last / 5) - Math.floor(cell / 5)) + Math.abs((last % 5) - (cell % 5))
    if (distance !== 1) return
    setPaths(previous => previous.map(path => path.color === activeColor ? { ...path, cells: [...path.cells, cell] } : path))
  }

  function handleBoardPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement
    const cellElement = target.closest<HTMLElement>('[data-cell]')
    if (!cellElement) return
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    startDrawing(Number(cellElement.dataset.cell))
  }

  function handleBoardPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!isDrawing) return
    const target = document.elementFromPoint(event.clientX, event.clientY)
    const cellElement = target?.closest<HTMLElement>('[data-cell]')
    if (cellElement) extendDrawing(Number(cellElement.dataset.cell))
  }

  function stopDrawing() {
    setIsDrawing(false)
    setActiveColor(null)
  }

  function resetLevel() {
    setPaths([])
    setActiveColor(null)
    setIsDrawing(false)
    setLevelDone(false)
  }

  function advanceLevel() {
    setLevel(current => (current + 1) % levels.length)
    resetLevel()
  }

  return (
    <div className="min-h-screen bg-[#090910] text-white">
      <header className="border-b border-white/10 bg-[#090910]/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <a href="/" className="text-sm font-black tracking-[.2em]">RAVZEN<span className="text-[#E9A46B]">.</span></a>
          <a href="/" className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/70 transition hover:border-[#E9A46B] hover:text-white">← Back to studio</a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-24 pt-14 md:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[.32em] text-[#E9A46B]">A little space for big ideas</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">RAVZEN <span className="text-[#E9A46B]">PLAYLAB</span></h1>
          <p className="mt-5 text-base leading-8 text-white/60">One simple challenge. Match the colors, connect the dots, and find a path without crossing another line.</p>
          <div className="mx-auto mt-7 flex max-w-md flex-wrap justify-center gap-2" role="group" aria-label="Choose a game">
            <button type="button" onClick={() => setActiveGame('connect')} className={'rounded-full px-5 py-2.5 text-xs font-bold transition ' + (activeGame === 'connect' ? 'bg-[#D88A4E] text-[#090910]' : 'border border-white/15 text-white/65 hover:border-[#E9A46B]')}>Color Connect</button>
            <button type="button" onClick={() => setActiveGame('pilot')} className={'rounded-full px-5 py-2.5 text-xs font-bold transition ' + (activeGame === 'pilot' ? 'bg-[#D88A4E] text-[#090910]' : 'border border-white/15 text-white/65 hover:border-[#E9A46B]')}>Save the Pilot</button>
          </div>
          <div className="mx-auto mt-7 max-w-md text-left">
            <label htmlFor="playlab-player-name" className="mb-2 block text-xs font-semibold text-white/70">Player nickname · for the leaderboard</label>
            <input id="playlab-player-name" value={playerName} onChange={event => setPlayerName(event.target.value.slice(0, 24))} maxLength={24} placeholder="Choose a nickname (2–24 characters)" className="min-h-12 w-full rounded-xl border border-white/15 bg-black/30 px-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#E9A46B]" />
            <p className="mt-2 text-[11px] leading-5 text-white/35">ඔබගේ nickname එක සහ වැඩිම ලකුණ පොදු Leaderboard එකේ පෙන්වනු ඇත. සැබෑ නම වෙනුවට කැමති නමක් භාවිත කරන්න.</p>
          </div>
        </div>

        {activeGame === 'connect' ? <section className="mx-auto mt-10 max-w-3xl rounded-3xl border border-white/10 bg-[#101016] p-5 shadow-[0_24px_80px_rgba(0,0,0,.25)] sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.25em] text-[#E9A46B]">Color Connect · Logic challenge</p>
              <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Connect matching dots</h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/55">එකම පාට තිත් දෙක ඇඟිල්ලෙන් හෝ මවුස් එකෙන් ඇඳගෙන ගොස් සම්බන්ධ කරන්න. රේඛා එකිනෙක හරහා කැපෙන්න බැහැ.</p>
            </div>
            <span className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/70">Level {level + 1} / {levels.length}</span>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs leading-5 text-white/45">පාට තිත මත ඇඟිල්ල හෝ මවුස් බොත්තම තද කරගෙන, එම පාටේ අනෙක් තිත වෙත අඛණ්ඩව ඇඳගෙන යන්න. ආපසු ඇඳීමෙන් රේඛාව මකාගත හැකියි.</p>
            <button type="button" onClick={resetLevel} className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/75 hover:border-[#E9A46B]">Reset ↻</button>
          </div>

          <div onPointerDown={handleBoardPointerDown} onPointerMove={handleBoardPointerMove} onPointerUp={stopDrawing} onPointerCancel={stopDrawing} onLostPointerCapture={stopDrawing} className="relative mx-auto mt-6 grid max-w-[430px] grid-cols-5 gap-0 overflow-hidden rounded-2xl border border-white/10 bg-black/25 p-3 touch-none select-none sm:p-5">
            {paths.length > 0 && <svg viewBox="0 0 500 500" preserveAspectRatio="none" className="pointer-events-none absolute inset-3 z-0 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] sm:inset-5 sm:h-[calc(100%-2.5rem)] sm:w-[calc(100%-2.5rem)]" aria-hidden="true">
              {paths.map(path => <polyline key={path.color} points={path.cells.map(cell => `${(cell % 5) * 100 + 50},${Math.floor(cell / 5) * 100 + 50}`).join(' ')} fill="none" stroke={path.color} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" opacity=".95" />)}
            </svg>}
            {Array.from({ length: 25 }, (_, cell) => {
              const endpoint = pairs.find(pair => pair.a === cell || pair.b === cell)
              const owner = cellOwners.get(cell)
              const path = paths.find(item => item.color === owner)
              const isStart = path?.start === cell
              return (
                <button key={cell} data-cell={cell} type="button" aria-label={endpoint ? 'Matching color dot' : 'Path cell'} className="relative z-10 aspect-square border border-white/10 bg-transparent transition hover:bg-white/[.05] pointer-events-auto">
                  {endpoint && <span className="absolute inset-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white shadow-lg sm:h-6 sm:w-6" style={{ backgroundColor: endpoint.color }} />}
                  {isStart && <span className="absolute inset-0 rounded-lg ring-2 ring-white/70" />}
                </button>
              )
            })}
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-4">
            {pairs.map(pair => <span key={pair.color} className="flex items-center gap-2 text-xs text-white/65"><span className="h-3 w-3 rounded-full" style={{ backgroundColor: pair.color }} />{paths.find(path => path.color === pair.color)?.complete ? 'Connected' : 'Connect pair'}</span>)}
          </div>

          {levelDone
            ? <div className="mt-6 rounded-xl border border-emerald-400/25 bg-emerald-400/[.06] p-4 text-center"><p className="font-semibold text-emerald-200">Level complete! · {(level + 1) * 25} points</p><p className="mt-1 text-xs text-white/55">සියලුම වර්ණ තිත් එකිනෙක නොකැපෙන ලෙස සම්බන්ධ කළා.</p><button type="button" onClick={advanceLevel} className="mt-3 rounded-full bg-[#D88A4E] px-5 py-2.5 text-xs font-bold text-[#090910]">{level === levels.length - 1 ? 'Play again ↻' : 'Next level →'}</button></div>
            : <p className="mt-5 text-center text-xs text-white/40">{paths.filter(path => path.complete).length}/{pairs.length} color pairs connected</p>}
        </section>

        </section> : <section className="mx-auto mt-10 max-w-3xl rounded-3xl border border-[#E9A46B]/20 bg-[#101016] p-5 shadow-[0_24px_80px_rgba(0,0,0,.25)] sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div><p className="text-xs font-bold uppercase tracking-[.25em] text-[#E9A46B]">SAVE THE PILOT · Flight rescue challenge</p><h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Can you save the pilot?</h2><p className="mt-2 max-w-xl text-sm leading-6 text-white/55">යානය ගුවනේ පවතින තුරු කාලය සහ ලකුණු වැඩිවේ. Crash වීමට පෙර SAVE PILOT ඔබා පයිලට්ව බේරාගන්න.</p></div>
            <span className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/70">Virtual points · No money</span>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-4">
            <div className="rounded-2xl border border-white/10 bg-black/25 p-3 text-center"><p className="text-[10px] uppercase tracking-wider text-white/40">Multiplier</p><p className="mt-1 text-2xl font-bold tabular-nums text-[#E9A46B]">{(1 + flightElapsedMs / 1000 * 0.18).toFixed(2)}x</p></div>
            <div className="rounded-2xl border border-white/10 bg-black/25 p-3 text-center"><p className="text-[10px] uppercase tracking-wider text-white/40">Flight time</p><p className="mt-1 text-2xl font-bold tabular-nums">{(flightElapsedMs / 1000).toFixed(1)}s</p></div>
            <div className="rounded-2xl border border-white/10 bg-black/25 p-3 text-center"><p className="text-[10px] uppercase tracking-wider text-white/40">Pilots saved</p><p className="mt-1 text-2xl font-bold tabular-nums">{pilotsSaved}</p></div>
          </div>
          <div className="relative mt-5 flex min-h-[230px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(ellipse_at_bottom,#23334a_0%,#101a2b_45%,#080b14_100%)] px-4 py-8">
            <div className="absolute inset-x-0 bottom-8 h-px bg-white/10" />
            {pilotStatus === 'crashed' ? <><div className="text-6xl" aria-hidden="true">💥</div><p className="mt-4 text-2xl font-black tracking-widest text-red-300">PILOT LOST!</p><p className="mt-2 text-sm text-white/55">යානය කඩා වැටුණා. ඊළඟ ගුවන් ගමනට නැවත උත්සාහ කරන්න.</p></> : pilotStatus === 'saved' ? <><div className="text-6xl" aria-hidden="true">🛟</div><p className="mt-4 text-2xl font-black tracking-widest text-emerald-300">PILOT SAVED!</p><p className="mt-2 text-sm text-white/55">නියමයි! පයිලට්ව ආරක්ෂිතව බේරාගත්තා.</p></> : pilotStatus === 'flying' ? <><div className="animate-bounce text-6xl" aria-hidden="true">✈️</div><p className="mt-4 text-lg font-semibold text-sky-200">FLIGHT IN PROGRESS</p><p className="mt-2 text-xs text-white/50">ඉක්මනින් තීරණය කරන්න... ඕනෑම මොහොතක Crash විය හැකියි!</p></> : <><div className="text-6xl" aria-hidden="true">✈️</div><p className="mt-4 text-lg font-semibold text-white/85">READY FOR TAKEOFF</p><p className="mt-2 text-xs text-white/50">Start Flight ඔබා අභියෝගය අරඹන්න.</p></>}
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {pilotStatus === 'flying' ? <button type="button" onClick={savePilot} className="min-h-14 rounded-full bg-emerald-400 px-10 py-3 text-sm font-black tracking-wider text-[#07120e] shadow-lg shadow-emerald-500/20 transition hover:scale-[1.03]">SAVE PILOT ✓</button> : <button type="button" onClick={startPilotFlight} className="min-h-14 rounded-full bg-[#D88A4E] px-10 py-3 text-sm font-black tracking-wider text-[#090910] transition hover:scale-[1.03]">{pilotStatus === 'ready' ? 'START FLIGHT ✈' : 'FLY AGAIN ↻'}</button>}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-xl border border-white/10 p-3"><p className="text-[10px] uppercase tracking-wider text-white/40">Total safe flight time</p><p className="mt-1 text-lg font-bold tabular-nums">{(totalFlightMs / 1000).toFixed(1)} sec</p></div>
            <div className="rounded-xl border border-white/10 p-3"><p className="text-[10px] uppercase tracking-wider text-white/40">Session score</p><p className="mt-1 text-lg font-bold tabular-nums text-[#E9A46B]">{pilotsSaved * 100 + Math.floor(totalFlightMs / 100)} pts</p></div>
          </div>
          <p className="mt-4 text-center text-[11px] leading-5 text-white/35">සාර්ථකව බේරාගත් සෑම පයිලට්වරයෙකුටම ලකුණු 100ක් සහ ආරක්ෂිත ගුවන් කාලයේ සෑම තත්පරයකටම ලකුණු 10ක්. Crash වුවහොත් එම ගමනට ලකුණු නොලැබේ.</p>
        </section>}

        <section className="mx-auto mt-6 max-w-3xl rounded-3xl border border-[#E9A46B]/20 bg-[#101016] p-5 shadow-[0_24px_80px_rgba(0,0,0,.2)] sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div><p className="text-xs font-bold uppercase tracking-[.25em] text-[#E9A46B]">PLAYLAB · Hall of Fame</p><h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Top Scores</h2><p className="mt-2 text-sm text-white/50">{activeGame === 'connect' ? 'Color Connect' : 'Save the Pilot'} · Best score per player</p></div>
            <span className="rounded-full border border-[#E9A46B]/30 bg-[#E9A46B]/10 px-4 py-2 text-xs font-bold text-[#E9A46B]">TOP 10</span>
          </div>
          {scoreMessage && <p role="status" className="mt-4 text-xs text-[#E9A46B]">{scoreMessage}</p>}
          <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
            <div className="grid grid-cols-[52px_1fr_90px] gap-3 bg-white/[.04] px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-white/40"><span>Rank</span><span>Player</span><span className="text-right">Score</span></div>
            {leaderboardLoading ? <p className="px-4 py-8 text-center text-sm text-white/40">Loading top scores...</p> : topScores.length ? topScores.map((entry, index) => <div key={entry.player_id} className="grid grid-cols-[52px_1fr_90px] items-center gap-3 border-t border-white/[.06] px-4 py-3"><span className={'text-sm font-bold ' + (index === 0 ? 'text-[#F2C66D]' : index === 1 ? 'text-white/70' : index === 2 ? 'text-[#D88A4E]' : 'text-white/35')}>{index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}</span><span className="truncate text-sm font-medium text-white/80">{entry.player_name}{entry.player_id === playerId ? <span className="ml-2 text-[10px] text-[#E9A46B]">YOU</span> : null}</span><span className="text-right text-sm font-bold tabular-nums text-[#E9A46B]">{entry.score} pts</span></div>) : <p className="px-4 py-8 text-center text-sm text-white/40">තාම ලකුණු නැහැ. පළමු Top Score එක ඔබට ලබාගන්න පුළුවන්!</p>}
          </div>
          <p className="mt-4 text-[11px] text-white/35">එක් ක්‍රීඩකයෙකුගේ තෝරාගත් ක්‍රීඩාවේ වැඩිම ලකුණ පමණක් පෙන්වයි.</p>
        </section>

        <p className="mt-6 text-center text-xs leading-6 text-white/35">RAVZEN PLAYLAB · Your nickname and best score are saved for the public leaderboard.</p>
      </main>
    </div>
  )
}
