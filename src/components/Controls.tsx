'use client'
import React from 'react'

type Props = {
  algo: 'BFS' | 'DFS' | 'Dijkstra' | 'A*' | 'Backtracking'
  setAlgo: (a: Props['algo']) => void
  speed: number
  setSpeed: (n: number) => void
  rows: number
  cols: number
  onResize: (r: number, c: number) => void
  running: boolean
  onRun: () => void
  onReset: () => void
  onRandomize: () => void
  onClearWalls: () => void
  stats: { visited: number; pathLen: number; ms: number } | null
}

export default function Controls(props: Props) {
  const { algo, setAlgo, speed, setSpeed, rows, cols, onResize, running, onRun, onReset, onRandomize, onClearWalls, stats } = props

  return (
    <div className="space-y-4">
      <div>
        <label className="text-xs text-muted">Algorithm</label>
        <select
          value={algo}
          onChange={e => setAlgo(e.target.value as Props['algo'])}
          className="w-full rounded-xl border border-[#263165] bg-[#121a3c] px-3 py-2"
        >
          <option>BFS</option>
          <option>DFS</option>
          <option>Dijkstra</option>
          <option>A*</option>
          <option>Backtracking</option>
        </select>
      </div>

      <div>
        <label className="text-xs text-muted">Speed: {speed} ms/step</label>
        <input type="range" min={1} max={150} value={speed} onChange={e => setSpeed(Number(e.target.value))} className="w-full" />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-xs text-muted">Rows</label>
          <input type="number" min={5} max={60} value={rows} onChange={e => onResize(Number(e.target.value), cols)} className="w-full rounded-xl border border-[#263165] bg-[#121a3c] px-3 py-2" />
        </div>
        <div>
          <label className="text-xs text-muted">Cols</label>
          <input type="number" min={5} max={100} value={cols} onChange={e => onResize(rows, Number(e.target.value))} className="w-full rounded-xl border border-[#263165] bg-[#121a3c] px-3 py-2" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button disabled={running} onClick={onRun} className="btn primary w-full">Run</button>
        <button disabled={running} onClick={onReset} className="btn w-full">Reset</button>
        <button disabled={running} onClick={onRandomize} className="btn w-full col-span-1">Randomize</button>
        <button disabled={running} onClick={onClearWalls} className="btn w-full col-span-1">Clear Walls</button>
      </div>

      <style jsx>{`
        .btn { @apply rounded-xl border border-[#263165] bg-[#1a2244] px-3 py-2 font-semibold text-sm hover:outline hover:outline-2 hover:outline-[#2b3a7a] disabled:opacity-60; }
        .primary { @apply bg-gradient-to-b from-[#2a3c88] to-[#1a2e6e]; }
      `}</style>

      <div className="text-sm text-muted space-y-1">
        <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-accent inline-block"></span> Start</div>
        <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-accent2 inline-block"></span> Goal</div>
      </div>

      {stats && (
        <div className="mt-2 p-3 rounded-xl border border-[#263165] bg-[#121a3c] text-sm">
          <div className="font-bold mb-1">Stats</div>
          <div className="grid grid-cols-3 gap-2">
            <div><span className="text-muted">Visited</span><div className="font-semibold">{stats.visited}</div></div>
            <div><span className="text-muted">Path</span><div className="font-semibold">{stats.pathLen}</div></div>
            <div><span className="text-muted">Time</span><div className="font-semibold">{stats.ms} ms</div></div>
          </div>
        </div>
      )}
    </div>
  )
}