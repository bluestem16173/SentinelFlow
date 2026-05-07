from pydantic import BaseModel
from typing import List


class Provider(BaseModel):
    id: int
    name: str
    specialty: str
    risk_score: int


class RiskAnalysis(BaseModel):
    provider_id: int
    risk_score: int
    risk_level: str
    explanations: List[str]