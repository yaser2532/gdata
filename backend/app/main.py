try:
    from fastapi import FastAPI
    from fastapi.middleware.cors import CORSMiddleware
    FASTAPI_AVAILABLE = True
except Exception:
    FastAPI = None
    CORSMiddleware = None
    FASTAPI_AVAILABLE = False


class _FallbackFastAPI:
    def __init__(self, *args, **kwargs):
        self.args = args
        self.kwargs = kwargs

    def add_middleware(self, *args, **kwargs):
        return None

    def include_router(self, *args, **kwargs):
        return None

    def get(self, *args, **kwargs):
        def decorator(func):
            return func
        return decorator


try:
    from app.db import Base, engine
    Base.metadata.create_all(bind=engine)
except Exception:
    Base = None
    engine = None


if FASTAPI_AVAILABLE:
    from app.api.v1.endpoints import auth, users, dataset, ai

    app = FastAPI(
        title="Adaptive Tit-for-Tat Data Cleaning (ATTF) API",
        description="API for the ATTF system - an intelligent AutoML pipeline builder",
        version="0.1.0",
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["http://localhost:3000"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(auth.router, prefix="/api/v1/auth", tags=["authentication"])
    app.include_router(users.router, prefix="/api/v1/users", tags=["users"])
    app.include_router(dataset.router, prefix="/api/v1/datasets", tags=["datasets"])
    app.include_router(ai.router, prefix="/api/v1/ai", tags=["ai"])

    @app.get("/")
    async def root():
        return {"message": "Welcome to the ATTF API"}
else:
    app = _FallbackFastAPI(
        title="Adaptive Tit-for-Tat Data Cleaning (ATTF) API",
        description="FastAPI is unavailable in this environment; local AI fallback remains available.",
        version="0.1.0",
    )