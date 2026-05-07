HIGH_VALUE_CLAIM_THRESHOLD = 5000
MONITORED_EVENT_TYPES = {
    "controlled_substance_claim",
    "high_value_claim",
    "denied_claim",
}


def ingest_provider_event(event):

    risk_signals = []

    if event.claim_amount >= HIGH_VALUE_CLAIM_THRESHOLD:
        risk_signals.append("High-value claim submitted")

    if event.event_type in MONITORED_EVENT_TYPES:
        risk_signals.append("Monitored event type detected")

    workflow_status = "flagged_for_review" if risk_signals else "accepted"

    return {
        "status": "event_ingested",
        "provider_id": event.provider_id,
        "event_type": event.event_type,
        "claim_amount": event.claim_amount,
        "workflow_status": workflow_status,
        "risk_signals": risk_signals,
        "message": "Provider event accepted for operational intelligence processing",
    }
