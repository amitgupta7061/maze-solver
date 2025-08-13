// src/algorithms/bfs.ts
import type { Point, Result } from './common'
import { neighbors, key, reconstructPath } from './common'

export function bfs(rows:number, cols:number, start:Point, goal:Point, blocked:Set<string>): Result {
  const q: Point[] = [start]
  const seen = new Set<string>([key(start)])
  const parent = new Map<string, string>()
  const visitedOrder: Point[] = []

  while (q.length) {
    const p = q.shift()!
    visitedOrder.push(p)
    if (p[0]===goal[0] && p[1]===goal[1]) break
    for (const n of neighbors(rows, cols, p)) {
      const k = key(n)
      if (blocked.has(k) || seen.has(k)) continue
      seen.add(k)
      parent.set(k, key(p))
      q.push(n)
    }
  }

  const path = reconstructPath(parent, goal)
  return { visitedOrder, path, stats: { visited: visitedOrder.length, pathLen: path.length, ms: 0 } }
}
