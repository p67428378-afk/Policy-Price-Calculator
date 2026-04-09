from fastapi import FastAPI

from app.api.api_v1.endpoints import premium

app = FastAPI()

app.include_router(premium.router, prefix="/api/v1")
