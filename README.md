# t0bn1k.github.io

Online-Visitenkarte von [@t0bn1k](https://github.com/t0bn1k) im Terminal-Look, gehostet mit GitHub Pages unter **t0bn1k.xyz**.

- `index.html` – Seite; ohne JavaScript als statische Terminal-Ausgabe lesbar
- `shell.js` – interaktive Shell (`help`, `whoami`, `skills`, `links`, `clear`, Verlauf mit ↑/↓, Tab-Vervollständigung)
- `style.css` – Styles, nur Systemschriften (keine externen Requests)
- `404.html` – Fehlerseite im selben Look
- `CNAME` – eigene Domain

## E-Mail ergänzen

In `shell.js` oben `EMAIL_USER` und `EMAIL_DOMAIN` setzen – dann erscheint ein `mail`-Eintrag bei `links`.

## Veröffentlichen

1. Repo `t0bn1k.github.io` (öffentlich) auf GitHub anlegen und pushen.
2. Settings → Pages: Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
3. Custom domain: `t0bn1k.xyz` (steht bereits in `CNAME`), danach „Enforce HTTPS“.
4. DNS beim Registrar:

| Typ   | Host | Wert                |
|-------|------|---------------------|
| A     | @    | 185.199.108.153     |
| A     | @    | 185.199.109.153     |
| A     | @    | 185.199.110.153     |
| A     | @    | 185.199.111.153     |
| CNAME | www  | t0bn1k.github.io    |

Optional AAAA: `2606:50c0:8000::153` … `2606:50c0:8003::153`.
Empfohlen: Domain vorher im GitHub-Profil unter Settings → Pages verifizieren (TXT-Record `_github-pages-challenge-t0bn1k`).
