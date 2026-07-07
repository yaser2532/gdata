try:
    from fastapi import APIRouter
    from pydantic import BaseModel
    FASTAPI_AVAILABLE = True
except Exception:
    APIRouter = None
    BaseModel = object
    FASTAPI_AVAILABLE = False

from typing import Any, Dict
from app.services.local_ai import assistant


if FASTAPI_AVAILABLE:
    router = APIRouter()

    class AIRequest(BaseModel):
        prompt: str
        context: Dict[str, Any] | None = None
        api_url: str | None = None

    @router.post("/assistant")
    async def ai_assistant(request: AIRequest):
        return assistant.generate(request.prompt, request.context, api_url=request.api_url)
else:
    router = None

    class AIRequest:
        def __init__(self, **kwargs):
            self.__dict__.update(kwargs)

