import { getAnalyticsOverview } from "@/lib/api"
import type { AnalyticsOverview } from "@/types/analytics"

const fallbackOverview: AnalyticsOverview = {
  high_risk: 14,
  medium_risk: 33,
  alerts_today: 7,
  ingestion_events: 421,
  ai_recommendations: [
    "Review recent billing velocity against regional specialty baseline.",
    "Prioritize controlled substance claim clusters for manual audit.",
    "Compare high-value claims against provider peer group variance.",
  ],
}

export async function getOverviewMetrics() {
  try {
    return await getAnalyticsOverview()
  } catch {
    return fallbackOverview
  }
}
