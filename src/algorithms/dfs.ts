import type { Point, Result } from './common'
import { neighbors, key, reconstructPath } from './common'

export function dfs(rows:number, cols:number, start:Point, goal:Point, blocked:Set<string>): Result {
  const st: Point[] = [start]
  const seen = new Set<string>()
  const parent = new Map<string, string>()
  const visitedOrder: Point[] = []

  while (st.length) {
    const p = st.pop()!
    const k = key(p)
    if (seen.has(k)) continue
    seen.add(k)
    visitedOrder.push(p)
    if (p[0]===goal[0] && p[1]===goal[1]) break

    const ns = neighbors(rows, cols, p)
    for (let i=ns.length-1;i>=0;i--) {
      const n = ns[i]
      const nk = key(n)
      if (blocked.has(nk) || seen.has(nk)) continue
      if (!parent.has(nk)) parent.set(nk, k)
      st.push(n)
    }
  }

  const path = reconstructPath(parent, goal)
  return { visitedOrder, path, stats: { visited: visitedOrder.length, pathLen: path.length, ms: 0 } }
}