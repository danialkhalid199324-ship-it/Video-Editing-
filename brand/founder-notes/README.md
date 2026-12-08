Founder Notes is a series of short vertical videos in which a training-business founder shares one practical fix per episode, for owners in Australian education, NDIS and small business. It is personal education, not advertising. Every video is built from these rules; anything the founder says in a request overrides them.

## Content fundamentals

**Voice.** First person and plain, like explaining something to one owner across a desk: "My team kept asking me the same question." Australian English (organise, colour). Short sentences, with one idea per screen.

**Shape of an episode (about 25 s).**
1. **Hook (0–3 s):** one sourced fact about the reader's world, readable from frame 0, with the source line under it. Example: "Australian small businesses are running on owner time." / "Source: COSBOA & Square small-business report".
2. **The problem as it happened (3–9 s):** what was actually landing on the founder ("My team kept asking me the same question:").
3. **The fix, in the founder's own rule (9–15 s):** concrete numbers ("Up to 7 days: the trainer approves." / "Longer than that: it comes to me.").
4. **The result (15–17 s):** one line ("Now I only see the hard ones.").
5. **Do this week (17–23 s):** one small action, shown being done (written on paper).
6. **End card (23.4–25 s):** the takeaway in two short lines, plus `FOUNDER NOTES · #N`.

**Always**
- Every spoken or implied word is on screen, word for word and complete. Captions are white; only the takeaway words are `orange`.
- Back every claim with a named source on screen. Use the founder's own numbers, never invented ones.
- One action the viewer can take this week.

**Never**
- Company names, logos, product names or a sales call to action. The series carries no company branding.
- AI faces or voices. Never clone the founder's face or voice. With no footage, the episode is text-led.
- Stock hustle montages, flashes, shakes, glitches, whooshes, or a loud music drop.
- Emoji, hashtags or exclamation marks on screen.

**Post copy:** the hook fact with its source in brackets, the story in three or four short lines, then the action. Hashtags go at the end and always include `#FounderNotes`. A pinned comment may ask one question back.

## Visual foundations

**Frame.** The frame is 1080 × 1920 (`frame-width`, `frame-height`), 30 fps, H.264. Text stays between the `safe-side` margins (864px wide), and nothing sits below `caption-low` + 2 lines, which keeps it clear of the platform caption bar and buttons.

**Colour.** `night` is the ground of every scene. A slow side light (`violet-glow` at 38%, drifting a few percent left to right over the scene) and a faint orange glow in the lower right corner stop the frame from looking still. `white` carries all text.
- `lilac` marks one key phrase in a hook.
- `orange` is the takeaway colour, used for at most two words per screen and the end-card bar.
- The handwritten scene switches to `paper` on `desk`, with `pen-ink` writing and `violet` sub-notes.
- No gradients other than the side light and the paper's own warm fall-off. No other hues.

**Type.**
- `display` (Montserrat Black) is for the hook headline and the end-card title only.
- `text` (Inter Bold) is for statements, captions, cards and labels, in sentence case. `series-label` is the one exception: capitals with wide tracking.
- `hand` (Caveat) appears only on paper, as if the founder wrote it.
- Sizes are in video pixels. Use `statement` (76px) when a line is alone under an icon and `caption` (66px) over a busier picture. Balance the lines (`text-wrap: balance`), and no line goes under 34px.

**Layout.**
- Statement scene: a 320px line icon at `icon-top`, with the statement at `statement-top`.
- Picture scene (cards, paper): the picture holds the upper two thirds, with the caption at `caption-low`.
- Everything is centred on the vertical axis.

**Motion.**
- Words enter one by one: each fades in and rises `word-rise` over `word-in`, `word-step` apart.
- Line icons draw themselves stroke by stroke; the `orange` stroke draws last.
- Cards drop in from above with a small overshoot, `card-step` apart, pushing earlier cards down.
- Scenes are hard cuts, `scene-min`–`scene-max` long. The end card runs `end-card`.
- The first frame is never blank: the hook headline is already on screen.

**Sound.**
- A quiet CC0 piano bed under everything, faded in over 0.8 s and out over 1.6 s.
- At most one soft real recording tied to the picture (pen strokes while writing).
- Master to −16 LUFS, true peak under −1 dBTP. No whooshes, risers or hits.

**Shadows and radii.** Cards: `radius-card` with `shadow-card`. Paper: `radius-paper` with `shadow-paper`. Captions carry `shadow-text`.

## Iconography

- Line icons drawn in SVG, built for the subject of each scene (clock, graduation cap, pencil, calendar with a tick).
- Drawn at 320 × 320 in a 6px round-capped stroke of `lilac-pale`, with one stroke in `orange` for the point of the scene.
- No icon fonts, no emoji and no app or company logos.
- **There is no logo.** The series is named in type on the end card (`series-label`).

## Examples

The **Examples** asset group holds Founder Notes #1 (v4) and five stills from it: hook, notifications, rule, page and end card. Match new episodes to them.
