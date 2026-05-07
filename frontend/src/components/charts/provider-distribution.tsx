"use client"

import { useEffect, useState } from "react"
import { useLearningMode } from "@/components/learning/learning-mode-provider"
import { Card } from "@/components/ui/card"
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts"

const data = [
  { name: "High Risk", value: 24, color: "#ef4444" },
  { name: "Medium Risk", value: 40, color: "#eab308" },
  { name: "Low Risk", value: 36, color: "#22c55e" },
]

type DistributionTooltipPayload = {
  name?: string | number
  value?: string | number | readonly (string | number)[]
}

type DistributionTooltipProps = {
  active?: boolean
  payload?: readonly DistributionTooltipPayload[]
  learningMode: boolean
}

function DistributionTooltip({
  active,
  payload,
  learningMode,
}: DistributionTooltipProps) {
  if (!active || !payload?.length) {
    return null
  }

  const segment = payload[0]

  return (
    <div className="max-w-xs rounded-2xl border border-cyan-400/30 bg-zinc-950/95 p-4 text-sm text-white shadow-[0_0_30px_rgba(6,182,212,0.2)]">
      <p className="text-xs font-bold uppercase tracking-wide text-cyan-300">
        {learningMode ? "Cyberion Cluster Read" : "Provider Segment"}
      </p>
      <p className="mt-2 font-semibold">
        {segment.name}: {segment.value}%
      </p>
      {learningMode ? (
        <p className="mt-2 text-zinc-300">
          Cyberion is mapping this provider cohort to explain how risk is
          distributed across the monitored operational surface.
        </p>
      ) : null}
    </div>
  )
}

export function ProviderDistribution() {
  const [mounted, setMounted] = useState(false)
  const { enabled } = useLearningMode()

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))

    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <Card className="bg-zinc-900/70 backdrop-blur-xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Provider Distribution</h2>
        <p className="mt-2 text-sm text-zinc-400">
          Risk segmentation across monitored providers
        </p>
      </div>

      <div className="h-[320px]">
        {mounted ? (
        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={320}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={72}
              outerRadius={112}
              paddingAngle={4}
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => (
                <DistributionTooltip
                  active={active}
                  payload={payload}
                  learningMode={enabled}
                />
              )}
            />
          </PieChart>
        </ResponsiveContainer>
        ) : (
          <div className="h-full rounded-xl bg-zinc-950/60" />
        )}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-zinc-300">
        {data.map((entry) => (
          <div key={entry.name} className="rounded-xl bg-zinc-950 p-3">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span>{entry.name}</span>
            </div>
            <p className="mt-2 text-lg font-black text-white">{entry.value}%</p>
          </div>
        ))}
      </div>
    </Card>
  )
}
