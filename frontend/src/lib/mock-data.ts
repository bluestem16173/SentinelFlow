import type { Alert } from "@/types/alert"
import type { IngestionEvent } from "@/types/ingestion"
import type { Provider } from "@/types/provider"

export const mockProviders: Provider[] = [
  {
    id: 1021,
    name: "Clinic A",
    specialty: "Pain Management",
    risk_score: 87,
    avg_payment_days: 21,
    risk: "HIGH",
  },
  {
    id: 1022,
    name: "Clinic B",
    specialty: "Family Medicine",
    risk_score: 35,
    avg_payment_days: 18,
    risk: "NORMAL",
  },
]

export const mockAlerts: Alert[] = [
  {
    id: "alert-001",
    title: "Controlled substance spike",
    description: "Provider 1021 exceeded monitored claim pattern thresholds.",
    severity: "critical",
    timestamp: "10:42:18",
  },
  {
    id: "alert-002",
    title: "High-value claim submitted",
    description: "A claim over the operational review threshold was ingested.",
    severity: "high",
    timestamp: "10:42:14",
  },
  {
    id: "alert-003",
    title: "Billing velocity drift",
    description: "Provider cluster variance moved above regional specialty baseline.",
    severity: "medium",
    timestamp: "10:41:55",
  },
  {
    id: "alert-004",
    title: "Pipeline heartbeat restored",
    description: "Ingestion stream normalized after transient queue delay.",
    severity: "low",
    timestamp: "10:40:32",
  },
]

export const mockIngestionEvents: IngestionEvent[] = [
  {
    id: "evt-001",
    provider_id: 2,
    claim_amount: 8000,
    event_type: "controlled_substance_claim",
    workflow_status: "flagged_for_review",
    created_at: "10:42:12",
    message: "Provider 2 submitted controlled substance claim",
    severity: "high",
  },
  {
    id: "evt-002",
    provider_id: 2,
    claim_amount: 8000,
    event_type: "risk_score_update",
    workflow_status: "flagged_for_review",
    created_at: "10:42:14",
    message: "Risk score elevated to HIGH",
    severity: "critical",
  },
  {
    id: "evt-003",
    provider_id: 1021,
    claim_amount: 0,
    event_type: "cyberion_anomaly_cluster",
    workflow_status: "flagged_for_review",
    created_at: "10:42:18",
    message: "Cyberion flagged anomaly cluster",
    severity: "critical",
  },
]
