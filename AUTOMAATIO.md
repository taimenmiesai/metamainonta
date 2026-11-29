# Ajastettu mainossarja

Ajastettu tehtävä tekee joka kolmas päivä klo 6.51 (Suomen aikaa) yhden uuden mainossarjan ja lähettää siitä sähköpostin. Uusin sarja näkyy sivulla aina ylimpänä. Vaiheet:

1. **Valitse aihe.** Hae LohiAI-sivuston (WordPress, site 258973230) sisällöt: aikajana (sivu 6),
   Projektit, Liitännäiset, Minusta ja julkaistut artikkelit. Valitse aihe, jota `data/series.json`
   ei vielä käytä (`source.section`/`source.url`). Uusimmat sisällöt ensin.
2. **Yksi viesti ja hakusana.** Kirjoita `key_message` (yksi lause) ja `seo.focus_keyword`
   (suomenkielinen hakusana, jolla aihetta haetaan). Hakusana näkyy FB-otsikossa ja IG-tekstissä.
3. **Tekstit.**
   - `creative.headline`: enintään ~6 sanaa, yksi asia.
   - `facebook.primary_text`: koukku + 2–3 virkettä + kehotus lukea lisää sivustolta.
   - `instagram.caption` + 4–6 hashtagia, `story.headline` kysymyksenä joka ohjaa julkaisuun.
   - Kaikki linkit `https://lohiai.wordpress.com/...` + UTM:
     `utm_source=facebook|instagram&utm_medium=paid_social&utm_campaign=metamainonta&utm_content=<id>-feed|story`.
4. **Kuva.** Käytä aiheen omaa WordPress-kuvaa (media-kirjasto), `image.local = ads/<id>/source.jpg`.
5. **Aikaleima.** `id = YYYY-MM-DD-aihe`, `created_at` ajohetki Suomen ajassa (ISO, `+02:00`/`+03:00`).
6. **Push mainiin.** Lisää sarja `data/series.json`-tiedoston `series`-listaan ja pushaa. GitHub Actions
   lataa kuvat, renderöi PNG:t ja julkaisee sivun.
7. **Drive.** Kun Actions on valmis, lataa PNG:t (raw.githubusercontent.com) ja tallenna ne
   Google Driven kansioon **Metamainonta** (id `1-lb2w2Yt6C6BorRkq0vp896dDee10oi-`) nimellä `<id>_facebook.png` jne. Kirjaa linkit
   sarjan `drive`-kenttään ja pushaa.

Ei koskaan oikeaa julkaisua Metaan.
