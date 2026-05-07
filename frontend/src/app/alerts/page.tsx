import { AlertsPanel } from "@/components/alerts/alerts-panel"
import { getAlerts } from "@/services/alert-service"

export default function AlertsPage() {
  const alerts = getAlerts()

  return (
    <main className="min-h-screen bg-black p-6 text-white">
      <h1 className="text-3xl font-bold">Threat Alerts</h1>
      <p className="mt-2 text-zinc-400">
        Prioritized signals from the SentinelFlow monitoring layer.
      </p>

      <AlertsPanel alerts={alerts} />
    </main>
  )
}
