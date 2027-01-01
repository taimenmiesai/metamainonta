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
   - `instagram.caption` + 4–6 hashtagia, `story.headline` kysymyksenä joka ohjaa julkaisuun,
     `story.teaser` (esim. "Uusi julkaisu") ja `story.cta_hint` (Metan CTA-painikkeen teksti, esim. "Lue lisää").
   - Kaikki linkit `https://lohiai.wordpress.com/...` + UTM:
     `utm_source=facebook|instagram&utm_medium=paid_social&utm_campaign=metamainonta&utm_content=<id>-feed|story`.
4. **Kuva.** Käytä aiheen omaa WordPress-kuvaa (media-kirjasto), `image.local = ads/<id>/source.jpg`.
   Jos pääkohde jää FB-kuvassa tumman reunan alle, siirrä kuvaa kentällä `image.fb_position` (esim. `"12% 50%"`; pienempi x siirtää kuvaa oikealle).
5. **Aikaleima.** `id = YYYY-MM-DD-aihe`, `created_at` ajohetki Suomen ajassa (ISO, `+02:00`/`+03:00`).
6. **Push mainiin.** Lisää sarja `data/series.json`-tiedoston `series`-listaan ja pushaa. GitHub Actions
   lataa kuvat, renderöi PNG:t ja julkaisee sivun.
7. **Drive.** Kun Actions on valmis, lataa PNG:t (raw.githubusercontent.com) ja tallenna ne
   Google Driven kansioon **Metamainonta** (id `1-lb2w2Yt6C6BorRkq0vp896dDee10oi-`) nimellä `<id>_facebook.png` jne. Kirjaa linkit
   sarjan `drive`-kenttään ja pushaa. Drive-linkit ovat vain sisäiseen käyttöön (sähköposti): **älä näytä Drive-linkkejä tai -kansiota sivustolla.**

## Pakolliset vaatimukset jokaiselle sarjalle

Tarkista jokainen kohta ennen pushia ja kirjaa tulos sarjan `compliance`-listaan (`area`, `check`, `ok`, `note`).
Jos jokin kohta ei täyty, korjaa teksti; älä julkaise sarjaa, jossa on `ok: false`.

### Markkinoinnin lainsäädäntö (kuluttajansuojalaki 2 luku, EU:n UCP-direktiivi)
- Mainos on tunnistettavissa mainokseksi ja mainostaja (LohiAI) näkyy.
- Ei harhaanjohtavia tai liioiteltuja väitteitä: jokainen väite löytyy lähdesisällöstä. Ei "paras", "ainoa", "takuulla" ilman näyttöä.
- Hinnat ja alennukset vain, jos lähde sisältää ne; alennuksen vertailuhinta on 30 päivän alin hinta (KSL 2:8 a).
- Ei alaikäisiin kohdistettua markkinointia, ei kiellettyjä tuoteryhmiä (alkoholi, tupakka, uhkapeli, lääkkeet).
- Tekoälyllä tehty kuva kerrotaan (`ai_generated_image: true`).
- Kolmansien osapuolten tavaramerkkejä käytetään vain kuvailevasti (esim. Claude, WordPress), ei kumppanuutta vihjaten.

### Metan mainontakäytännöt
- Ei tekstiä, joka väittää tai vihjaa lukijan henkilökohtaisista ominaisuuksista ("Oletko…", "Sinä joka…").
- Ei toimimattomia painikkeita, soittimia tai valintaruutuja kuvassa; ohjaus tapahtuu Metan omalla CTA-painikkeella.
- Ei sensaatiohakuisuutta, shokeeraavaa sisältöä tai ennen–jälkeen-väitteitä.
- Kuvassa vähän tekstiä (otsikko + yksi lause), hyvä kontrasti, ei kirjoitusvirheitä.
- Kohdesivu toimii ja vastaa mainoksen lupausta; erityiskategoriat (`special_ad_categories`) tyhjät.
- FB-otsikko enintään ~40 merkkiä, ensisijainen teksti: tärkein asia ensimmäisessä 125 merkissä.

### Hakukone- ja tekoälyoptimointi
- `seo.focus_keyword` ensimmäisessä virkkeessä (FB ja IG) ja FB-otsikossa, luonnollisessa muodossa.
- `seo.ai_summary`: yksi faktavirke (kuka, mitä, milloin, missä), jonka tekoälyhaku voi lainata sellaisenaan.
- Nimeä asiat selvästi (LohiAI, Claude, WordPress), käytä suomen kielen hakumuotoja, ei avainsanatäyttöä.
- Kuvalla on kuvaava alt-teksti; hashtagit 4–6, aiheeseen liittyviä.

Ei koskaan oikeaa julkaisua Metaan.
