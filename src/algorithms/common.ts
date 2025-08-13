export type Point = [number, number]
export type Result = {
  visitedOrder: Point[]
  path: Point[]
  stats: { visited: number; pathLen: number; ms: number }
}

export function neighbors(rows:number, cols:number, [r,c]:Point): Point[] {
  const ns: Point[] = []
  if (r>0) ns.push([r-1,c])
  if (c>0) ns.push([r,c-1])
  if (r<rows-1) ns.push([r+1,c])
  if (c<cols-1) ns.push([r,c+1])
  return ns
}

export function reconstructPath(parent: Map<string, string>, goal: Point): Point[] {
  const path: Point[] = []
  let cur = key(goal)
  while (parent.has(cur)) {
    const [r,c] = parse(cur)
    path.push([r,c])
    cur = parent.get(cur)!
  }
  path.reverse()
  return path
}
export const key = (p:Point) => `${p[0]},${p[1]}`
export const parse = (s:string): Point => {
  const [a,b] = s.split(',').map(Number)
  return [a,b]
}
