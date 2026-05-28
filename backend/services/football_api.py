import json
import os
from datetime import datetime, timedelta, timezone

import httpx
from sqlalchemy.orm import Session

from models import ApiCache, Match, Team

GROUP_KEYS = list("ABCDEFGHIJKL")
LIVE_STATUSES = {"Live", "Halftime"}
MOCK_DATA_VERSION = "wc2026-final-groups-2026-05-29-hires-flags"
MOCK_SEED_CACHE_KEY = "mock_seed_version"


def _utc(year, month, day, hour, minute=0):
    return datetime(year, month, day, hour, minute, tzinfo=timezone.utc)


MOCK_TEAMS = [
    ("A", "MEX", "Mexico", "mx"),
    ("A", "RSA", "South Africa", "za"),
    ("A", "KOR", "South Korea", "kr"),
    ("A", "CZE", "Czechia", "cz"),
    ("B", "CAN", "Canada", "ca"),
    ("B", "BIH", "Bosnia and Herzegovina", "ba"),
    ("B", "QAT", "Qatar", "qa"),
    ("B", "SUI", "Switzerland", "ch"),
    ("C", "BRA", "Brazil", "br"),
    ("C", "MAR", "Morocco", "ma"),
    ("C", "HAI", "Haiti", "ht"),
    ("C", "SCO", "Scotland", "gb-sct"),
    ("D", "USA", "United States", "us"),
    ("D", "PAR", "Paraguay", "py"),
    ("D", "AUS", "Australia", "au"),
    ("D", "TUR", "Turkey", "tr"),
    ("E", "GER", "Germany", "de"),
    ("E", "CUW", "Curacao", "cw"),
    ("E", "CIV", "Ivory Coast", "ci"),
    ("E", "ECU", "Ecuador", "ec"),
    ("F", "NED", "Netherlands", "nl"),
    ("F", "JPN", "Japan", "jp"),
    ("F", "TUN", "Tunisia", "tn"),
    ("F", "SWE", "Sweden", "se"),
    ("G", "BEL", "Belgium", "be"),
    ("G", "EGY", "Egypt", "eg"),
    ("G", "IRN", "Iran", "ir"),
    ("G", "NZL", "New Zealand", "nz"),
    ("H", "ESP", "Spain", "es"),
    ("H", "CPV", "Cabo Verde", "cv"),
    ("H", "KSA", "Saudi Arabia", "sa"),
    ("H", "URU", "Uruguay", "uy"),
    ("I", "FRA", "France", "fr"),
    ("I", "SEN", "Senegal", "sn"),
    ("I", "IRQ", "Iraq", "iq"),
    ("I", "NOR", "Norway", "no"),
    ("J", "ARG", "Argentina", "ar"),
    ("J", "ALG", "Algeria", "dz"),
    ("J", "AUT", "Austria", "at"),
    ("J", "JOR", "Jordan", "jo"),
    ("K", "POR", "Portugal", "pt"),
    ("K", "COD", "Congo DR", "cd"),
    ("K", "UZB", "Uzbekistan", "uz"),
    ("K", "COL", "Colombia", "co"),
    ("L", "ENG", "England", "gb-eng"),
    ("L", "CRO", "Croatia", "hr"),
    ("L", "GHA", "Ghana", "gh"),
    ("L", "PAN", "Panama", "pa"),
]

