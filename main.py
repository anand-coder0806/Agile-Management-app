from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import engine
from models import Base
from crud import router as crud_router
from auth import router as auth_router

app = FastAPI(
    title="Agile Task Management API",
    version="1.0.0"
)

# Create Database Tables
Base.metadata.create_all(bind=engine)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# CRUD Routes
app.include_router(
    crud_router,
    prefix="/todo",
    tags=["Todo API"]
)
app.include_router(auth_router)

# Home Route
@app.get("/")
def home():
    return {
        "message": "🚀 Agile Task Management API is Running Successfully"
    }