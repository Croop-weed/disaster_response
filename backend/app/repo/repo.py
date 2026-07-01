from typing import Any

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.model.model import DisasterResponse


class DisasterResponseRepository:
    DISASTER_TYPE_NORMALIZATION = {
        "earthquake": "earthquake",
        "earth quake": "earthquake",
        "quake": "earthquake",
        "quakes": "earthquake",
        "extreme heat": "extreme heat",
        "heat wave": "extreme heat",
        "heatwave": "extreme heat",
        "heat": "extreme heat",
        "flood": "flood",
        "flooding": "flood",
        "hurricane": "hurricane",
        "cyclone": "hurricane",
        "typhoon": "hurricane",
        "landslide": "landslide",
        "land slide": "landslide",
        "storm surge": "storm surge",
        "storm-surge": "storm surge",
        "surge": "storm surge",
        "tornado": "tornado",
        "twister": "tornado",
        "volcanic eruption": "volcanic eruption",
        "volcano eruption": "volcanic eruption",
        "volcano": "volcanic eruption",
        "wildfire": "wildfire",
        "wild fire": "wildfire",
        "forest fire": "wildfire",
        "bushfire": "wildfire",
    }

    SUPPORTED_DISASTER_TYPES = [
        "earthquake",
        "extreme heat",
        "flood",
        "hurricane",
        "landslide",
        "storm surge",
        "tornado",
        "volcanic eruption",
        "wildfire",
    ]

    def __init__(self, db: AsyncSession):
        self.db = db

    @classmethod
    def normalize_disaster_type(cls, disaster_type: str | None) -> str:
        if not disaster_type:
            return ""

        normalized = disaster_type.strip().lower().replace("_", " ").replace("-", " ")
        normalized = " ".join(normalized.split())
        return cls.DISASTER_TYPE_NORMALIZATION.get(normalized, normalized)

    @classmethod
    def get_disaster_type_column_name(cls, disaster_type: str) -> str | None:
        normalized_type = cls.normalize_disaster_type(disaster_type)
        if normalized_type not in cls.SUPPORTED_DISASTER_TYPES:
            return None
        return f"disaster_type_{normalized_type.replace(' ', '_')}"

    @classmethod
    def build_disaster_type_flags(cls, disaster_type: str) -> dict[str, bool]:
        flags = {
            f"disaster_type_{t.replace(' ', '_')}": False
            for t in cls.SUPPORTED_DISASTER_TYPES
        }
        column_name = cls.get_disaster_type_column_name(disaster_type)
        if column_name is not None:
            flags[column_name] = True
        return flags

    @classmethod
    def canonical_disaster_name(cls, disaster_type: str) -> str:
        normalized_type = cls.normalize_disaster_type(disaster_type)
        return normalized_type.title() if normalized_type else ""

    def record_to_dict(self, record: DisasterResponse) -> dict[str, Any]:
        output = {}
        for column in DisasterResponse.__table__.columns:
            output[column.name] = getattr(record, column.name)
        return output

    async def create_disaster_response(
        self,
        payload: dict[str, Any],
        prediction_value: float,
    ) -> dict[str, Any]:
        disaster_name = self.canonical_disaster_name(payload.get("disaster_type", ""))
        type_flags = self.build_disaster_type_flags(payload.get("disaster_type", ""))

        record = DisasterResponse(
            disaster_name=disaster_name,
            country=str(payload.get("country", "")),
            severity_index=float(payload.get("severity_index", 0.0)),
            casualties=int(payload.get("casualties", 0)),
            economic_loss_usd=float(payload.get("economic_loss_usd", 0.0)),
            aid_amount_usd=float(payload.get("aid_amount_usd", 0.0)),
            response_time_hours=float(payload.get("response_time_hours", 0.0)),
            response_efficiency_score=float(prediction_value),
            recovery_days=int(payload.get("recovery_days", 0)),
            latitude=float(payload.get("latitude", 0.0)),
            longitude=float(payload.get("longitude", 0.0)),
            **type_flags,
        )

        self.db.add(record)
        await self.db.flush()
        await self.db.refresh(record)
        return self.record_to_dict(record)

    async def get_disaster_response(self, disaster_id: int) -> dict[str, Any] | None:
        result = await self.db.execute(
            select(DisasterResponse).where(DisasterResponse.id == disaster_id)
        )
        disaster_response = result.scalar_one_or_none()
        return self.record_to_dict(disaster_response) if disaster_response else None

    async def get_top_3_disaster_responses(self) -> list[dict[str, Any]]:
        result = await self.db.execute(
            select(DisasterResponse)
            .order_by(DisasterResponse.severity_index.desc())
            .limit(3)
        )
        return [self.record_to_dict(dr) for dr in result.scalars().all()]

    async def get_disaster_responses_by_country(self, country: str) -> list[dict[str, Any]]:
        result = await self.db.execute(
            select(DisasterResponse).where(DisasterResponse.country == country)
        )
        return [self.record_to_dict(dr) for dr in result.scalars().all()]

    async def get_disaster_responses_by_type(self, disaster_type: str) -> list[dict[str, Any]]:
        column_name = self.get_disaster_type_column_name(disaster_type)
        if column_name is None:
            raise ValueError(f"Invalid disaster type: {disaster_type}")

        disaster_type_column = getattr(DisasterResponse, column_name)
        result = await self.db.execute(
            select(DisasterResponse)
            .where(disaster_type_column.is_(True))
            .order_by(DisasterResponse.severity_index.desc())
        )
        return [self.record_to_dict(dr) for dr in result.scalars().all()]
