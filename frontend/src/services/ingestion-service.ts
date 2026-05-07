import { mockIngestionEvents } from "@/lib/mock-data"
import type { IngestionEvent } from "@/types/ingestion"

const API_BASE = "http://127.0.0.1:8000"

export function getIngestionEvents() {
  return mockIngestionEvents
}

export async function ingestEvent(
  event: Pick<IngestionEvent, "provider_id" | "claim_amount" | "event_type">,
) {
  const response = await fetch(`${API_BASE}/ingest`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(event),
  })

  return response.json()
}
