# Sagostugan

Kotten berättar en liten saga och barnet väljer vägen: ta med stjärnan hem eller fråga ugglan,
blåbär eller choklad, segla till ön eller ut på havet. Varje rad läses upp, de två valen sägs
också, och varje saga slutar med en stjärna. Tre sagor, 15 röstfiler.

- Tränar: berättande — inledning, händelseförlopp och slut (Lgr22: samtala om sagor,
  berättande texters uppbyggnad), ordförråd och orsak–verkan.
- Inget fel svar: alla val leder vidare till ett slut, och *Ny saga* börjar om från början.
- Röst: färdiga mp3 från Shipholm (`ljud/`), webbläsarens talsyntes som reserv.
- AI, två lager:
  1. Sagorna är skrivna av en AI-modell **när spelet byggdes** och ligger färdiga i `app.js` (`SAGOR`).
  2. Knappen *Hitta på* frågar Shipholms inbyggda väg `POST https://api.shipholm.com/ai/sagostugan`
     (`{messages:[{role:'user',content:…}]}` → `{text}`). Nyckeln ligger hos Shipholm, inte i appen.
     `enable_web_ai` är admin-only ("only admins can give an app AI for now"), så just nu svarar
     adressen 403 och knappen göms automatiskt — appen faller då tillbaka på de färdiga sagorna.
     När Shipholm slår på AI:t för appen fungerar knappen utan att något byggs om.
- Grafiken ritas i canvas (scen + `kotten.js`), knappikonerna är små ritade SVG:er — inga emoji,
  eftersom de blir tomma rutor på enheter utan emoji-teckensnitt.
- Testkrok: `__sg.state()`, `__sg.val()`, `__sg.välj(i)`, `__sg.saga(i)`.