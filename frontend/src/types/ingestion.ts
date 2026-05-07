export type IngestionEvent = {
  id: string
  provider_id: number
  claim_amount: number
  event_type: string
  workflow_status: "accepted" | "flagged_for_review"
  created_at: string
  message?: string
  severity?: "low" | "medium" | "high" | "critical"
}
