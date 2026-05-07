def calculate_risk(provider):

    score = provider["risk_score"]

    explanations = []

    if score > 85:
        explanations.append("Abnormal billing frequency")

    if provider["specialty"] == "Pain Management":
        explanations.append("Controlled substance monitoring")

    if score > 70:
        level = "HIGH"
    elif score > 40:
        level = "MEDIUM"
    else:
        level = "LOW"

    return {
        "provider_id": provider["id"],
        "risk_score": score,
        "risk_level": level,
        "explanations": explanations
    }