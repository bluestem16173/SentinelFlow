import type { RiskLevel } from "./risk"
export interface Provider {
  id: number
  name: string
  specialty: string
  risk_score: number
  avg_payment_days?: number
  risk?: RiskLevel
}