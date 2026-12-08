# EndCard

The last `end-card` seconds: the episode's takeaway in two short parallel lines, an orange bar and the series label. The consumer provides the two lines, their takeaway words and the episode number.

- The title is `end-title`, `white`, with the same takeaway words in `orange` as in the captions. Two lines with no wrapping; shorten the words rather than the size if a line is too wide for 960px.
- Words arrive by 0.7 s, the 300 × 7px `orange` bar (`radius-bar`) grows from the left at 0.75 s, and the series label in `series-label`, `lilac`, fades in at 0.95 s.
- No logo, handle, URL or call to action. This is the one place the series is named.
