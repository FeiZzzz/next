"use client";

import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] font-sans selection:bg-purple-500/30">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
      </div>

      <main className="relative z-10 flex flex-col items-center gap-12 p-8 sm:p-20">
        <div className="flex flex-col items-center gap-4">
          <Image
            className="dark:invert drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]"
            src="/next.svg"
            alt="Next.js logo"
            width={120}
            height={24}
            priority
          />
          <span className="px-3 py-1 text-xs font-medium tracking-wider text-purple-400 uppercase border border-purple-500/20 rounded-full bg-purple-500/5">
            Client Component
          </span>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-r from-purple-600 to-blue-600 opacity-20 blur transition duration-1000 group-hover:opacity-40 group-hover:duration-200"></div>
          <div className="relative flex flex-col items-center justify-center bg-zinc-900 border border-white/5 w-64 h-64 rounded-[2.5rem] shadow-2xl backdrop-blur-xl">
            <span className="text-zinc-500 text-sm font-medium uppercase tracking-[0.2em] mb-2">Count</span>
            <span className="text-7xl font-bold bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent transition-all duration-300 transform group-hover:scale-110">
              {count}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-sm">
          <button
            onClick={() => setCount(count + 1)}
            className="flex-1 group relative h-14 overflow-hidden rounded-2xl bg-white p-[1px] transition-all focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-[#0a0a0a]"
          >
            <div className="absolute inset-x-0 h-full w-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all group-hover:opacity-90" />
            <div className="relative flex h-full w-full items-center justify-center rounded-[15px] bg-zinc-950 transition-all group-hover:bg-transparent">
              <span className="text-sm font-semibold text-white transition-all group-hover:scale-105">
                Increment Count
              </span>
            </div>
          </button>

          <button
            onClick={() => setCount(0)}
            className="h-14 px-6 rounded-2xl border border-white/10 bg-white/5 text-zinc-400 font-medium transition-all hover:bg-white/10 hover:text-white hover:border-white/20 active:scale-95"
          >
            Reset
          </button>
        </div>

        <p className="text-zinc-600 text-sm max-w-xs text-center leading-relaxed">
          Experience the power of Next.js hydration and state management in a sleek, premium interface.
        </p>
      </main>
    </div>
  );
}
