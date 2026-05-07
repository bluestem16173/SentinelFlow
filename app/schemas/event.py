from pydantic import BaseModel


class ProviderEvent(BaseModel):
    provider_id: int
    claim_amount: float
    event_type: str
