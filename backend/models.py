import json
from datetime import datetime, timezone

from sqlalchemy import Column, DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship

from database import Base


class Team(Base):
    __tablename__ = "teams"

    id = Column(Integer, primary_key=True, index=True)
    api_id = Column(String, unique=True, index=True, nullable=True)
    name = Column(String, index=True, nullable=False)
    code = Column(String(8), index=True, nullable=False)
    flag_url = Column(String, nullable=True)
    group_letter = Column(String(1), index=True, nullable=True)

    home_matches = relationship(
        "Match",
        back_populates="home_team",
        foreign_keys="Match.home_team_id",
    )
    away_matches = relationship(
        "Match",
        back_populates="away_team",
        foreign_keys="Match.away_team_id",
    )

    def to_dict(self):
        return {
            "id": self.id,
            "api_id": self.api_id,
            "name": self.name,
            "code": self.code,
            "flag_url": self.flag_url,
            "group_letter": self.group_letter,
        }


class Match(Base):
    __tablename__ = "matches"

    id = Column(Integer, primary_key=True, index=True)
    api_id = Column(String, unique=True, index=True, nullable=True)
    stage = Column(String, index=True, nullable=False)
    group_letter = Column(String(1), index=True, nullable=True)
    home_team_id = Column(Integer, ForeignKey("teams.id"), nullable=True)
    away_team_id = Column(Integer, ForeignKey("teams.id"), nullable=True)
    home_score = Column(Integer, nullable=True)
    away_score = Column(Integer, nullable=True)
    status = Column(String, index=True, default="Not Started", nullable=False)
    kickoff_time = Column(DateTime(timezone=True), nullable=True)
    venue = Column(String, nullable=True)
    round_name = Column(String, index=True, nullable=False)

    home_team = relationship("Team", foreign_keys=[home_team_id])
    away_team = relationship("Team", foreign_keys=[away_team_id])

    def to_dict(self):
        return {
            "id": self.id,
            "api_id": self.api_id,
            "stage": self.stage,
            "group_letter": self.group_letter,
            "home_team_id": self.home_team_id,
            "away_team_id": self.away_team_id,
            "home_team": self.home_team.to_dict() if self.home_team else None,
            "away_team": self.away_team.to_dict() if self.away_team else None,
            "home_score": self.home_score,
            "away_score": self.away_score,
            "status": self.status,
            "kickoff_time": self.kickoff_time.isoformat() if self.kickoff_time else None,
            "venue": self.venue,
            "round_name": self.round_name,
        }


class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(120), nullable=False)
    data_json = Column(Text, nullable=False, default="{}")
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    updated_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
    )

    @classmethod
    def from_payload(cls, title, data):
        return cls(title=title, data_json=json.dumps(data))

    def set_data(self, data):
        self.data_json = json.dumps(data)

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "data_json": json.loads(self.data_json or "{}"),
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None,
        }


class ApiCache(Base):
    __tablename__ = "api_cache"

    key = Column(String, primary_key=True)
    payload_json = Column(Text, nullable=False)
    expires_at = Column(DateTime(timezone=True), nullable=False)
    updated_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
