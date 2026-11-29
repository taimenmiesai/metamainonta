# Metamainonta

Simulaatio siitä, miten LohiAI:n mainoskoneisto toimisi Metassa. Jokainen **mainossarja** tehdään
[lohiai.wordpress.com](https://lohiai.wordpress.com/)-sivuston sisällöstä ja kuvista, ja siinä on:

- **Facebook-postaus** (syöte, 1200×628)
- **Instagram-julkaisu** (syöte, 1080×1350)
- **Instagram-story** (1080×1920), joka ohjaa julkaisuun

Kaikkien tavoite on liikenne sivustolle (`OUTCOME_TRAFFIC`, UTM-seuranta). Mitään ei julkaista Metaan:
sivu näyttää, mitä Meta Marketing API:in lähetettäisiin.

## Rakenne

| Polku | Mitä |
|---|---|
| `index.html` | Simulaatiosivu (GitHub Pages) |
| `data/series.json` | Kaikki mainossarjat, uusin aikaleiman mukaan ylimpänä |
| `assets/creative.css`, `assets/creative.js` | Mainoskuvien visuaalinen tyyli ja asettelu |
| `render.html`, `scripts/render.cjs` | Renderöi mainoskuvat PNG:ksi Playwrightilla |
| `ads/<sarja-id>/` | Lähdekuva ja renderöidyt mainoskuvat |
| `.github/workflows/render.yml` | Joka pushilla: lataa WP-kuvat, renderöi ja tallentaa ne; GitHub Pages julkaisee main-haaran |
| `AUTOMAATIO.md` | Päivittäisen mainossarjan ohje |

## Visuaalinen tyyli

- Värit Taimenmies/LohiAI-ilmeestä: oranssi `#F57C00`, tumma `#21231E`, kerma `#FFF6EB`.
- Yksi viesti per mainos: lyhyt otsikko (enintään ~6 sanaa), yksi tukilause, ei muuta tekstiä.
- Kuva rajataan niin vähän kuin mahdollista: syötteessä kuva koko leveydeltä, storyssa kehystettynä.
- Storyssa ylä- (250 px) ja alaosa (340 px) pidetään vapaana Instagramin käyttöliittymälle.

## Paikallinen ajo

```bash
npm install && npx playwright install chromium
node scripts/render.cjs          # vain puuttuvat kuvat
node scripts/render.cjs --force  # kaikki uudelleen
python3 -m http.server           # http://localhost:8000
```
