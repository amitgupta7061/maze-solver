'use client'
import React, { useMemo } from 'react'
import type { Cell } from '@/app/page'

export default function Grid({ grid, rows, cols, start, goal, blocked, onCellClick }:{
  grid: Cell[][]
  rows: number
  cols: number
  start: [number, number]
  goal: [number, number]
  blocked: Set<string>
  onCellClick: (r:number,c:number,e:React.MouseEvent)=>void
}) {
  const startKey = `${start[0]},${start[1]}`
  const goalKey = `${goal[0]},${goal[1]}`

  const style: React.CSSProperties = useMemo(() => ({
    gridTemplateColumns: `repeat(${cols}, 20px)`
  }), [cols])

  return (
    <div className="select-none p-3 rounded-2xl border border-[#222a52] bg-[#0f1430] overflow-auto" >
      <div className="grid gap-1" style={style}>
        {grid.map((row, r) => row.map((cell, c) => {
          const key = `${r},${c}`
          const isStart = key === startKey
          const isGoal = key === goalKey
          const isWall = cell.wall
          return (
            <div
              key={key}
              onClick={(e) => onCellClick(r,c,e)}
              className={[
                'w-5 h-5 rounded-md border transition-transform duration-75',
                'border-[#1c2350] bg-[#0f1a3d] hover:-translate-y-0.5',
                isWall && 'bg-[#1b224b] border-[#232b60] shadow-[inset_0_0_0_1px_#2b357c]',
                isStart && 'bg-accent',
                isGoal && 'bg-accent2',
              ].filter(Boolean).join(' ')}
            />
          )
        }))}
      </div>
    </div>
  )
}