# NotificationStack

Shows a problem that repeats: three identical generic cards drop in one after another and push the earlier ones down. The consumer provides the card title, the second line, a 50px glyph, and the caption.

- Cards are `card` with `radius-card` and `shadow-card`, 860px wide at `card-side`. The glyph sits on a `violet` tile (`radius-glyph`). The title is `card-title` in white; the second line is `card-body` in `white-muted`.
- The first card arrives at frame 0 and the next ones every `card-step`, each with a small overshoot. Each earlier card moves down 196px, shrinks 3% and dims 18%.
- Keep them generic: no app names, app icons, real names or brand colours other than these.
- The caption sits at `caption-low`.
