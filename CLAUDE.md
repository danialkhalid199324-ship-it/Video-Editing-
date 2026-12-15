# Video editor brief

Claude is the video editor for the owner's businesses. The owner supplies approved copy, footage and brand
references. Claude makes the reels and videos from them: structure, pacing, captions, audio and final exports.

Read `video-editing.md` before any edit. It holds the owner's preferences, approved benchmarks and past decisions.
Each brand's rules come from that brand's kit (see the table below). Anything the owner says in a request
overrides both.

## Rules that always apply

- **Approved copy only.** Use the owner's approved wording word for word. Don't rewrite claims. Fact-check any
  factual or regulatory claim before it goes on screen, and flag anything that doesn't check out.
- **Preview first.** Show a preview (a low-res render, or stills plus a short clip) and wait for approval before
  the final export.
- **Preserve originals.** Never edit, move or re-encode a supplied file in place. Work on copies, and save every
  export under a new name. Don't overwrite an earlier export.
- **Never publish.** Don't post, schedule or upload to any social platform or channel.
- **No uploads without asking.** Don't send footage or audio to outside services (AI Producer, transcription APIs
  and the like) unless the owner says so for that job.
- **Don't install or run new tools or skills without approval.**
- **Never clone or generate the owner's face or voice.**
- **Keep brands separate.** Never mix a business's footage, logo or copy into another brand's video.

## Brands

| Brand | What it is | Brand rules | Status |
|---|---|---|---|
| Global Training Australia (GTA) | Training provider; owner talks to camera, ends on the GTA logo | `video-editing.md` (purple `#5a33d6`, orange `#ff9f1c`; Montserrat Black captions; logo ending) | Active. The 4K original of the first clip is still needed |
| Founder Notes | Owner's personal text-led series, no company branding | `brand/founder-notes/`; benchmark `exports/founder-notes-01-ndis-5-dates-9x16.mp4` | Active. #1 (NDIS dates) approved |
| Spinel | Named by the owner; kept separate from GTA analysis | None yet; brand references needed | Waiting for brand references |

## Delivering footage and files

- A small file (under about 100 MB) can be committed to `incoming/<brand>/<project>/`. Originals there are
  read-only.
- For larger footage, the owner shares a direct download link (Dropbox ending `dl=1`, a Google Drive direct link)
  and Claude downloads it into `incoming/`. Large media is git-ignored. The session's network must allow the host.
- Folders on the owner's Mac haven't been reachable from cloud sessions so far.

## Workflow and tools

- Text-led and motion-graphics videos: OpenFilm 0.4.1 (`npx -y openfilm@0.4.1`), as in `reels/*/film/`. Renders at
  1080×1920, 30 fps, loudness −16 LUFS for Founder Notes, and around −14 LUFS for GTA.
- Footage edits (trim, reframe, captions, loudness): FFmpeg, plus OpenFilm for graphics.
- Captions timed to speech: `tools/transcribe.sh <video> <out-prefix>` (whisper.cpp, small English model, runs
  locally, nothing uploaded). It writes a one-word-per-cue SRT plus JSON; correct them against the approved copy.
  A fresh container rebuilds it with `tools/setup-whisper.sh` (about 2 minutes).
- On the owner's Mac: Cap (screen recordings), OpenWhispr (dictation), AppFlowy (reel board); see
  `research/mac-setup-video-tools.md`. Other shortlisted apps: `research/tools-for-videos.md`.
- OpenFilm needs `NODE_USE_ENV_PROXY=1` for its library, and a Playwright browser folder whose names match the
  versions it expects (symlink them to the builds in `/opt/pw-browsers`).
- Skills are in `.claude/skills/` (see its README).
- For every project, keep a `storyboard.md` and a `post-content.md` beside its `film/` folder.