MOCK_GROUP_FIXTURES = [
    ("A", "MEX", "RSA", _utc(2026, 6, 11, 19), "Estadio Azteca (Mexico City)"),
    ("A", "KOR", "CZE", _utc(2026, 6, 12, 2), "Estadio Akron (Guadalajara)"),
    ("A", "CZE", "RSA", _utc(2026, 6, 18, 16), "Mercedes-Benz Stadium (Atlanta)"),
    ("A", "MEX", "KOR", _utc(2026, 6, 19, 1), "Estadio Akron (Guadalajara)"),
    ("A", "CZE", "MEX", _utc(2026, 6, 25, 1), "Estadio Azteca (Mexico City)"),
    ("A", "RSA", "KOR", _utc(2026, 6, 25, 1), "Estadio BBVA (Monterrey)"),
    ("B", "CAN", "BIH", _utc(2026, 6, 12, 19), "BMO Field (Toronto)"),
    ("B", "QAT", "SUI", _utc(2026, 6, 13, 19), "Levi's Stadium (San Francisco Bay Area)"),
    ("B", "SUI", "BIH", _utc(2026, 6, 18, 19), "SoFi Stadium (Los Angeles)"),
    ("B", "CAN", "QAT", _utc(2026, 6, 18, 22), "BC Place (Vancouver)"),
    ("B", "SUI", "CAN", _utc(2026, 6, 24, 19), "BC Place (Vancouver)"),
    ("B", "BIH", "QAT", _utc(2026, 6, 24, 19), "Lumen Field (Seattle)"),
    ("C", "BRA", "MAR", _utc(2026, 6, 13, 22), "MetLife Stadium (New York/New Jersey)"),
    ("C", "HAI", "SCO", _utc(2026, 6, 14, 1), "Gillette Stadium (Boston)"),
    ("C", "SCO", "MAR", _utc(2026, 6, 19, 22), "Lincoln Financial Field (Philadelphia)"),
    ("C", "BRA", "HAI", _utc(2026, 6, 20, 1), "Gillette Stadium (Boston)"),
    ("C", "SCO", "BRA", _utc(2026, 6, 24, 22), "Hard Rock Stadium (Miami)"),
    ("C", "MAR", "HAI", _utc(2026, 6, 24, 22), "Mercedes-Benz Stadium (Atlanta)"),
    ("D", "USA", "PAR", _utc(2026, 6, 13, 1), "SoFi Stadium (Los Angeles)"),
    ("D", "AUS", "TUR", _utc(2026, 6, 13, 4), "BC Place (Vancouver)"),
    ("D", "TUR", "PAR", _utc(2026, 6, 20, 4), "Levi's Stadium (San Francisco Bay Area)"),
    ("D", "USA", "AUS", _utc(2026, 6, 19, 19), "Lumen Field (Seattle)"),
    ("D", "TUR", "USA", _utc(2026, 6, 26, 2), "SoFi Stadium (Los Angeles)"),
    ("D", "PAR", "AUS", _utc(2026, 6, 26, 2), "Levi's Stadium (San Francisco Bay Area)"),
    ("E", "GER", "CUW", _utc(2026, 6, 14, 17), "NRG Stadium (Houston)"),
    ("E", "CIV", "ECU", _utc(2026, 6, 14, 23), "Lincoln Financial Field (Philadelphia)"),
    ("E", "GER", "CIV", _utc(2026, 6, 20, 20), "BMO Field (Toronto)"),
    ("E", "ECU", "CUW", _utc(2026, 6, 21, 0), "Arrowhead Stadium (Kansas City)"),
    ("E", "ECU", "GER", _utc(2026, 6, 25, 20), "MetLife Stadium (New York/New Jersey)"),
    ("E", "CUW", "CIV", _utc(2026, 6, 25, 20), "Lincoln Financial Field (Philadelphia)"),
    ("F", "NED", "JPN", _utc(2026, 6, 14, 20), "AT&T Stadium (Dallas)"),
    ("F", "SWE", "TUN", _utc(2026, 6, 15, 2), "Estadio BBVA (Monterrey)"),
    ("F", "TUN", "JPN", _utc(2026, 6, 20, 17), "Estadio BBVA (Monterrey)"),
    ("F", "NED", "SWE", _utc(2026, 6, 20, 4), "NRG Stadium (Houston)"),
    ("F", "TUN", "NED", _utc(2026, 6, 25, 23), "AT&T Stadium (Dallas)"),
    ("F", "JPN", "SWE", _utc(2026, 6, 25, 23), "Arrowhead Stadium (Kansas City)"),
    ("G", "BEL", "EGY", _utc(2026, 6, 15, 19), "SoFi Stadium (Los Angeles)"),
    ("G", "IRN", "NZL", _utc(2026, 6, 16, 1), "Lumen Field (Seattle)"),
    ("G", "BEL", "IRN", _utc(2026, 6, 21, 19), "SoFi Stadium (Los Angeles)"),
    ("G", "NZL", "EGY", _utc(2026, 6, 22, 1), "BC Place (Vancouver)"),
    ("G", "NZL", "BEL", _utc(2026, 6, 27, 0), "Lumen Field (Seattle)"),
    ("G", "EGY", "IRN", _utc(2026, 6, 27, 0), "BC Place (Vancouver)"),
    ("H", "ESP", "CPV", _utc(2026, 6, 15, 16), "Mercedes-Benz Stadium (Atlanta)"),
    ("H", "KSA", "URU", _utc(2026, 6, 15, 22), "Hard Rock Stadium (Miami)"),
    ("H", "ESP", "KSA", _utc(2026, 6, 21, 16), "Mercedes-Benz Stadium (Atlanta)"),
    ("H", "URU", "CPV", _utc(2026, 6, 21, 22), "Hard Rock Stadium (Miami)"),
    ("H", "URU", "ESP", _utc(2026, 6, 27, 0), "NRG Stadium (Houston)"),
    ("H", "CPV", "KSA", _utc(2026, 6, 27, 0), "Estadio Akron (Guadalajara)"),
    ("I", "FRA", "SEN", _utc(2026, 6, 16, 19), "MetLife Stadium (New York/New Jersey)"),
    ("I", "IRQ", "NOR", _utc(2026, 6, 16, 22), "Gillette Stadium (Boston)"),
    ("I", "FRA", "IRQ", _utc(2026, 6, 22, 21), "Lincoln Financial Field (Philadelphia)"),
    ("I", "NOR", "SEN", _utc(2026, 6, 23, 0), "MetLife Stadium (New York/New Jersey)"),
    ("I", "NOR", "FRA", _utc(2026, 6, 26, 19), "Gillette Stadium (Boston)"),
    ("I", "SEN", "IRQ", _utc(2026, 6, 26, 19), "BMO Field (Toronto)"),
    ("J", "AUT", "JOR", _utc(2026, 6, 17, 4), "Levi's Stadium (San Francisco Bay Area)"),
    ("J", "ARG", "ALG", _utc(2026, 6, 17, 1), "Arrowhead Stadium (Kansas City)"),
    ("J", "ARG", "AUT", _utc(2026, 6, 22, 17), "AT&T Stadium (Dallas)"),
    ("J", "JOR", "ALG", _utc(2026, 6, 23, 3), "Levi's Stadium (San Francisco Bay Area)"),
    ("J", "JOR", "ARG", _utc(2026, 6, 28, 2), "Arrowhead Stadium (Kansas City)"),
    ("J", "ALG", "AUT", _utc(2026, 6, 28, 2), "AT&T Stadium (Dallas)"),
    ("K", "POR", "COD", _utc(2026, 6, 17, 17), "NRG Stadium (Houston)"),
    ("K", "UZB", "COL", _utc(2026, 6, 18, 2), "Estadio Azteca (Mexico City)"),
    ("K", "POR", "UZB", _utc(2026, 6, 23, 17), "NRG Stadium (Houston)"),
    ("K", "COL", "COD", _utc(2026, 6, 24, 2), "Estadio Akron (Guadalajara)"),
    ("K", "COL", "POR", _utc(2026, 6, 27, 23, 30), "Hard Rock Stadium (Miami)"),
    ("K", "COD", "UZB", _utc(2026, 6, 27, 23, 30), "Mercedes-Benz Stadium (Atlanta)"),
    ("L", "ENG", "CRO", _utc(2026, 6, 17, 20), "AT&T Stadium (Dallas)"),
    ("L", "GHA", "PAN", _utc(2026, 6, 17, 23), "BMO Field (Toronto)"),
    ("L", "ENG", "GHA", _utc(2026, 6, 23, 20), "Gillette Stadium (Boston)"),
    ("L", "PAN", "CRO", _utc(2026, 6, 23, 23), "BMO Field (Toronto)"),
    ("L", "PAN", "ENG", _utc(2026, 6, 27, 21), "MetLife Stadium (New York/New Jersey)"),
    ("L", "CRO", "GHA", _utc(2026, 6, 27, 21), "Lincoln Financial Field (Philadelphia)"),
]

