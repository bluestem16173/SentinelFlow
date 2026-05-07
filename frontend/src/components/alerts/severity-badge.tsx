import { Badge } from "@/components/ui/badge"
import type { AlertSeverity } from "@/types/alert"

type SeverityBadgeProps = {
  severity: AlertSeverity
}

const severityClass = {
  low: "bg-blue-500/20 text-blue-300",
  medium: "bg-yellow-500/20 text-yellow-300",
  high: "bg-orange-500/20 text-orange-300",
  critical: "bg-red-500/20 text-red-300",
}

const severityIcon = {
  low: "●",
  medium: "▲",
  high: "◆",
  critical: "✦",
}

export function SeverityBadge({ severity }: SeverityBadgeProps) {
  return (
    <Badge className={severityClass[severity]}>
      {severityIcon[severity]} {severity.toUpperCase()}
    </Badge>
  )
}
