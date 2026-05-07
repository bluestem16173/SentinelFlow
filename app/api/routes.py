from fastapi import APIRouter

from app.services.provider_service import (
    get_high_risk_providers,
    get_provider_summary,
)

router = APIRouter()


@router.get("/")
def root():
    return {
        "message": "RevenueFlow AI API",
        "endpoints": {
            "health": "/health",
            "providers": "/providers",
            "high_risk_providers": "/high-risk-providers",
            "docs": "/docs",
        },
    }


@router.get("/providers")
def providers():
    return get_provider_summary()


@router.get("/high-risk-providers")
def high_risk():
    return get_high_risk_providers()