KNOCKOUT_ROUNDS = [
    ("Round of 32", 16),
    ("Round of 16", 8),
    ("Quarterfinals", 4),
    ("Semifinals", 2),
    ("Bronze Final", 1),
    ("Final", 1),
]


class FootballAPIService:
    def __init__(self, db: Session):
        self.db = db
        self.api_key = os.getenv("FOOTBALL_API_KEY")
        self.provider_base_url = os.getenv("FOOTBALL_API_BASE_URL")
        self.mode = "provider" if self.api_key and self.provider_base_url else "mock"

    def ensure_mock_seeded(self):
        if self._mock_seed_current():
            return

        self.db.query(Match).delete()
        self.db.query(Team).delete()
        self.db.flush()

        for group_letter, code, name, flag_code in MOCK_TEAMS:
            team = Team(
                api_id=f"mock-{code.lower()}",
                name=name,
                code=code,
                flag_url=f"https://flagcdn.com/w320/{flag_code}.png",
                group_letter=group_letter,
            )
            self.db.add(team)

        self.db.flush()
        teams_by_code = {team.code: team for team in self.db.query(Team).all()}

        for index, (group_letter, home_code, away_code, kickoff_time, venue) in enumerate(
            MOCK_GROUP_FIXTURES,
            start=1,
        ):
            home_team = teams_by_code[home_code]
            away_team = teams_by_code[away_code]
            self.db.add(
                Match(
                    api_id=f"mock-group-{group_letter}-{index:02d}",
                    stage="Group Stage",
                    group_letter=group_letter,
                    home_team_id=home_team.id,
                    away_team_id=away_team.id,
                    status="Not Started",
                    kickoff_time=kickoff_time,
                    venue=venue,
                    round_name=f"Group {group_letter}",
                )
            )

        knockout_start = _utc(2026, 6, 28, 19)
        match_number = len(MOCK_GROUP_FIXTURES) + 1
        for round_name, count in KNOCKOUT_ROUNDS:
            for index in range(count):
                self.db.add(
                    Match(
                        api_id=f"mock-{round_name.lower().replace(' ', '-')}-{index + 1}",
                        stage="Knockout",
                        status="Not Started",
                        kickoff_time=knockout_start + timedelta(hours=match_number * 4),
                        venue="Venue TBD",
                        round_name=round_name,
                    )
                )
                match_number += 1

        self._write_mock_seed_version()
        self.db.commit()

    def get_teams(self):
        self.ensure_mock_seeded()
        return [
            team.to_dict()
            for team in self.db.query(Team).order_by(Team.group_letter.asc(), Team.id.asc()).all()
        ]

    def get_groups(self):
        self.ensure_mock_seeded()
        teams = self.get_teams()
        fixtures = self.get_fixtures(stage="Group Stage")
        groups = []
        for group_letter in GROUP_KEYS:
            groups.append(
                {
                    "letter": group_letter,
                    "teams": [team for team in teams if team["group_letter"] == group_letter],
                    "matches": [
                        match for match in fixtures if match["group_letter"] == group_letter
                    ],
                }
            )
        return {
            "format": {
                "teams": 48,
                "groups": 12,
                "group_stage_matches": 72,
                "total_matches": 104,
                "third_place_qualifiers": 8,
            },
            "groups": groups,
        }

    def get_fixtures(self, stage=None):
        self.ensure_mock_seeded()
        query = self.db.query(Match)
        if stage:
            query = query.filter(Match.stage == stage)
        return [match.to_dict() for match in query.order_by(Match.id.asc()).all()]

    def get_live_matches(self):
        provider_payload = self._cached_provider_payload("live", "/fixtures?live=all")
        if provider_payload:
            return provider_payload

        matches = self.db.query(Match).filter(Match.status.in_(LIVE_STATUSES)).all()
        return {
            "mode": self.mode,
            "cache_label": "Mock Data" if self.mode == "mock" else "Cached Data",
            "auto_refresh_seconds": 45,
            "matches": [match.to_dict() for match in matches],
        }

    def get_standings(self):
        self.ensure_mock_seeded()
        standings = []
        for group_letter in GROUP_KEYS:
            teams = (
                self.db.query(Team)
                .filter(Team.group_letter == group_letter)
                .order_by(Team.id.asc())
                .all()
            )
            matches = (
                self.db.query(Match)
                .filter(Match.group_letter == group_letter)
                .order_by(Match.id.asc())
                .all()
            )
            rows = self._compute_group_table(teams, matches)
            standings.append({"letter": group_letter, "rows": rows})
        return {"groups": standings}

    def _mock_seed_current(self):
        if self.db.query(Team).count() != len(MOCK_TEAMS):
            return False

        expected_codes = {code for _, code, _, _ in MOCK_TEAMS}
        existing_codes = {team.code for team in self.db.query(Team).all()}
        if existing_codes != expected_codes:
            return False

        seed_cache = self.db.get(ApiCache, MOCK_SEED_CACHE_KEY)
        if not seed_cache:
            return False

        try:
            payload = json.loads(seed_cache.payload_json)
        except json.JSONDecodeError:
            return False

        return payload.get("version") == MOCK_DATA_VERSION

    def _write_mock_seed_version(self):
        seed_cache = self.db.get(ApiCache, MOCK_SEED_CACHE_KEY)
        if seed_cache is None:
            seed_cache = ApiCache(
                key=MOCK_SEED_CACHE_KEY,
                payload_json="{}",
                expires_at=_utc(2100, 1, 1, 0),
            )
            self.db.add(seed_cache)

        seed_cache.payload_json = json.dumps(
            {
                "version": MOCK_DATA_VERSION,
                "teams": len(MOCK_TEAMS),
                "group_stage_matches": len(MOCK_GROUP_FIXTURES),
            }
        )
        seed_cache.expires_at = _utc(2100, 1, 1, 0)
        seed_cache.updated_at = datetime.now(timezone.utc)

    def _cached_provider_payload(self, cache_key, endpoint, ttl_seconds=45):
        if self.mode != "provider":
            return None

        now = datetime.now(timezone.utc)
        cached = self.db.get(ApiCache, cache_key)
        if cached and cached.expires_at:
            expires_at = cached.expires_at
            if expires_at.tzinfo is None:
                expires_at = expires_at.replace(tzinfo=timezone.utc)
            if expires_at > now:
                return json.loads(cached.payload_json)

        try:
            response = httpx.get(
                f"{self.provider_base_url.rstrip('/')}{endpoint}",
                headers={"x-apisports-key": self.api_key},
                timeout=12,
            )
            response.raise_for_status()
            payload = response.json()
        except Exception:
            return None

        if cached is None:
            cached = ApiCache(key=cache_key, payload_json="{}", expires_at=now)
            self.db.add(cached)
        cached.payload_json = json.dumps(payload)
        cached.expires_at = now + timedelta(seconds=ttl_seconds)
        cached.updated_at = now
        self.db.commit()
        return payload

    @staticmethod
    def _compute_group_table(teams, matches):
        stats = {
            team.id: {
                "team": team.to_dict(),
                "P": 0,
                "W": 0,
                "D": 0,
                "L": 0,
                "GF": 0,
                "GA": 0,
                "GD": 0,
                "Pts": 0,
            }
            for team in teams
        }

        for match in matches:
            if match.home_score is None or match.away_score is None:
                continue
            home = stats[match.home_team_id]
            away = stats[match.away_team_id]
            home["P"] += 1
            away["P"] += 1
            home["GF"] += match.home_score
            home["GA"] += match.away_score
            away["GF"] += match.away_score
            away["GA"] += match.home_score

            if match.home_score > match.away_score:
                home["W"] += 1
                away["L"] += 1
                home["Pts"] += 3
            elif match.home_score < match.away_score:
                away["W"] += 1
                home["L"] += 1
                away["Pts"] += 3
            else:
                home["D"] += 1
                away["D"] += 1
                home["Pts"] += 1
                away["Pts"] += 1

        for row in stats.values():
            row["GD"] = row["GF"] - row["GA"]

        return sorted(
            stats.values(),
            key=lambda row: (
                -row["Pts"],
                -row["GD"],
                -row["GF"],
                row["team"]["name"],
            ),
        )
