import json
import os
import urllib.request
from typing import Any, Dict


class LocalAIAssistant:
    def __init__(self, remote_url: str | None = None):
        self.remote_url = remote_url or os.getenv("AI_API_URL", "").strip()

    def _build_local_response(self, prompt: str, context: Dict[str, Any] | None = None) -> Dict[str, Any]:
        context = context or {}
        normalized_prompt = (prompt or "").strip().lower()

        if "clean" in normalized_prompt or "dataset" in normalized_prompt:
            suggestion = (
                "Suggested next step: validate column types, remove duplicate rows, and standardize missing values."
            )
        elif "analyze" in normalized_prompt or "insight" in normalized_prompt:
            suggestion = "Suggested next step: summarize the dataset shape and highlight outliers or missing values."
        else:
            suggestion = "Suggested next step: inspect the data quality issues and prepare a concise preprocessing plan."

        return {
            "suggestion": suggestion,
            "mode": "local",
            "provider": "local",
            "context": {
                "rows": context.get("rows"),
                "columns": context.get("columns", []),
            },
        }

    def generate(self, prompt: str, context: Dict[str, Any] | None = None, api_url: str | None = None) -> Dict[str, Any]:
        payload = {
            "prompt": prompt,
            "context": context or {},
        }

        endpoint = (api_url or self.remote_url or "").strip()
        if endpoint:
            try:
                request = urllib.request.Request(
                    endpoint,
                    data=json.dumps(payload).encode("utf-8"),
                    headers={"Content-Type": "application/json"},
                    method="POST",
                )
                with urllib.request.urlopen(request, timeout=5) as response:
                    data = response.read().decode("utf-8")
                    if data:
                        parsed = json.loads(data)
                        if isinstance(parsed, dict) and parsed.get("suggestion"):
                            parsed["mode"] = "remote"
                            parsed["provider"] = "custom"
                            return parsed
            except Exception:
                pass

        return self._build_local_response(prompt, context)


assistant = LocalAIAssistant()
