"use client"

import { useEffect, useState } from "react"
import { useLearningMode } from "@/components/learning/learning-mode-provider"
import { Card } from "@/components/ui/card"
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const data = [
  { window: "00:00", anomalies: 8 },
  { window: "04:00", anomalies: 14 },
  { window: "08:00", anomalies: 29 },
  { window: "12:00", anomalies: 22 },
  { window: "16:00", anomalies: 38 },
  { window: "20:00", anomalies: 25 },
]

type AnomalyTooltipPayload = {
  value?: string | number | readonly (string | number)[]
  payload?: {
    window: string
    anomalies: number
  }
}

type AnomalyTooltipProps = {
  active?: boolean
  label?: string | number
  payload?: readonly AnomalyTooltipPayload[]
  learningMode: boolean
}

function AnomalyTooltip({
  active,
  label,
  payload,
  learningMode,
}: AnomalyTooltipProps) {
  if (!active || !payload?.length) {
    return null
  }

  const anomalies = payload[0]?.payload?.anomalies ?? payload[0]?.value

  return (
    <div className="max-w-xs rounded-2xl border border-cyan-400/30 bg-zinc-950/95 p-4 text-sm text-white shadow-[0_0_30px_rgba(6,182,212,0.2)]">
      <p className="text-xs font-bold uppercase tracking-wide text-cyan-300">
        {learningMode ? "Cyberion Drift Alert" : "Anomaly Window"}
      </p>
      <p className="mt-2 font-semibold">
        {label}: {anomalies} anomaly signals
      </p>
      {learningMode ? (
        <p className="mt-2 text-zinc-300">
          Cyberion detected operational irregularity concentration in this time
          window. The spike may indicate threat drift across ingestion patterns.
        </p>
      ) : null}
    </div>
  )
}

export function AnomalyTrends() {
  const [mounted, setMounted] = useState(false)
  const { enabled } = useLearningMode()

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))

    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <Card className="bg-zinc-900/70 backdrop-blur-xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Anomaly Heatmap</h2>
        <p className="mt-2 text-sm text-zinc-400">
          Threat drift and operational irregularity spikes
        </p>
      </div>

      <div className="h-[320px]">
        {mounted ? (
        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={320}>
          <BarChart data={data}>
            <CartesianGrid stroke="#27272a" strokeDasharray="3 3" />
            <XAxis dataKey="window" stroke="#71717a" />
            <YAxis stroke="#71717a" />
            <Tooltip
              content={({ active, label, payload }) => (
                <AnomalyTooltip
                  active={active}
                  label={label}
                  payload={payload}
                  learningMode={enabled}
                />
              )}
            />
            <Bar
              dataKey="anomalies"
              fill="#06b6d4"
              radius={[10, 10, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
        ) : (
          <div className="h-full rounded-xl bg-zinc-950/60" />
        )}
      </div>
    </Card>
  )
}
