import type { Point, Result } from './common'
import { neighbors, key, reconstructPath } from './common'
import { PriorityQueue } from '@/utils/priorityQueue'
import { manhattan } from '@/utils/heuristics'

export function astar(rows:number, cols:number, start:Point, goal:Point, blocked:Set<string>): Result {
  const g = new Map<string, number>() // cost so far
  const f = new Map<string, number>() // total est cost
  const parent = new Map<string, string>()
  const pq = new PriorityQueue<Point>()
  const visitedOrder: Point[] = []

  const sk = key(start)
  g.set(sk, 0)
  f.set(sk, manhattan(start, goal))
  pq.push(f.get(sk)!, start)
  const seen = new Set<string>()

  while(!pq.isEmpty()){
    const u = pq.pop()!
    const uk = key(u)
    if (seen.has(uk)) continue
    seen.add(uk)
    visitedOrder.push(u)
    if (uk===key(goal)) break

    for (const v of neighbors(rows, cols, u)){
      const vk = key(v)
      if (blocked.has(vk)) continue
      const tentative = (g.get(uk) ?? Infinity) + 1
      if (tentative < (g.get(vk) ?? Infinity)){
        g.set(vk, tentative)
        const priority = tentative + manhattan(v, goal)
        f.set(vk, priority)
        parent.set(vk, uk)
        pq.push(priority, v)
      }
    }
  }
  const path = reconstructPath(parent, goal)
  return { visitedOrder, path, stats: { visited: visitedOrder.length, pathLen: path.length, ms: 0 } }
}