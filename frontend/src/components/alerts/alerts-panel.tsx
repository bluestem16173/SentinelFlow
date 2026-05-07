import { AlertCard } from "@/components/alerts/alert-card"
import type { Alert } from "@/types/alert"

type AlertsPanelProps = {
  alerts: Alert[]
}

export function AlertsPanel({ alerts }: AlertsPanelProps) {
  return (
    <section className="mt-6 grid gap-4">
      <div className="grid gap-4 md:grid-cols-4">
        {(["critical", "high", "medium", "low"] as const).map((severity) => (
          <div key={severity} className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4">
            <p className="text-xs uppercase tracking-wide text-zinc-500">
              {severity}
            </p>
            <p className="mt-2 text-3xl font-black">
              {alerts.filter((alert) => alert.severity === severity).length}
            </p>
          </div>
        ))}
      </div>

      {alerts.map((alert) => (
        <AlertCard key={alert.id} alert={alert} />
      ))}
    </section>
  )
}
