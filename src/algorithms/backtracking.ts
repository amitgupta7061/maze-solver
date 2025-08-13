import type { Point, Result } from './common'
import { key, neighbors } from './common'

export function backtracking(rows:number, cols:number, start:Point, goal:Point, blocked:Set<string>): Result {
  const visitedOrder: Point[] = []
  const path: Point[] = []
  const seen = new Set<string>()
  let found = false

  function dfs(p: Point){
    if (found) return
    const k = key(p)
    if (seen.has(k) || blocked.has(k)) return
    seen.add(k)
    visitedOrder.push(p)
    if (p[0]===goal[0] && p[1]===goal[1]){ found = true; path.push(p); return }
    for (const n of neighbors(rows, cols, p)){
      dfs(n)
      if (found) { path.push(p); return }
    }
  }
  dfs(start)
  path.reverse()
  return { visitedOrder, path, stats: { visited: visitedOrder.length, pathLen: path.length, ms: 0 } }
}
