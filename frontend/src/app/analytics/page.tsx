import { AnomalyTrends } from "@/components/charts/anomaly-trends"
import { ProviderDistribution } from "@/components/charts/provider-distribution"
import RiskChart from "@/components/charts/risk-chart"

export default function AnalyticsPage() {
  return (
    <main className="min-h-screen bg-black p-6 text-white">
      <h1 className="text-3xl font-bold">Intelligence Analytics</h1>
      <p className="mt-2 text-zinc-400">
        Charts and analytical views for risk operations.
      </p>

      <section className="mt-6 grid gap-4 lg:grid-cols-3">
        <RiskChart />
        <ProviderDistribution />
        <AnomalyTrends />
      </section>
    </main>
  )
}
