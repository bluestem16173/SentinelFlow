import { Card } from "@/components/ui/card"

export function SystemMap() {
  return (
    <Card>
      <h2 className="text-lg font-semibold">System Map</h2>
      <p className="mt-4 text-sm text-zinc-400">
        Events flow from ingestion into risk scoring, alerts, and dashboard views.
      </p>
    </Card>
  )
}
