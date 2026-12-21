# ANHP Firefox-integratiepatch

Deze repository bevat bewust geen volledige kopie van ANHP. De bestanden in
`ANHP-FIREFOX-PATCH-FILES.txt` zijn uitsluitend de bestanden die voor deze
uitbreiding nieuw of aangepast zijn.

De workflow `.github/workflows/anhp-firefox-integration.yml` haalt de actuele
productie-ANHP op als basis, legt alleen deze patchbestanden daaroverheen en
draait vervolgens de volledige bestaande testset. De workflow schrijft nooit
naar de productie-repository.

## Gedrag

- Alleen `cloudflare-uitdaging` activeert automatisch de Firefox-fallback.
- Een gewone Cloudflare-regel, WAF, 429 of 5xx wordt niet als JavaScriptuitdaging behandeld.
- Firefox geeft gerenderde HTML terug aan de bestaande ontdekking en bronpoort.
- De succesvolle route wordt opgeslagen als `ophaalroute: "firefox"`.
- Extra artikelhosts onder hetzelfde domein worden opgeslagen in `ophaalrouteDomeinen`.
- De browserinstelling `browser.meerLadenMax` begrenst dynamisch laden.
- Bij volgende runs wordt de opgeslagen Firefox-route opnieuw gebruikt.
- De browser wordt na een korte inactiviteit afgesloten.

## Testen

Open Actions → **Test ANHP Firefox-integratie** → Run workflow.
Zet `live_smoke` alleen aan wanneer ook de echte Progressief Nederland-pagina getest moet worden.
