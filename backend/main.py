from datetime import datetime, timezone
from typing import Any, Dict

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from database import SessionLocal, init_db
from models import Prediction
from services.football_api import FootballAPIService

app = FastAPI(title="FIFA World Cup 2026 Predictor & Live Tracker API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PredictionPayload(BaseModel):
    title: str = Field(default="My World Cup 2026 Prediction", max_length=120)
    data_json: Dict[str, Any] = Field(default_factory=dict)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.on_event("startup")
def startup():
    init_db()
    db = SessionLocal()
    try:
        FootballAPIService(db).ensure_mock_seeded()
    finally:
        db.close()


@app.get("/api/health")
def health(db: Session = Depends(get_db)):
    service = FootballAPIService(db)
    return {
        "ok": True,
        "app": "FIFA World Cup 2026 Predictor & Live Tracker",
        "database": "connected",
        "api_mode": service.mode,
    }


@app.get("/api/wc2026/teams")
def wc2026_teams(db: Session = Depends(get_db)):
    return FootballAPIService(db).get_teams()


@app.get("/api/wc2026/groups")
def wc2026_groups(db: Session = Depends(get_db)):
    return FootballAPIService(db).get_groups()


@app.get("/api/wc2026/fixtures")
def wc2026_fixtures(db: Session = Depends(get_db)):
    return FootballAPIService(db).get_fixtures()


@app.get("/api/wc2026/live")
def wc2026_live(db: Session = Depends(get_db)):
    return FootballAPIService(db).get_live_matches()


@app.get("/api/wc2026/standings")
def wc2026_standings(db: Session = Depends(get_db)):
    return FootballAPIService(db).get_standings()


@app.post("/api/predictions")
def create_prediction(payload: PredictionPayload, db: Session = Depends(get_db)):
    prediction = Prediction.from_payload(payload.title, payload.data_json)
    db.add(prediction)
    db.commit()
    db.refresh(prediction)
    return prediction.to_dict()


@app.get("/api/predictions/{prediction_id}")
def get_prediction(prediction_id: int, db: Session = Depends(get_db)):
    prediction = db.get(Prediction, prediction_id)
    if not prediction:
        raise HTTPException(status_code=404, detail="Prediction not found")
    return prediction.to_dict()


@app.put("/api/predictions/{prediction_id}")
def update_prediction(
    prediction_id: int,
    payload: PredictionPayload,
    db: Session = Depends(get_db),
):
    prediction = db.get(Prediction, prediction_id)
    if not prediction:
        raise HTTPException(status_code=404, detail="Prediction not found")

    prediction.title = payload.title
    prediction.set_data(payload.data_json)
    prediction.updated_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(prediction)
    return prediction.to_dict()
