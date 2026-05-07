"use client"

import { useLearningMode } from "@/components/learning/learning-mode-provider"
import { cn } from "@/lib/utils"

export function Topbar() {
  const { enabled, toggleLearningMode } = useLearningMode()

  return (
    <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-3 text-sm text-zinc-300">
      <span>Command Center</span>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleLearningMode}
          className={cn(
            "rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-wide transition",
            enabled
              ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-300 shadow-[0_0_24px_rgba(6,182,212,0.14)]"
              : "border-zinc-800 bg-zinc-950 text-zinc-500 hover:text-zinc-300",
          )}
        >
          Learning Mode {enabled ? "On" : "Off"}
        </button>

        <span className="font-semibold text-green-500">SYSTEM OPERATIONAL</span>
      </div>
    </div>
  )
}
