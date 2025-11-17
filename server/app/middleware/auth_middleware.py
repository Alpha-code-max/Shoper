# app/middleware/auth_middleware.py
from fastapi import Request
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware
import jwt
from jwt import PyJWTError
import os
from dotenv import load_dotenv
import time
from typing import Dict, Any

load_dotenv()

SECRET_KEY = os.getenv("SECRET_KEY", "your_secret_key")
ALGORITHM = "HS256"

# In-memory rate limit store
rate_limit_store: Dict[str, Dict[str, Any]] = {}
RATE_LIMIT = 10
WINDOW_SIZE = 60  # seconds

class AuthMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        # Skip public routes including Swagger and OpenAPI JSON
        public_routes = ["/", "/auth/login", "/auth/register"]
        if request.url.path in public_routes or request.url.path.startswith("/docs") or request.url.path.startswith("/openapi.json"):
            return await call_next(request)

        # Rate limiting
        client_ip = request.client.host or "unknown"
        now = time.time()
        client_data = rate_limit_store.get(client_ip, {"count": 0, "start_time": now})

        if now - client_data["start_time"] < WINDOW_SIZE:
            if client_data["count"] >= RATE_LIMIT:
                return JSONResponse({"detail": "Rate limit exceeded. Try again later."}, status_code=429)
            client_data["count"] += 1
        else:
            client_data = {"count": 1, "start_time": now}

        rate_limit_store[client_ip] = client_data

        # JWT Authorization
        auth_header: str = request.headers.get("Authorization")
        if not auth_header or not auth_header.startswith("Bearer "):
            return JSONResponse({"detail": "Missing or invalid Authorization header"}, status_code=401)

        token = auth_header.split(" ")[1]
        try:
            payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
            request.state.user = payload
        except PyJWTError:
            return JSONResponse({"detail": "Invalid or expired token"}, status_code=401)

        return await call_next(request)
