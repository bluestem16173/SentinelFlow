"use client"

import { useEffect, useState } from "react"
import { useLearningMode } from "@/components/learning/learning-mode-provider"
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts"

const data = [
  {
    day: "Mon",
    risk: 32
  },
  {
    day: "Tue",
    risk: 45
  },
  {
    day: "Wed",
    risk: 51
  },
  {
    day: "Thu",
    risk: 66
  },
  {
    day: "Fri",
    risk: 58
  },
  {
    day: "Sat",
    risk: 72
  },
  {
    day: "Sun",
    risk: 64
  }
]

type TooltipPayload = {
  value?: string | number | readonly (string | number)[]
  payload?: {
    day: string
    risk: number
  }
}

type RiskTooltipProps = {
  active?: boolean
  label?: string | number
  payload?: readonly TooltipPayload[]
  learningMode: boolean
}

function RiskTooltip({
  active,
  label,
  payload,
  learningMode,
}: RiskTooltipProps) {
  if (!active || !payload?.length) {
    return null
  }

  const risk = payload[0]?.payload?.risk ?? payload[0]?.value

  return (
    <div className="max-w-xs rounded-2xl border border-cyan-400/30 bg-zinc-950/95 p-4 text-sm text-white shadow-[0_0_30px_rgba(6,182,212,0.2)]">
      <p className="text-xs font-bold uppercase tracking-wide text-cyan-300">
        {learningMode ? "Cyberion Insight" : "Risk Signal"}
      </p>
      <p className="mt-2 font-semibold">{label}: Risk {risk}</p>
      {learningMode ? (
        <p className="mt-2 text-zinc-300">
          Cyberion detected elevated anomaly probability in the provider cluster.
          This node suggests drift in claims behavior and should be reviewed
          against recent ingestion events.
        </p>
      ) : null}
    </div>
  )
}

export default function RiskChart() {
  const [mounted, setMounted] = useState(false)
  const { enabled } = useLearningMode()

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))

    return () => cancelAnimationFrame(frame)
  }, [])

  return (

    <div
      className="
        bg-zinc-900/70
        backdrop-blur-xl
        border
        border-zinc-800
        rounded-2xl
        p-6
        shadow-[0_0_40px_rgba(6,182,212,0.08)]
      "
    >

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          Risk Trend Analysis
        </h2>

        <p className="text-zinc-400 mt-2">
          Weekly operational threat monitoring
        </p>

      </div>

      <div className="h-[320px]">

        {mounted ? (
        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={320}>

          <AreaChart data={data}>

            <defs>

              <linearGradient
                id="riskGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="5%"
                  stopColor="#06b6d4"
                  stopOpacity={0.4}
                />

                <stop
                  offset="95%"
                  stopColor="#06b6d4"
                  stopOpacity={0}
                />

              </linearGradient>

            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#27272a"
            />

            <XAxis
              dataKey="day"
              stroke="#71717a"
            />

            <YAxis
              stroke="#71717a"
            />

            <Tooltip
              content={({ active, label, payload }) => (
                <RiskTooltip
                  active={active}
                  label={label}
                  payload={payload}
                  learningMode={enabled}
                />
              )}
            />

            <Area
              type="monotone"
              dataKey="risk"
              stroke="#06b6d4"
              strokeWidth={3}
              fill="url(#riskGradient)"
            />

          </AreaChart>

        </ResponsiveContainer>
        ) : (
          <div className="h-full rounded-xl bg-zinc-950/60" />
        )}

      </div>

    </div>

  )
}