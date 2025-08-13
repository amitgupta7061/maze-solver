import type { Point } from '@/algorithms/common'
export const manhattan = (a:Point, b:Point) => Math.abs(a[0]-b[0]) + Math.abs(a[1]-b[1])
