export type AlertSeverity = "low" | "medium" | "high" | "critical"

export type Alert = {
  id: string
  title: string
  description: string
  severity: AlertSeverity
  timestamp: string
}
