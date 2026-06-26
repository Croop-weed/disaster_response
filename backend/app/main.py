from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.route import router
from contextlib import asynccontextmanager
from app.core.core import engine, Base 

# 2. Import the model so SQLAlchemy registers its metadata
from app.model.model import DisasterResponse 

@asynccontextmanager
async def lifespan(app: FastAPI):
    # This automatically executes when uvicorn starts the server
    async with engine.begin() as conn:
        # Generates your tables inside test.db dynamically if they aren't there
        await conn.run_sync(Base.metadata.create_all)
    yield

# 3. Create the FastAPI app instance passing the lifespan lifecycle handler
app = FastAPI(lifespan=lifespan)


# CORS for local frontend development (adjust origins for production)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router, prefix="/api", tags=["Disaster Response"])


@app.get("/")
async def root():
    return {"message": "Hello World"}


