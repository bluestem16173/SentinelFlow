import { IngestionChart } from "@/components/charts/ingestion-chart"
import { getIngestionEvents } from "@/services/ingestion-service"

export default function IngestionPage() {
  const events = getIngestionEvents()

  return (
    <main className="min-h-screen bg-black p-6 text-white">
      <h1 className="text-3xl font-bold">Event Ingestion</h1>
      <p className="mt-2 text-zinc-400">
        Streaming-style event monitoring for claims and provider activity.
      </p>

      <IngestionChart events={events} />
    </main>
  )
}
