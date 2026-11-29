# Agenttien story-videot

Erillinen haara, ei julkaista sivustolle (Pages julkaisee vain mainin).

- `agents.json`: käsikirjoitukset (esittely + 3 työvaihetta)
- `video.html`: 1080x1920 animaatio, `render(t)`
- `scripts/render-video.cjs [id]`: Playwright-kehykset -> ffmpeg -> `out/agentti-<id>-story.mp4` (15 s, 30 fps, ei ääntä)
- Valmiit videot tallennetaan vain Driven Metamainonta-kansioon.
