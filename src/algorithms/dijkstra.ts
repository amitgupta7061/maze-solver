import type { Point, Result } from './common'
import { neighbors, key, reconstructPath } from './common'
import { PriorityQueue } from '@/utils/priorityQueue'

export function dijkstra(rows:number, cols:number, start:Point, goal:Point, blocked:Set<string>): Result {
  const dist = new Map<string, number>()
  const parent = new Map<string, string>()
  const pq = new PriorityQueue<Point>()
  const visitedOrder: Point[] = []

  dist.set(key(start), 0)
  pq.push(0, start)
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
      const nd = (dist.get(uk) ?? Infinity) + 1
      if (nd < (dist.get(vk) ?? Infinity)){
        dist.set(vk, nd)
        parent.set(vk, uk)
        pq.push(nd, v)
      }
    }
  }
  const path = reconstructPath(parent, goal)
  return { visitedOrder, path, stats: { visited: visitedOrder.length, pathLen: path.length, ms: 0 } }
}