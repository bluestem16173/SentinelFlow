# SentinelFlow

AI-powered operational intelligence platform for healthcare risk analytics, real-time event ingestion, and decision-support workflows.

SentinelFlow is a Palantir-inspired backend platform built with FastAPI and modern data engineering patterns. The system ingests provider activity, analyzes operational and billing anomalies, calculates dynamic risk scores, and exposes analytics through enterprise-grade APIs and dashboards.

---

# Features

## Operational Intelligence APIs
- RESTful FastAPI architecture
- Modular route/service structure
- OpenAPI/Swagger documentation
- Real-time API responses

## Risk Analytics Engine
- Dynamic provider risk scoring
- Billing anomaly detection
- High-risk provider identification
- Rule-based intelligence workflows

## Event Ingestion
- Streaming-style ingestion endpoints
- Real-time provider event processing
- Risk recalculation pipelines
- Structured operational event tracking

## Enterprise Architecture
- Service-oriented backend design
- Pydantic schema validation
- Scalable project organization
- Production-style API layering

## AI & Decision Support
- AI-assisted risk explanations
- Explainable scoring outputs
- Future-ready ML integration
- Decision-support workflow foundation

---

# Example API Response

```json
{
  "provider_id": 1021,
  "risk_score": 87,
  "risk_level": "HIGH",
  "explanations": [
    "Abnormal billing frequency",
    "Controlled substance spike",
    "Outlier reimbursement pattern"
  ]
}