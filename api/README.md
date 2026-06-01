# QR Studio — Backend

Bun HTTP server for QR code generation. Stateless, no storage, no external services.

## Stack

- **Runtime:** Bun
- **Language:** TypeScript (strict)
- **QR matrix:** `qrcode` npm package
- **SVG rendering:** Custom hand-rolled renderer in `src/utils/svgRenderer.ts`

## Key design

The SVG renderer:
1. Uses `qrcode.create()` to get the module matrix
2. Skips the finder pattern zones (3 × 7×7 corners) when rendering data modules
3. Renders data modules with the chosen dot style (square, rounded, dots, pill, diamond)
4. Renders each finder pattern as a composite of two nested shapes + a center dot, enabling clean rounded/circle corners
5. Injects an SVG `<linearGradient>` or `<radialGradient>` definition when a gradient is requested
6. Embeds the logo as an `<image>` tag with a white background `<rect>` behind it

## Running

```bash
bun install
cp .env.example .env
bun run dev        # watch mode
bun run start      # production
```

## Testing

```bash
bun test           # run all tests
bun test --watch   # watch mode
```

22 tests across:
- `tests/qrService.test.ts` — end-to-end SVG generation
- `tests/validation.test.ts` — input validation edge cases

## Environment

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3001` | Listen port |
| `HOST` | `0.0.0.0` | Bind address |
| `ALLOWED_ORIGINS` | `http://localhost:5173` | Comma-separated CORS origins |
