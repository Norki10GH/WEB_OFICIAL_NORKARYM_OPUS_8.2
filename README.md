# NORKÄRŸM · Web oficial

Landing page oficial de **NORKÄRŸM**, factoria tecnològica de software, dades i
IA aplicada. Pàgina única (one-page), estàtica i sense dependències de build:
només HTML, CSS i JavaScript.

L'estètica parteix del logo de la marca: tema fosc i degradat
**taronja → corall → púrpura → blau**, amb glassmorphism, animacions suaus i una
terminal animada al hero.

---

## ✨ Característiques

- **100% estàtica** — s'obre directament al navegador, sense Node ni build.
- **Responsive** — disseny mobile-first amb menú desplegable.
- **Accessible** — HTML semàntic, navegació per teclat, `prefers-reduced-motion`,
  enllaç "salta al contingut" i estats de focus visibles.
- **SEO i xarxes** — meta etiquetes Open Graph i Twitter Card.
- **Sense rastrejadors** — no carrega scripts de tercers (només la tipografia de
  Google Fonts, amb fallback a fonts del sistema si no hi ha connexió).
- **Logo en SVG** — vectorial, nítid a qualsevol mida i reutilitzable com a favicon.

---

## 📁 Estructura

```
.
├── index.html              # Pàgina principal (tot el contingut)
├── assets/
│   ├── css/
│   │   └── styles.css      # Estils, paleta de marca i animacions
│   ├── js/
│   │   └── main.js         # Navbar, menú mòbil, reveals, terminal, formulari
│   └── img/
│       ├── logo.svg        # Logo NORKÄRŸM (degradat de marca)
│       └── favicon.svg     # Favicon
└── README.md
```

## 🗂️ Seccions de la pàgina

1. **Hero** — proposta de valor + terminal animada.
2. **Principi** — banda amb els principis rectors.
3. **Ecosistema** — KÄRŸ, Bolet OS, VergerOS, Apps a mida i Gaming.
4. **Valors** — com es fa software a NORKÄRŸM.
5. **Mètode** — flux agèntic + quality gate (CI/CD).
6. **Empresa** — visió, missió i full de ruta.
7. **Contacte** — formulari (genera un `mailto`) i correu directe.
8. **Footer** — navegació i enllaços.

---

## 🚀 Com veure-la en local

Pots obrir `index.html` directament al navegador. Per evitar limitacions amb
rutes relatives, és recomanable servir-la amb un servidor estàtic:

```bash
# Python 3
python3 -m http.server 8080

# o amb Node (npx)
npx serve .
```

Després obre `http://localhost:8080`.

## 🌐 Desplegament

En ser estàtica, es pot desplegar a qualsevol host: **GitHub Pages**, **Netlify**,
**Vercel**, **Cloudflare Pages** o un servidor propi. No cal cap pas de build:
puja el contingut del repositori tal qual.

---

## 🎨 Personalització

- **Colors de marca**: variables CSS a `:root` dins `assets/css/styles.css`
  (`--orange`, `--coral`, `--purple`, `--blue` i el degradat `--grad`).
- **Correu de contacte**: substitueix `norki10@norkarym.com` a `index.html`
  (botó i footer) i a `assets/js/main.js` (enviament del formulari).
- **Textos de la terminal**: array `lines` a `assets/js/main.js`.
- **Formulari**: actualment construeix un `mailto`. Per a un enviament real,
  connecta'l a un servei com Formspree, Netlify Forms o una Cloud Function.

---

© NORKÄRŸM · Ús intern. Contingut públic de marca.
