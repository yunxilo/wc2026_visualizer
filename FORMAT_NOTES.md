# FIFA World Cup 2026 Format Notes

## Official Format

Sources checked:
- FIFA: `https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/groups-how-teams-qualify-tie-breakers`
- FIFA: `https://inside.fifa.com/organisation/fifa-council/media-releases/fifa-council-approves-international-match-calendars`

Confirmed FIFA World Cup 2026 format:
- 48 teams.
- 12 groups: Group A through Group L.
- 4 teams per group.
- 6 matches per group.
- 72 group-stage matches total.
- Top 2 teams from each group qualify automatically: 24 teams.
- Best 8 third-place teams also qualify: 8 teams.
- 32 total teams qualify for the knockout stage.
- Knockout stage starts with Round of 32.
- Round of 32 has 16 matches.
- Round of 16 has 8 matches.
- Quarterfinals has 4 matches.
- Semifinals has 2 matches.
- Bronze Final has 1 match between the two semifinal losers.
- Final has 1 match between the two semifinal winners.
- Total tournament matches: 104.

## Knockout Structure

The FIFA World Cup knockout stage is single elimination after the group stage:

Group Stage -> Round of 32 -> Round of 16 -> Quarterfinals -> Semifinals -> Final

The Bronze Final is a separate third-place match between the two teams that lose in the semifinals.

## Why Upper/Lower Bracket Is Wrong

There is no upper bracket, lower bracket, loser bracket, or double-elimination path in the FIFA World Cup. A team that loses in the Round of 32, Round of 16, Quarterfinals, or Final is eliminated. Only semifinal losers continue to the Bronze Final.

## App Implementation Notes

- Keep real match results, user predictions, fan votes, and AI predictions separate.
- Group standings sort by points, goal difference, goals scored, then team name as a deterministic fallback.
- Group matches can end in a draw.
- Knockout matches cannot advance from a draw unless a penalty winner is selected.
- Build 32 knockout seeds from:
  - 12 group winners.
  - 12 group runners-up.
  - 8 best third-place teams.
- Generate one single-elimination bracket.
- Generate a Bronze Final from semifinal losers only.
- Do not use any 8-group, 32-team, upper bracket, lower bracket, or double-elimination logic.
