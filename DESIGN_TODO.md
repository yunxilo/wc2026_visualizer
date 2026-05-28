# Design TODO

## 1. Already Implemented From SVG

- Homepage hero
- Lower homepage dashboard preview
- Group card

## 2. High Priority Figma Frames To Design Next

- Desktop / Bracket Page
- Mobile / Bracket Page
- Desktop / Live Tracker
- Mobile / Live Tracker
- Desktop / Nation Page
- Mobile / Nation Page
- Mobile / Home Page

## 3. Medium Priority Figma Frames

- Desktop / My Prediction Dashboard
- Mobile / My Prediction Dashboard
- Desktop / Third-Place Race
- Mobile / Third-Place Race
- Desktop / Fixtures List
- Mobile / Fixtures List
- Mobile / Group Card

## 4. Low Priority Figma Frames

- Footer
- Loading state
- Empty state
- API error state
- Save confirmation toast
- Settings/import modal

## 5. Page Component Checklist

### Desktop / Bracket Page

Needs:
- Page header
- Round navigation or labels
- Round of 32 bracket layout
- Round of 16 column
- Quarterfinals column
- Semifinals column
- Bronze Final match
- Final match
- Bracket match card
- Winner state
- Penalty state
- Drag-and-drop slot state
- Predicted champion card

Recommended H1:
`Build Your World Cup 2026 Knockout Bracket`

SEO title:
`World Cup 2026 Bracket Predictor | WC26 Tracker`

Meta description:
`Create and edit your FIFA World Cup 2026 knockout bracket from the Round of 32 to the Final, including penalties, winners, and champion prediction.`

### Mobile / Bracket Page

Needs:
- Mobile page header
- Stacked round sections
- Collapsible or scrollable round cards
- Mobile bracket match card
- Winner highlight
- Penalty winner selector
- Champion summary

Recommended H1:
`World Cup 2026 Bracket`

SEO title:
`Mobile World Cup 2026 Bracket Predictor | WC26 Tracker`

Meta description:
`Predict every FIFA World Cup 2026 knockout match on mobile with a stacked bracket layout and automatic winner advancement.`

### Desktop / Live Tracker

Needs:
- Page header
- Live status summary
- Match filters
- Live match card
- Upcoming match card
- Finished match card
- Match status badges
- Refresh indicator
- API mode badge
- Fixture grid

Recommended H1:
`Track FIFA World Cup 2026 Live Matches`

SEO title:
`World Cup 2026 Live Tracker | Fixtures, Scores & Standings`

Meta description:
`Follow FIFA World Cup 2026 fixtures, live match status, scores, standings, and upcoming games in one premium live tracker.`

### Mobile / Live Tracker

Needs:
- Mobile page header
- Status tabs
- Stacked live match cards
- Compact score display
- Pull-to-refresh visual state
- API/mock mode badge

Recommended H1:
`World Cup 2026 Live Scores`

SEO title:
`World Cup 2026 Live Scores Mobile | WC26 Tracker`

Meta description:
`Check FIFA World Cup 2026 live scores, match status, and fixtures from a mobile-friendly tracker.`

### Desktop / Nation Page

Needs:
- Nation hero card
- Flag and team code
- Group assignment
- Fixture list
- Group table position
- Qualification status
- Knockout path preview
- Prediction controls
- Real results comparison

Recommended H1:
`Follow [Nation] at the World Cup 2026`

SEO title:
`[Nation] World Cup 2026 Fixtures, Group & Predictions | WC26 Tracker`

Meta description:
`View [Nation]'s FIFA World Cup 2026 group, fixtures, standings, live results, and predicted knockout path.`

### Mobile / Nation Page

Needs:
- Mobile nation header
- Flag and team name
- Compact status cards
- Fixture cards
- Group standing preview
- Prediction result summary

Recommended H1:
`[Nation] World Cup 2026`

SEO title:
`[Nation] World Cup 2026 Mobile Tracker | WC26 Tracker`

Meta description:
`Track [Nation]'s FIFA World Cup 2026 fixtures, standings, scores, and prediction path on mobile.`

### Mobile / Home Page

Needs:
- Mobile navbar or menu
- Hero headline
- Stats pill
- Primary CTA
- Secondary CTA
- Countdown card
- Feature cards
- Dashboard preview stack
- Search nation bar

Recommended H1:
`Track Your Nation's Road to the World Cup Final`

SEO title:
`World Cup 2026 Predictor & Live Tracker | WC26 Tracker`

Meta description:
`Follow FIFA World Cup 2026 fixtures, groups, standings, live results, knockout paths, and create your own prediction from group stage to final.`

### Desktop / My Prediction Dashboard

