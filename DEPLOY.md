# Putting the site on your GoDaddy domain (free, via GitHub Pages)

Your domain stays at GoDaddy. GitHub hosts the files; GoDaddy just points to them.

## 1. Put the files on GitHub
1. Create a public repo named `AarnavKannan.github.io` on github.com.
2. Upload `index.html`, `styles.css`, `script.js`, the `assets/` folder and a file named `CNAME` that contains only your domain (e.g. `aarnavkannan.com`, already included).
3. Repo → Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/`.

## 2. Point GoDaddy at GitHub
GoDaddy → My Products → your domain → DNS:
- Delete any existing `A` record for `@` (the "Parked" one) and any domain forwarding.
- Add 4 `A` records, name `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- Set `CNAME` record `www` → `aarnavkannan.github.io`

## 3. Finish
Back in Settings → Pages, enter your domain under "Custom domain", wait for the DNS check (minutes to a few hours), then tick **Enforce HTTPS**.

## Editing content later
All project text, skills and music links live at the top of `script.js` (`PROJECTS` and `LINKS`). Push the change and the site updates in about a minute.

## DistroKid "landing page"
That's just a page with links to all streaming services. The Music section is that page: once `LINKS` is filled in you can share `yourdomain.com/#music` as your artist link.
