import { Card } from "@/components/ui/card"
import type { IngestionEvent } from "@/types/ingestion"

type IngestionChartProps = {
  events: IngestionEvent[]
}

export function IngestionChart({ events }: IngestionChartProps) {
  return (
    <Card className="mt-6">
      <h2 className="text-lg font-semibold">Ingestion Stream</h2>
      <div className="mt-4 space-y-3">
        {events.map((event) => (
          <div key={event.id} className="rounded-lg bg-zinc-950 p-4 text-sm">
            <p className="font-medium">{event.event_type}</p>
            <p className="text-zinc-400">
              Provider {event.provider_id} · ${event.claim_amount}
            </p>
          </div>
        ))}
      </div>
    </Card>
  )
}
