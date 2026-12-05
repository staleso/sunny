# Elbilvalg.no – instruksjoner for Claude

## Redaksjonelt innhold
- **Bruk alltid `REDAKSJONELL-SJEKKLISTE.md`** når du skriver, retter, vurderer eller publiserer artikler – også når du gjør det manuelt i en samtale. Gå gjennom hvert punkt før en sak publiseres, og si fra hvilke punkter som eventuelt ikke er oppfylt.
- Feil i publiserte saker rettes med synlig rettelsesmerknad (se punkt 8 i sjekklisten).
- AI-skriveren (`scripts/generate-news.mjs`) leser sjekklisten direkte. Endrer du sjekklisten, endres reglene for automatiske saker også.

## Bygging
- `node scripts/build-news.mjs` bygger forsider, artikkellister, bilsider (`/elbil/`, `/elbiler/`) og sitemap. Kjør den etter endringer i `data/articles.json`, `app.js` (bildata) eller malene.
- Bildata ligger i `CARS` i `app.js` og `app-en.js` (må holdes like). Priser brukes bare til prisklasser – vis aldri eksakte priser.
