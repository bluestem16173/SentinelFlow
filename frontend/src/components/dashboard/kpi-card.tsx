import { Card } from "@/components/ui/card"

type KpiCardProps = {
  label: string
  value: string | number
  tone?: "default" | "warning" | "danger"
}

const toneClass = {
  default: "text-white",
  warning: "text-yellow-400",
  danger: "text-red-500",
}

export function KpiCard({ label, value, tone = "default" }: KpiCardProps) {
  return (
    <Card>
      <p className="text-sm text-zinc-400">{label}</p>
      <p className={`mt-2 text-4xl font-bold ${toneClass[tone]}`}>{value}</p>
    </Card>
  )
}
