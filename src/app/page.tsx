// src/app/page.tsx
"use client";
import { useState } from "react";
import { bfs } from "@/algorithms/bfs";
import { dfs } from "@/algorithms/dfs";
import { dijkstra } from "@/algorithms/dijkstra";
import { astar } from "@/algorithms/astar";
import type { Point } from "@/algorithms/common";

const algorithms = {
  BFS: bfs,
  DFS: dfs,
  Dijkstra: dijkstra,
  "A*": astar,
};

export default function Home() {
  const [rows] = useState(14);
  const [cols] = useState(28);
  const [walls, setWalls] = useState<Set<string>>(new Set());
  const [start, setStart] = useState<Point>([0, 0]);
  const [goal, setGoal] = useState<Point>([13, 27]);
  const [visited, setVisited] = useState<Set<string>>(new Set());
  const [path, setPath] = useState<Set<string>>(new Set());
  const [algorithm, setAlgorithm] = useState<keyof typeof algorithms>("BFS");
  const [stats, setStats] = useState<{ visited: number; pathLen: number; ms: number } | null>(null);

  const key = (p: Point) => `${p[0]},${p[1]}`;

  const handleCellClick = (r: number, c: number, e: React.MouseEvent) => {
    if (e.ctrlKey) {
      setStart([r, c]);
    } else if (e.shiftKey) {
      setGoal([r, c]);
    } else {
      const k = key([r, c]);
      setWalls((prev) => {
        const newWalls = new Set(prev);
        if (newWalls.has(k)) newWalls.delete(k);
        else newWalls.add(k);
        return newWalls;
      });
    }
  };

  const runAlgorithm = () => {
    const fn = algorithms[algorithm];
    const t0 = performance.now();
    const result = fn(rows, cols, start, goal, walls);
    const t1 = performance.now();

    setVisited(new Set(result.visitedOrder.map(key)));
    setPath(new Set(result.path.map(key)));
    setStats({
      visited: result.stats.visited,
      pathLen: result.stats.pathLen,
      ms: Math.round(t1 - t0),
    });
  };

  const resetMaze = () => {
    setWalls(new Set());
    setVisited(new Set());
    setPath(new Set());
    setStats(null);
  };

  return (
    <main className="flex flex-col items-center p-6 gap-4">
      <h1 className="text-3xl font-bold">AI Maze Solver</h1>

      {/* Controls */}
      <div className="flex gap-4 items-center">
        <select
          className="p-2 border rounded"
          value={algorithm}
          onChange={(e) => setAlgorithm(e.target.value as any)}
        >
          {Object.keys(algorithms).map((algo) => (
            <option key={algo}>{algo}</option>
          ))}
        </select>
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded"
          onClick={runAlgorithm}
        >
          Run
        </button>
        <button
          className="px-4 py-2 bg-gray-500 text-white rounded"
          onClick={resetMaze}
        >
          Reset
        </button>
      </div>

      {/* Stats */}
      {stats && (
        <div className="bg-gray-100 px-4 py-2 rounded shadow text-sm">
          <p>
            <strong>Visited Nodes:</strong> {stats.visited}
          </p>
          <p>
            <strong>Path Length:</strong> {stats.pathLen}
          </p>
          <p>
            <strong>Execution Time:</strong> {stats.ms} ms
          </p>
        </div>
      )}

      {/* Maze Grid */}
      <div
        className="grid"
        style={{
          gridTemplateRows: `repeat(${rows}, 24px)`,
          gridTemplateColumns: `repeat(${cols}, 24px)`,
        }}
      >
        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((_, c) => {
            const k = key([r, c]);
            let bg = "bg-white";
            if (walls.has(k)) bg = "bg-black";
            if (visited.has(k)) bg = "bg-yellow-300";
            if (path.has(k)) bg = "bg-green-300";
            if (start[0] === r && start[1] === c) bg = "bg-green-500";
            if (goal[0] === r && goal[1] === c) bg = "bg-red-500";

            return (
              <div
                key={k}
                className={`w-6 h-6 border border-gray-300 ${bg} cursor-pointer`}
                onClick={(e) => handleCellClick(r, c, e)}
              />
            );
          })
        )}
      </div>

      <p className="text-sm text-gray-600">
        Tip: Click to toggle walls. <kbd>Ctrl</kbd> + click to set Start.{" "}
        <kbd>Shift</kbd> + click to set Goal.
      </p>
    </main>
  );
}
