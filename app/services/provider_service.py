from app.services.anomaly_service import detect_high_risk_providers


def get_provider_summary():

    providers = [
        {
            "provider": "Clinic A",
            "avg_payment_days": 21,
            "risk": "HIGH"
        },
        {
            "provider": "Clinic B",
            "avg_payment_days": 18,
            "risk": "NORMAL"
        }
    ]

    return providers


def get_high_risk_providers():

    return detect_high_risk_providers()