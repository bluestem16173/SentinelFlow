import { Card } from "@/components/ui/card"

const timeline = [
  {
    time: "10:42:12",
    event: "Controlled substance claim ingested",
  },
  {
    time: "10:42:14",
    event: "Risk score elevated to HIGH",
  },
  {
    time: "10:42:18",
    event: "Cyberion flagged anomaly cluster",
  },
  {
    time: "10:42:24",
    event: "AI recommendation generated",
  },
]

export function ProviderTimeline() {
  return (
    <Card>
      <h2 className="text-lg font-semibold">Ingestion Timeline</h2>
      <ol className="mt-4 space-y-3 text-sm text-zinc-300">
        {timeline.map((event) => (
          <li key={event.time} className="flex gap-3">
            <span className="font-mono text-xs text-cyan-300">{event.time}</span>
            <span>{event.event}</span>
          </li>
        ))}
      </ol>
    </Card>
  )
}
