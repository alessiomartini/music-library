# CLAUDE.md

Static React/TypeScript song library on GitHub Pages. Today it is based on chords and lyrics; it is moving to a
normalized symbolic score.

## Sources of truth
- Current behaviour: the code and `README.md`.
- Long-term design: `docs/DESIGN.md`. Its planned features do not exist yet.

## How to work
- Do only the chunk Alessio asked for, then stop. Do not start later roadmap phases.
- Migration order: foundation → one song → three songs → all songs → offline audio transcription.
- Do not settle an **OPEN QUESTION** of `docs/DESIGN.md` on your own: ask.
- If you find another problem, fix it only if the chunk needs it; otherwise report it.
- If the chunk replaces the old data model, do not keep the old one for compatibility.
- No unnecessary rewrites and no special cases for single songs.
- At the end report: files changed, what works, results of tests/build/lint/validate, known issues, open questions.

## Architecture (decided)
- The site stays static. Transcription, source separation and ML stay outside the browser.
- Published scores are normalized JSON; at runtime they use the TypeScript `Score` model.
- Audio recordings are the main source of new scores. MusicXML is optional and offline.
- Harmony is a separate timed layer, never a `ScorePart`. Parts and harmony share one timeline.
- Voice, bass and instruments are explicit parts.
- Lyrics are attached to vocal notes (syllables, melisma, several lines, several elements, elision).
- Reuse the existing music-theory code.

## Music data
- Musical correctness counts as much as code: check pitches, timing, measures, lyrics, harmony, parts and transposition.
- Do not change other songs, and do not convert all songs unless Alessio asks.
- Media: one `original` and zero or more `covers`. Each item is one recording with one URL.
- Never store iframe HTML. If a player cannot be embedded, show a normal link. Spotify is not embedded.
- Do not commit ML models, audio or MusicXML working files unless Alessio asks.

## Checks
- Run `npm run build`, `npm run lint`, `npm run validate` and the relevant tests.
- For UI changes look at the page with `npm run dev`.
- Fix failures caused by the chunk; report older ones separately. Never say "done" if a check fails.
