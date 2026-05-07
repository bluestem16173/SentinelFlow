import { AiRecommendationPanel } from "@/components/providers/ai-recommendation-panel"
import { ProviderTimeline } from "@/components/providers/provider-timeline"
import { RiskBreakdown } from "@/components/providers/risk-breakdown"
import type { Provider } from "@/types/provider"

type ProviderDetailProps = {
  provider: Provider | null
}

export function ProviderDetail({ provider }: ProviderDetailProps) {
  if (!provider) {
    return (
      <section>
        <h1 className="text-3xl font-bold">Provider not found</h1>
        <p className="mt-2 text-zinc-400">
          No matching provider profile exists for this identifier.
        </p>
      </section>
    )
  }

  return (
    <section>
      <div className="flex items-start justify-between gap-6">
        <div>
          <h1 className="text-5xl font-black tracking-tight">{provider.name}</h1>
          <p className="mt-3 text-lg text-zinc-400">{provider.specialty}</p>
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4 text-right">
          <p className="text-xs uppercase tracking-wide text-zinc-500">Risk Score</p>
          <p className="mt-2 text-4xl font-black text-red-500">
            {provider.risk_score}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <RiskBreakdown provider={provider} />
        <ProviderTimeline />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <p className="text-sm text-zinc-400">Specialty</p>
          <p className="mt-2 text-2xl font-black">{provider.specialty}</p>
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <p className="text-sm text-zinc-400">Avg Payment Days</p>
          <p className="mt-2 text-2xl font-black">{provider.avg_payment_days}</p>
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <p className="text-sm text-zinc-400">Operational Status</p>
          <p className="mt-2 text-2xl font-black">{provider.risk}</p>
        </div>
      </div>

      <div className="mt-4">
        <AiRecommendationPanel provider={provider} />
      </div>
    </section>
  )
}
