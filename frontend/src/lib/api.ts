import type { Provider } from "@/types/provider"
import type { AnalyticsOverview } from "@/types/analytics"

const API_BASE = "http://127.0.0.1:8000"

export async function getProviders(): Promise<Provider[]> {

  const response = await fetch(
    `${API_BASE}/providers`
  )

  return response.json()
}

export async function getHighRiskProviders(): Promise<Provider[]> {

  const response = await fetch(
    `${API_BASE}/high-risk-providers`
  )

  return response.json()
}

export async function getAnalyticsOverview(): Promise<AnalyticsOverview> {

  const response = await fetch(
    `${API_BASE}/analytics/overview`
  )

  return response.json()
}