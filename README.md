# QR Studio

> **Live:** [qr.glasscube.uz](https://qr.glasscube.uz) &nbsp;·&nbsp; **Platform:** [glasscube.uz](https://glasscube.uz)

A QR code generator that runs entirely in the browser. React 19, Vite, Tailwind CSS and Framer Motion, in Korean, English, Russian and Uzbek.

---

## Features

| Feature | Details |
|---|---|
| **Dot styles** | Square, Rounded, Dots, Pill, Classy (diamond) |
| **Corner frame styles** | Square, Rounded, Circle |
| **Corner dot styles** | Square, Dot |
| **Colors** | Independent foreground + background hex colors with presets |
| **Gradients** | Linear & radial with rotation control and live preview |
| **Logo** | Drag-and-drop PNG/SVG/JPEG, configurable size and corner radius |
| **Error correction** | L / M / Q / H |
| **Quiet zone** | 0–8 module margin |
| **Output size** | 200–1200 px |
| **Download** | SVG (vector) + PNG (3× HiDPI, client-side rasterization) |
| **Share** | Native Web Share API (mobile) |
| **Copy** | Data URL to clipboard |
| **Multilingual** | `/ko` Korean (default) · `/en` English · `/ru` Russian |
| **How it works** | Animated 3-step modal showing the complete workflow |

---

## Getting Started

You need [Bun](https://bun.sh) 1.1 or newer.

```bash
cd ui
cp .env.example .env  # your name and links
bun install
bun run dev           # http://localhost:5173
bun run test
```

There is no backend. `src/lib/qr.ts` builds the code with the `qrcode` package, `src/lib/svgRenderer.ts` draws it as SVG, and the PNG is made from that SVG on a canvas. What people type and the logos they upload never leave their browser.

---

## Deployment

### Environment variables

**UI** (`.env`, or the project settings on Vercel). They are read at build time, so rebuild after a change:

| Variable | What it changes |
|---|---|
| `VITE_APP_NAME` | Product name, in the header and the page title |
| `VITE_COMPANY_NAME` | Name before the product name and in the footer. Empty hides the footer |
| `VITE_COMPANY_URL` | Link to your main site, also the first example link |
| `VITE_REPO_URL` | GitHub link in the header. Empty hides it |
| `VITE_LOGO_URL` | Logo and tab icon. Empty uses `ui/public/logo.svg` |
| `VITE_SITE_URL` | Public address of the UI, for search engines and link previews |
| `VITE_ANALYTICS_URL` | Address of an analytics script. Empty loads nothing |

## Make it yours

1. Clone it, copy `ui/.env.example` to `ui/.env` and fill it in.
2. Replace `ui/public/logo.svg`, or set `VITE_LOGO_URL`.
3. Change the colors at the top of `ui/src/index.css` and the texts in `ui/src/i18n/locales/`.

`cd ui && bun run check:brand` builds the app as "Acme" and fails if the original brand is still in it.

### Build for production

```bash
cd ui && bun run build    # ui/dist, plain files for any static host
```

---

## Architecture decisions

**Custom SVG renderer**
QR libraries return a plain black-and-white image. Drawing it ourselves allows dot styles, round corners, gradients and logos.

**URL-based i18n**
`/ko`, `/en`, `/ru` and `/uz` make the language shareable and indexable, without an i18n library.

---

## Links

| | URL |
|---|---|
| Live app | [qr.glasscube.uz](https://qr.glasscube.uz) |
| Platform | [glasscube.uz](https://glasscube.uz) |
| Source | [github.com/nodiry/qr-demo](https://github.com/nodiry/qr-demo) |

---

## License

MIT
