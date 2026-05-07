import { Card } from "@/components/ui/card"
import type { Provider } from "@/types/provider"

type RiskBreakdownProps = {
  provider: Provider
}

export function RiskBreakdown({ provider }: RiskBreakdownProps) {
  return (
    <Card>
      <h2 className="text-lg font-semibold">Risk Breakdown</h2>
      <p className="mt-4 text-4xl font-bold text-red-500">{provider.risk_score}</p>
      <p className="mt-2 text-sm text-zinc-400">
        Composite score from claims, specialty, and event signals.
      </p>
      <div className="mt-5 space-y-3 text-sm">
        {[
          "Abnormal billing frequency",
          "Controlled substance monitoring",
          "Outlier reimbursement pattern",
        ].map((reason) => (
          <div key={reason} className="rounded-xl bg-zinc-950 p-3 text-zinc-300">
            {reason}
          </div>
        ))}
      </div>
    </Card>
  )
}
