# Tools to help make the videos

The owner's shortlist (from a reel of free alternatives to paid apps), mapped to where each helps in the video
workflow. Local speech-to-text is installed in the session; Cap, OpenWhispr and AppFlowy are approved for the Mac
(`research/mac-setup-video-tools.md`). The rest wait for a specific job. This cloud session has no screen,
microphone or GPU, and its apps can't be reached from outside, so desktop and server apps run on the owner's Mac or
a server.

| Stage | Tool | How it helps the videos | Where it runs | Decision |
|---|---|---|---|---|
| Plan | AppFlowy (github.com/AppFlowy-IO/AppFlowy) | Content board: ideas, approved copy, status per reel, per brand | Mac (desktop app) | Use: one board for all brands |
| Plan | OpenProject (github.com/opf/openproject) | Same job as AppFlowy, heavier (server) | Server | Skip: AppFlowy covers it |
| Plan | Chatwoot (github.com/chatwoot/chatwoot) | Customer questions become reel topics | Server | Later: only if you want a shared inbox anyway |
| Plan | OpenSEO (github.com/every-app/open-seo) | Keywords for titles and captions | Server or Mac; data costs extra | Later: once reels are regular |
| Script | OpenWhispr (github.com/OpenWhispr/openwhispr) | Dictate scripts and approved copy instead of typing | Mac (desktop, local Whisper) | Use |
| Record | Cap (github.com/CapSoftware/Cap) | Screen recordings (portals, forms, websites) as footage | Mac (desktop) | Use |
| Record | Cal.diy (github.com/calcom/cal.diy) | Booking filming or interview slots | Server | Skip for video work |
| Edit | Open Higgsfield (github.com/wide-trace/open-higgsfield) | AI images/clips for B-roll | Needs AI-provider keys (paid) | Hold: approved styles avoid stock/AI B-roll; use only per job with approval |
| Edit | VoiceStudio (github.com/debpalash/VoiceStudio) | Voiceover / dubbing | Needs a GPU | Hold: never clone or generate the owner's voice; only a non-owner narrator, with approval |
| Edit (in session) | Local speech-to-text (whisper.cpp or WhisperX, not on the list) | Captions timed word by word to the owner's speech, without uploading audio | This session | **Installed**: `tools/transcribe.sh` |
