import { Card } from "@/components/ui/card"

const activity = [
  "Ingested controlled substance claim event",
  "Updated provider risk profile",
  "Flagged high-value claim for review",
]

export function ActivityFeed() {
  return (
    <Card>
      <h2 className="text-lg font-semibold">Activity Feed</h2>
      <ul className="mt-4 space-y-3 text-sm text-zinc-300">
        {activity.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </Card>
  )
}
