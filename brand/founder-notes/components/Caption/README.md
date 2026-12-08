# Caption

A line of the script set in `caption` (or `statement` when it stands alone under an icon), entering word by word. The consumer provides the exact words, the time of each word, and which words (at most two) are the takeaway.

- White with `shadow-text`. Only the takeaway words are `orange`, the same two words every time they appear in an episode (for #1: *rule*, *exception*).
- Each word fades in and rises `word-rise` over `word-in`, starting `word-step` after the previous one. Keep punctuation on its word.
- The full sentence stays on screen until the cut; never drop words to shorten a line.
- Keep it inside the `safe-side` margins, and no more than three lines.
