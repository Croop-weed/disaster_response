from typing import Optional
from pydantic import BaseModel, ConfigDict

class InputData(BaseModel):
    disaster_type: str
    country: str
    severity_index: float
    casualties: int
    economic_loss_usd: float
    aid_amount_usd: float
    response_time_hours: float
    recovery_days: int
    latitude: float
    longitude: float




class PredictionResponse(BaseModel):
    prediction: float
    stored_row: dict[str, object] | None = None
