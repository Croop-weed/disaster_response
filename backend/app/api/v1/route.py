from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.service.service import ModelService
from app.schema.schema import InputData
from app.core.core import get_db

router = APIRouter()


@router.post("/predict")
async def predict_disaster_response(
    request: InputData,
    db: AsyncSession = Depends(get_db),
):
    service = ModelService(db=db)
    response = await service.predict(request)
    return response

