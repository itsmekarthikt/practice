from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.chat import router as chat_router
from app.api.upload import router as upload_router

app = FastAPI(
    title="DocChat AI API",
    description="Backend API for AI-powered PDF conversations",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register PDF upload routes
app.include_router(upload_router)
app.include_router(chat_router)


@app.get("/")
def home():
    return {
        "message": "DocChat AI Backend Running Successfully"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }