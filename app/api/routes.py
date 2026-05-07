from fastapi import APIRouter

from app.schemas.event import ProviderEvent
from app.services.analytics_service import get_analytics_overview
from app.services.ingestion_service import ingest_provider_event
from app.services.provider_service import (
    get_provider_by_id,
    get_high_risk_providers,
    get_provider_summary,
)
from app.services.risk_engine import calculate_risk

router = APIRouter()


@router.get("/")
def root():
    return {
        "message": "RevenueFlow AI API",
        "endpoints": {
            "health": "/health",
            "providers": "/providers",
            "high_risk_providers": "/high-risk-providers",
            "risk_analysis": "/risk-analysis/{provider_id}",
            "ingest": "/ingest",
            "analytics_overview": "/analytics/overview",
            "docs": "/docs",
        },
    }


@router.get("/providers")
def providers():
    return get_provider_summary()


@router.get("/high-risk-providers")
def high_risk():
    return get_high_risk_providers()


@router.get("/risk-analysis/{provider_id}")
def risk_analysis(provider_id: int):

    provider = get_provider_by_id(provider_id)

    if not provider:
        return {"error": "Provider not found"}

    return calculate_risk(provider)


@router.post("/ingest")
def ingest(event: ProviderEvent):

    return ingest_provider_event(event)


@router.get("/analytics/overview")
def analytics_overview():

    return get_analytics_overview()