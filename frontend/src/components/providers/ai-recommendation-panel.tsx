import { Card } from "@/components/ui/card"
import type { Provider } from "@/types/provider"

type AiRecommendationPanelProps = {
  provider: Provider
}

export function AiRecommendationPanel({ provider }: AiRecommendationPanelProps) {
  return (
    <Card className="border-cyan-400/20 bg-cyan-400/5">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">
        Cyberion Recommendation
      </p>
      <h2 className="mt-3 text-2xl font-black tracking-tight">
        Review billing velocity against specialty baseline.
      </h2>
      <p className="mt-4 text-sm leading-6 text-zinc-300">
        {provider.name} is operating in {provider.specialty}. Compare recent
        claim frequency, reimbursement size, and controlled-substance activity
        against regional peers before escalation.
      </p>
    </Card>
  )
}
