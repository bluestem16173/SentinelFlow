import type { RiskAnalysis } from "@/types/risk"

const API_BASE = "http://127.0.0.1:8000"

export async function getRiskAnalysis(
  providerId: number,
): Promise<RiskAnalysis | null> {
  const response = await fetch(`${API_BASE}/risk-analysis/${providerId}`)

  if (!response.ok) {
    return null
  }

  return response.json()
}
