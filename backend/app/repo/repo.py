# from sqlalchemy.ext.asyncio import AsyncSession
# from sqlalchemy.future import select

# from app.core.core import get_db
# from app.model.model import DisasterResponse
# from app.schema.schema import ResponseSchema, RequestSchema

# class DisasterResponseRepository:
#     def __init__(self, db: AsyncSession):
#         self.db = db

#     async def create_disaster_response(self, disaster_response: RequestSchema) -> ResponseSchema:
#         # 1. Lowercase all the keys coming from the incoming request payload
#         lowercased_data = {
#             k.lower(): v for k, v in disaster_response.dict().items()
#         }
        
#         # 2. Get valid column names from your database model (already lowercase)
#         valid_columns = DisasterResponse.__table__.columns.keys()
        
#         # 3. Filter out any keys that don't belong in the database tables
#         filtered_data = {
#             k: v for k, v in lowercased_data.items() if k in valid_columns
#         }
        
#         # 4. Safely instantiate and save
#         new_disaster_response = DisasterResponse(**filtered_data)
        
#         self.db.add(new_disaster_response)
#         await self.db.flush()
#         await self.db.refresh(new_disaster_response)
#         return ResponseSchema.from_orm(new_disaster_response)

#     async def get_disaster_response(self, disaster_id: float) -> ResponseSchema | None:
#         result = await self.db.execute(select(DisasterResponse).where(DisasterResponse.id == disaster_id))
#         disaster_response = result.scalar_one_or_none()
#         if disaster_response:
#             return ResponseSchema.from_orm(disaster_response)
#         return None
    
#     async def get_top_3_disaster_responses(self) -> list[ResponseSchema]:
#         result = await self.db.execute(
#             select(DisasterResponse)
#             .order_by(DisasterResponse.severity_index.desc())
#             .limit(3)
#         )
#         disaster_responses = result.scalars().all()
#         return [ResponseSchema.from_orm(dr) for dr in disaster_responses]
    
#     async def get_disaster_responses_by_country(self, country: str) -> list[ResponseSchema]:
#         result = await self.db.execute(
#             select(DisasterResponse).where(DisasterResponse.country == country)
#         )
#         disaster_responses = result.scalars().all()
#         return [ResponseSchema.from_orm(dr) for dr in disaster_responses]
    
#     async def get_disaster_responses_by_type(self, disaster_type: str) -> list[ResponseSchema]:
#         disaster_type_column = getattr(DisasterResponse, f"disaster_type_{disaster_type}", None)
#         if disaster_type_column is None:
#             raise ValueError(f"Invalid disaster type: {disaster_type}")
        
#         result = await self.db.execute(
#             select(DisasterResponse)
#             .where(disaster_type_column == True)
#             .order_by(DisasterResponse.severity_index.desc())
#         )
#         disaster_responses = result.scalars().all()
#         return [ResponseSchema.from_orm(dr) for dr in disaster_responses]
