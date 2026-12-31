# QR Studio

> **Live:** [qr.glasscube.uz](https://qr.glasscube.uz) &nbsp;·&nbsp; **API:** [qapi.glasscube.uz](https://qapi.glasscube.uz) &nbsp;·&nbsp; **Platform:** [glasscube.uz](https://glasscube.uz)

A portfolio-grade, full-stack QR code generator built with Bun and React. Free to use, open source, and deployed at scale.

- **API** (`api/`) — Bun HTTP server, hand-rolled SVG renderer, zero storage, no external services
- **UI** (`ui/`) — React 19 + Vite + Tailwind CSS + shadcn/ui + Framer Motion. Multilingual: 🇰🇷 Korean · 🇺🇸 English · 🇷🇺 Russian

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

## Project Structure

```
qr-demo/
├── api/              Bun HTTP API
│   ├── src/
│   │   ├── index.ts                 Server + routing + CORS
│   │   ├── types/index.ts           Shared TypeScript types
│   │   ├── routes/qr.ts             Route handler
│   │   ├── services/qrService.ts    QR matrix builder (qrcode pkg)
│   │   └── utils/
│   │       ├── svgRenderer.ts       Custom SVG renderer (no canvas)
│   │       └── validation.ts        Input validation + defaults
│   └── tests/
│       ├── qrService.test.ts        (9 tests)
│       └── validation.test.ts       (13 tests)
└── ui/              React + Vite SPA
    └── src/
        ├── i18n/
        │   ├── index.tsx            I18nProvider + useI18n hook
        │   ├── types.ts             Translations type
        │   └── locales/
        │       ├── ko.ts            Korean (default)
        │       ├── en.ts            English
        │       └── ru.ts            Russian
        ├── components/
        │   ├── QRGenerator.tsx      Root layout + header + input
        │   ├── QRPreview.tsx        Live preview + download/share
        │   ├── CustomizationPanel.tsx  4-tab settings
        │   ├── ColorPicker.tsx      Color + gradient controls
        │   ├── DotStylePicker.tsx   Visual shape pickers
        │   ├── LogoUpload.tsx       Drag-and-drop logo
        │   ├── HowItWorks.tsx       Animated 3-step modal
        │   ├── LanguageSwitcher.tsx Animated locale selector
        │   ├── Footer.tsx           Links + tagline
        │   └── ui/                  shadcn primitives
        ├── hooks/
        │   ├── useQRGeneration.ts   Debounced API + state
        │   └── useDebounce.ts
        ├── lib/
        │   ├── api.ts               Typed fetch wrapper
        │   └── utils.ts             cn, SVG→PNG, download, base64
        └── types/index.ts           Shared types + DEFAULT_CONFIG
```

---

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) ≥ 1.1

### API

```bash
cd api
cp .env.example .env
bun install
bun run dev          # → http://localhost:3001
```

### UI

```bash
cd ui
cp .env.example .env  # your name, links and API address
bun install
bun run dev           # → http://localhost:5173
# Routing: / redirects to /ko, also /en and /ru
```

---

## API Reference

### `GET /api/health`

```json
{ "status": "ok", "version": "1.0.0", "timestamp": "2024-01-01T00:00:00.000Z" }
```

### `POST /api/qr`

**Request body:**

```typescript
{
  text: string              // Required. URL or text (max 4 296 chars)
  size?: number             // 100–2000, default 400
  foreground?: string       // Hex color, default "#000000"
  background?: string       // Hex color, default "#ffffff"
  errorCorrection?: "L"|"M"|"Q"|"H"   // default "H"
  dotStyle?: "square"|"rounded"|"dots"|"extra-rounded"|"classy"
  cornerSquareStyle?: "square"|"extra-rounded"|"dot"
  cornerDotStyle?: "square"|"dot"
  margin?: number           // 0–10, default 2
  logo?: string             // Base64 data URL, max 2 MB
  logoSize?: number         // 5–40%, default 22
  logoRadius?: number       // 0–50%, default 14
  gradient?: {
    type: "linear"|"radial"
    colors: [string, string]
    rotation?: number
  }
}
```

**Response:** `{ "svg": "<svg>...</svg>" }`

**Errors:** `400` bad JSON · `422` validation · `500` generation failed

---

## Tests

```bash
cd api && bun test        # 22 backend tests (Bun test runner)
cd ui  && bun test        # 15 frontend tests (Vitest)
```

---

## Deployment

### Environment variables

**API** (`.env`):
```
PORT=3001
HOST=0.0.0.0
ALLOWED_ORIGINS=https://qr.example.com
```

**UI** (`.env`, or the project settings on Vercel). They are read at build time, so rebuild after a change:

| Variable | What it changes |
|---|---|
| `VITE_API_URL` | Address of your API |
| `VITE_APP_NAME` | Product name, in the header and the page title |
| `VITE_COMPANY_NAME` | Name before the product name and in the footer. Empty hides the footer |
| `VITE_COMPANY_URL` | Link to your main site, also the first example link |
| `VITE_REPO_URL` | GitHub link in the header. Empty hides it |
| `VITE_LOGO_URL` | Logo and tab icon. Empty uses `ui/public/logo.svg` |
| `VITE_SITE_URL` | Public address of the UI, for search engines and link previews |
| `VITE_ANALYTICS_URL` | Address of an analytics script. Empty loads nothing |

## Make it yours

1. Clone it, copy both `.env.example` files to `.env` and fill them in.
2. Replace `ui/public/logo.svg`, or set `VITE_LOGO_URL`.
3. Change the colors at the top of `ui/src/index.css` and the texts in `ui/src/i18n/locales/`.

`cd ui && bun run check:brand` builds the app as "Acme" and fails if the original brand is still in it.

### Nginx rate limiting

Rate limiting is handled at the nginx layer — not in application code. Recommended configuration for a free public service:

```nginx
limit_req_zone $binary_remote_addr zone=qr_api:10m rate=2r/m;

location /api/qr {
    limit_req zone=qr_api burst=30 nodelay;
    proxy_pass http://localhost:3001;
}
```

This gives each IP 30 burst requests, then 2/minute — enough for a full customization session (~20 requests) with room to regenerate.

### Build for production

```bash
# UI — static build
cd ui && bun run build    # → ui/dist/

# API — Bun runs TS directly, no compile step needed
cd api && bun run start
```

---

## Architecture decisions

**Custom SVG renderer**
Off-the-shelf QR libraries return a plain black-and-white image. Building the renderer from scratch (see `api/src/utils/svgRenderer.ts`) enables per-module styling, composite finder patterns, and gradient injection — with no DOM or Canvas dependency on the server.

**PNG export is client-side**
Server-side PNG rasterization requires native canvas bindings. Client-side rasterization using a hidden `<canvas>` at 3× scale achieves HiDPI quality without native deps, and offloads compute to the browser.

**750ms debounce**
Balances responsiveness with server load. Each configuration change waits 750ms before triggering the API — typical QR build session (~20 changes) stays well within any per-hour rate limit.

**URL-based i18n**
`/ko`, `/en`, `/ru` routes make the language stateless, shareable, and indexable. Korean is the default (`/` → `/ko`). The i18n system is a thin React context with no i18n library dependency.

---

## Links

| | URL |
|---|---|
| Live app | [qr.glasscube.uz](https://qr.glasscube.uz) |
| API | [qapi.glasscube.uz](https://qapi.glasscube.uz) |
| Platform | [glasscube.uz](https://glasscube.uz) |
| Source | [github.com/nodiry/qr-demo](https://github.com/nodiry/qr-demo) |

---

## License

MIT
