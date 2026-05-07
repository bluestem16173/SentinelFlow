import { Badge } from "@/components/ui/badge"

export function SystemStatus() {
  return (
    <div className="flex items-center gap-2">
      <Badge className="bg-green-500/20 text-green-400">Operational</Badge>
      <span className="text-sm text-zinc-400">All intelligence services online</span>
    </div>
  )
}
