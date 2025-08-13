export class PriorityQueue<T> {
  private heap: { key:number; val:T }[] = []
  constructor(private cmp = (a:number,b:number)=>a-b) {}
  size(){ return this.heap.length }
  isEmpty(){ return this.size()===0 }
  push(key:number, val:T){
    this.heap.push({key,val}); this.bubbleUp(this.heap.length-1)
  }
  pop(): T | undefined {
    if (this.heap.length===0) return undefined
    const top = this.heap[0].val
    const last = this.heap.pop()!
    if (this.heap.length){ this.heap[0]=last; this.bubbleDown(0) }
    return top
  }
  private bubbleUp(i:number){
    while(i>0){
      const p = (i-1>>1)
      if (this.cmp(this.heap[i].key, this.heap[p].key) < 0){ [this.heap[i], this.heap[p]] = [this.heap[p], this.heap[i]]; i=p } else break
    }
  }
  private bubbleDown(i:number){
    const n = this.heap.length
    while(true){
      let l=i*2+1, r=l+1, m=i
      if (l<n && this.cmp(this.heap[l].key, this.heap[m].key)<0) m=l
      if (r<n && this.cmp(this.heap[r].key, this.heap[m].key)<0) m=r
      if (m!==i){ [this.heap[i], this.heap[m]] = [this.heap[m], this.heap[i]]; i=m } else break
    }
  }
}