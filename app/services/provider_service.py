from app.services.anomaly_service import detect_high_risk_providers


PROVIDERS = [
    {
        "id": 1021,
        "name": "Clinic A",
        "specialty": "Pain Management",
        "risk_score": 87,
        "avg_payment_days": 21,
        "risk": "HIGH",
    },
    {
        "id": 1022,
        "name": "Clinic B",
        "specialty": "Family Medicine",
        "risk_score": 35,
        "avg_payment_days": 18,
        "risk": "NORMAL",
    },
]


def get_provider_summary():

    return PROVIDERS


def get_high_risk_providers():

    return detect_high_risk_providers()


def get_provider_by_id(provider_id: int):

    return next(
        (provider for provider in PROVIDERS if provider["id"] == provider_id),
        None,
    )