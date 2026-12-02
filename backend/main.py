from uuid import uuid4

from fastapi import FastAPI
from pydantic import BaseModel, EmailStr, StringConstraints
from typing import Annotated

app = FastAPI(title="Demo de solicitudes de presupuesto")


class QuoteRequest(BaseModel):
    name: Annotated[str, StringConstraints(strip_whitespace=True, min_length=2, max_length=80)]
    email: EmailStr
    service: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=80)]
    message: Annotated[str, StringConstraints(strip_whitespace=True, min_length=10, max_length=1000)]


@app.post("/api/quote-requests")
def create_quote_request(request: QuoteRequest) -> dict[str, str]:
    return {"reference": f"DEMO-{uuid4().hex[:8].upper()}"}