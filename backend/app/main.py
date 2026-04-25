from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import interaction, ai_parser, auth

app = FastAPI(
    title="HCP Interaction Logger API",
    description="AI-powered healthcare interaction tracking system",
    version="1.0.0"
)

# CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # change this in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Authentication Routes
app.include_router(
    auth.router,
    prefix="/api/auth",
    tags=["Authentication"]
)

# Interaction Routes
app.include_router(
    interaction.router,
    prefix="/api/interactions",
    tags=["Interactions"]
)

# AI Parser Routes
app.include_router(
    ai_parser.router,
    prefix="/api/ai",
    tags=["AI Parser"]
)


@app.get("/")
def root():
    return {
        "message": "HCP Interaction Logger API Running"
    }