from sqlalchemy import Column, Integer, Float, String, Boolean
from app.core.core import Base

class DisasterResponse(Base):

    __tablename__ = "disaster_responses"

    id = Column(Integer, primary_key=True, index=True)
    disaster_name = Column(String(100), nullable=False)
    severity_index = Column(Float, nullable=False)
    casualties = Column(Integer, nullable=False)
    economic_loss_usd = Column(Float, nullable=False)
    aid_amount_usd = Column(Float, nullable=False)
    response_time_hours = Column(Float, nullable=False)
    response_efficiency_score = Column(Float, nullable=False)
    recovery_days = Column(Integer, nullable=False)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    country = Column(String(100), nullable=False)

    # One-hot encoded disaster types
    disaster_type_earthquake = Column(Boolean, default=False)
    disaster_type_extreme_heat = Column(Boolean, default=False)
    disaster_type_flood = Column(Boolean, default=False)
    disaster_type_hurricane = Column(Boolean, default=False)
    disaster_type_landslide = Column(Boolean, default=False)
    disaster_type_storm_surge = Column(Boolean, default=False)
    disaster_type_tornado = Column(Boolean, default=False)
    disaster_type_volcanic_eruption = Column(Boolean, default=False)
    disaster_type_wildfire = Column(Boolean, default=False)