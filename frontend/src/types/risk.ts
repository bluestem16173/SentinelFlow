export type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "NORMAL"

export type RiskAnalysis = {
  provider_id: number
  risk_score: number
  risk_level: RiskLevel
  explanations: string[]
}
