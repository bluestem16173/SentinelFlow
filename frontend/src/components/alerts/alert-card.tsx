import { Card } from "@/components/ui/card"
import { SeverityBadge } from "@/components/alerts/severity-badge"
import type { Alert } from "@/types/alert"

type AlertCardProps = {
  alert: Alert
}

const severityRing = {
  low: "border-blue-500/20",
  medium: "border-yellow-500/30",
  high: "border-orange-500/30",
  critical: "border-red-500/40 shadow-[0_0_40px_rgba(239,68,68,0.12)]",
}

export function AlertCard({ alert }: AlertCardProps) {
  return (
    <Card className={severityRing[alert.severity]}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-4">
          <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-950 text-lg">
            {alert.severity === "critical" ? "✦" : alert.severity === "high" ? "◆" : "▲"}
          </div>
          <div>
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold">{alert.title}</h2>
            <span className="text-xs font-mono text-zinc-500">{alert.timestamp}</span>
          </div>
          <p className="mt-2 text-sm text-zinc-400">{alert.description}</p>
          </div>
        </div>
        <SeverityBadge severity={alert.severity} />
      </div>
    </Card>
  )
}
