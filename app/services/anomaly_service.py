def detect_high_risk_providers():
    return [
        {
            "provider_id": 1021,
            "provider": "Clinic A",
            "risk_score": 87,
            "risk_level": "HIGH",
            "explanations": [
                "Abnormal billing frequency",
                "Controlled substance spike",
                "Outlier reimbursement pattern",
            ],
        }
    ]