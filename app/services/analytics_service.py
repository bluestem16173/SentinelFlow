from app.services.provider_service import PROVIDERS


def get_analytics_overview():

    high_risk = sum(1 for provider in PROVIDERS if provider["risk_score"] >= 70)
    medium_risk = sum(
        1 for provider in PROVIDERS if 40 <= provider["risk_score"] < 70
    )

    return {
        "high_risk": high_risk,
        "medium_risk": medium_risk,
        "alerts_today": 7,
        "ingestion_events": 421,
        "ai_recommendations": [
            "Review recent billing velocity against regional specialty baseline.",
            "Prioritize controlled substance claim clusters for manual audit.",
            "Compare high-value claims against provider peer group variance.",
        ],
    }