Needs:
- Prediction summary header
- Save prediction card
- Export JSON card
- Import JSON card
- Reset prediction control
- Predicted champion card
- Predicted final card
- Semifinalists card
- Model insights card
- Saved state/toast area

Recommended H1:
`Manage Your World Cup 2026 Prediction`

SEO title:
`World Cup 2026 Prediction Dashboard | WC26 Tracker`

Meta description:
`Save, export, reset, and review your FIFA World Cup 2026 prediction, including champion, final, semifinalists, and bracket insights.`

### Mobile / My Prediction Dashboard

Needs:
- Mobile dashboard header
- Stacked action buttons
- Champion card
- Final card
- Semifinalists card
- Export/import controls
- Save confirmation state

Recommended H1:
`My World Cup 2026 Prediction`

SEO title:
`My World Cup 2026 Prediction Dashboard | WC26 Tracker`

Meta description:
`Manage your FIFA World Cup 2026 prediction on mobile with save, export, reset, champion, final, and semifinalist summaries.`

### Desktop / Third-Place Race

Needs:
- Page header
- Qualification explanation
- Ranking table
- Top 8 highlight
- Cut line indicator
- Group badge
- Pts, GD, GF columns
- Tie-breaker visual notes

Recommended H1:
`Best Third-Place Teams Race`

SEO title:
`World Cup 2026 Best Third-Place Ranking | WC26 Tracker`

Meta description:
`Track the FIFA World Cup 2026 best third-place teams race and see which eight teams qualify for the Round of 32.`

### Mobile / Third-Place Race

Needs:
- Mobile page header
- Stacked ranking cards
- Top 8 qualified state
- Cut line card
- Compact stats

Recommended H1:
`Third-Place Race`

SEO title:
`World Cup 2026 Third-Place Race Mobile | WC26 Tracker`

Meta description:
`See the FIFA World Cup 2026 best third-place ranking on mobile, including the top eight qualifiers and cut line.`

### Desktop / Fixtures List

Needs:
- Page header
- Search/filter controls
- Date filter
- Group/stage filter
- Fixture card
- Match status badge
- Venue/kickoff metadata
- Empty state

Recommended H1:
`World Cup 2026 Fixtures`

SEO title:
`World Cup 2026 Fixtures, Schedule & Match Times | WC26 Tracker`

Meta description:
`Browse FIFA World Cup 2026 fixtures by group, stage, date, venue, and match status.`

### Mobile / Fixtures List

Needs:
- Mobile fixture header
- Filter chips
- Stacked fixture cards
- Date separators
- Compact venue/time metadata

Recommended H1:
`World Cup 2026 Fixtures`

SEO title:
`World Cup 2026 Fixtures Mobile | WC26 Tracker`

Meta description:
`Browse FIFA World Cup 2026 fixtures and match times on mobile with compact match cards and filters.`

### Mobile / Group Card

Needs:
- Compact group header
- Team rows
- Pts/GD summary
- Expandable full stats
- Fixture score inputs
- Drag or manual reorder state
- Top 2 highlight
- Third-place highlight

Recommended H1:
`Group [Letter]`

SEO title:
`World Cup 2026 Group [Letter] Standings | WC26 Tracker`

Meta description:
`View and predict FIFA World Cup 2026 Group [Letter] standings, scores, fixtures, and qualification positions.`

### Footer

Needs:
- Brand mark
- Navigation links
- Data/API note
- Disclaimer
- Social/share links if needed

Recommended H1:
Not applicable.

SEO title:
Not applicable.

Meta description:
Not applicable.

### Loading State

Needs:
- Skeleton cards
- Loading text
- Optional animated shimmer
- Different variants for group cards, match cards, and bracket cards

Recommended H1:
Not applicable.

SEO title:
Not applicable.

Meta description:
Not applicable.

### Empty State

Needs:
- Empty title
- Short explanation
- Primary action
- Optional illustration/icon

Recommended H1:
Not applicable.

SEO title:
Not applicable.

Meta description:
Not applicable.

### API Error State

Needs:
- Error title
- User-friendly message
- Retry button
- Mock data fallback note
- Status detail area

Recommended H1:
Not applicable.

SEO title:
Not applicable.

Meta description:
Not applicable.

### Save Confirmation Toast

Needs:
- Success state
- Error state
- Local save vs backend save message
- Dismiss control

Recommended H1:
Not applicable.

SEO title:
Not applicable.

Meta description:
Not applicable.

### Settings / Import Modal

Needs:
- Modal shell
- Import JSON upload area
- Validation state
- Confirm/cancel actions
- Reset warning state

Recommended H1:
Not applicable.

SEO title:
Not applicable.

Meta description:
Not applicable.

## 6. Implementation Note

When I upload the next SVG/Figma export, copy the design exactly. Do not redesign it. Use it as the source of truth.
